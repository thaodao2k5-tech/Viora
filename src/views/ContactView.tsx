import React, { useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  Copy,
  MessageCircle,
  Send,
  ShieldCheck,
} from 'lucide-react';
import type { Combo, ConsultationFormData, Product } from '../types';
import { api, type ShopSettings } from '../store';
import { validateConsultationForm, type FormErrors } from '../utils/formValidation';
import { track } from '../utils/analytics';
import { Contacts } from '../components/Footer';
import { giftDisplayNames } from '../components/ComboCard';

interface ContactViewProps {
  products: Product[];
  combos: Combo[];
  initialId?: string;
  settings: ShopSettings;
}

type Source = 'contact' | 'product' | 'combo';

const inputClass = (invalid: boolean) =>
  `w-full min-h-[47px] bg-[#FFF8F3]/60 focus:bg-white border rounded-xl px-4 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 outline-none transition-all ${
    invalid
      ? 'border-rose-400 focus:border-rose-500 ring-2 ring-rose-200/70'
      : 'border-[#EAE4DF] focus:border-[#971921] focus:ring-2 focus:ring-[#971921]/15'
  }`;

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="text-xs text-rose-600 mt-1.5 flex items-center gap-1">
      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
      <span>{message}</span>
    </p>
  );
}

const steps = [
  {
    title: 'Gửi yêu cầu',
    desc: 'Điền thông tin liên hệ và sản phẩm quan tâm, hệ thống tạo mã theo dõi TV-.',
  },
  {
    title: 'Kết nối qua Zalo',
    desc: 'VIORA nhắn tin Zalo đến số bạn đã để lại để trao đổi và tư vấn chi tiết.',
  },
  {
    title: 'Xác nhận đơn hàng',
    desc: 'Thống nhất sản phẩm, số lượng, giá và cách giao nhận phù hợp với bạn.',
  },
];

