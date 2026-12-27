import 'dotenv/config';
import test, { type TestContext } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { once } from 'node:events';
import express from 'express';
import { createApi } from '../server/api';
import { dbConfigFromEnv } from '../server/database';
import type { Dashboard, StoreData } from '../src/store';
import { PRODUCTS } from '../src/data/products';
import { COMBOS } from '../src/data/combos';

const password = randomUUID();
const oil = PRODUCTS[0];
const gift = COMBOS[0];
const consultation = () => ({
  requestId: randomUUID(), fullName: 'Khách kiểm thử', phone: '+84 912 345 678',
  note: 'Nhờ tư vấn hộp quà', email: '', contactChannel: 'zalo', agreedToPolicy: true,
  interestedProducts: [gift.id],
});

// Mỗi lần start xoá dữ liệu của database Viora_Test, trừ khi reset=false (mô phỏng khởi động lại).
async function start(t: TestContext, reset = true, adminPassword: string = password, secureCookies = false) {
  const api = await createApi({ db: dbConfigFromEnv(true), resetDb: reset, adminPassword, secureCookies });
  const app = express();
  app.use('/api', api.router);
  const server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const address = server.address();
  assert.ok(address && typeof address !== 'string');
  const origin = 'http://127.0.0.1:' + address.port;
  let cookie = '';
  let closed = false;
  async function close() {
    if (closed) return;
    closed = true;
    const done = once(server, 'close');
    server.close();
    await done;
    await api.close();
  }
  t.after(close);

  async function call<T = unknown>(path: string, body?: unknown, expected = 200,
    method = body === undefined ? 'GET' : 'POST', headers: Record<string, string> = {}) {
    const response = await fetch(origin + '/api' + path, {
      method,
      headers: { 'Content-Type': 'application/json', origin: secureCookies ? origin.replace('http:', 'https:') : origin,
        cookie, ...headers },
      body: typeof body === 'string' ? body : JSON.stringify(body),
    });
    const result = await response.json();
    assert.equal(response.status, expected, method + ' ' + path + ' ' + JSON.stringify(result));
    assert.equal(response.headers.get('cache-control'), 'no-store');
    if (expected >= 400) assert.deepEqual(Object.keys(result), ['error']);
    if (path === '/admin/login' && response.ok) {
      const header = response.headers.get('set-cookie')!;
      assert.match(header, /HttpOnly/);
      assert.match(header, /SameSite=Strict/);
      assert.match(header, /Max-Age=28800/);
      assert.equal(/; Secure/.test(header), secureCookies);
      cookie = header.split(';')[0];
    }
    // Keep the original token after logout to verify server-side invalidation.
    return result as T;
  }
  const login = () => call<Dashboard>('/admin/login', { password });
  return { call, login, close };
}

test('admin session, logout, origin, content type, malformed JSON and body limit', async t => {
  const { call, login } = await start(t, true, password, true);
  await call('/admin', undefined, 401);
  await call('/admin/settings', {}, 401, 'PUT');
  await call('/admin/login', { password: 'incorrect' }, 401);
  await call('/admin/login', { password }, 403, 'POST', { origin: 'https://example.com' });
  await call('/admin/login', { password }, 415, 'POST', { 'Content-Type': 'text/plain' });
  await call('/consultations', '{', 400);
  await call('/consultations', { note: 'x'.repeat(17000) }, 413);
  const dashboard = await login();
  assert.equal(dashboard.offers.length, PRODUCTS.length + COMBOS.length);
  assert.deepEqual(dashboard.leads, []);
  await call('/admin/settings', {}, 403, 'PUT', { origin: 'https://example.com' });
  await call('/admin');
  await call('/admin/logout', {});
  await call('/admin', undefined, 401);
});

test('no default password and bounded login attempts', async t => {
  const disabled = await start(t, true, '');
  await disabled.call('/admin/login', { password: '' }, 503);
  const { call } = await start(t);
  for (let i = 0; i < 10; i++) await call('/admin/login', { password: 'incorrect' }, 401);
  await call('/admin/login', { password }, 429);
});

test('consultations validate Zalo, consent, lengths and product selections', async t => {
  const { call, login } = await start(t);
  const base = consultation();
  for (const patch of [
    { requestId: 'short' }, { fullName: '  ' }, { phone: '123' }, { agreedToPolicy: false },
    { email: 'wrong' }, { contactChannel: 'phone' }, { note: 'x'.repeat(1001) },
    { interestedProducts: 'invalid' }, { interestedProducts: ['unknown', gift.id] },
    { interestedProducts: ['removed'] }, { interestedProducts: [oil.id, oil.id] },
  ]) await call('/consultations', { ...base, ...patch }, 400);
  assert.deepEqual((await login()).leads, []);
  await call('/consultations', { ...base, email: undefined, note: undefined, interestedProducts: ['unknown'] }, 201);
  const dashboard = await call<Dashboard>('/admin');
  assert.equal(dashboard.leads[0].phone, '0912345678');
  assert.equal(dashboard.leads[0].note, '');
});

