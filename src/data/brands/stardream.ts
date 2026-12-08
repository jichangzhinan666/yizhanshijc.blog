import type { BrandInput } from './helpers';
import { LAST_CHECKED } from './helpers';

const brand: BrandInput = {
  no: 18,
  slug: 'stardream',
  name: '星岛梦',
  nameEn: 'StarDream',
  founded: '2025 年 10 月',
  overview:
    '星岛梦（StarDream）2025 年 10 月开始运营，IEPL / IPLC 专线，套餐形式丰富：4 档周期套餐、¥96/年小包、3 档永久不限时流量包与定制套餐。它的 1TB 不限时包 ¥600（¥0.6/GB）是本站资料中最便宜的大容量不限时流量。',
  positioning: '套餐形式丰富的 IEPL / IPLC 专线机场，入门 ¥25 含 150 GB',
  claimedAdvantage: '全节点 1x、晚高峰不降速，有永久不限时流量包，两年付 7 折、三年付 6 折',
  claimedAudience: ['学生', '多设备家庭或小团队', '需要多地区出口的人', '偶尔使用的人'],
  affiliateUrl: 'https://vip05.xdmaffvip.com/#/?code=hwCvKvoe',
  regions: [
    { name: '香港', nodes: 20 },
    { name: '台湾', nodes: 5 },
    { name: '日本', nodes: 10 },
    { name: '新加坡', nodes: 10 },
    { name: '美国', nodes: 10 },
  ],
  nodeTotal: '50+',
  nodeNote: '分地区合计 55 个',
  lineType: 'IEPL / IPLC 专线',
  protocols: ['Shadowsocks'],
  multiplier: '全节点 1x',
  plans: [
    { name: '超量150G', kind: 'cycle', gb: 150, prices: { month: 25, quarter: 75, half: 135, year: 240 } },
    { name: '进阶300G', kind: 'cycle', gb: 300, prices: { month: 50, quarter: 145, half: 270, year: 480 } },
    { name: '闪光500G', kind: 'cycle', gb: 500, prices: { month: 70, quarter: 195, half: 385, year: 699 } },
    { name: '旗舰1T版', kind: 'cycle', gb: 1000, prices: { month: 130, quarter: 370, half: 699, year: 1249 } },
    { name: '贴心小包（全 IPLC）', kind: 'annualMini', gb: 60, prices: { year: 96 } },
    { name: '永久不限时 100', kind: 'oneTime', gb: 100, prices: {}, oneTimePrice: 100 },
    { name: '永久不限时 300', kind: 'oneTime', gb: 300, prices: {}, oneTimePrice: 300 },
    { name: '永久不限时 1TB', kind: 'oneTime', gb: 1000, prices: {}, oneTimePrice: 600, note: '续费 9 折' },
    { name: '定制套餐', kind: 'dedicated', gb: 500, prices: { month: 680 }, note: '细节以客服报价为准' },
  ],
  longCycleNote: '两年付 7 折、三年付 6 折，长期有效（价格未逐项列出）',
  trafficRules: ['每 30 天自动刷新流量', '资料称晚高峰不降速，单节点峰值至 2.5 Gbps（品牌说明）'],
  devices: '不限设备，电脑、手机、路由器可同时在线',
  platforms: ['Windows', 'macOS', 'iOS', 'Android'],
  clientMode: '官方客户端，账号登录即可连接',
  subscriptionPolicy: '购买套餐后联系客服，即可开通第三方客户端使用',
  streaming: ['Netflix', 'Disney+', 'HBO Max', 'YouTube', 'Spotify', 'Hulu', 'TikTok'],
  ai: ['ChatGPT', 'Copilot', 'Gemini'],
  unlockChecks: [],
  coupon: { code: 'nmw888', discount: '9 折', rate: 0.9, excludes: '贴心小包', limits: '新用户专享' },
  support: { channels: '在线客服、工单', hours: '全天在线', refund: '按订单及套餐条款执行，无固定无理由退款承诺', payments: '支付宝、微信、USDT' },
  tests: [],
  editorial: {
    summary:
      '星岛梦的亮点在不限时流量包：1TB ¥600、续费 9 折，适合用量波动大、不想每月被重置的读者。周期套餐方面，季付没有折扣（超量150G 季付 ¥75 = 月付 ×3），半年付才开始优惠。目前资料中没有测速数据。',
    highlights: [
      '永久不限时 1TB ¥600（¥0.6/GB），本站资料中最低的不限时流量单价。',
      '半年付 9 折起，旗舰 1T 半年付 ¥699。',
      '资料写明路由器可同时在线。',
    ],
    cautions: [
      '季付无折扣，与多数品牌季付 95 折不同。',
      '闪光500G 年付 ¥699 约为月付 ×12 的 83%，与其他档 8 折不一致。',
      '没有任何测速数据（待观察实测中）。',
      '退款“无固定无理由退款承诺”。',
    ],
    fitFor: ['用量不固定、偏好不过期流量的读者', '多设备家庭或小团队'],
    notFor: ['需要测速证据的读者', '想用季付过渡的读者'],
  },
  faq: [
    { q: '星岛梦的不限时流量包会过期吗？', a: '资料写明永久不限时流量包“流量不过期，用完为止”；1TB 包 ¥600，续费 9 折。' },
    { q: '星岛梦季付有优惠吗？', a: '按资料价格，季付等于月付 ×3，没有折扣；半年付约 9 折，年付约 8 折（闪光500G 约 83%）。' },
    { q: '星岛梦什么时候开始运营？', a: '资料写明 2025 年 10 月开始运营。' },
  ],
  fieldStatus: { plans: 'author', officialSite: 'unpublished', nodes: 'author', coupon: 'author', thirdPartyClient: 'pending', serviceStatus: 'pending', refund: 'author', streaming: 'author' },
  conflicts: ['季付价格等于月付 ×3，无折扣。', '闪光500G 年付 ¥699 约 83 折，与其他档位 8 折不一致。', '无测速数据。'],
  sourceFile: '18_星岛梦.md',
  lastChecked: LAST_CHECKED,
};

export default brand;
