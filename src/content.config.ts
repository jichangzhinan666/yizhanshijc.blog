import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const BRAND_SLUGS = [
  'lingdongyun', 'twilight', 'breezenet', 'flycat', 'dalaoyun', 'invisible', 'laddercloud', 'flyv', 'wavenet', 'wuyou',
  'firefly', 'onlyrabbit', 'lingmao', 'quanqiuyun', 'kuajie', 'flashleap', 'sogo', 'stardream', 'lightspeed', 'u1s1',
] as const;

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string().min(8),
    seoTitle: z.string().min(6).max(48),
    description: z.string().min(50).max(160),
    summary: z.string().min(20),
    publishDate: z.coerce.date(),
    updatedDate: z.coerce.date(),
    category: z.enum(['选购指南', '消费研究', '知识科普', '风险提示', '测速研究']),
    tags: z.array(z.string()).min(1),
    relatedBrands: z.array(z.enum(BRAND_SLUGS)).default([]),
    relatedArticles: z.array(z.string()).default([]),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { articles };
