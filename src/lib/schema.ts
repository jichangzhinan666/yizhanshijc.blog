import { SITE } from '../data/site';

const abs = (p: string) => new URL(p, SITE.url).href;

export const personLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': abs('/author/anan/#person'),
  name: SITE.author,
  url: abs('/author/anan/'),
  email: `mailto:${SITE.email}`,
  knowsAbout: ['机场品牌资料整理', '网络服务消费研究', '机场套餐价格比较'],
});

export const websiteLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': abs('/#website'),
  name: SITE.name,
  alternateName: SITE.nameEn,
  url: abs('/'),
  inLanguage: 'zh-CN',
  description: '机场推荐与梯子推荐博客：机场梯子价格对比、品牌资料整理与选购指南',
  publisher: { '@id': abs('/author/anan/#person') },
});

export const blogLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'Blog',
  '@id': abs('/#blog'),
  name: SITE.name,
  url: abs('/'),
  inLanguage: 'zh-CN',
  author: { '@id': abs('/author/anan/#person') },
});

export const faqLd = (items: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});

export const itemListLd = (name: string, items: { name: string; url: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name,
  numberOfItems: items.length,
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, url: abs(it.url) })),
});

export const articleLd = (a: { title: string; description: string; path: string; published: string; modified: string; image?: string }) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: a.title,
  description: a.description,
  mainEntityOfPage: abs(a.path),
  url: abs(a.path),
  datePublished: a.published,
  dateModified: a.modified,
  inLanguage: 'zh-CN',
  image: abs(a.image ?? '/og/og-default.png'),
  author: { '@type': 'Person', name: SITE.author, url: abs('/author/anan/') },
  publisher: { '@type': 'Person', name: SITE.author, url: abs('/author/anan/') },
});

export const webPageLd = (name: string, path: string, description: string) => ({
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name,
  url: abs(path),
  description,
  inLanguage: 'zh-CN',
  isPartOf: { '@id': abs('/#website') },
});

export const collectionPageLd = (a: { name: string; path: string; description: string; listName: string; items: { name: string; url: string }[]; dateModified: string }) => ({
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  '@id': abs(`${a.path}#collection`),
  name: a.name,
  url: abs(a.path),
  description: a.description,
  inLanguage: 'zh-CN',
  dateModified: a.dateModified,
  isPartOf: { '@id': abs('/#website') },
  author: { '@id': abs('/author/anan/#person') },
  mainEntity: {
    '@type': 'ItemList',
    name: a.listName,
    numberOfItems: a.items.length,
    itemListOrder: 'https://schema.org/ItemListOrderAscending',
    itemListElement: a.items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, url: abs(it.url) })),
  },
});