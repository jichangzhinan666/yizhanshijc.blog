# 开发与部署说明

本文件收录原 README 中的技术内容，供维护者使用。

## 部署（Cloudflare Pages）

| 设置 | 值 |
|---|---|
| 框架预设 | Astro |
| 构建命令 | `npm run build` |
| 构建输出目录 | `dist` |
| 根目录 | 留空 |
| 环境变量 | `NODE_VERSION` = `22` |

可选：`PUBLIC_BING_VERIFICATION`、`PUBLIC_GOOGLE_VERIFICATION`（拿到验证码后再加）。`INDEXNOW_KEY` 只在本机运行提交脚本时使用，不要加到 Cloudflare。绑定域名、Bing 提交等后续步骤见 [部署指南](deployment-guide.md) 与 [Bing 站长工具指南](bing-webmaster-guide.md)。

## 技术栈

| 项目 | 选择 | 说明 |
|---|---|---|
| 框架 | Astro 5（静态输出） | 默认零 JS，交互用岛屿脚本 |
| 语言 | TypeScript strict | 品牌资料有完整类型 |
| 样式 | 原生 CSS + 设计令牌 | 没有用 Tailwind，样式集中在 `src/styles/global.css`，减少依赖 |
| 测试 | Vitest + ESLint | 169 个单元测试（计算函数、品牌资料一致性、推荐顺序） |
| 部署 | Cloudflare Pages | `_headers`、`_redirects` 已就绪 |

## 本地开发

需要 Node.js 20 或更高版本（开发时用 Node 26 验证）。

```powershell
npm install
npm run dev        # http://localhost:4321
npm test           # 单元测试
npm run lint       # ESLint（TypeScript + Astro）
npm run build      # astro check → astro build → 构建后检查
npm run preview    # 预览 dist/
npm run readme:top20  # 用品牌数据重新生成 README 的 TOP 20 表格（表格不要手动修改）
```

`npm run build` 会依次执行类型检查、构建和 `scripts/postbuild-check.mjs`。检查项：站内死链、重复 title/description、H1 数量、canonical、推广链接 rel、图片 alt、sitemap 与 noindex 一致性、疑似泄露的订阅链接或密钥。有错误时构建失败。

## 目录结构

```
src/
  data/brands/*.ts     20 个品牌资料文件（每个字段带核实状态）
  data/editorial.ts    编辑推荐顺序与首页卡片导读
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
scripts/               postbuild-check.mjs、indexnow.mjs、readme-top20.ts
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

- [项目总结](project-summary.md)：最终验收数据
- [关键词地图](seo-keyword-map.md) · [搜索意图分析](search-intent-analysis.md) · [内容策略](content-strategy.md)
- [品牌资料审计](brand-data-audit.md)：资料冲突与需要作者确认的事项
- [部署指南](deployment-guide.md) · [Bing 站长工具指南](bing-webmaster-guide.md)
- [QA 报告](qa-report.md) · [维护指南](maintenance-guide.md)
- [首页 SEO 与 TOP 20 执行报告](homepage-seo-report.md)（编辑推荐顺序在 `src/data/editorial.ts` 修改）
