import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { PAGES } from '../data/pages';
import { brands } from '../data/brands';
import { SITE } from '../data/site';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const day = (d: Date) => d.toISOString().slice(0, 10);

export const GET: APIRoute = async () => {
  const articles = (await getCollection('articles')).filter((a) => !a.data.draft);
  const urls: { loc: string; lastmod: string }[] = [
    ...PAGES.filter((p) => !p.noindex).map((p) => ({ loc: p.path, lastmod: p.lastmod })),
    ...brands.map((b) => ({ loc: `/brands/${b.slug}/`, lastmod: b.lastChecked })),
    ...articles.map((a) => ({ loc: `/articles/${a.id}/`, lastmod: day(a.data.updatedDate) })),
  ];
  const body =
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map((u) => `  <url><loc>${esc(SITE.url + u.loc)}</loc><lastmod>${u.lastmod}</lastmod></url>`).join('\n') +
    '\n</urlset>\n';
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
