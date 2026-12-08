# 一站式机场 · OneStop Airport

> 一站了解机场，一次读懂梯子。
> https://yizhanshijc.blog/ · 作者：啊南 · jichangzhinan666@gmail.com

机场梯子消费研究博客：20 家机场品牌的结构化资料、价格比较、测速记录、原创文章与消费决策工具。静态站点，部署在 Cloudflare Pages。

**当前状态（2026-12-07）**：代码与内容已完成，本地构建与检查通过。**尚未部署，也尚未提交 Bing / Google / IndexNow。**部署步骤见 [docs/deployment-guide.md](docs/deployment-guide.md)。

## 技术栈

| 项目 | 选择 | 说明 |
|---|---|---|
| 框架 | Astro 5（静态输出） | 默认零 JS，交互用岛屿脚本 |
| 语言 | TypeScript strict | 品牌资料有完整类型 |
| 样式 | 原生 CSS + 设计令牌 | 没有用 Tailwind，样式集中在 `src/styles/global.css`，减少依赖 |
| 测试 | Vitest | 165 个单元测试（计算函数 + 品牌资料一致性） |
| 部署 | Cloudflare Pages | `_headers`、`_redirects` 已就绪 |

## 本地开发

需要 Node.js 18.20+（开发时用 Node 26 验证）。

```powershell
npm install
npm run dev        # http://localhost:4321
npm test           # 单元测试
npm run lint       # ESLint（TypeScript + Astro）
npm run build      # astro check → astro build → 构建后检查
npm run preview    # 预览 dist/
```

`npm run build` 会依次执行类型检查、构建和 `scripts/postbuild-check.mjs`。检查项：站内死链、重复 title/description、H1 数量、canonical、推广链接 rel、图片 alt、sitemap 与 noindex 一致性、疑似泄露的订阅链接或密钥。有错误时构建失败。

## 目录结构

```
src/
  data/brands/*.ts     20 个品牌资料文件（每个字段带核实状态）
  data/types.ts        数据类型与字段状态定义
  data/faq.ts          20 条 FAQ
  data/news.ts         资讯（只收录有真实来源的条目）
  data/pages.ts        静态页面登记表（sitemap lastmod、搜索索引）
  data/site.ts         站点信息、导航
  lib/calc.ts          价格、流量、匹配计算（已测试）
  lib/schema.ts        JSON-LD 生成
  content/articles/    8 篇原创文章（Markdown，带 zod 校验）
  pages/               页面与 sitemap / robots / rss / 搜索索引端点
public/                图标、OG 图、_headers、_redirects
scripts/               postbuild-check.mjs、indexnow.mjs
tests/                 单元测试
docs/                  项目文档
```

## 环境变量

| 变量 | 用途 | 何时需要 |
|---|---|---|
| `PUBLIC_BING_VERIFICATION` | 输出 `<meta name="msvalidate.01">` | 用 meta 方式验证 Bing 时 |
| `PUBLIC_GOOGLE_VERIFICATION` | 输出 `<meta name="google-site-verification">` | 用 meta 方式验证 Google 时 |
| `INDEXNOW_KEY` | IndexNow 提交脚本 | 提交变更 URL 时（只在本机或 CI 设置，不要提交到仓库） |

未设置时不输出对应标签，不会出现空的或伪造的验证码。

## 文档

- [项目总结](docs/project-summary.md)：最终验收数据
- [关键词地图](docs/seo-keyword-map.md) · [搜索意图分析](docs/search-intent-analysis.md) · [内容策略](docs/content-strategy.md)
- [品牌资料审计](docs/brand-data-audit.md)：资料冲突与需要作者确认的事项
- [部署指南](docs/deployment-guide.md) · [Bing 站长工具指南](docs/bing-webmaster-guide.md)
- [QA 报告](docs/qa-report.md) · [维护指南](docs/maintenance-guide.md)
- [首页 SEO 与 TOP 20 执行报告](docs/homepage-seo-report.md)（编辑推荐顺序在 `src/data/editorial.ts` 修改）

## 内容原则

- 不虚构品牌、价格、排名、测速、评价或使用经历；
- 不生成评分，不使用 AggregateRating / Review 结构化数据；
- 推广链接使用 `rel="sponsored nofollow noopener"` 并标注“推广链接”；
- 日期使用真实日期，只有内容实质变化时才更新。