test('retries return only the code, protect private notes and preserve the chosen gift and product', async t => {
  const { call, login } = await start(t);
  const input = { ...consultation(), interestedProducts: [oil.id, gift.id], adminNote: 'ignore', status: 'won' };
  const send = () => call<{ code: string }>('/consultations', input, 201);
  const [first, second] = await Promise.all([send(), send()]);
  assert.deepEqual(first, second);
  assert.deepEqual(Object.keys(first), ['code']);
  assert.match(first.code, /^TV-[0-9A-F]{12}$/);
  await call('/consultations', { ...input, note: 'Đã thay đổi' }, 409);
  const path = '/admin/leads/' + first.code;
  await call(path, { status: 'contacted' }, 401, 'PATCH');
  const { leads } = await login();
  assert.equal(leads.length, 1);
  assert.equal(leads[0].status, 'new');
  assert.equal(leads[0].adminNote, '');
  assert.deepEqual(leads[0].interestedProducts, [oil.id, gift.id]);
  await call(path, { status: 'invalid' }, 400, 'PATCH');
  await call(path, { status: 'new', adminNote: 'x'.repeat(1001) }, 400, 'PATCH');
  await call('/admin/leads/unknown', { status: 'closed' }, 404, 'PATCH');
  const adminNote = 'Khách muốn nhắn lại vào thứ ba';
  const updated = await call<Dashboard>(path, { status: 'contacted', adminNote }, 200, 'PATCH');
  assert.equal(updated.leads[0].status, 'contacted');
  assert.equal(updated.leads[0].adminNote, adminNote);
  const won = await call<Dashboard>(path, { status: 'won' }, 200, 'PATCH');
  assert.equal(won.leads[0].adminNote, adminNote);
  assert.equal(won.leads[0].status, 'won');
  await call('/admin/logout', {});
  assert.deepEqual(await send(), first);
  const store = await call<StoreData>('/store');
  assert.deepEqual(Object.keys(store).sort(), ['offers', 'settings']);
  assert.ok(!JSON.stringify(store).includes(adminNote));
  await login();
  const closed = await call<Dashboard>(path, { status: 'closed', adminNote: '' }, 200, 'PATCH');
  assert.equal(closed.leads[0].adminNote, '');
});

test('offers validate prices and compare stock, consultations never adjust it', async t => {
  const { call, login } = await start(t);
  await login();
  const path = '/admin/offers/' + oil.id;
  await call(path, { price: 0, stock: null }, 400, 'PUT');
  await call(path, { price: 100, stock: -1 }, 400, 'PUT');
  await call(path, { price: 100, stock: 1.5 }, 400, 'PUT');
  await call('/admin/offers/removed', { price: 1, stock: 0 }, 404, 'PUT');
  const offer = { price: 180000, stock: 8, expectedStock: null };
  await call(path, offer, 200, 'PUT');
  await call(path, { ...offer, stock: 3 }, 409, 'PUT');
  await call(path, { ...offer, stock: 3, expectedStock: 2 }, 409, 'PUT');
  await call('/consultations', { ...consultation(), interestedProducts: [oil.id] }, 201);
  const updated = await call<Dashboard>(path, { price: 180000, stock: 0, expectedStock: 8 }, 200, 'PUT');
  assert.deepEqual(updated.offers.find(item => item.id === oil.id), { id: oil.id, price: 180000, stock: 0, active: true });
});

test('settings only allow known social hosts and valid contact information', async t => {
  const { call, login } = await start(t);
  const { settings } = await login();
  for (const patch of [
    { facebook: 'https://facebook.com.example.org/shop' }, { facebook: 'https://facebook.com@example.org/shop' },
    { zalo: 'http://zalo.me/shop' }, { zalo: 'https://example.org/shop' }, { hotline: '1900 xxxx' },
    { email: 'incorrect' },
  ]) await call('/admin/settings', { ...settings, ...patch }, 400, 'PUT');
  const saved = { ...settings, facebook: 'https://www.facebook.com/example', zalo: 'https://zalo.me/example' };
  await call('/admin/settings', saved, 200, 'PUT');
  assert.deepEqual((await call<StoreData>('/store')).settings, saved);
});

