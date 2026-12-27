import type { ConsultationFormData } from './types';

export interface ShopSettings {
  hotline: string;
  email: string;
  address: string;
  facebook: string;
  zalo: string;
}

export interface Offer {
  id: string;
  price: number;
  stock: number | null;
  active: boolean;
}

export interface StoreData {
  settings: ShopSettings;
  offers: Offer[];
}

export const leadStatuses = { new: 'Mới', contacted: 'Đã nhắn', won: 'Đã chốt', closed: 'Đã đóng' } as const;
export type LeadStatus = keyof typeof leadStatuses;

export interface LeadItem {
  offerId: string;
  name: string;
  unitPrice: number;
  quantity: number;
}

export interface Lead extends ConsultationFormData {
  code: string;
  createdAt: string;
  status: LeadStatus;
  adminNote: string;
  source: 'contact' | 'product' | 'combo' | 'chatbot';
  dealValue: number | null;
  discount: number;
  shippingFee: number;
  items: LeadItem[];
  history: { from: LeadStatus | null; to: LeadStatus; note: string; at: string }[];
}

export interface Stats {
  total: number;
  byStatus: Record<LeadStatus, number>;
  revenue: number;
  byDay: { day: string; count: number }[];
  topOffers: { id: string; name: string; count: number }[];
  bySource: Record<string, number>;
  /** Số phiên duy nhất trong 30 ngày gần nhất. */
  funnel: { pageViews: number; openConsult: number; submitConsult: number; chatOpen: number };
}

export interface Dashboard extends StoreData {
  leads: Lead[];
  stats: Stats;
}

export const money = (amount: number) => amount.toLocaleString('vi-VN') + '₫';

export async function api<T>(path: string, data?: unknown, method = data === undefined ? 'GET' : 'POST'): Promise<T> {
  let response: Response;
  try {
    response = await fetch('/api' + path, {
      method,
      headers: data !== undefined ? { 'Content-Type': 'application/json' } : {},
      body: data !== undefined ? JSON.stringify(data) : undefined,
      cache: 'no-store',
      signal: AbortSignal.timeout(15000),
    });
  } catch {
    throw new Error('Chưa kết nối được với VIORA. Kiểm tra mạng rồi thử lại.');
  }
  const body = await response.json().catch(() => null);
  if (!response.ok || !body) {
    throw Object.assign(new Error(body?.error || 'Không thể xử lý yêu cầu. Vui lòng thử lại.'), {status: response.status});
  }
  return body;
}
