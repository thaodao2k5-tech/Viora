import { useCallback, useEffect, useMemo, useState } from 'react';
import { BarChart3, Copy, ExternalLink, Inbox, LogOut, Package, Settings as SettingsIcon, Trash2 } from 'lucide-react';
import { api, leadStatuses, money, type Dashboard, type Lead, type LeadStatus, type Offer, type ShopSettings } from '../store';
import { PRODUCTS } from '../data/products';
import { COMBOS } from '../data/combos';

type Tab = 'overview' | 'leads' | 'offers' | 'settings';
const tabs: { id: Tab; label: string; icon: typeof Inbox }[] = [
  { id: 'overview', label: 'Tổng quan', icon: BarChart3 },
  { id: 'leads', label: 'Yêu cầu tư vấn', icon: Inbox },
  { id: 'offers', label: 'Giá và kho', icon: Package },
  { id: 'settings', label: 'Cài đặt', icon: SettingsIcon },
];
const names = new Map<string, string>([...PRODUCTS.map(p => [p.id, p.name] as [string, string]), ...COMBOS.map(c => [c.id, c.name] as [string, string])]);
const sourceLabels: Record<string, string> = { contact: 'Trang liên hệ', product: 'Trang sản phẩm', combo: 'Hộp quà', chatbot: 'Chatbot' };
const statusStyle: Record<LeadStatus, string> = {
  new: 'bg-amber-100 text-amber-900', contacted: 'bg-sky-100 text-sky-900',
  won: 'bg-emerald-100 text-emerald-900', closed: 'bg-stone-200 text-stone-700',
};
const dateTime = (iso: string) => new Date(iso).toLocaleString('vi-VN', { dateStyle: 'short', timeStyle: 'short' });
const percent = (part: number, whole: number) => (whole ? Math.round((part / whole) * 1000) / 10 + '%' : '—');
const field = 'w-full rounded-xl border border-[#EAE4DF] bg-white px-3 py-2 text-sm outline-none focus:border-[#B62429]';
const primary = 'inline-flex items-center justify-center gap-2 rounded-xl bg-[#B62429] px-4 py-2 text-sm font-semibold text-white hover:bg-[#8F1B20] disabled:bg-stone-300';