test('consultations, notes, prices and settings survive a restart', async t => {
  const first = await start(t);
  const input = consultation();
  const result = await first.call<{ code: string }>('/consultations', input, 201);
  const { settings } = await first.login();
  await first.call('/admin/settings', { ...settings, address: 'Văn phòng kiểm thử' }, 200, 'PUT');
  await first.call('/admin/offers/' + gift.id, { price: 350000, stock: 4 }, 200, 'PUT');
  const saved = await first.call<Dashboard>('/admin/leads/' + result.code,
    { status: 'contacted', adminNote: 'Đã hỏi thêm' }, 200, 'PATCH');
  await first.close();
  const second = await start(t, false);
  assert.deepEqual(await second.call('/consultations', input, 201), result);
  assert.deepEqual(await second.login(), saved);
});

test('winning a lead records value, history and statistics; leads can be deleted or purged', async t => {
  const { call, login } = await start(t);
  await login();
  const input = { ...consultation(), interestedProducts: [oil.id, gift.id], source: 'combo' };
  const { code } = await call<{ code: string }>('/consultations', input, 201);
  await call('/consultations', { ...consultation(), source: 'other' }, 400);
  await call('/admin/leads/' + code, { status: 'won', dealValue: -5 }, 400, 'PATCH');
  const won = await call<Dashboard>('/admin/leads/' + code, { status: 'won', dealValue: 450000 }, 200, 'PATCH');
  assert.equal(won.leads[0].dealValue, 450000);
  assert.equal(won.leads[0].source, 'combo');
  assert.deepEqual(won.leads[0].history.map(item => item.to), ['new', 'won']);
  assert.equal(won.stats.total, 1);
  assert.equal(won.stats.byStatus.won, 1);
  assert.equal(won.stats.revenue, 450000);
  assert.deepEqual(won.stats.topOffers.map(item => item.id).sort(), [gift.id, oil.id].sort());
  assert.equal(won.stats.bySource.combo, 1);
  const kept = await call<Dashboard>('/admin/leads/' + code, { status: 'won' }, 200, 'PATCH');
  assert.equal(kept.leads[0].dealValue, 450000);
  assert.equal(kept.leads[0].history.length, 2);

  await call('/admin/purge-leads', { months: 0 }, 400);
  const purge = await call<Dashboard & { deleted: number }>('/admin/purge-leads', { months: 12 });
  assert.equal(purge.deleted, 0);
  assert.equal(purge.leads.length, 1);
  await call('/admin/leads/unknown', {}, 404, 'DELETE');
  const removed = await call<Dashboard>('/admin/leads/' + code, {}, 200, 'DELETE');
  assert.deepEqual(removed.leads, []);
  assert.equal(removed.stats.total, 0);
  assert.deepEqual(removed.stats.topOffers, []);
});

test('anonymous analytics events are validated and aggregated without personal data', async t => {
  const { call, login } = await start(t);
  const session = randomUUID().replaceAll('-', '');
  const event = (patch = {}) => ({ sessionId: session, type: 'page_view', path: '/san-pham', ...patch });
  await call('/events', event(), 201);
  await call('/events', event({ type: 'open_consult', offerId: oil.id, utmSource: 'facebook' }), 201);
  await call('/events', event({ type: 'submit_consult' }), 201);
  for (const patch of [
    { sessionId: 'abc' }, { type: 'purchase' }, { path: '/lien-he?phone=0912345678' }, { path: 'lien-he' },
    { offerId: 'removed' }, { utmSource: 'a b' },
  ]) await call('/events', event(patch), 400);
  const { stats } = await login();
  assert.deepEqual(stats.funnel, { pageViews: 1, openConsult: 1, submitConsult: 1, chatOpen: 0 });
});

test('inactive offers are reported to the storefront', async t => {
  const { call, login } = await start(t);
  await login();
  await call('/admin/offers/' + oil.id, { price: 199000, stock: null, active: 'no' }, 400, 'PUT');
  await call('/admin/offers/' + oil.id, { price: 199000, stock: null, active: false }, 200, 'PUT');
  const store = await call<StoreData>('/store');
  assert.equal(store.offers.find(item => item.id === oil.id)?.active, false);
});

