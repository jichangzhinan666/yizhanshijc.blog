import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../data/site';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const GET: APIRoute = async () => {
  const articles = (await getCollection('articles'))
    .filter((a) => !a.data.draft)
    .sort((a, b) => b.data.publishDate.getTime() - a.data.publishDate.getTime());
  const items = articles
    .map(
      (a) => `    <item>
      <title>${esc(a.data.title)}</title>
      <link>${SITE.url}/articles/${a.id}/</link>
      <guid isPermaLink="true">${SITE.url}/articles/${a.id}/</guid>
      <pubDate>${a.data.publishDate.toUTCString()}</pubDate>
      <category>${esc(a.data.category)}</category>
      <description>${esc(a.data.description)}</description>
    </item>`,
    )
    .join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${esc(SITE.name)} 原创文章</title>
    <link>${SITE.url}/</link>
    <description>${esc(SITE.tagline)}</description>
    <language>zh-CN</language>
${items}
  </channel>
</rss>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