export default function AdminView() {
  const [dash, setDash] = useState<Dashboard | null>(null);
  const [checking, setChecking] = useState(true);
  const [tab, setTab] = useState<Tab>('overview');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const fail = useCallback((e: unknown) => {
    const err = e as Error & { status?: number };
    if (err.status === 401) setDash(null);
    setError(err.message);
  }, []);
  /** Gửi một thao tác quản trị rồi cập nhật lại toàn bộ bảng điều khiển. */
  const act = useCallback(async (path: string, body: unknown, method: string, done: string) => {
    setError(''); setMessage('');
    try {
      const result = await api<Dashboard & { deleted?: number }>(path, body, method);
      setDash(result);
      setMessage(result.deleted !== undefined ? `Đã xoá ${result.deleted} yêu cầu quá hạn.` : done);
      return true;
    } catch (e) { fail(e); return false; }
  }, [fail]);

  useEffect(() => {
    document.title = 'Quản trị | VIORA';
    api<Dashboard>('/admin').then(setDash).catch(() => undefined).finally(() => setChecking(false));
  }, []);

  if (checking) return <p role="status" className="p-10 text-center">Đang mở trang quản trị…</p>;
  if (!dash) return <Login onDone={setDash} />;

  const newCount = dash.stats.byStatus.new;
  return (
    <div className="min-h-dvh bg-[#FFF8F3]">
      <header className="sticky top-0 z-20 border-b border-[#EAE4DF] bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-3">
            <a href="/" className="text-xl font-extrabold tracking-widest text-[#B62429]">VIORA</a>
            <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-xs font-semibold text-stone-600">Quản trị</span>
          </div>
          <nav aria-label="Mục quản trị" className="flex flex-wrap gap-1">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button key={id} onClick={() => { setTab(id); setMessage(''); setError(''); }} aria-current={tab === id ? 'page' : undefined}
                className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-medium ${tab === id ? 'bg-[#B62429] text-white' : 'text-stone-700 hover:bg-[#FFF8F3]'}`}>
                <Icon className="h-4 w-4" />{label}
                {id === 'leads' && newCount > 0 && <b className="rounded-full bg-amber-400 px-1.5 text-xs text-stone-900">{newCount}</b>}
              </button>
            ))}
          </nav>
          <button className="inline-flex items-center gap-2 text-sm text-stone-600 hover:text-[#B62429]"
            onClick={() => { void api('/admin/logout', {}).catch(() => undefined).finally(() => setDash(null)); }}>
            <LogOut className="h-4 w-4" />Đăng xuất
          </button>
        </div>
      </header>
      <main className="mx-auto max-w-6xl space-y-6 px-4 py-8">
        {message && <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm text-emerald-900">{message}</p>}
        {error && <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm text-rose-900">{error}</p>}
        {tab === 'overview' && <Overview dash={dash} />}
        {tab === 'leads' && <Leads leads={dash.leads} act={act} />}
        {tab === 'offers' && <Offers offers={dash.offers} act={act} />}
        {tab === 'settings' && <Settings settings={dash.settings} act={act} />}
      </main>
    </div>
  );
}

type Act = (path: string, body: unknown, method: string, done: string) => Promise<boolean>;

function Login({ onDone }: { onDone: (dash: Dashboard) => void }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setError('');
    try { onDone(await api<Dashboard>('/admin/login', { password })); }
    catch (err) { setError((err as Error).message); }
    finally { setBusy(false); }
  }
  return (
    <div className="grid min-h-dvh place-items-center bg-[#FFF8F3] px-4">
      <form onSubmit={submit} className="w-full max-w-sm space-y-4 rounded-3xl border border-[#EAE4DF] bg-white p-8 shadow-sm">
        <h1 className="text-center text-2xl font-extrabold tracking-widest text-[#B62429]">VIORA</h1>
        <p className="text-center text-sm text-stone-600">Đăng nhập khu vực quản trị</p>
        <label className="block text-xs font-semibold text-stone-700" htmlFor="admin-password">Mật khẩu</label>
        <input id="admin-password" type="password" autoComplete="current-password" autoFocus value={password}
          onChange={e => setPassword(e.target.value)} className={field} />
        {error && <p role="alert" className="text-sm text-rose-700">{error}</p>}
        <button className={primary + ' w-full'} disabled={busy || !password}>{busy ? 'Đang đăng nhập…' : 'Đăng nhập'}</button>
      </form>
    </div>
  );
}

function Card({ label, value, hint }: { label: string; value: string | number; hint?: string }) {
  return (
    <div className="rounded-2xl border border-[#EAE4DF] bg-white p-5">
      <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">{label}</p>
      <p className="mt-1 text-2xl font-extrabold text-[#36231D]">{value}</p>
      {hint && <p className="mt-0.5 text-xs text-stone-500">{hint}</p>}
    </div>
  );
}

function Overview({ dash: { stats } }: { dash: Dashboard }) {
  const { funnel } = stats;
  const days = useMemo(() => {
    const counts = new Map(stats.byDay.map(d => [d.day, d.count]));
    return Array.from({ length: 30 }, (_, i) => {
      const day = new Date(Date.now() - (29 - i) * 86_400_000).toISOString().slice(0, 10);
      return { day, count: counts.get(day) ?? 0 };
    });
  }, [stats.byDay]);
  const peak = Math.max(1, ...days.map(d => d.count));
  return (
    <>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Card label="Tổng yêu cầu" value={stats.total} />
        <Card label="Chưa xử lý" value={stats.byStatus.new} hint="Trạng thái Mới" />
        <Card label="Đã chốt" value={stats.byStatus.won} hint={'Tỷ lệ chốt ' + percent(stats.byStatus.won, stats.total)} />
        <Card label="Doanh thu ghi nhận" value={money(stats.revenue)} hint="Tổng giá trị các yêu cầu đã chốt" />
      </div>
      <section className="rounded-2xl border border-[#EAE4DF] bg-white p-6">
        <h2 className="font-bold text-[#36231D]">Phễu chuyển đổi (30 ngày, tính theo phiên)</h2>
        <dl className="mt-4 grid gap-3 sm:grid-cols-4">
          {[
            ['Lượt xem trang', funnel.pageViews, ''],
            ['Mở biểu mẫu tư vấn', funnel.openConsult, percent(funnel.openConsult, funnel.pageViews) + ' so với lượt xem'],
            ['Gửi yêu cầu', funnel.submitConsult, percent(funnel.submitConsult, funnel.openConsult) + ' so với mở biểu mẫu'],
            ['Mở chatbot', funnel.chatOpen, percent(funnel.chatOpen, funnel.pageViews) + ' so với lượt xem'],
          ].map(([label, value, hint]) => (
            <div key={label as string} className="rounded-xl bg-[#FFF8F3] p-4">
              <dt className="text-xs text-stone-600">{label}</dt>
              <dd className="text-xl font-bold">{value}</dd>
              <p className="text-xs text-stone-500">{hint}</p>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-sm text-stone-700">Tỷ lệ chuyển đổi tổng: <strong>{percent(funnel.submitConsult, funnel.pageViews)}</strong> (gửi yêu cầu / lượt xem).</p>
        <p className="mt-1 text-xs text-stone-500">Chỉ tính các phiên không bật Do Not Track. Số liệu ẩn danh, không kèm thông tin khách.</p>
      </section>
      <section className="rounded-2xl border border-[#EAE4DF] bg-white p-6">
        <h2 className="font-bold text-[#36231D]">Yêu cầu mới mỗi ngày (30 ngày)</h2>
        <div className="mt-4 flex h-32 items-end gap-1" role="img" aria-label="Biểu đồ số yêu cầu theo ngày">
          {days.map(d => (
            <div key={d.day} title={`${d.day}: ${d.count}`} className="flex-1 rounded-t bg-[#B62429]/80"
              style={{ height: Math.max(d.count ? 6 : 2, (d.count / peak) * 100) + '%', opacity: d.count ? 1 : 0.25 }} />
          ))}
        </div>
      </section>
      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-2xl border border-[#EAE4DF] bg-white p-6">
          <h2 className="font-bold text-[#36231D]">Sản phẩm được quan tâm nhiều nhất</h2>
          {stats.topOffers.length ? <ol className="mt-3 space-y-2 text-sm">
            {stats.topOffers.map(o => <li key={o.id} className="flex justify-between gap-3"><span>{names.get(o.id) ?? o.name}</span><b>{o.count}</b></li>)}
          </ol> : <p className="mt-3 text-sm text-stone-500">Chưa có dữ liệu.</p>}
        </section>
        <section className="rounded-2xl border border-[#EAE4DF] bg-white p-6">
          <h2 className="font-bold text-[#36231D]">Khách đến từ đâu</h2>
          {Object.keys(stats.bySource).length ? <ul className="mt-3 space-y-2 text-sm">
            {Object.entries(stats.bySource).map(([k, n]) => <li key={k} className="flex justify-between gap-3"><span>{sourceLabels[k] ?? k}</span><b>{n}</b></li>)}
          </ul> : <p className="mt-3 text-sm text-stone-500">Chưa có dữ liệu.</p>}
        </section>
      </div>
    </>
  );
}

function Leads({ leads, act }: { leads: Lead[]; act: Act }) {
  const [filter, setFilter] = useState<'all' | LeadStatus>('all');
  const [search, setSearch] = useState('');
  const [purge, setPurge] = useState(false);
  const shown = leads.filter(l => (filter === 'all' || l.status === filter) &&
    (!search || (l.fullName + l.phone + l.code).toLowerCase().includes(search.trim().toLowerCase())));
  return (
    <>
      <div className="flex flex-wrap items-center gap-3">
        <select aria-label="Lọc trạng thái" value={filter} onChange={e => setFilter(e.target.value as typeof filter)} className={field + ' !w-auto'}>
          <option value="all">Tất cả ({leads.length})</option>
          {Object.entries(leadStatuses).map(([k, label]) => <option key={k} value={k}>{label} ({leads.filter(l => l.status === k).length})</option>)}
        </select>
        <input aria-label="Tìm theo tên, số hoặc mã" placeholder="Tìm theo tên, số điện thoại, mã TV-…" value={search}
          onChange={e => setSearch(e.target.value)} className={field + ' max-w-xs'} />
        <button className="ml-auto text-sm text-stone-600 underline" onClick={() => setPurge(!purge)}>Dọn dữ liệu cũ</button>
      </div>
      {purge && (
        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm">
          <span>Xoá vĩnh viễn các yêu cầu tạo từ hơn 12 tháng trước (theo chính sách lưu dữ liệu).</span>
          <button className={primary} onClick={() => { if (confirm('Xoá vĩnh viễn các yêu cầu quá 12 tháng?')) void act('/admin/purge-leads', { months: 12 }, 'POST', ''); }}>Xoá yêu cầu quá hạn</button>
        </div>
      )}
      {shown.length === 0 && <p className="rounded-2xl border border-dashed border-[#EAE4DF] bg-white p-10 text-center text-sm text-stone-500">Chưa có yêu cầu nào phù hợp.</p>}
      {shown.map(lead => <LeadCard key={lead.code + lead.status + lead.adminNote + lead.dealValue} lead={lead} act={act} />)}
    </>
  );
}

function LeadCard({ lead, act }: { lead: Lead; act: Act }) {
  const [status, setStatus] = useState<LeadStatus>(lead.status);
  const [note, setNote] = useState(lead.adminNote);
  const [deal, setDeal] = useState(lead.dealValue?.toString() ?? '');
  const [copied, setCopied] = useState('');
  const copy = async (text: string, label: string) => {
    try { await navigator.clipboard.writeText(text); setCopied(label); } catch { setCopied(''); }
  };
  const dealNumber = deal.trim() === '' ? null : Number(deal);
  const dealInvalid = status === 'won' && dealNumber !== null && !Number.isInteger(dealNumber);
  const save = () => act('/admin/leads/' + lead.code, {
    status, adminNote: note, ...(status === 'won' ? { dealValue: dealNumber } : {}),
  }, 'PATCH', 'Đã cập nhật yêu cầu ' + lead.code + '.');
  return (
    <article className="space-y-4 rounded-2xl border border-[#EAE4DF] bg-white p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-bold text-[#36231D]">{lead.fullName}</h3>
          <p className="text-xs text-stone-500">{lead.code} · {dateTime(lead.createdAt)} · {sourceLabels[lead.source] ?? lead.source}</p>
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyle[lead.status]}`}>{leadStatuses[lead.status]}</span>
      </div>
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <span className="font-mono">{lead.phone}</span>
        <button className="inline-flex items-center gap-1 rounded-lg border border-[#EAE4DF] px-2 py-1 text-xs hover:border-[#B62429]" onClick={() => copy(lead.phone, 'phone')}>
          <Copy className="h-3 w-3" />{copied === 'phone' ? 'Đã sao chép' : 'Sao chép số'}
        </button>
        <a className="inline-flex items-center gap-1 rounded-lg border border-[#EAE4DF] px-2 py-1 text-xs hover:border-[#B62429]"
          href={'https://zalo.me/' + lead.phone} target="_blank" rel="noopener noreferrer"><ExternalLink className="h-3 w-3" />Mở Zalo</a>
        {lead.email && <a className="text-xs underline" href={'mailto:' + lead.email}>{lead.email}</a>}
      </div>
      <p className="text-sm"><b>Quan tâm:</b> {lead.interestedProducts.length ? lead.interestedProducts.map(id => names.get(id) ?? id).join(', ') : 'Hỏi chung'}</p>
      {lead.note && <p className="rounded-xl bg-[#FFF8F3] p-3 text-sm text-stone-700">“{lead.note}”</p>}
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="text-xs font-semibold text-stone-700">Trạng thái
          <select value={status} onChange={e => setStatus(e.target.value as LeadStatus)} className={field + ' mt-1'}>
            {Object.entries(leadStatuses).map(([k, label]) => <option key={k} value={k}>{label}</option>)}
          </select>
        </label>
        {status === 'won' && <label className="text-xs font-semibold text-stone-700">Giá trị đơn (đ)
          <input inputMode="numeric" value={deal} onChange={e => setDeal(e.target.value.replace(/\D/g, ''))} placeholder="Ví dụ: 499000" className={field + ' mt-1'} />
        </label>}
        <label className={'text-xs font-semibold text-stone-700 ' + (status === 'won' ? 'sm:col-span-3' : 'sm:col-span-2')}>Ghi chú nội bộ
          <textarea rows={2} maxLength={1000} value={note} onChange={e => setNote(e.target.value)} className={field + ' mt-1'} />
        </label>
      </div>
      {lead.history.length > 0 && (
        <details className="text-xs text-stone-600">
          <summary className="cursor-pointer">Lịch sử trạng thái ({lead.history.length})</summary>
          <ul className="mt-2 space-y-1">
            {lead.history.map((h, i) => <li key={i}>{dateTime(h.at)}: {h.from ? leadStatuses[h.from] + ' → ' : ''}{leadStatuses[h.to]}</li>)}
          </ul>
        </details>
      )}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button className={primary} disabled={dealInvalid} onClick={() => void save()}>Lưu thay đổi</button>
        <button className="inline-flex items-center gap-1.5 text-sm text-rose-700 hover:underline"
          onClick={() => { if (confirm('Xoá vĩnh viễn yêu cầu ' + lead.code + ' của ' + lead.fullName + '?')) void act('/admin/leads/' + lead.code, {}, 'DELETE', 'Đã xoá yêu cầu ' + lead.code + '.'); }}>
          <Trash2 className="h-4 w-4" />Xoá theo đề nghị của khách
        </button>
      </div>
    </article>
  );
}