test('winning order recalculates totals on server, validates inputs, persists items and avoids double counting revenue', async t => {
  const first = await start(t);
  const sauce = PRODUCTS[1];
  const { code } = await first.call<{ code: string }>(
    '/consultations',
    { ...consultation(), interestedProducts: [oil.id, gift.id] },
    201,
  );
  await first.login();

  // Initial lead items default to quantity 1 with snapshot prices and zero discount/shipping.
  const initial = await first.call<Dashboard>('/admin');
  const created = initial.leads[0];
  assert.equal(created.code, code);
  assert.equal(created.discount, 0);
  assert.equal(created.shippingFee, 0);
  assert.deepEqual(
    created.items.map(i => ({ offerId: i.offerId, unitPrice: i.unitPrice, quantity: i.quantity })),
    [
      { offerId: oil.id, unitPrice: oil.expectedPrice, quantity: 1 },
      { offerId: gift.id, unitPrice: gift.price, quantity: 1 },
    ],
  );

  // Change catalog offer prices AFTER lead submission:
  // - existing oil keeps its snapshot price
  // - newly added sauce uses the updated live offer price
  const updatedSaucePrice = 95_000;
  await first.call('/admin/offers/' + oil.id, { price: 250_000, stock: null }, 200, 'PUT');
  await first.call('/admin/offers/' + sauce.id, { price: updatedSaucePrice, stock: null }, 200, 'PUT');

  const path = '/admin/leads/' + code;
  // Invalid payloads must return HTTP 400 and leave DB unchanged.
  for (const bad of [
    { status: 'won', items: [{ offerId: oil.id, quantity: 0 }] },
    { status: 'won', items: [{ offerId: oil.id, quantity: -2 }] },
    { status: 'won', items: [{ offerId: oil.id, quantity: 1.5 }] },
    { status: 'won', items: [{ offerId: oil.id, quantity: 1 }, { offerId: oil.id, quantity: 2 }] },
    { status: 'won', items: [{ offerId: 'removed', quantity: 1 }] },
    { status: 'won', items: [{ offerId: oil.id, quantity: 1, unitPrice: -500 }] },
    { status: 'won', items: [{ offerId: oil.id, quantity: 1 }], discount: -1 },
    { status: 'won', items: [{ offerId: oil.id, quantity: 1 }], shippingFee: -1 },
    { status: 'won', items: [{ offerId: oil.id, quantity: 1 }], discount: oil.expectedPrice + 1 },
  ]) await first.call(path, bad, 400, 'PATCH');

  // Server must ignore client-tampered unitPrice and dealValue and recompute authoritatively.
  const closedDeal = await first.call<Dashboard>(path, {
    status: 'won',
    dealValue: 1,
    items: [
      { offerId: oil.id, quantity: 2, unitPrice: 1 },
      { offerId: sauce.id, quantity: 3, unitPrice: 1 },
    ],
    discount: 50_000,
    shippingFee: 30_000,
  }, 200, 'PATCH');

  const expectedTotal = oil.expectedPrice * 2 + updatedSaucePrice * 3 - 50_000 + 30_000;
  assert.equal(closedDeal.leads[0].dealValue, expectedTotal);
  assert.equal(closedDeal.leads[0].discount, 50_000);
  assert.equal(closedDeal.leads[0].shippingFee, 30_000);
  assert.equal(closedDeal.stats.revenue, expectedTotal);
  assert.deepEqual(closedDeal.leads[0].interestedProducts, [oil.id, sauce.id]);
  assert.deepEqual(
    closedDeal.leads[0].items.map(i => ({ offerId: i.offerId, unitPrice: i.unitPrice, quantity: i.quantity })),
    [
      { offerId: oil.id, unitPrice: oil.expectedPrice, quantity: 2 },
      { offerId: sauce.id, unitPrice: updatedSaucePrice, quantity: 3 },
    ],
  );

  // Editing an already-won lead must replace DealValue/revenue rather than double counting.
  const edited = await first.call<Dashboard>(path, {
    status: 'won',
    items: [{ offerId: oil.id, quantity: 1 }],
    discount: 10_000,
    shippingFee: 20_000,
  }, 200, 'PATCH');
  const editedTotal = oil.expectedPrice - 10_000 + 20_000;
  assert.equal(edited.leads[0].dealValue, editedTotal);
  assert.equal(edited.stats.revenue, editedTotal);

  // Leaving 'won' excludes from revenue; returning to 'won' restores it once.
  const contacted = await first.call<Dashboard>(path, { status: 'contacted' }, 200, 'PATCH');
  assert.equal(contacted.stats.revenue, 0);
  const reWon = await first.call<Dashboard>(path, { status: 'won' }, 200, 'PATCH');
  assert.equal(reWon.stats.revenue, editedTotal);

  // Everything persists across restart.
  await first.close();
  const second = await start(t, false);
  const reloaded = await second.login();
  assert.equal(reloaded.leads[0].dealValue, editedTotal);
  assert.equal(reloaded.leads[0].discount, 10_000);
  assert.equal(reloaded.leads[0].shippingFee, 20_000);
  assert.deepEqual(
    reloaded.leads[0].items.map(i => ({ offerId: i.offerId, unitPrice: i.unitPrice, quantity: i.quantity })),
    [{ offerId: oil.id, unitPrice: oil.expectedPrice, quantity: 1 }],
  );
  assert.equal(reloaded.stats.revenue, editedTotal);
});