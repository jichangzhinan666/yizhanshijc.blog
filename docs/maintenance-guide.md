# 维护指南

## 更新品牌资料

1. 编辑 `src/data/brands/<slug>.ts`；
2. 有外部证据时才把对应字段改为 `verified`，并在资讯或更正记录中注明来源；
3. 解决了冲突就从 `conflicts` 中删除对应条目，并在 `src/pages/corrections.astro` 的 `records` 里加一条；
4. 更新该品牌的 `lastChecked` 为**今天的真实日期**（sitemap lastmod 会随之变化）；
5. 运行：
   ```powershell
   npm test
   npm run build
   npx vite-node scripts/brand-audit.ts
   ```
   用最后一条命令的输出替换 `docs/brand-data-audit.md` 的“逐品牌明细”部分；
6. 部署后用 IndexNow 提交变化的 URL（见 [bing-webmaster-guide.md](bing-webmaster-guide.md)）。

`tests/brands.test.ts` 会检查：地区节点数之和、MB/s 与 Mbps 换算、长周期月均不高于月付、没有字段被误标为已核实、各品牌摘要互不相同。数据改错时测试会失败。

## 新增品牌

1. 复制一个现有品牌文件，按资料逐字段填写；
2. 在 `src/data/brands/index.ts` 中导入；
3. 在 `src/content.config.ts` 的 `BRAND_SLUGS` 中加入 slug；
4. 编辑笔记必须根据该品牌自身的资料撰写，不能复制其他品牌的文字。

## 发布资讯

在 `src/data/news.ts` 中追加条目。每条必须有：真实日期、来源说明、核实状态。没有真实事件时不要发布。

## 新增或修改文章

在 `src/content/articles/` 新建 `.md`，frontmatter 会被校验（description 50–160 字、seoTitle 6–48 字等）。

- `publishDate` 为首次发布日期；
- 只有内容实质变化时才改 `updatedDate`，不要为了“看起来新鲜”改日期；
- 正文不放推广链接。

## 修改静态页面

修改后同步更新 `src/data/pages.ts` 中该页面的 `lastmod`。

## 发布作者使用体验

收到作者真实的使用记录后：

1. 在 `/reviews/` 页面加入记录（购买日期、套餐、使用时长、证据截图，截图先遮盖敏感信息）；
2. 删除 `reviews.astro` 中的 `noindex`，并把 `src/data/pages.ts` 中 `/reviews/` 的 `noindex: true` 去掉；
3. 构建检查会确认 sitemap 与 noindex 一致。

## 发布测速截图

只发布客户端或测速网站的**原始**截图。不发布重新绘制的信息图，尤其是带星级评分或“适合人群”推荐的图片（2026-12-07 作者决定）。

1. 用图片编辑工具遮盖 IP、账号、订阅链接、设备名等；
2. 转成 WebP，宽度不超过 1600px，放到 `public/speed/`；
3. 在页面中使用 `<img src="..." alt="..." data-zoom loading="lazy" width height>`，测速页已有放大查看功能。

## 定期检查

| 频率 | 事项 |
|---|---|
| 每月 | 核对价格与优惠码；查看 Bing 搜索效果 |
| 每季度 | 复查推荐场景是否仍成立；检查依赖更新（`npm outdated`） |
| 每半年 | 复查 8 篇文章 |