function Offers({ offers, act }: { offers: Offer[]; act: Act }) {
  return (
    <div className="space-y-3">
      <p className="text-sm text-stone-600">Để trống ô tồn kho nếu không giới hạn số lượng. Sản phẩm bị tắt sẽ ẩn khỏi website. Sửa giá không làm đổi các yêu cầu đã gửi.</p>
      {offers.map(offer => <OfferRow key={offer.id + offer.price + offer.stock + offer.active} offer={offer} act={act} />)}
    </div>
  );
}

function OfferRow({ offer, act }: { offer: Offer; act: Act }) {
  const [price, setPrice] = useState(String(offer.price));
  const [stock, setStock] = useState(offer.stock === null ? '' : String(offer.stock));
  const [active, setActive] = useState(offer.active);
  const priceNumber = Number(price);
  const valid = Number.isInteger(priceNumber) && priceNumber >= 1;
  return (
    <div className="grid items-end gap-3 rounded-2xl border border-[#EAE4DF] bg-white p-4 sm:grid-cols-[1fr_9rem_8rem_auto_auto]">
      <div>
        <p className="font-semibold text-[#36231D]">{names.get(offer.id) ?? offer.id}</p>
        <p className="text-xs text-stone-500">{offer.id}</p>
      </div>
      <label className="text-xs font-semibold text-stone-700">Giá (đ)
        <input inputMode="numeric" value={price} onChange={e => setPrice(e.target.value.replace(/\D/g, ''))} className={field + ' mt-1'} />
      </label>
      <label className="text-xs font-semibold text-stone-700">Tồn kho
        <input inputMode="numeric" value={stock} placeholder="Không giới hạn" onChange={e => setStock(e.target.value.replace(/\D/g, ''))} className={field + ' mt-1'} />
      </label>
      <label className="flex items-center gap-2 pb-2 text-sm"><input type="checkbox" checked={active} onChange={e => setActive(e.target.checked)} className="accent-[#B62429]" />Đang bán</label>
      <button className={primary} disabled={!valid} onClick={() => void act('/admin/offers/' + offer.id,
        { price: priceNumber, stock: stock === '' ? null : Number(stock), active, expectedStock: offer.stock }, 'PUT', 'Đã lưu ' + (names.get(offer.id) ?? offer.id) + '.')}>Lưu</button>
    </div>
  );
}

