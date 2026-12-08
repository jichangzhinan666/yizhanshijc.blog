/**
 * 静态页面登记表：供 sitemap、搜索索引使用。
 * lastmod 为该页面内容最近一次实质修改的真实日期；修改页面内容时请同步更新。
 */
export interface PageEntry {
  path: string;
  title: string;
  desc: string;
  keywords: string;
  lastmod: string;
  noindex?: boolean;
}

export const PAGES: PageEntry[] = [
  { path: '/', title: '机场推荐与梯子推荐｜一站式机场梯子选购指南', desc: '机场梯子推荐 TOP 20、价格比较、测速记录与选购工具。', keywords: '机场 梯子 机场梯子 机场推荐 梯子推荐 首页', lastmod: '2026-12-08' },
  { path: '/airport-recommendation/', title: '机场推荐与机场排行榜', desc: '20 家机场品牌编辑推荐顺序、分人群建议与选择方法。', keywords: '机场推荐 机场排行榜 编辑推荐', lastmod: '2026-12-08' },
  { path: '/brands/', title: '机场品牌大全与研究资料库', desc: '20 家机场品牌的套餐、节点、客户端、退款与核实状态。', keywords: '机场品牌 机场大全 品牌资料库', lastmod: '2026-12-08' },
  { path: '/pricing/', title: '机场价格对比与性价比机场套餐比较', desc: '月付、季付、半年付、年付价格与每 GB 成本对比，寻找性价比机场与便宜梯子。', keywords: '机场价格对比 性价比机场 便宜梯子 套餐 年付 月付 每GB', lastmod: '2026-12-08' },
  { path: '/compare/', title: '机场品牌比较中心', desc: '选择 2–4 个品牌并排比较套餐与条款。', keywords: '比较 对比 品牌对比', lastmod: '2026-12-07' },
  { path: '/speed-tests/', title: '机场测速与线路研究中心', desc: '宽带延迟测试、站长手动测试与品牌方测速资料，以及线路类型研究。', keywords: '机场测速 机场线路研究 延迟 速度 晚高峰', lastmod: '2026-12-08' },
  { path: '/ladder-guide/', title: '梯子使用指南：梯子是什么、梯子推荐怎么看', desc: '机场、梯子、VPN 与代理的区别，梯子推荐怎么看，订阅与客户端基础。', keywords: '梯子推荐 梯子使用指南 VPN 代理 订阅 客户端 Clash', lastmod: '2026-12-08' },
  { path: '/tools/', title: '机场消费决策工具', desc: '流量估算、价格计算、周期对比、预算匹配与风险检查。', keywords: '工具 计算器 流量估算 预算', lastmod: '2026-12-07' },
  { path: '/research/', title: '机场消费研究中心', desc: '基于 20 家资料的价格结构、退款条款与资料冲突统计。', keywords: '研究 统计 退款 价格结构', lastmod: '2026-12-07' },
  { path: '/guides/', title: '原创文章', desc: '选购指南、消费研究、知识科普与风险提示文章。', keywords: '文章 指南 教程', lastmod: '2026-12-07' },
  { path: '/news/', title: '资讯与更新', desc: '品牌资料收录、服务公告、测试更新与资料更正。', keywords: '资讯 公告 更新 新闻', lastmod: '2026-12-07' },
  { path: '/faq/', title: '常见问题', desc: '关于机场、梯子、价格、退款与本站方法的 20 个问题。', keywords: 'FAQ 常见问题 问答', lastmod: '2026-12-08' },
  { path: '/reviews/', title: '使用体验档案', desc: '作者实际使用记录（等待作者提供）。', keywords: '体验 使用记录', lastmod: '2026-12-07', noindex: true },
  { path: '/about/', title: '关于一站式机场', desc: '本站做什么、不做什么，以及资料来源。', keywords: '关于 本站', lastmod: '2026-12-07' },
  { path: '/author/anan/', title: '作者啊南', desc: '作者介绍、负责范围与联系方式。', keywords: '作者 啊南', lastmod: '2026-12-07' },
  { path: '/methodology/', title: '推荐与测试方法', desc: '资料核实状态、推荐方法与测速资料分类。', keywords: '方法 核实 测试方法', lastmod: '2026-12-08' },
  { path: '/editorial-policy/', title: '内容编辑标准', desc: '真实性、来源、日期与 AI 辅助写作规则。', keywords: '编辑标准 政策', lastmod: '2026-12-07' },
  { path: '/disclosure/', title: '推广及商业关系披露', desc: '推广链接标识方式与商业关系说明。', keywords: '披露 推广 返利', lastmod: '2026-12-08' },
  { path: '/corrections/', title: '资料纠错与更正记录', desc: '提交纠错的方式与公开更正记录。', keywords: '纠错 更正', lastmod: '2026-12-07' },
  { path: '/privacy/', title: '隐私政策', desc: '本站不追踪、不收集表单数据。', keywords: '隐私', lastmod: '2026-12-07' },
  { path: '/contact/', title: '联系方式', desc: '邮箱与可提交的资料类型。', keywords: '联系 邮箱', lastmod: '2026-12-07' },
];
