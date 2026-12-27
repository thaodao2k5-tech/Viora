import { leadStatuses } from '../src/store';
import type { LeadStatus, Offer, ShopSettings } from '../src/store';
import type { ConsultationFormData } from '../src/types';
import { PRODUCTS } from '../src/data/products';
import { COMBOS } from '../src/data/combos';
import { ORDER_LIMITS } from '../src/utils/orderPricing';

export const catalog = new Map<string, { name: string; price: number; kind: 'product' | 'combo' }>([
  ...PRODUCTS.map(({ id, name, expectedPrice }) => [id, { name, price: expectedPrice, kind: 'product' as const }] as [string, { name: string; price: number; kind: 'product' | 'combo' }]),
  ...COMBOS.map(({ id, name, price }) => [id, { name, price, kind: 'combo' as const }] as [string, { name: string; price: number; kind: 'product' | 'combo' }]),
]);

export class ApiError extends Error {
  constructor(readonly status: number, message: string) {
    super(message);
  }
}

function check(valid: unknown, message: string): asserts valid {
  if (!valid) throw new ApiError(400, message);
}

export function fields(input: unknown): Record<string, unknown> {
  check(input && typeof input === 'object' && !Array.isArray(input), 'Dữ liệu không hợp lệ.');
  return input as Record<string, unknown>;
}

function text(input: unknown, label: string, max: number, min = 0): string {
  check(typeof input === 'string' && input.trim().length >= min && input.length <= max
    && !/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(input), `${label} không hợp lệ.`);
  return input.trim();
}

function integer(input: unknown, label: string, max: number, min = 0): number {
  check(typeof input === 'number' && Number.isSafeInteger(input) && input >= min && input <= max,
    `${label} phải là số nguyên từ ${min} đến ${max}.`);
  return input;
}

function phone(value: unknown) {
  const number = text(value, 'Số điện thoại', 24).replace(/[ .-]/g, '').replace(/^\+84/, '0');
  check(/^0[35789]\d{8}$/.test(number), 'Vui lòng nhập số di động Việt Nam dùng cho Zalo.');
  return number;
}

function email(value: unknown) {
  const address = text(value, 'Email', 254);
  check(!address || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address), 'Email không hợp lệ.');
  return address;
}

function social(value: unknown, label: string, domains: string[]) {
  const link = text(value, label, 500);
  if (!link) return '';
  let url: URL;
  try {
    url = new URL(link);
  } catch {
    throw new ApiError(400, `Đường dẫn ${label} không hợp lệ.`);
  }
  check(url.protocol === 'https:' && !url.username && !url.password && !url.port &&
    domains.includes(url.hostname) && url.pathname !== '/',
    `Vui lòng nhập đường dẫn HTTPS đến trang ${label} của cửa hàng.`);
  return url.href;
}

export function settings(input: unknown): ShopSettings {
  const body = fields(input);
  const hotline = text(body.hotline, 'Hotline', 24);
  check(!hotline || /^(?:0\d{8,10}|\+84\d{8,10}|1[89]00\d{4,6})$/.test(hotline.replace(/[ .-]/g, '')),
    'Hotline không hợp lệ.');
  return {
    hotline,
    email: email(body.email),
    address: text(body.address, 'Địa chỉ', 300),
    facebook: social(body.facebook, 'Facebook', ['facebook.com', 'www.facebook.com', 'm.facebook.com', 'fb.com']),
    zalo: social(body.zalo, 'Zalo', ['zalo.me']),
  };
}

export function offer(id: string, input: unknown): Omit<Offer, 'active'> & { active?: boolean; expectedStock?: number | null } {
  const body = fields(input);
  if (!catalog.has(id)) throw new ApiError(404, 'Không tìm thấy sản phẩm.');
  return {
    id,
    price: integer(body.price, 'Giá bán', 1_000_000_000, 1),
    stock: body.stock === null ? null : integer(body.stock, 'Tồn kho', 1_000_000),
    active: body.active === undefined ? undefined : (check(typeof body.active === 'boolean', 'Trạng thái bán không hợp lệ.'), body.active),
    expectedStock: body.expectedStock == null ? body.expectedStock :
      integer(body.expectedStock, 'Tồn kho trước khi sửa', 1_000_000),
  };
}

export const leadSources = ['contact', 'product', 'combo', 'chatbot'] as const;
export type LeadSource = (typeof leadSources)[number];

