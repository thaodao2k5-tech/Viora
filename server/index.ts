import 'dotenv/config';
import express from 'express';
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { createApi } from './api';
import { dbConfigFromEnv } from './database';
import { sitemap, renderPage } from './seo';

const dev = process.argv.includes('--dev');
const port = Number(process.env.PORT || '3000');
const host = process.env.HOST || '127.0.0.1';
const origin = new URL(process.env.SITE_URL || 'http://localhost:' + port).origin;
const secureCookies = origin.startsWith('https://') || process.env.SECURE_COOKIES === 'true';
const adminPassword = process.env.ADMIN_PASSWORD || '';
if (adminPassword && adminPassword.length < 16) throw new Error('ADMIN_PASSWORD cần có ít nhất 16 ký tự.');
if (!adminPassword) console.warn('Quản trị đang tắt. Dùng npm run setup hoặc đặt ADMIN_PASSWORD.');
if (dev && !['localhost','127.0.0.1','::1'].includes(host)) throw new Error('Chế độ phát triển chỉ dùng ở máy cục bộ.');

// Google Analytics chỉ được phép khi nhóm cấu hình VITE_GA_ID.
const ga = /^G-[A-Z0-9]{4,}$/.test(process.env.VITE_GA_ID || '');
const csp = [
  "default-src 'self'",
  ga ? "script-src 'self' https://www.googletagmanager.com" : "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  ga ? "img-src 'self' data: https://*.google-analytics.com https://www.googletagmanager.com" : "img-src 'self' data:",
  ga ? "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com" : "connect-src 'self'",
  "frame-ancestors 'none'", "base-uri 'self'", "form-action 'self'", "object-src 'none'",
].join('; ');

const app = express();
const server = createServer(app);
app.disable('x-powered-by');
app.use((_req,res,next)=>{
  res.set('X-Content-Type-Options','nosniff');
  res.set('Referrer-Policy','strict-origin-when-cross-origin');
  res.set('X-Frame-Options','DENY');
  if (!dev) res.set('Content-Security-Policy', csp);
  next();
});
const dbConfig = dbConfigFromEnv();
if (!dbConfig.user || !dbConfig.password) throw new Error('Thiếu DB_USER hoặc DB_PASSWORD trong .env. Xem .env.example.');
const {router,close,ping} = await createApi({db:dbConfig,adminPassword,secureCookies});
app.get('/api/health', (_req,res)=>{ping().then(()=>res.json({ok:true}),()=>res.status(503).json({ok:false}))});
app.use('/api',router,(_req,res)=>{res.status(404).json({error:'Không tìm thấy API.'})});
app.get('/sitemap.xml',(_req,res)=>{res.type('xml').send(sitemap(origin))});
app.get('/robots.txt',(_req,res)=>{res.type('text').send('User-agent: *\nDisallow: /admin\nDisallow: /api/\nSitemap: '+origin+'/sitemap.xml\n')});

const vite = dev ? await (await import('vite')).createServer({
  server:{middlewareMode:true,hmr:{ server }}, appType:'custom'
}) : null;
const template = dev ? '' : readFileSync('dist/index.html', 'utf8');
if(vite) app.use(vite.middlewares);
else {
  app.use('/assets',express.static('dist/assets',{index:false, maxAge:'1d'}));
}
app.get('*',async (req,res,next)=>{
  try {
    if(req.path.startsWith('/assets/')) {res.sendStatus(404);return}
    const html = vite ? await vite.transformIndexHtml(req.originalUrl,readFileSync('index.html','utf8')) : template;
    const page = renderPage(html,req.path,origin);
    res.status(page.status).type('html').set('Cache-Control','no-cache').send(page.html);
  } catch (err) {next(err)}
});
app.use(((error,_req,res,_next)=>{
  if(dev) console.error(error);
  res.status(500).send('Chưa thể tải trang.');
}) as express.ErrorRequestHandler);
server.listen(port,host,()=>console.log('VIORA đang chạy tại http://' + host + ':' + port));
function shutdown() {
  void vite?.close();
  server.close(()=>{void close().finally(()=>process.exit(0))});
}
process.once('SIGINT',shutdown);
process.once('SIGTERM',shutdown);
