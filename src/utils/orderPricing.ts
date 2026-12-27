export const ORDER_LIMITS = {
  maxAmount: 1_000_000_000,
  maxQuantity: 100_000,
  maxDiscount: 1_000_000_000,
  maxShippingFee: 100_000_000,
} as const;

export interface OrderItemCalcInput {
  offerId: string;
  unitPrice: number;
  quantity: number;
}

export interface OrderItemCalculated extends OrderItemCalcInput {
  lineTotal: number;
}

export interface OrderTotals {
  items: OrderItemCalculated[];
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
}

export type OrderCalcResult =
  | { ok: true; totals: OrderTotals }
  | { ok: false; error: string };

/**
 * Kiểm tra và tính toán lại toàn bộ giá trị đơn hàng từ đơn giá, số lượng, giảm giá và phí vận chuyển.
 * Dùng chung giữa frontend (AdminView) và backend (database/validation) để đảm bảo nhất quán.
 */
export function calculateOrderTotals(
  items: OrderItemCalcInput[],
  discount: number,
  shippingFee: number,
): OrderCalcResult {
  let subtotal = 0;
  const calculated: OrderItemCalculated[] = [];

  for (const item of items) {
    if (
      typeof item.unitPrice !== 'number' ||
      !Number.isSafeInteger(item.unitPrice) ||
      item.unitPrice < 1 ||
      item.unitPrice > ORDER_LIMITS.maxAmount
    ) {
      return { ok: false, error: 'Đơn giá sản phẩm phải là số nguyên dương hợp lệ.' };
    }
    if (
      typeof item.quantity !== 'number' ||
      !Number.isSafeInteger(item.quantity) ||
      item.quantity < 1 ||
      item.quantity > ORDER_LIMITS.maxQuantity
    ) {
      return {
        ok: false,
        error: `Số lượng sản phẩm phải là số nguyên từ 1 đến ${ORDER_LIMITS.maxQuantity.toLocaleString('vi-VN')}.`,
      };
    }
    const lineTotal = item.unitPrice * item.quantity;
    if (!Number.isSafeInteger(lineTotal) || lineTotal > ORDER_LIMITS.maxAmount) {
      return { ok: false, error: 'Thành tiền sản phẩm vượt quá giới hạn cho phép.' };
    }
    subtotal += lineTotal;
    if (!Number.isSafeInteger(subtotal) || subtotal > ORDER_LIMITS.maxAmount) {
      return { ok: false, error: 'Tổng tiền sản phẩm vượt quá giới hạn cho phép.' };
    }
    calculated.push({ ...item, lineTotal });
  }

  if (
    typeof discount !== 'number' ||
    !Number.isSafeInteger(discount) ||
    discount < 0 ||
    discount > ORDER_LIMITS.maxDiscount
  ) {
    return { ok: false, error: 'Giảm giá phải là số nguyên không âm hợp lệ.' };
  }
  if (discount > subtotal) {
    return { ok: false, error: 'Giảm giá không được vượt quá tiền hàng.' };
  }

  if (
    typeof shippingFee !== 'number' ||
    !Number.isSafeInteger(shippingFee) ||
    shippingFee < 0 ||
    shippingFee > ORDER_LIMITS.maxShippingFee
  ) {
    return { ok: false, error: 'Phí vận chuyển phải là số nguyên không âm hợp lệ.' };
  }

  const total = subtotal - discount + shippingFee;
  if (!Number.isSafeInteger(total) || total < 0 || total > ORDER_LIMITS.maxAmount) {
    return { ok: false, error: 'Giá trị đơn hàng cuối cùng vượt quá giới hạn cho phép.' };
  }

  return {
    ok: true,
    totals: {
      items: calculated,
      subtotal,
      discount,
      shippingFee,
      total,
    },
  };
}
