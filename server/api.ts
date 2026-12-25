import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';
import express, { type ErrorRequestHandler, type Request, type RequestHandler, type Response } from 'express';
import { openStore, type DbConfig } from './database';
import * as validate from './validation';
import { ApiError } from './validation';

interface ApiOptions {
  db: DbConfig;
  /** Chỉ dùng cho kiểm thử: xoá dữ liệu khi mở. Chỉ chạy với database tên _Test. */
  resetDb?: boolean;
  adminPassword: string;
  secureCookies: boolean;
}

const lifetime = 8 * 60 * 60 * 1000;
const cookieName = 'viora_session';
const digest = (value: string) => createHash('sha256').update(value).digest();

function sessionToken(req: Request) {
  return req.headers.cookie?.match(/(?:^|;\s*)viora_session=([a-f0-9]{64})(?:;|$)/)?.[1] ?? '';
}

// Fixed windows and a hard cap bound resource use on a single store instance.
function limit(max: number, windowMs: number): RequestHandler {
  const clients = new Map<string, { count: number; until: number }>();
  return (req, res, next) => {
    const key = req.ip ?? req.socket.remoteAddress ?? 'unknown';
    const now = Date.now();
    let client = clients.get(key);
    if (!client || client.until <= now) {
      if (clients.size >= 4096) {
        for (const [ip, entry] of clients) if (entry.until <= now) clients.delete(ip);
        if (clients.size >= 4096) throw new ApiError(429, 'Hệ thống đang bận. Vui lòng thử lại sau.');
      }
      client = { count: 0, until: now + windowMs };
      clients.set(key, client);
    }
    if (++client.count > max) {
      res.setHeader('Retry-After', Math.ceil((client.until - now) / 1000));
      throw new ApiError(429, 'Quá nhiều yêu cầu. Vui lòng thử lại sau.');
    }
    next();
  };
}

// Express 4 không tự bắt lỗi của hàm async, nên chuyển lỗi sang bộ xử lý lỗi chung.
const handle = (fn: (req: Request, res: Response) => Promise<unknown>): RequestHandler =>
  (req, res, next) => { fn(req, res).catch(next); };

export async function createApi({ db: dbConfig, resetDb, adminPassword, secureCookies }: ApiOptions) {
  const db = await openStore(dbConfig, { reset: resetDb });
  const router = express.Router();
  const sessions = new Map<string, number>();
  const cookie = { path: '/api/admin', httpOnly: true, sameSite: 'strict' as const, secure: secureCookies };
  const expectedPassword = adminPassword?.trim() ? digest(adminPassword) : null;
  const writes = limit(90, 60_000);
  const events = limit(120, 60_000);

  router.use((req, res, next) => {
    res.setHeader('Cache-Control', 'no-store');
    if (req.method === 'GET' || req.method === 'HEAD') return next();
    const origin = req.get('origin');
    const host = req.get('host');
    const scheme = secureCookies ? 'https' : req.protocol;
    if ((origin && origin !== `${scheme}://${host}`) || req.get('sec-fetch-site') === 'cross-site') {
      throw new ApiError(403, 'Nguồn yêu cầu không hợp lệ.');
    }
    if (!req.is('application/json')) throw new ApiError(415, 'Vui lòng gửi dữ liệu JSON.');
    (req.path === '/events' ? events : writes)(req, res, next);
  });
  router.use(express.json({ limit: '16kb', inflate: false }));

  router.get('/store', handle(async (_req, res) => { res.json(await db.store()); }));
  router.post('/consultations', limit(20, 60_000), handle(async (req, res) => {
    res.status(201).json(await db.createLead(validate.consultation(req.body)));
  }));
  router.post('/events', handle(async (req, res) => {
    await db.recordEvent(validate.analyticsEvent(req.body));
    res.status(201).json({ ok: true });
  }));

  router.post('/admin/login', limit(10, 5 * 60_000), handle(async (req, res) => {
    if (!expectedPassword) throw new ApiError(503, 'Chưa cấu hình đăng nhập quản trị.');
    const { password } = validate.fields(req.body);
    if (typeof password !== 'string' || !timingSafeEqual(digest(password), expectedPassword)) {
      throw new ApiError(401, 'Mật khẩu không đúng.');
    }
    const now = Date.now();
    sessions.delete(sessionToken(req));
    for (const [key, expiry] of sessions) {
      if (expiry <= now || sessions.size >= 100) sessions.delete(key);
    }
    const token = randomBytes(32).toString('hex');
    sessions.set(token, now + lifetime);
    res.cookie(cookieName, token, { ...cookie, maxAge: lifetime });
    res.json(await db.dashboard());
  }));
  router.post('/admin/logout', (req, res) => {
    sessions.delete(sessionToken(req));
    res.clearCookie(cookieName, cookie).json({ ok: true });
  });
  router.use('/admin', (req, _res, next) => {
    const token = sessionToken(req);
    if ((sessions.get(token) ?? 0) <= Date.now()) {
      sessions.delete(token);
      throw new ApiError(401, 'Vui lòng đăng nhập quản trị.');
    }
    next();
  });
  router.get('/admin', handle(async (_req, res) => { res.json(await db.dashboard()); }));
  router.patch('/admin/leads/:code', handle(async (req, res) => {
    await db.updateLead(req.params.code, validate.leadUpdate(req.body));
    res.json(await db.dashboard());
  }));
  router.delete('/admin/leads/:code', handle(async (req, res) => {
    await db.deleteLead(req.params.code);
    res.json(await db.dashboard());
  }));
  router.post('/admin/purge-leads', handle(async (req, res) => {
    const deleted = await db.purgeLeads(validate.months(req.body));
    res.json({ ...(await db.dashboard()), deleted });
  }));
  router.put('/admin/settings', handle(async (req, res) => {
    await db.saveSettings(validate.settings(req.body));
    res.json(await db.dashboard());
  }));
  router.put('/admin/offers/:id', handle(async (req, res) => {
    await db.saveOffer(validate.offer(req.params.id, req.body));
    res.json(await db.dashboard());
  }));
  router.use((_req, res) => res.status(404).json({ error: 'Không tìm thấy API.' }));
  const errors: ErrorRequestHandler = (error, _req, res, _next) => {
    if (error instanceof ApiError) {
      res.status(error.status).json({ error: error.message });
    } else if (error?.status === 413) {
      res.status(413).json({ error: 'Dữ liệu quá lớn.' });
    } else if (error?.status === 400 || error?.status === 415) {
      res.status(error.status).json({ error: 'Định dạng yêu cầu không hợp lệ.' });
    } else {
      res.status(500).json({ error: 'VIORA chưa thể xử lý yêu cầu. Vui lòng thử lại.' });
    }
  };
  router.use(errors);
  return {
    router,
    ping: db.ping,
    async close() {
      sessions.clear();
      await db.close();
    },
  };
}