export const ContactView: React.FC<ContactViewProps> = ({ products, combos, initialId, settings }) => {
  const [form, setForm] = useState<ConsultationFormData>({
    fullName: '',
    phone: '',
    email: '',
    note: '',
    agreedToPolicy: false,
    contactChannel: 'zalo',
    interestedProducts: initialId ? [initialId] : [],
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [failure, setFailure] = useState('');
  const [code, setCode] = useState('');
  const [copied, setCopied] = useState(false);
  const [openGroups, setOpenGroups] = useState<{ products: boolean; combos: boolean }>(() => ({
    products: Boolean(initialId && products.some((p) => p.id === initialId)),
    combos: Boolean(initialId && combos.some((c) => c.id === initialId)),
  }));

  // Giữ nguyên mã khi gửi lại sau lỗi mạng. Đổi nội dung thì tạo mã mới để máy chủ không coi là trùng.
  const requestId = useRef<string>(crypto.randomUUID());

  const change = (patch: Partial<ConsultationFormData>) => {
    requestId.current = crypto.randomUUID();
    setForm((current) => ({ ...current, ...patch }));
  };

  const toggle = (id: string) =>
    change({
      interestedProducts: form.interestedProducts.includes(id)
        ? form.interestedProducts.filter((item) => item !== id)
        : [...form.interestedProducts, id],
    });

  const source = (): Source => {
    const first = form.interestedProducts[0];
    if (!first) return 'contact';
    return combos.some((combo) => combo.id === first) ? 'combo' : 'product';
  };

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (submitting) return;
    const result = validateConsultationForm(form);
    setErrors(result.errors);
    if (!result.isValid) return;
    setSubmitting(true);
    setFailure('');
    try {
      const response = await api<{ code: string }>('/consultations', {
        ...form,
        fullName: form.fullName.trim(),
        contactChannel: 'zalo',
        requestId: requestId.current,
        source: source(),
      });
      setCode(response.code);
      track('submit_consult', '/lien-he', form.interestedProducts[0]);
      requestId.current = crypto.randomUUID();
      setForm({ ...form, fullName: '', phone: '', email: '', note: '', agreedToPolicy: false });
    } catch (error) {
      // Giữ nguyên dữ liệu đã nhập để khách thử lại.
      setFailure(error instanceof Error ? error.message : 'Không thể gửi yêu cầu. Vui lòng thử lại.');
    } finally {
      setSubmitting(false);
    }
  }

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const hasContacts = Object.values(settings).some(Boolean);
  const selectedProductCount = products.filter((p) => form.interestedProducts.includes(p.id)).length;
  const selectedComboCount = combos.filter((c) => form.interestedProducts.includes(c.id)).length;

  const renderAccordionGroup = (
    groupKey: 'products' | 'combos',
    title: string,
    selectedCount: number,
    items: { id: string; name: string }[],
  ) => {
    const isOpen = openGroups[groupKey];
    const panelId = `contact-group-${groupKey}`;
    return (
      <div className="rounded-xl border border-[#EAE4DF] overflow-hidden">
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => setOpenGroups((prev) => ({ ...prev, [groupKey]: !prev[groupKey] }))}
          className="flex w-full items-center justify-between gap-3 bg-[#FFF8F3]/60 px-4 py-3 text-left text-sm font-semibold text-[#36231D] hover:text-[#971921] transition-colors"
        >
          <span className="flex items-center gap-2">
            <span>{title}</span>
            {selectedCount > 0 && (
              <span className="rounded-full bg-[#971921] px-2 py-0.5 text-[11px] font-semibold text-white">
                {selectedCount} đã chọn
              </span>
            )}
          </span>
          <ChevronDown
            className={`h-4 w-4 shrink-0 text-stone-500 transition-transform duration-200 ${
              isOpen ? 'rotate-180 text-[#971921]' : ''
            }`}
            aria-hidden="true"
          />
        </button>

        {isOpen && (
          <div id={panelId} className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-3 bg-white border-t border-[#EAE4DF]">
            {items.map((item) => {
              const checked = form.interestedProducts.includes(item.id);
              return (
                <label
                  key={item.id}
                  className={`flex items-center gap-2.5 rounded-lg border px-3 py-2.5 text-xs sm:text-sm cursor-pointer transition-colors ${
                    checked
                      ? 'border-[#971921] bg-[#FFF8F3] text-[#971921] font-semibold'
                      : 'border-[#EAE4DF] bg-white text-stone-700 hover:border-stone-300'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggle(item.id)}
                    className="h-4 w-4 shrink-0 accent-[#971921]"
                  />
                  <span className="leading-snug">{item.name}</span>
                </label>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="font-sans mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-10">
      {/* Header */}
      <header className="mx-auto max-w-2xl text-center space-y-2.5">
        <h1 className="font-sans text-2xl sm:text-3xl lg:text-[2.25rem] font-bold tracking-tight text-[#971921]">
          Nhận tư vấn qua Zalo
        </h1>
        <p className="text-sm sm:text-base text-stone-600">
          Để lại thông tin, VIORA sẽ liên hệ tư vấn sản phẩm phù hợp với nhu cầu của bạn.
        </p>
      </header>

      {/* 35% / 65% Desktop Layout (Form first on mobile) */}
      <div className="grid grid-cols-1 lg:grid-cols-[35%_minmax(0,1fr)] gap-8 lg:gap-10 items-start">
        {/* Left: Consultation Process + Privacy (Sticky on Desktop) */}
        <aside className="order-2 lg:order-1 lg:sticky lg:top-24 rounded-2xl bg-[#FFF8F3] p-6 sm:p-7 space-y-6">
          <div>
            <h2 className="font-sans text-lg font-bold text-[#8F1B20]">
              Quy trình tư vấn
            </h2>

            <ol className="relative mt-5 space-y-5">
              <div className="pointer-events-none absolute left-3.5 top-3 bottom-3 w-px bg-[#C89B3C]/40" aria-hidden="true" />
              {steps.map((step, idx) => (
                <li key={step.title} className="relative flex items-start gap-3.5">
                  <span className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#971921] text-xs font-bold text-white">
                    {idx + 1}
                  </span>
                  <div className="space-y-0.5 pt-0.5">
                    <div className="text-sm font-semibold text-[#36231D]">{step.title}</div>
                    <p className="text-xs sm:text-sm leading-relaxed text-stone-600">{step.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {hasContacts && (
            <div className="border-t border-[#EAE4DF] pt-5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#971921] mb-2">
                Kênh chính thức
              </h3>
              <Contacts settings={settings} />
            </div>
          )}

          <div className="border-t border-[#EAE4DF] pt-5 space-y-1.5 text-xs text-stone-600">
            <div className="flex items-center gap-1.5 font-semibold text-[#36231D]">
              <ShieldCheck className="h-4 w-4 text-[#971921]" aria-hidden="true" />
              <span>Cam kết bảo mật thông tin</span>
            </div>
            <p className="leading-relaxed">
              Thông tin chỉ dùng để liên hệ tư vấn theo yêu cầu của bạn. Bạn có thể yêu cầu xóa bất cứ lúc
              nào, xem{' '}
              <a className="underline text-[#971921]" href="/chinh-sach#quyen-rieng-tu">
                chính sách quyền riêng tư
              </a>
              .
            </p>
          </div>
        </aside>

        {/* Right: Consultation Form */}
        <section className="order-1 lg:order-2 rounded-2xl border border-[#EAE4DF] bg-white p-6 sm:p-8">
          <h2 className="font-sans text-xl font-bold text-[#8F1B20] mb-6">
            Thông tin của bạn
          </h2>

          {code && (
            <div
              role="status"
              className="mb-6 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
            >
              <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 mt-0.5" />
              <div className="space-y-2">
                <div className="font-bold">Đã nhận yêu cầu tư vấn!</div>
                <div>
                  Mã yêu cầu của bạn: <strong className="font-mono">{code}</strong>. VIORA sẽ nhắn lại qua Zalo.
                </div>
                <button
                  type="button"
                  onClick={copyCode}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold underline"
                >
                  <Copy className="h-3.5 w-3.5" />
                  <span>{copied ? 'Đã sao chép' : 'Sao chép mã'}</span>
                </button>
              </div>
            </div>
          )}

          {failure && (
            <div
              role="alert"
              className="mb-6 flex items-start gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900"
            >
              <AlertCircle className="h-5 w-5 shrink-0 text-rose-600 mt-0.5" />
              <div>{failure} Thông tin bạn nhập vẫn được giữ lại.</div>
            </div>
          )}

          <form onSubmit={submit} className="space-y-5" noValidate>
            <div>
              <label htmlFor="fullName" className="block text-xs sm:text-sm font-semibold text-[#36231D] mb-1.5">
                Họ và tên <span className="text-[#971921]">*</span>
              </label>
              <input
                id="fullName"
                autoComplete="name"
                value={form.fullName}
                onChange={(e) => change({ fullName: e.target.value })}
                placeholder="Ví dụ: Nguyễn Thị Mai"
                aria-invalid={!!errors.fullName}
                aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                className={inputClass(!!errors.fullName)}
              />
              <FieldError id="fullName-error" message={errors.fullName} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="phone" className="block text-xs sm:text-sm font-semibold text-[#36231D] mb-1.5">
                  Số điện thoại dùng Zalo <span className="text-[#971921]">*</span>
                </label>
                <input
                  id="phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  value={form.phone}
                  onChange={(e) => change({ phone: e.target.value })}
                  placeholder="Ví dụ: 0912 345 678"
                  aria-invalid={!!errors.phone}
                  aria-describedby={errors.phone ? 'phone-error' : undefined}
                  className={inputClass(!!errors.phone)}
                />
                <FieldError id="phone-error" message={errors.phone} />
              </div>

              <div>
                <label htmlFor="email" className="block text-xs sm:text-sm font-semibold text-[#36231D] mb-1.5">
                  Email <span className="text-stone-400 font-normal">(không bắt buộc)</span>
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => change({ email: e.target.value })}
                  placeholder="Ví dụ: ban@gmail.com"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  className={inputClass(!!errors.email)}
                />
                <FieldError id="email-error" message={errors.email} />
              </div>
            </div>

            {/* Product & Combo Accordion Groups */}
            <div className="space-y-2.5">
              <span className="block text-xs sm:text-sm font-semibold text-[#36231D]">
                Sản phẩm và hộp quà quan tâm <span className="text-stone-400 font-normal">(không bắt buộc)</span>
              </span>

              {renderAccordionGroup(
                'products',
                'Sản phẩm từ gấc',
                selectedProductCount,
                products.map((item) => ({ id: item.id, name: item.name })),
              )}

              {renderAccordionGroup(
                'combos',
                'Hộp quà Tết 2027',
                selectedComboCount,
                combos.map((item) => ({
                  id: item.id,
                  name: (giftDisplayNames[item.id] ?? item.name).replace(/^Hộp quà\s+/i, ''),
                })),
              )}
            </div>

            <div>
              <label htmlFor="note" className="block text-xs sm:text-sm font-semibold text-[#36231D] mb-1.5">
                Nội dung tư vấn thêm <span className="text-stone-400 font-normal">(không bắt buộc)</span>
              </label>
              <textarea
                id="note"
                rows={3}
                maxLength={1000}
                value={form.note}
                onChange={(e) => change({ note: e.target.value })}
                placeholder="Ví dụ: Tôi muốn hỏi số lượng 20 hộp quà Tết cho công ty..."
                className="w-full bg-[#FFF8F3]/60 focus:bg-white border border-[#EAE4DF] focus:border-[#971921] focus:ring-2 focus:ring-[#971921]/15 rounded-xl px-4 py-3 text-sm text-stone-900 placeholder:text-stone-400 outline-none transition-all resize-y"
              />
            </div>

            <div>
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.agreedToPolicy}
                  onChange={(e) => change({ agreedToPolicy: e.target.checked })}
                  aria-invalid={!!errors.agreedToPolicy}
                  aria-describedby={errors.agreedToPolicy ? 'agreed-error' : undefined}
                  className="accent-[#971921] w-4 h-4 mt-0.5 rounded shrink-0"
                />
                <span className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                  Tôi đồng ý để VIORA dùng thông tin đã cung cấp để nhắn tin tư vấn, theo{' '}
                  <a
                    className="underline text-[#971921]"
                    href="/chinh-sach#quyen-rieng-tu"
                    target="_blank"
                    rel="noopener"
                  >
                    chính sách quyền riêng tư
                  </a>
                  . <span className="text-[#971921]">*</span>
                </span>
              </label>
              <FieldError id="agreed-error" message={errors.agreedToPolicy} />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full min-h-12 flex items-center justify-center gap-2 rounded-full bg-[#971921] hover:bg-[#7A131A] disabled:bg-stone-300 text-white font-semibold text-sm px-6 transition-colors disabled:cursor-not-allowed"
            >
              {submitting ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Đang gửi...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Gửi yêu cầu tư vấn</span>
                </>
              )}
            </button>

            <p className="text-xs text-stone-500 flex items-center gap-1.5">
              <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>VIORA chỉ nhắn qua Zalo, không gọi hay gửi tin quảng cáo ngoài nội dung bạn yêu cầu.</span>
            </p>
          </form>
        </section>
      </div>
    </div>
  );
};
