import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { PAGES } from '../data/pages';
import { brands } from '../data/brands';
import { faqs } from '../data/faq';

/** 站内搜索索引：t 标题、u 地址、d 摘要、k 关键词。浏览器本地检索，不上传输入。 */
export const GET: APIRoute = async () => {
  const articles = (await getCollection('articles')).filter((a) => !a.data.draft);
  const entries = [
    ...PAGES.filter((p) => !p.noindex).map((p) => ({ t: p.title, u: p.path, d: p.desc, k: p.keywords })),
    ...brands.map((b) => ({
      t: `${b.name} 资料`,
      u: `/brands/${b.slug}/`,
      d: b.editorial.summary.slice(0, 70),
      k: [b.name, b.nameEn ?? '', ...(b.aliases ?? []), '机场 品牌'].join(' '),
    })),
    ...articles.map((a) => ({
      t: a.data.title,
      u: `/articles/${a.id}/`,
      d: a.data.summary.slice(0, 70),
      k: [a.data.category, ...a.data.tags].join(' '),
    })),
    ...faqs.map((f) => ({ t: f.q, u: `/faq/#${f.id}`, d: f.a.slice(0, 70), k: 'FAQ 常见问题' })),
  ];
  return new Response(JSON.stringify(entries), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
