import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Gift,
  MessageCircle,
  Package,
  RotateCcw,
  Send,
  Utensils,
  X,
} from 'lucide-react';
import type { ChatMessage, Combo, Product } from '../types';
import { INITIAL_BOT_MESSAGE, processChatInput, type ChatbotContext } from '../utils/chatbotLogic';

interface ChatbotAssistantProps {
  isOpen: boolean;
  onToggle: () => void;
  onNavigateToRecipe: (recipeId: string) => void;
  onNavigateToProduct: (productId: string) => void;
  onNavigateToContact: (id?: string) => void;
  onNavigateToCombos?: () => void;
  onNavigateToProducts: () => void;
  products: Product[];
  combos: Combo[];
  pendingExternalPrompt?: { text: string; productId?: string; recipeId?: string; action?: string } | null;
  onClearPendingPrompt?: () => void;
}

const WELCOME_TEXT =
  'Xin chào! Mình là Trợ lý VIORA. Bạn cần tìm sản phẩm, chọn quà Tết hay lên ý tưởng cho bữa ăn hôm nay?';

const WELCOME_ACTIONS = [
  { label: 'Khám phá sản phẩm', action: 'explore_products', icon: Package },
  { label: 'Chọn quà Tết', action: 'explore_combos', icon: Gift },
  { label: 'Gợi ý món ngon', action: 'recommend_recipes', icon: Utensils },
  { label: 'Tư vấn mua hàng', action: 'how_to_buy', icon: MessageCircle },
] as const;

