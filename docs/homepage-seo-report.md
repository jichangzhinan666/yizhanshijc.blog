# 首页 SEO 强化与 20 家品牌完整展示：执行报告

执行日期：2026-12-08　｜　执行人：Claude（按作者啊南提供的指令）

## 1. 修改文件

| 文件 | 修改内容 |
|---|---|
| `src/data/editorial.ts`（新增） | 编辑推荐顺序 `EDITORIAL_RANK` 和 20 条首页卡片导读 `CARD_BLURB`；版本日期为 2026-12-08 |
| `src/data/types.ts` | `Brand` 新增 `editorialRank`、`cardBlurb`；注明 `no` 只表示资料文件编号 |
| `src/data/brands/helpers.ts`、`index.ts` | 注入 `editorialRank` 与 `cardBlurb`，并按 `editorialRank` 排序；缺少排名或导读时构建报错 |
| `src/data/brands/flyv.ts` | 品牌名改为 `FLYV`，英文名改为 `FLYV`；旧称“飞V”“FlyV”保留为站内搜索别名 |
| 全站 18 个文件 | 正文中的“飞V”统一改为“FLYV”；来源文件名 `08_飞V.md` 不变 |
| `src/components/Top20Card.astro`（新增） | 首页 TOP 20 卡片 |
| `src/pages/index.astro` | 新的 Hero、统计栏、TOP 20 区块（全部 20 家）、title 与 description、CollectionPage 结构化数据；删除 `slice(0, 6)` |
| `src/lib/schema.ts` | 新增 `collectionPageLd`；修改 WebSite 的 description，去掉“使用经验分享” |
| `src/components/BrandCard.astro`、`airport-recommendation.astro`、`brands/[slug].astro`、`brands/index.astro` | 显示与排序改用 `editorialRank` |
| `faq.ts`、`methodology.astro`、`disclosure.astro`、`airport-recommendation.astro` | 推荐顺序的说明改为“作者指定（2026-12-08 版），与资料编号无关”；披露页注明“不是完全独立的客观性能排名” |
| `airport-recommendation`、`brands/index`、`pricing`、`ladder-guide`、`speed-tests` | 按关键词分配调整 title、description 与 H1 |
| `src/data/pages.ts` | 同步各页标题与关键词；实质修改的页面 lastmod 改为 2026-12-08 |
| `src/styles/global.css` | 改为指定字体栈；H2 字号改为 23–32px；标题行高 1.4；lede 字号 17px |
| `tests/brands.test.ts` | 新增测试：推荐顺序、FLYV/Firefly 命名、导读长度与第三人称（共 169 条，全部通过） |
| `eslint.config.js`（新增）、`package.json` | 引入 ESLint 10、typescript-eslint、eslint-plugin-astro；新增 `npm run lint` |
| `scripts/indexnow.mjs`、`scripts/brand-audit.ts` | 修正一处 lint 报错；审计标题改为显示推荐顺序与资料编号 |

## 2. 首页 SEO

- **title**：机场推荐与梯子推荐｜机场梯子排行榜及选购指南 - 一站式机场
- **description**：与指令原文一致，共 101 字。
- **H1**（全页唯一）：机场推荐与梯子推荐｜一站式机场梯子选购指南
- **Kicker 与金色副标题**：按指令原文。
- **正文三段**：第三人称；首页不出现年份。
- **按钮**
  - 主按钮“查看20家机场推荐”跳到 `#top20`。
  - 次按钮“阅读梯子选购指南”链接到 `/ladder-guide/`。
- **统计栏**：收录品牌 20、套餐条目 152、测速记录数、编辑整理“啊南”、资料更新日期。数字全部由数据计算。
- **结构化数据**：WebSite、Blog、Person、CollectionPage（内含 20 项 ItemList）。没有 Review、AggregateRating 或评分。
- **关键词分配**

| 页面 | 主关键词 |
|---|---|
| 首页 | 机场、梯子、机场梯子 |
| `/airport-recommendation/` | 机场推荐、机场排行榜 |
| `/brands/` | 机场品牌、机场大全 |
| `/pricing/` | 机场价格对比、性价比机场、便宜梯子 |
| `/ladder-guide/` | 梯子推荐、梯子使用指南 |
| `/speed-tests/` | 机场测速、机场线路研究 |

构建后检查已确认：各页 title、description 与 H1 唯一，每页只有一个 H1。

## 3. 20 家品牌顺序（编辑推荐，非性能排名）

