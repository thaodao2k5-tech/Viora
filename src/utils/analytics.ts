import { api } from '../store';

export type TrackedEvent = 'page_view' | 'open_consult' | 'submit_consult' | 'chat_open';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/** Tôn trọng trình duyệt đã bật Do Not Track hoặc Global Privacy Control. */
function optedOut() {
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
  return navigator.doNotTrack === '1' || nav.globalPrivacyControl === true;
}

let memorySession = '';
// Mã phiên ngẫu nhiên, chỉ tồn tại trong tab hiện tại và không gắn với thông tin khách.
function sessionId() {
  const make = () => crypto.randomUUID().replaceAll('-', '');
  try {
    let id = sessionStorage.getItem('viora_sid') ?? '';
    if (!/^[a-f0-9]{32}$/.test(id)) {
      id = make();
      sessionStorage.setItem('viora_sid', id);
    }
    return id;
  } catch {
    return (memorySession ||= make());
  }
}

function utmSource() {
  try {
    const fromUrl = new URLSearchParams(location.search).get('utm_source');
    if (fromUrl && /^[\w.-]{1,60}$/.test(fromUrl)) sessionStorage.setItem('viora_utm', fromUrl);
    return sessionStorage.getItem('viora_utm') ?? undefined;
  } catch {
    return undefined;
  }
}

/** Nạp Google Analytics 4 nếu có VITE_GA_ID. Không làm gì nếu thiếu hoặc người dùng từ chối theo dõi. */
export function initAnalytics() {
  const id = import.meta.env.VITE_GA_ID as string | undefined;
  if (!id || !/^G-[A-Z0-9]{4,}$/.test(id) || optedOut() || window.gtag) return;
  window.dataLayer = window.dataLayer ?? [];
  window.gtag = function gtag() {
    // gtag.js yêu cầu đúng đối tượng `arguments`, không phải mảng.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', id, { send_page_view: false, anonymize_ip: true });
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
  document.head.append(script);
}

/** Ghi một sự kiện ẩn danh. Lỗi mạng không bao giờ ảnh hưởng đến khách. */
export function track(type: TrackedEvent, path: string, offerId?: string) {
  if (optedOut() || path.startsWith('/admin')) return;
  window.gtag?.('event', type, { page_path: path, offer_id: offerId });
  void api('/events', { sessionId: sessionId(), type, path, offerId, utmSource: utmSource() }).catch(() => undefined);
}
