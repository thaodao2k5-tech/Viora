import { useEffect, useRef, useState } from 'react';
import { X, RotateCcw, Send, MessageCircle, ArrowRight } from 'lucide-react';
import type { ChatMessage, Product, Combo } from '../types';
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

export function ChatbotAssistant({
  isOpen, onToggle, onNavigateToRecipe, onNavigateToProduct,
  onNavigateToContact, onNavigateToCombos, onNavigateToProducts,
  products, combos, pendingExternalPrompt, onClearPendingPrompt,
}: ChatbotAssistantProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_BOT_MESSAGE]);
  const [input, setInput] = useState('');
  const context = useRef<ChatbotContext>({});
  const handledPrompt = useRef<typeof pendingExternalPrompt>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const historyRef = useRef<HTMLDivElement>(null);
  const messageId = useRef(0);

  function send(text: string, action?: string, payload?: string) {
    const trimmed = text.trim();
    if (!trimmed && !action) return;
    const { reply, newContext } = processChatInput(trimmed, context.current, action, payload, { products, combos });
    context.current = newContext;
    const id = ++messageId.current;
    const question: ChatMessage = { id: `user-${id}`, text: trimmed, sender: 'user', timestamp: reply.timestamp };
    setMessages((previous) => [...previous, question, { ...reply, id: `bot-${id}` }]);
    setInput('');
    inputRef.current?.focus({ preventScroll: true });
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
    if (isOpen) inputRef.current?.focus({ preventScroll: true });
  }, [isOpen]);

  useEffect(() => {
    const log = historyRef.current;
    if (!log || !isOpen) return;
    const last = log.lastElementChild;
    if (last instanceof HTMLElement) {
      log.scrollTop = last.offsetTop - 12;
    }
  }, [messages, isOpen]);

  function reset() {
    context.current = {};
    setMessages([INITIAL_BOT_MESSAGE]);
    setInput('');
    inputRef.current?.focus();
  }

  function close() {
    onToggle();
    requestAnimationFrame(() => triggerRef.current?.focus({ preventScroll: true }));
  }

  function handleAction(label: string, action: string, payload?: string) {
    switch (action) {
      case 'open_recipe': if (payload) onNavigateToRecipe(payload); break;
      case 'select_product': if (payload) onNavigateToProduct(payload); break;
      case 'navigate_contact': onNavigateToContact(payload); break;
      case 'navigate_combos': onNavigateToCombos?.(); break;
      case 'navigate_products': onNavigateToProducts(); break;
      default: send(label, action, payload); return;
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
        className="fixed bottom-5 right-4 sm:right-6 z-40 flex items-center justify-center size-12 rounded-full bg-[#B62429] text-white shadow-lg hover:bg-[#8F1B20] focus-visible:outline-offset-4"
      >
        <MessageCircle className="size-6" />
      </button>
    );
  }

  return (
    <div
      role="dialog"
      aria-label="Trợ lý VIORA"
      onKeyDown={(event) => { if (event.key === 'Escape') close(); }}
      className="fixed bottom-4 right-4 sm:right-6 z-50 w-[calc(100%-2rem)] max-w-sm h-[560px] max-h-[calc(100dvh-2rem)] bg-white rounded-2xl shadow-2xl border border-[#EAE4DF] flex flex-col overflow-hidden"
    >
      <div className="flex items-center gap-2 bg-[#B62429] text-white px-4 py-3">
        <MessageCircle className="size-5" />
        <div className="flex-1">
          <h2 className="font-semibold text-sm">Trợ lý VIORA</h2>
          <p className="text-xs text-white/90">Trả lời tự động</p>
        </div>
        <button type="button" onClick={reset} title="Bắt đầu lại hội thoại" aria-label="Bắt đầu lại hội thoại" className="rounded-full hover:bg-white/15 p-2">
          <RotateCcw className="size-4" />
        </button>
        <button type="button" onClick={close} aria-label="Đóng khung chat" className="rounded-full hover:bg-white/15 p-2">
          <X className="size-5" />
        </button>
      </div>
      <div ref={historyRef} role="log" aria-label="Nội dung trò chuyện" className="relative flex-1 overflow-y-auto overscroll-contain p-3 space-y-3 bg-[#FFF8F3]">
        {messages.map(({ id, sender, text, quickReplies, recipeRecommendation }) => (
          <div
            key={id}
            className={`max-w-[94%] w-fit rounded-2xl px-3.5 py-3 text-sm leading-relaxed break-words ${
              sender === 'user'
                ? 'ml-auto bg-[#B62429] text-white rounded-br-sm'
                : 'bg-white text-stone-800 border border-[#EAE4DF] rounded-bl-sm'
            }`}
          >
            <span className="sr-only">{sender === 'user' ? 'Bạn hỏi. ' : 'VIORA trả lời. '}</span>
            <p className="whitespace-pre-line">{text}</p>
            {recipeRecommendation && (
              <button
                type="button"
                onClick={() => handleAction('', 'open_recipe', recipeRecommendation.id)}
                className="mt-3 w-full bg-[#FFF8F3] border border-[#EAE4DF] rounded-xl p-2 flex items-center gap-2.5 hover:border-[#B62429] text-left"
              >
                <img src={recipeRecommendation.image} alt="" className="size-12 object-cover rounded-lg shrink-0" />
                <span className="flex-1 min-w-0 text-xs">
                  <span className="block font-semibold text-stone-900">{recipeRecommendation.title}</span>
                  <span className="text-[#B62429]">{recipeRecommendation.time}</span>
                </span>
                <ArrowRight className="size-4 text-[#B62429] shrink-0" />
              </button>
            )}
            {quickReplies && quickReplies.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {quickReplies.map(({ action, payload, label }) => (
                  <button
                    key={`${action}-${payload ?? label}`}
                    type="button"
                    onClick={() => handleAction(label, action, payload)}
                    className="text-xs font-medium bg-white hover:bg-[#B62429] text-[#B62429] hover:text-white px-3 py-2 rounded-2xl border border-[#B62429]/30 text-left"
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <form
        onSubmit={(event) => { event.preventDefault(); send(input); }}
        className="p-3 border-t border-[#EAE4DF] bg-white flex items-center gap-2"
      >
        <input
          ref={inputRef}
          type="text"
          aria-label="Câu hỏi cho Trợ lý VIORA"
          maxLength={500}
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Nhập câu hỏi của bạn…"
          className="flex-1 min-w-0 border border-stone-200 focus:border-[#B62429] rounded-xl px-3 py-2 text-base sm:text-sm text-stone-900 outline-none"
        />
        <button
          type="submit"
          disabled={!input.trim()}
          aria-label="Gửi tin nhắn"
          className="bg-[#B62429] hover:bg-[#8F1B20] disabled:bg-stone-200 disabled:text-stone-600 text-white p-3 rounded-xl disabled:cursor-not-allowed shrink-0"
        >
          <Send className="size-4" />
        </button>
      </form>
    </div>
  );
}
