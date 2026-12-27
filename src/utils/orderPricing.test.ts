import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateOrderTotals, ORDER_LIMITS } from './orderPricing';

test('calculateOrderTotals computes line totals, subtotal and final total accurately', () => {
  const result = calculateOrderTotals(
    [
      { offerId: 'dau-gac-ep-lanh', unitPrice: 199_000, quantity: 2 },
      { offerId: 'combo-1', unitPrice: 499_000, quantity: 1 },
    ],
    50_000,
    30_000,
  );

  assert.equal(result.ok, true);
  if (!result.ok) return;
  assert.equal(result.totals.items[0].lineTotal, 398_000);
  assert.equal(result.totals.items[1].lineTotal, 499_000);
  assert.equal(result.totals.subtotal, 897_000);
  assert.equal(result.totals.discount, 50_000);
  assert.equal(result.totals.shippingFee, 30_000);
  assert.equal(result.totals.total, 877_000);
});

test('calculateOrderTotals allows default zero discount and shipping and full discount', () => {
  const base = calculateOrderTotals(
    [{ offerId: 'dau-gac-ep-lanh', unitPrice: 199_000, quantity: 1 }],
    0,
    0,
  );
  assert.equal(base.ok, true);
  if (base.ok) assert.equal(base.totals.total, 199_000);

  const fullDiscount = calculateOrderTotals(
    [{ offerId: 'dau-gac-ep-lanh', unitPrice: 199_000, quantity: 1 }],
    199_000,
    25_000,
  );
  assert.equal(fullDiscount.ok, true);
  if (fullDiscount.ok) assert.equal(fullDiscount.totals.total, 25_000);

  const emptyZero = calculateOrderTotals([], 0, 0);
  assert.equal(emptyZero.ok, true);
  if (emptyZero.ok) {
    assert.equal(emptyZero.totals.subtotal, 0);
    assert.equal(emptyZero.totals.total, 0);
  }
});

test('calculateOrderTotals rejects invalid prices, quantities, discounts and shipping fees', () => {
  // Negative or zero price
  assert.equal(calculateOrderTotals([{ offerId: 'a', unitPrice: 0, quantity: 1 }], 0, 0).ok, false);
  assert.equal(calculateOrderTotals([{ offerId: 'a', unitPrice: -100, quantity: 1 }], 0, 0).ok, false);
  assert.equal(calculateOrderTotals([{ offerId: 'a', unitPrice: 100.5, quantity: 1 }], 0, 0).ok, false);

  // Invalid quantity
  assert.equal(calculateOrderTotals([{ offerId: 'a', unitPrice: 100_000, quantity: 0 }], 0, 0).ok, false);
  assert.equal(calculateOrderTotals([{ offerId: 'a', unitPrice: 100_000, quantity: -2 }], 0, 0).ok, false);
  assert.equal(calculateOrderTotals([{ offerId: 'a', unitPrice: 100_000, quantity: 1.5 }], 0, 0).ok, false);
  assert.equal(
    calculateOrderTotals([{ offerId: 'a', unitPrice: 100, quantity: ORDER_LIMITS.maxQuantity + 1 }], 0, 0).ok,
    false,
  );

  // Negative discount or shipping fee
  assert.equal(calculateOrderTotals([{ offerId: 'a', unitPrice: 100_000, quantity: 1 }], -1, 0).ok, false);
  assert.equal(calculateOrderTotals([{ offerId: 'a', unitPrice: 100_000, quantity: 1 }], 0, -1).ok, false);
  assert.equal(calculateOrderTotals([{ offerId: 'a', unitPrice: 100_000, quantity: 1 }], 10.5, 0).ok, false);
  assert.equal(calculateOrderTotals([{ offerId: 'a', unitPrice: 100_000, quantity: 1 }], 0, 10.5).ok, false);

  // Discount exceeding subtotal
  const overDiscount = calculateOrderTotals(
    [{ offerId: 'a', unitPrice: 199_000, quantity: 1 }],
    200_000,
    0,
  );
  assert.equal(overDiscount.ok, false);
  if (!overDiscount.ok) assert.match(overDiscount.error, /Giảm giá không được vượt quá tiền hàng/);

  // Discount on empty order
  assert.equal(calculateOrderTotals([], 1, 0).ok, false);

  // Overflow
  assert.equal(
    calculateOrderTotals([{ offerId: 'a', unitPrice: 1_000_000_000, quantity: 2 }], 0, 0).ok,
    false,
  );
});