1 灵动云 · 2 暮光加速 · 3 微风网络 · 4 飞猫云 · 5 大佬云 · 6 FLYV · 7 浪网 · 8 隐形人 · 9 梯子云 · 10 无忧连接 · 11 Firefly · 12 全球云 · 13 唯兔云 · 14 灵猫网络 · 15 闪跃 · 16 光速云 · 17 跨界云 · 18 Sogo云 · 19 U1S1（有一说一） · 20 星岛梦

单元测试锁定这一顺序：改动价格、节点或名称都不会改变排序。

## 4. 品牌数据核对

- 在构建产物 `dist/index.html` 中逐张核对 20 张卡片：
  - 推广链接与该品牌的 `affiliateUrl` 一致，并带 `rel="sponsored nofollow noopener"`；
  - 最低常规月付、最大月流量、研究资料链接、导读文字与数据文件一致。
  - 结果：0 张卡片有问题。
- 计算口径：
  - **最低常规月付**：周期套餐中最低一档，不含限时档。
  - **最低年付**：周期套餐中资料直接列出的最低年付价，并显示 ÷12 后的月均。
  - **最低每 GB**：不使用推算价，并注明对应的套餐与周期。
- 特殊情况：
  - **FLYV**：资料只给出折扣比例，年付显示为推算值并标注“（推算）”。
  - **光速云**：没有年付价，也没有测速记录，显示“暂无资料”。
  - **全球云、Sogo云、星岛梦**：没有测速记录，显示“暂无资料”。
  - **飞猫云**：官方资料 63 个节点，测速样本 19 个，卡片分开标注。
  - **适用条件说明**：飞猫云学生版、大佬云“初云·福利版”、唯兔云“节假日限时”档（未计入最低价）。

## 5. 响应式检查（浏览器实测）

| 宽度 | 列数 | 横向溢出 |
|---|---|---|
| 1440 | 4（4×5，每行 4 张，同一行卡片等高） | 无 |
| 1024 | 3 | 无 |
| 768 | 2 | 无 |
| 390 / 375 / 320 | 1 | 无 |

实测字号：

| 元素 | 1440px | 320px |
|---|---|---|
| H1 | 46px | 28px |
| H2 | 32px | 23px |
| 副标题 | 22px | — |
| 正文 | 16.5px | 15.5px |

- 数字使用 `tabular-nums`。
- 全部 20 张卡片都写在静态 HTML 中，没有分页、折叠、轮播或懒加载。

## 6. Bing 技术 SEO

- 以下项目未改动：
  - canonical 为 `https://yizhanshijc.blog/`
  - sitemap 与 robots
  - IndexNow 脚本
  - Bing 验证 meta（读取环境变量 `PUBLIC_BING_VERIFICATION`）
  - URL 结构
- 首页及以下 8 个页面的 sitemap lastmod 改为 2026-12-08：机场推荐、品牌库、价格、测速、梯子指南、方法、披露、FAQ。
- 上线后可以用 `npm run indexnow -- --changed-since 2026-12-08` 提交这些页面。需要真实的 `INDEXNOW_KEY`，本次没有提交。

## 7. 构建结果

- `npx eslint .`：0 个问题
- `vitest`：169 / 169 通过
- `astro check`：0 错误、0 警告、1 条提示
  - 提示来自 `tools.astro` 中原有的 `onsubmit="return false"`，属于误报，与本次修改无关。
- `astro build`：通过
- 构建后检查：50 个页面全部通过（内部链接、标题与描述唯一、H1、canonical、推广链接 rel、图片 alt、密钥扫描、sitemap 与 noindex 一致性）

## 8. 与指令不同的措辞（依据原有真实性规则）

- **Hero 第一段**：原文“实际使用体验分享”改为“使用体验资料整理”。作者目前没有提供个人使用记录，按“不得虚构作者使用经历”的规则调整。
- **“访问官网”按钮**：实际链接是推广链接，按钮旁标注“推广链接”，并带 `rel="sponsored nofollow noopener"`。
- **卡片“定位与适用人群”**：使用编辑撰写的导读（每条 101–118 字），不直接照搬品牌自述。每条都包含一项限制或注意事项。
- **“完整机场排行榜”**：在榜单说明和披露页都注明这是编辑推荐顺序，不是完全独立的客观性能排名。

## 9. 未解决

- 品牌 LOGO 未提供，继续使用文字标识。
- 本站未加载网络字体，直接使用系统字体栈，因此 `font-display: swap` 不适用，也不存在字体加载导致的文字闪烁。
- 品牌页的 `lastChecked` 没有因 FLYV 改名而更新，因为价格等资料没有重新核对。
- 网站尚未部署，因此没有线上 Bing 抓取、HTTP 头和 IndexNow 提交的实际结果。
- 没有做跨浏览器、真机和 Lighthouse 测试。
