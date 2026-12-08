// @ts-check
import { defineConfig } from 'astro/config';

// 一站式机场 · 静态站点生成（SSG），部署到 Cloudflare Pages
export default defineConfig({
  site: 'https://yizhanshijc.blog',
  trailingSlash: 'always',
  output: 'static',
  build: {
    format: 'directory',
    inlineStylesheets: 'auto',
  },
  compressHTML: true,
  prefetch: false,
  markdown: {
    syntaxHighlight: false,
  },
});