export function ChatbotAssistant({
  isOpen,
  onToggle,
  onNavigateToRecipe,
  onNavigateToProduct,
  onNavigateToContact,
  onNavigateToCombos,
  onNavigateToProducts,
  products,
  combos,
  pendingExternalPrompt,
  onClearPendingPrompt,
}: ChatbotAssistantProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_BOT_MESSAGE]);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [sendError, setSendError] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const context = useRef<ChatbotContext>({});
  const handledPrompt = useRef<typeof pendingExternalPrompt>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const historyRef = useRef<HTMLDivElement>(null);
  const messageId = useRef(0);

  function send(text: string, action?: string, payload?: string) {
    const trimmed = text.trim();
    if ((!trimmed && !action) || isSending) return;
    setIsSending(true);
    setSendError('');
    setConfirmReset(false);
    try {
      const { reply, newContext } = processChatInput(trimmed, context.current, action, payload, {
        products,
        combos,
      });
      context.current = newContext;
      const id = ++messageId.current;
      const question: ChatMessage = {
        id: `user-${id}`,
        text: trimmed,
        sender: 'user',
        timestamp: reply.timestamp,
      };
      setMessages((previous) => [...previous, question, { ...reply, id: `bot-${id}` }]);
      if (!action) setInput('');
      inputRef.current?.focus({ preventScroll: true });
    } catch {
      setSendError('Không thể xử lý câu hỏi lúc này. Vui lòng thử lại.');
    } finally {
      setIsSending(false);
    }
  }

  useEffect(() => {
    if (!pendingExternalPrompt) handledPrompt.current = null;
    if (!isOpen || !pendingExternalPrompt || handledPrompt.current === pendingExternalPrompt) return;
    handledPrompt.current = pendingExternalPrompt;
    const { text, action, productId, recipeId } = pendingExternalPrompt;
    if (recipeId) send(text, 'recipe_tips', recipeId);
    else send(text, action ?? (productId ? 'select_product_for_recipe' : undefined), productId);
    onClearPendingPrompt?.();
  }, [pendingExternalPrompt, isOpen]);

  useEffect(() => {
    if (isOpen) {
      setConfirmReset(false);
      inputRef.current?.focus({ preventScroll: true });
    }
  }, [isOpen]);

  useEffect(() => {
    const log = historyRef.current;
    if (!log || !isOpen) return;
    log.scrollTop = log.scrollHeight;
  }, [messages, isOpen]);

  function performReset() {
    context.current = {};
    setMessages([INITIAL_BOT_MESSAGE]);
    setInput('');
    setSendError('');
    setConfirmReset(false);
    inputRef.current?.focus({ preventScroll: true });
  }

  function handleResetClick() {
    if (messages.length <= 1) {
      performReset();
      return;
    }
    setConfirmReset((prev) => !prev);
  }

  function close() {
    setConfirmReset(false);
    onToggle();
    requestAnimationFrame(() => triggerRef.current?.focus({ preventScroll: true }));
  }

  function handleAction(label: string, action: string, payload?: string) {
    switch (action) {
      case 'open_recipe':
        if (payload) onNavigateToRecipe(payload);
        break;
      case 'select_product':
        if (payload) onNavigateToProduct(payload);
        break;
      case 'navigate_contact':
        onNavigateToContact(payload);
        break;
      case 'navigate_combos':
        onNavigateToCombos?.();
        break;
      case 'navigate_products':
        onNavigateToProducts();
        break;
      default:
        send(label, action, payload);
        return;
    }
    onToggle();
  }

  if (!isOpen) {
    return (
      <button
        ref={triggerRef}
        type="button"
        onClick={onToggle}
        aria-label="Mở Trợ lý VIORA"
        aria-haspopup="dialog"
        title="Trợ lý VIORA"
        className="fixed bottom-5 right-4 sm:right-6 z-40 flex items-center justify-center size-12 rounded-full bg-[#971921] text-white shadow-lg hover:bg-[#7A131A] transition-colors focus-visible:outline-offset-4"
      >
        <MessageCircle className="size-6" />
      </button>
    );
  }

  return (
    <div
      role="dialog"
      aria-label="Trợ lý VIORA"
      onKeyDown={(event) => {
        if (event.key === 'Escape') close();
      }}
      className="font-sans fixed inset-x-2 bottom-2 sm:inset-x-auto sm:bottom-4 sm:right-6 z-50 h-[calc(100dvh-1rem)] sm:h-[620px] sm:max-h-[calc(100dvh-2rem)] sm:w-[410px] rounded-[20px] bg-white shadow-[0_20px_50px_rgb(33_18_13_/_0.18)] border border-[#EAE4DF] flex flex-col overflow-hidden"
    >
      {/* Header */}
      <div className="flex shrink-0 items-center gap-3 bg-[#971921] text-white px-4 py-3.5">
        <div
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FFF8F3] text-[#971921]"
          aria-hidden="true"
        >
          <svg viewBox="0 0 31 18" className="w-5 h-3.5">
            <path d="M1 17Q4 5 1 2q13 5 10 15ZM13 15Q15 1 30 1Q25 16 13 15Z" fill="currentColor" />
          </svg>
        </div>

        <div className="flex-1 min-w-0">
          <h2 className="font-semibold text-[15px] leading-tight">Trợ lý VIORA</h2>
          <p className="text-xs text-[#F2D3A4]">Trợ lý ẩm thực tự động</p>
        </div>

        <button
          type="button"
          onClick={handleResetClick}
          title="Tạo cuộc trò chuyện mới"
          aria-label="Tạo cuộc trò chuyện mới"
          className="rounded-full hover:bg-white/15 p-2 transition-colors"
        >
          <RotateCcw className="size-4" />
        </button>

        <button
          type="button"
          onClick={close}
          title="Đóng chatbot (Esc)"
          aria-label="Đóng chatbot"
          className="rounded-full hover:bg-white/15 p-2 transition-colors"
        >
          <X className="size-5" />
        </button>
      </div>

      {/* Inline Reset Confirmation */}
      {confirmReset && (
        <div className="flex shrink-0 items-center justify-between gap-2 bg-[#FFF8F3] px-4 py-2.5 border-b border-[#EAE4DF] text-xs">
          <span className="font-medium text-[#36231D]">Bắt đầu cuộc trò chuyện mới?</span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="rounded-full px-3 py-1 font-medium text-stone-600 hover:bg-stone-200/70"
            >
              Hủy
            </button>
            <button
              type="button"
              onClick={performReset}
              className="rounded-full bg-[#971921] px-3 py-1 font-semibold text-white hover:bg-[#7A131A]"
            >
              Xác nhận
            </button>
          </div>
        </div>
      )}

      {/* Conversation History */}
      <div
        ref={historyRef}
        role="log"
        aria-label="Nội dung trò chuyện"
        className="relative flex-1 overflow-y-auto overscroll-contain px-4 py-4 space-y-3.5 bg-[#FFFDF9]"
      >
        {messages.map(({ id, sender, text, quickReplies, recipeRecommendation }) => {
          const isWelcome = id === 'msg-welcome';

          return (
            <div
              key={id}
              className={`max-w-[92%] w-fit rounded-2xl px-3.5 py-3 text-[14.5px] leading-[1.6] break-words ${
                sender === 'user'
                  ? 'ml-auto bg-[#971921] text-white rounded-br-sm'
                  : 'bg-[#FFF8F3] text-[#36231D] border border-[#EAE4DF] rounded-bl-sm'
              }`}
            >
              <span className="sr-only">{sender === 'user' ? 'Bạn hỏi. ' : 'VIORA trả lời. '}</span>
              <p className="whitespace-pre-line">{isWelcome ? WELCOME_TEXT : text}</p>

              {/* Recipe Card */}
              {recipeRecommendation && (
                <button
                  type="button"
                  onClick={() => handleAction('', 'open_recipe', recipeRecommendation.id)}
                  className="mt-3 w-full bg-white border border-[#EAE4DF] rounded-xl p-2 flex items-center gap-2.5 hover:border-[#971921] text-left transition-colors group"
                >
                  <img
                    src={recipeRecommendation.image}
                    alt=""
                    className="size-12 object-cover rounded-lg shrink-0"
                  />
                  <span className="flex-1 min-w-0 text-xs">
                    <span className="block font-semibold text-[#36231D] group-hover:text-[#971921] truncate">
                      {recipeRecommendation.title}
                    </span>
                    <span className="text-[#971921] font-medium">{recipeRecommendation.time}</span>
                  </span>
                  <ArrowRight className="size-4 text-[#971921] shrink-0" />
                </button>
              )}

              {/* Welcome 2x2 Grid vs Regular Quick Replies */}
              {isWelcome ? (
                <div className="mt-3.5 grid grid-cols-2 gap-2">
                  {WELCOME_ACTIONS.map(({ label, action, icon: Icon }) => (
                    <button
                      key={action}
                      type="button"
                      onClick={() => send(label, action)}
                      className="flex flex-col items-start gap-1.5 rounded-xl border border-[#EAE4DF] bg-white p-2.5 text-left text-xs font-semibold text-[#36231D] transition-colors hover:border-[#971921] hover:text-[#971921]"
                    >
                      <Icon className="h-4 w-4 text-[#971921]" strokeWidth={1.6} aria-hidden="true" />
                      <span className="leading-snug">{label}</span>
                    </button>
                  ))}
                </div>
              ) : (
                quickReplies &&
                quickReplies.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {quickReplies.map(({ action, payload, label }) => (
                      <button
                        key={`${action}-${payload ?? label}`}
                        type="button"
                        onClick={() => handleAction(label, action, payload)}
                        className="text-xs font-medium bg-white hover:bg-[#971921] text-[#971921] hover:text-white px-3 py-1.5 rounded-full border border-[#971921]/30 text-left transition-colors"
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                )
              )}
            </div>
          );
        })}

        {isSending && (
          <div className="w-fit rounded-2xl rounded-bl-sm bg-[#FFF8F3] border border-[#EAE4DF] px-3.5 py-2.5 text-xs text-stone-500">
            Trợ lý VIORA đang trả lời...
          </div>
        )}
      </div>

      {/* Input Footer */}
      <div className="shrink-0 border-t border-[#EAE4DF] bg-white px-3.5 pt-3 pb-2.5 space-y-2">
        {sendError && (
          <p role="alert" className="text-xs text-rose-600 px-1">
            {sendError}
          </p>
        )}

        <form
          onSubmit={(event) => {
            event.preventDefault();
            send(input);
          }}
          className="flex items-end gap-2"
        >
          <textarea
            ref={inputRef}
            rows={1}
            aria-label="Câu hỏi cho Trợ lý VIORA"
            maxLength={500}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
                event.preventDefault();
                send(input);
              }
            }}
            placeholder="Hỏi VIORA điều bạn muốn biết..."
            className="flex-1 min-w-0 max-h-24 resize-none border border-[#EAE4DF] focus:border-[#971921] rounded-2xl bg-[#FFF8F3]/50 focus:bg-white px-3.5 py-2.5 text-sm text-[#36231D] placeholder:text-stone-400 outline-none transition-colors"
          />
          <button
            type="submit"
            disabled={!input.trim() || isSending}
            aria-label="Gửi tin nhắn"
            title="Gửi tin nhắn"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#971921] hover:bg-[#7A131A] disabled:bg-stone-200 disabled:text-stone-400 text-white transition-colors disabled:cursor-not-allowed"
          >
            <Send className="size-4" />
          </button>
        </form>

        <p className="text-center text-[11px] text-stone-400">
          Trợ lý tự động · Thông tin mang tính tham khảo
        </p>
      </div>
    </div>
  );
}