export function consultation(input: unknown): ConsultationFormData & { requestId: string; source: LeadSource } {
  const body = fields(input);
  check(body.agreedToPolicy === true, 'Vui lòng đồng ý cho VIORA xử lý thông tin đã cung cấp.');
  const id = text(body.requestId, 'Mã yêu cầu', 36);
  check(/^[a-f\d]{8}-(?:[a-f\d]{4}-){3}[a-f\d]{12}$/i.test(id), 'Mã yêu cầu không hợp lệ.');
  const ids = body.interestedProducts;
  check(Array.isArray(ids) && ids.length <= catalog.size && new Set(ids).size === ids.length &&
    ids.every((id) => typeof id === 'string' && (catalog.has(id) || (ids.length === 1 && id === 'unknown'))),
    'Danh sách sản phẩm quan tâm không hợp lệ.');
  check(body.contactChannel === 'zalo', 'Vui lòng chọn Zalo để nhận tư vấn.');
  const source = body.source ?? 'contact';
  check(typeof source === 'string' && (leadSources as readonly string[]).includes(source), 'Nguồn yêu cầu không hợp lệ.');
  return {
    requestId: id.toLowerCase(),
    fullName: text(body.fullName, 'Họ tên', 100, 2),
    phone: phone(body.phone),
    note: text(body.note ?? '', 'Ghi chú', 1000),
    agreedToPolicy: true,
    email: email(body.email ?? ''),
    interestedProducts: ids,
    contactChannel: body.contactChannel,
    source: source as LeadSource,
  };
}

export interface LeadItemUpdate {
  offerId: string;
  quantity: number;
}

export interface LeadUpdatePayload {
  status: LeadStatus;
  adminNote?: string;
  dealValue?: number | null;
  items?: LeadItemUpdate[];
  discount?: number;
  shippingFee?: number;
}

export function leadUpdate(input: unknown): LeadUpdatePayload {
  const { status, adminNote, dealValue, items, discount, shippingFee } = fields(input);
  check(typeof status === 'string' && Object.hasOwn(leadStatuses, status), 'Trạng thái tư vấn không hợp lệ.');

  let parsedItems: LeadItemUpdate[] | undefined;
  if (items !== undefined) {
    check(Array.isArray(items) && items.length <= catalog.size, 'Danh sách sản phẩm chốt đơn không hợp lệ.');
    const seen = new Set<string>();
    parsedItems = items.map((entry) => {
      const item = fields(entry);
      const offerId = text(item.offerId, 'Mã sản phẩm', 60, 1);
      check(catalog.has(offerId), 'Sản phẩm không tồn tại trong danh mục.');
      check(!seen.has(offerId), 'Sản phẩm trong đơn bị trùng lặp.');
      seen.add(offerId);
      const quantity = integer(item.quantity, 'Số lượng sản phẩm', ORDER_LIMITS.maxQuantity, 1);
      if (item.unitPrice !== undefined) {
        integer(item.unitPrice, 'Đơn giá sản phẩm', ORDER_LIMITS.maxAmount, 1);
      }
      return { offerId, quantity };
    });
  }

  return {
    status: status as LeadStatus,
    adminNote: adminNote === undefined ? undefined : text(adminNote, 'Ghi chú nội bộ', 1000),
    dealValue: dealValue === undefined || dealValue === null ? (dealValue as null | undefined) : integer(dealValue, 'Giá trị đơn', ORDER_LIMITS.maxAmount),
    items: parsedItems,
    discount: discount === undefined ? undefined : integer(discount, 'Giảm giá', ORDER_LIMITS.maxDiscount, 0),
    shippingFee: shippingFee === undefined ? undefined : integer(shippingFee, 'Phí vận chuyển', ORDER_LIMITS.maxShippingFee, 0),
  };
}

export function months(input: unknown) {
  return integer(fields(input).months, 'Số tháng', 120, 1);
}

export const eventTypes = ['page_view', 'open_consult', 'submit_consult', 'chat_open'] as const;
export interface AnalyticsEvent {
  sessionId: string;
  type: (typeof eventTypes)[number];
  path: string;
  offerId?: string;
  utmSource?: string;
}

export function analyticsEvent(input: unknown): AnalyticsEvent {
  const body = fields(input);
  check(typeof body.sessionId === 'string' && /^[a-f0-9]{32}$/.test(body.sessionId), 'Phiên không hợp lệ.');
  check(typeof body.type === 'string' && (eventTypes as readonly string[]).includes(body.type), 'Sự kiện không hợp lệ.');
  // Chỉ nhận đường dẫn, không nhận chuỗi truy vấn để tránh lưu thông tin cá nhân.
  const path = text(body.path, 'Đường dẫn', 200, 1);
  check(/^\/[^?#\s]*$/.test(path), 'Đường dẫn không hợp lệ.');
  const offerId = body.offerId == null ? undefined : text(body.offerId, 'Mã hàng', 60);
  check(offerId === undefined || catalog.has(offerId), 'Mã hàng không hợp lệ.');
  const utm = body.utmSource == null ? undefined : text(body.utmSource, 'Nguồn', 60);
  check(utm === undefined || /^[\w.\-]{1,60}$/.test(utm), 'Nguồn không hợp lệ.');
  return { sessionId: body.sessionId as string, type: body.type as AnalyticsEvent['type'], path, offerId, utmSource: utm };
}