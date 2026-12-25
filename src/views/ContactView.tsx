import React, { useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Copy, MessageCircle, Send } from 'lucide-react';
import type { Combo, ConsultationFormData, Product } from '../types';
import { api, money, type ShopSettings } from '../store';
import { validateConsultationForm, type FormErrors } from '../utils/formValidation';
import { track } from '../utils/analytics';
import { Contacts } from '../components/Footer';

interface ContactViewProps {
  products: Product[];
  combos: Combo[];
  initialId?: string;
  settings: ShopSettings;
}

type Source = 'contact' | 'product' | 'combo';

const inputClass = (invalid: boolean) =>
  `w-full bg-[#FFF8F3]/50 focus:bg-white border rounded-xl px-4 py-2.5 text-sm text-stone-900 outline-none transition-all ${
    invalid ? 'border-rose-400 focus:border-rose-500 ring-1 ring-rose-200' : 'border-[#EAE4DF] focus:border-[#B62429]'
  }`;

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="text-xs text-rose-600 mt-1 flex items-center gap-1">
      <AlertCircle className="w-3.5 h-3.5" />
      {message}
    </p>
  );
}

export const ContactView: React.FC<ContactViewProps> = ({ products, combos, initialId, settings }) => {
  const [form, setForm] = useState<ConsultationFormData>({
    fullName: '', phone: '', email: '', note: '', agreedToPolicy: false,
    contactChannel: 'zalo', interestedProducts: initialId ? [initialId] : [],
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [failure, setFailure] = useState('');
  const [code, setCode] = useState('');
  const [copied, setCopied] = useState(false);
  // Giữ nguyên mã khi gửi lại sau lỗi mạng. Đổi nội dung thì tạo mã mới để máy chủ không coi là trùng.
  const requestId = useRef<string>(crypto.randomUUID());

  const change = (patch: Partial<ConsultationFormData>) => {
    requestId.current = crypto.randomUUID();
    setForm(current => ({ ...current, ...patch }));
  };
  const toggle = (id: string) => change({
    interestedProducts: form.interestedProducts.includes(id)
      ? form.interestedProducts.filter(item => item !== id)
      : [...form.interestedProducts, id],
  });
  const source = (): Source => {
    const first = form.interestedProducts[0];
    if (!first) return 'contact';
    return combos.some(combo => combo.id === first) ? 'combo' : 'product';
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
        ...form, fullName: form.fullName.trim(), contactChannel: 'zalo',
        requestId: requestId.current, source: source(),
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
  const group = (title: string, items: { id: string; name: string; price?: number }[]) => (
    <fieldset className="space-y-2">
      <legend className="text-xs font-semibold text-stone-700 mb-2">{title}</legend>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
        {items.map(item => {
          const checked = form.interestedProducts.includes(item.id);
          return (
            <label key={item.id} className={`flex items-center gap-2 p-2.5 rounded-xl border cursor-pointer transition-all ${
              checked ? 'bg-[#FFF8F3] border-[#B62429] text-[#B62429] font-semibold' : 'bg-white border-[#EAE4DF] text-stone-700 hover:border-stone-300'}`}>
              <input type="checkbox" checked={checked} onChange={() => toggle(item.id)} className="accent-[#B62429] w-4 h-4 shrink-0" />
              <span className="flex-1">{item.name}</span>
              {item.price ? <span className="shrink-0 font-normal text-stone-500">{money(item.price)}</span> : null}
            </label>
          );
        })}
      </div>
    </fieldset>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="text-xs font-bold text-[#B62429] uppercase tracking-widest">Kết nối cùng chúng tôi</span>
        <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-stone-900">Nhận tư vấn qua Zalo</h1>
        <p className="text-stone-600 text-sm">
          Chọn sản phẩm hoặc hộp quà bạn quan tâm và để lại số Zalo. VIORA sẽ nhắn lại để tư vấn, báo giá và thống nhất
          cách nhận hàng. Website không thu tiền hay nhận thanh toán.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#FFF8F3] rounded-3xl p-6 sm:p-8 border border-[#EAE4DF] space-y-4">
            <h2 className="font-serif text-xl font-bold text-stone-900">Quy trình tư vấn</h2>
            <ol className="list-decimal pl-5 space-y-2 text-sm text-stone-700">
              <li>Bạn gửi yêu cầu và nhận mã dạng <strong>TV-XXXXXXXXXXXX</strong>.</li>
              <li>VIORA nhắn Zalo đến số bạn để lại để trao đổi nhu cầu.</li>
              <li>Giá, số lượng và cách giao nhận được hai bên thống nhất trong cuộc trao đổi.</li>
            </ol>
            {hasContacts
              ? <div className="pt-4 border-t border-[#EAE4DF]"><h3 className="text-sm font-semibold mb-1">Kênh chính thức</h3>
                  <Contacts settings={settings} /></div>
              : <p className="text-xs text-stone-500 pt-4 border-t border-[#EAE4DF]">
                  Hiện VIORA nhận tư vấn qua biểu mẫu này. Hotline, địa chỉ và các kênh chính thức sẽ được cập nhật khi sẵn sàng.
                </p>}
          </div>
          <div className="p-5 bg-stone-50 rounded-2xl border border-stone-200 text-xs text-stone-600 space-y-1.5">
            <div className="font-semibold text-stone-800 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Cam kết bảo mật thông tin
            </div>
            <p>
              Thông tin chỉ dùng để liên hệ tư vấn. Bạn có thể yêu cầu xoá bất cứ lúc nào, xem{' '}
              <a className="underline" href="/chinh-sach#quyen-rieng-tu">chính sách quyền riêng tư</a>.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-[#EAE4DF] shadow-sm">
          {code && (
            <div role="status" className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div className="space-y-2">
                <div className="font-bold">Đã nhận yêu cầu tư vấn!</div>
                <div>Mã yêu cầu của bạn: <strong className="font-mono">{code}</strong>. VIORA sẽ nhắn lại qua Zalo.</div>
                <button type="button" onClick={copyCode} className="inline-flex items-center gap-1.5 text-xs font-semibold underline">
                  <Copy className="w-3.5 h-3.5" /> {copied ? 'Đã sao chép' : 'Sao chép mã'}
                </button>
              </div>
            </div>
          )}
          {failure && (
            <div role="alert" className="mb-6 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-900 text-sm flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              <div>{failure} Thông tin bạn nhập vẫn được giữ lại.</div>
            </div>
          )}

          <form onSubmit={submit} className="space-y-5" noValidate>
            <div>
              <label htmlFor="fullName" className="block text-xs font-semibold text-stone-700 mb-1">
                Họ và tên <span className="text-[#B62429]">*</span>
              </label>
              <input id="fullName" autoComplete="name" value={form.fullName} onChange={e => change({ fullName: e.target.value })}
                placeholder="Ví dụ: Nguyễn Thị Mai" aria-invalid={!!errors.fullName}
                aria-describedby={errors.fullName ? 'fullName-error' : undefined} className={inputClass(!!errors.fullName)} />
              <FieldError id="fullName-error" message={errors.fullName} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="phone" className="block text-xs font-semibold text-stone-700 mb-1">
                  Số điện thoại dùng Zalo <span className="text-[#B62429]">*</span>
                </label>
                <input id="phone" type="tel" autoComplete="tel" inputMode="tel" value={form.phone}
                  onChange={e => change({ phone: e.target.value })} placeholder="Ví dụ: 0912 345 678"
                  aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'phone-error' : undefined}
                  className={inputClass(!!errors.phone)} />
                <FieldError id="phone-error" message={errors.phone} />
              </div>
              <div>
                <label htmlFor="email" className="block text-xs font-semibold text-stone-700 mb-1">
                  Email <span className="text-stone-400 font-normal">(không bắt buộc)</span>
                </label>
                <input id="email" type="email" autoComplete="email" value={form.email}
                  onChange={e => change({ email: e.target.value })} placeholder="Ví dụ: ban@gmail.com"
                  aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined}
                  className={inputClass(!!errors.email)} />
                <FieldError id="email-error" message={errors.email} />
              </div>
            </div>

            {group('Sản phẩm quan tâm', products.map(item => ({ id: item.id, name: item.name, price: item.expectedPrice })))}
            {group('Hộp quà Tết 2027', combos.map(item => ({ id: item.id, name: item.name, price: item.price })))}
            <p className="text-xs text-stone-500 -mt-2">Chưa biết chọn gì? Bỏ trống, VIORA sẽ tư vấn theo nhu cầu của bạn.</p>

            <div>
              <label htmlFor="note" className="block text-xs font-semibold text-stone-700 mb-1">
                Nội dung cần tư vấn thêm <span className="text-stone-400 font-normal">(không bắt buộc)</span>
              </label>
              <textarea id="note" rows={3} maxLength={1000} value={form.note} onChange={e => change({ note: e.target.value })}
                placeholder="Ví dụ: Tôi muốn hỏi số lượng 20 hộp quà Tết cho công ty..."
                className="w-full bg-[#FFF8F3]/50 focus:bg-white border border-[#EAE4DF] focus:border-[#B62429] rounded-xl px-4 py-2.5 text-sm text-stone-900 outline-none transition-all resize-y" />
            </div>

            <div>
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input type="checkbox" checked={form.agreedToPolicy} onChange={e => change({ agreedToPolicy: e.target.checked })}
                  aria-invalid={!!errors.agreedToPolicy} aria-describedby={errors.agreedToPolicy ? 'agreed-error' : undefined}
                  className="accent-[#B62429] w-4 h-4 mt-0.5 rounded shrink-0" />
                <span className="text-xs text-stone-600 leading-relaxed">
                  Tôi đồng ý để VIORA dùng thông tin đã cung cấp để nhắn tin tư vấn, theo{' '}
                  <a className="underline" href="/chinh-sach#quyen-rieng-tu" target="_blank" rel="noopener">chính sách quyền riêng tư</a>.{' '}
                  <span className="text-[#B62429]">*</span>
                </span>
              </label>
              <FieldError id="agreed-error" message={errors.agreedToPolicy} />
            </div>

            <button type="submit" disabled={submitting}
              className="w-full flex items-center justify-center gap-2 bg-[#B62429] hover:bg-[#8F1B20] disabled:bg-stone-300 text-white font-semibold text-sm py-3.5 px-6 rounded-xl shadow-md transition-all disabled:cursor-not-allowed">
              {submitting ? <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /><span>Đang gửi...</span></>
                : <><Send className="w-4 h-4" /><span>Gửi yêu cầu tư vấn</span></>}
            </button>
            <p className="text-xs text-stone-500 flex items-center gap-1.5">
              <MessageCircle className="w-3.5 h-3.5" /> VIORA chỉ nhắn qua Zalo, không gọi hay gửi tin quảng cáo ngoài nội dung bạn yêu cầu.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};
