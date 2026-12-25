import { resolvePage, routes } from '../src/routes';

const escapeHtml = (str: string) => str.replaceAll('&', '&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');

export function sitemap(origin: string) {
  return '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    routes.filter(r=>!r.private).map(r=>'<url><loc>'+escapeHtml(origin + r.path)+'</loc></url>').join('') + '</urlset>';
}

export function renderPage(html: string, path: string, origin: string) {
  const route = resolvePage(path);
  const title = escapeHtml(route.title);
  const description = escapeHtml(route.description);
  const url = escapeHtml(origin + route.path);
  const meta = [
    route.private ? '<meta name="robots" content="noindex,nofollow">' : '<link rel="canonical" href="'+url+'">',
    '<meta property="og:title" content="'+title+'">',
    '<meta property="og:description" content="'+description+'">',
    '<meta property="og:url" content="'+url+'">',
    '<meta property="og:image" content="'+escapeHtml(origin + route.image)+'">',
  ].join('\n    ');
  return {
    status: route.page === 'not-found' ? 404 : 200,
    html: html.replace(/<title>.*?<\/title>/, () => '<title>'+title+'</title>')
      .replace(/<meta name="description"[^>]*>/, () => '<meta name="description" content="'+description+'">\n    '+meta),
  };
}