function Settings({ settings, act }: { settings: ShopSettings; act: Act }) {
  const [draft, setDraft] = useState(settings);
  const rows: [keyof ShopSettings, string, string][] = [
    ['hotline', 'Hotline', 'Ví dụ: 0912 345 678'], ['email', 'Email', 'ten@congty.vn'],
    ['address', 'Địa chỉ', 'Số nhà, đường, quận/huyện, tỉnh/thành'],
    ['facebook', 'Facebook (liên kết HTTPS đến trang)', 'https://www.facebook.com/…'],
    ['zalo', 'Zalo (liên kết HTTPS)', 'https://zalo.me/…'],
  ];
  return (
    <form className="space-y-4 rounded-2xl border border-[#EAE4DF] bg-white p-6" onSubmit={e => { e.preventDefault(); void act('/admin/settings', draft, 'PUT', 'Đã lưu thông tin liên hệ.'); }}>
      <p className="text-sm text-stone-600">Chỉ những trường có nội dung mới hiển thị trên website. Để trống nếu nhóm chưa có thông tin chính thức.</p>
      {rows.map(([key, label, placeholder]) => (
        <label key={key} className="block text-xs font-semibold text-stone-700">{label}
          <input value={draft[key]} placeholder={placeholder} onChange={e => setDraft({ ...draft, [key]: e.target.value })} className={field + ' mt-1'} />
        </label>
      ))}
      <button className={primary}>Lưu cài đặt</button>
    </form>
  );
}
