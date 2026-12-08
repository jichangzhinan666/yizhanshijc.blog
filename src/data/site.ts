export const SITE = {
  name: '一站式机场',
  nameEn: 'OneStop Airport',
  url: 'https://yizhanshijc.blog',
  tagline: '一站了解机场，一次读懂梯子。',
  author: '啊南',
  authorSlug: 'anan',
  email: 'jichangzhinan666@gmail.com',
  lang: 'zh-CN',
  /** 网站首次发布日期（真实日期，不得伪造） */
  launchDate: '2026-12-07',
  /** 品牌资料整理日期 */
  dataDate: '2026-12-07',
  dataCollectedFrom: '2026-12-03',
};

export const NAV = [
  { href: '/airport-recommendation/', label: '机场推荐' },
  { href: '/brands/', label: '品牌资料库' },
  { href: '/pricing/', label: '价格比较' },
  { href: '/speed-tests/', label: '测速研究' },
  { href: '/ladder-guide/', label: '梯子指南' },
  { href: '/tools/', label: '决策工具' },
  { href: '/news/', label: '资讯' },
] as const;

export const FOOTER_LINKS = [
  {
    title: '研究栏目',
    links: [
      { href: '/airport-recommendation/', label: '机场推荐' },
      { href: '/brands/', label: '品牌资料库' },
      { href: '/pricing/', label: '套餐价格比较' },
      { href: '/compare/', label: '品牌比较中心' },
      { href: '/speed-tests/', label: '测速研究中心' },
      { href: '/research/', label: '消费研究中心' },
    ],
  },
  {
    title: '知识与工具',
    links: [
      { href: '/ladder-guide/', label: '梯子知识指南' },
      { href: '/guides/', label: '原创文章' },
      { href: '/tools/', label: '消费决策工具' },
      { href: '/faq/', label: '常见问题' },
      { href: '/news/', label: '资讯与更新' },
      { href: '/reviews/', label: '使用体验档案' },
    ],
  },
  {
    title: '关于本站',
    links: [
      { href: '/about/', label: '关于一站式机场' },
      { href: '/author/anan/', label: '作者啊南' },
      { href: '/methodology/', label: '推荐与测试方法' },
      { href: '/editorial-policy/', label: '编辑标准' },
      { href: '/disclosure/', label: '商业关系披露' },
      { href: '/corrections/', label: '纠错与更正记录' },
      { href: '/privacy/', label: '隐私政策' },
      { href: '/contact/', label: '联系方式' },
    ],
  },
] as const;
