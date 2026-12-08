import type { BrandInput } from './helpers';
import { LAST_CHECKED } from './helpers';

const brand: BrandInput = {
  no: 15,
  slug: 'kuajie',
  name: '跨界云',
  aliases: ['跨界'],
  founded: '2023 年',
  overview:
    '跨界云成立于 2023 年，是本站资料中运营时间较长的品牌之一。顶档无界每月 1800 GB 仅 ¥130/月、年付 ¥1248，折合约 ¥0.058/GB，是本站收录周期套餐中的最低单价。客服仅上班时间可咨询。',
  positioning: '大流量 IPLC 专线机场，顶档每月 1800 GB 月付 ¥130，入门 ¥20 含 120 GB',
  claimedAdvantage: '每 GB 单价低，所有节点 1x 倍率、不限设备、不限速',
  claimedAudience: ['流量用得多的人', '多设备用户', '想先小额试用的人'],
  affiliateUrl: 'https://vip02.kuajieaff.com/#/?code=RRYaGiux',
  regions: [
    { name: '香港', nodes: 15 },
    { name: '台湾', nodes: 5 },
    { name: '日本', nodes: 10 },
    { name: '新加坡', nodes: 10 },
    { name: '美国', nodes: 10 },
  ],
  nodeTotal: '50',
  nodeNote: '2026-07-19 测速图统计',
  lineType: 'IPLC 专线',
  protocols: ['VLESS', 'Trojan', 'Shadowsocks'],
  multiplier: '所有节点 1x',
  plans: [
    { name: '轻云 Lite', kind: 'cycle', gb: 120, prices: { month: 20, quarter: 54, year: 192 } },
    { name: '跃云 Leap', kind: 'cycle', gb: 330, prices: { month: 40, year: 384 }, note: '没有季付' },
    { name: '凌云 Soar', kind: 'cycle', gb: 830, prices: { month: 90, year: 864 }, note: '没有季付' },
    { name: '无界 Infinity', kind: 'cycle', gb: 1800, prices: { month: 130, year: 1248 }, note: '没有季付' },
    { name: '跨界年付版', kind: 'annualMini', gb: 60, prices: { year: 96 } },
  ],
  longCycleNote: '没有半年付；跃云、凌云、无界没有季付',
  trafficRules: ['周期套餐从购买日起按月重置，未用完不结转', '资料写明所有套餐不限速'],
  devices: '不限登录设备数',
  platforms: ['Windows 10+', 'macOS 10.15+', 'iOS 12.0+', 'Android 5.0+'],
  clientMode: '官方客户端，账号登录即可连接',
  subscriptionPolicy: '订阅链接不在用户中心直接显示，需联系客服获取',
  streaming: ['Netflix', 'Hulu', 'HBO', 'Disney+', 'DAZN'],
  ai: ['ChatGPT', 'Gemini', 'Claude'],
  unlockChecks: [
    { datetime: '2026-07-19 16:07', source: '品牌方检测（MiaoKo，50 个节点）', text: 'YouTube 50/50、Netflix 50/50、Disney+ 50/50 解锁。' },
  ],
  coupon: { code: 'kuajie', discount: '8 折', rate: 0.8, appliesTo: '全部周期套餐', limits: '新用户专享' },
  support: { channels: '在线客服', hours: '上班时间可咨询', refund: '可通过工单申请，以客服答复为准', trial: '无免费试用', payments: '支付宝、微信' },
  tests: [
    {
      kind: 'vendor',
      id: 'kuajie-2026-07-19-miaoko',
      datetime: '2026-07-19 16:18',
      sortDate: '2026-07-19',
      tool: 'MiaoKo 测速机器人（32 线程）',
      line: '珠海联通 9 Gbps 测试线路',
      protocol: 'VLESS',
      nodes: 50,
      regions: [
        { region: '香港', nodes: 15, mbs: 514, mbps: 4116, tls: 107 },
        { region: '台湾', nodes: 5, mbs: 68, mbps: 544, tls: 173 },
        { region: '日本', nodes: 10, mbs: 137, mbps: 1099, tls: 137 },
        { region: '新加坡', nodes: 10, mbs: 205, mbps: 1641, tls: 93 },
        { region: '美国', nodes: 10, mbs: 12, mbps: 96, tls: 245 },
      ],
      anomalies: ['台湾 TWN03 节点速度为 0'],
    },
  ],
  editorial: {
    summary:
      '跨界云是“大流量 + 低单价”的典型：凌云 830 GB ¥90/月、无界 1800 GB ¥130/月，月付状态下就比多数品牌的年付单价更低。不过它的档位跨度大（330 GB 之后直接跳到 830 GB），且客服只在上班时间在线。',
    highlights: [
      '无界 1800 GB 年付 ¥1248，约 ¥0.058/GB，是本站周期套餐最低单价。',
      '2023 年成立，在本站资料中运营时间较长（另一家同为 2023 年的是 U1S1）。',
      '协议支持 VLESS、Trojan、Shadowsocks。',
    ],
    cautions: [
      '客服仅上班时间可咨询，夜间问题可能无法及时处理。',
      '大流量档没有季付和半年付，只能月付或年付。',
      '没有不限时流量包与独享线路。',
      '测速为 2026-07-19 品牌方数据，美国节点速度中位数约 96 Mbps。',
    ],
    fitFor: ['每月 800 GB 以上的大流量用户', '家庭多设备共享的读者'],
    notFor: ['需要夜间客服支持的读者', '用量在 400–800 GB 之间、档位不匹配的读者'],
  },
  faq: [
    { q: '跨界云的大流量套餐多少钱一 GB？', a: '按资料价格计算，无界 1800 GB 月付 ¥130 约 ¥0.072/GB；年付 ¥1248 折合每月 ¥104，约 ¥0.058/GB。实付以结算页为准。' },
    { q: '跨界云客服什么时候在线？', a: '资料写明“上班时间可咨询”，未说明具体时段；退款可通过工单申请。' },
    { q: '跨界云有季付吗？', a: '只有轻云 Lite 有季付（¥54）；跃云、凌云、无界只有月付和年付，所有档位都没有半年付。' },
  ],
  fieldStatus: { plans: 'author', officialSite: 'unpublished', nodes: 'author', coupon: 'author', thirdPartyClient: 'pending', serviceStatus: 'pending', refund: 'author', streaming: 'author' },
  conflicts: [],
  sourceFile: '15_跨界.md',
  lastChecked: LAST_CHECKED,
};

export default brand;
