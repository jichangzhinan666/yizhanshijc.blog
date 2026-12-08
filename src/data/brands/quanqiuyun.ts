import type { BrandInput } from './helpers';
import { LAST_CHECKED } from './helpers';

const brand: BrandInput = {
  no: 14,
  slug: 'quanqiuyun',
  name: '全球云',
  founded: '2026 年',
  overview:
    '全球云是大流量机场，线路为 BGP 智能优化 + 专线出口（轻量版为全 IPLC），长周期折扣梯度在本站资料中最深：季付 9 折一直到三年付 6 折。目前资料中没有任何测速或解锁检测数据，标注为“待观察实测中”。',
  positioning: '大流量机场，入门月付 ¥20 含 120 GB，顶档每月 1500 GB',
  claimedAdvantage: '全节点 1x、不限速、不限设备，长周期最低三年付 6 折，可选独享私人专线',
  claimedAudience: ['流量需求大的人', '需要独享 IP 的人', '多设备用户'],
  affiliateUrl: 'https://n3oplhjnm.quanqiugttt1.club/#/?code=DY5IJGU0',
  regions: [
    { name: '香港', nodes: 20 },
    { name: '台湾', nodes: 10 },
    { name: '日本', nodes: 10 },
    { name: '新加坡', nodes: 10 },
    { name: '美国', nodes: 10 },
  ],
  nodeTotal: '60',
  nodeNote: '其他地区需联系客服增加',
  lineType: 'BGP 智能优化 + 专线出口；轻量版为 IPLC 专线',
  protocols: ['VLESS', 'Shadowsocks'],
  multiplier: '全节点 1x',
  plans: [
    { name: '入门方案', kind: 'cycle', gb: 120, prices: { month: 20, quarter: 54, half: 102, year: 192 } },
    { name: '进阶方案', kind: 'cycle', gb: 300, prices: { month: 40, quarter: 108, half: 204, year: 384 } },
    { name: '高端方案', kind: 'cycle', gb: 700, prices: { month: 100, quarter: 270, half: 510, year: 960 } },
    { name: '商业方案', kind: 'cycle', gb: 1500, prices: { month: 180, quarter: 486, half: 918, year: 1728 } },
    { name: '轻量版（全 IPLC）', kind: 'annualMini', gb: 59, prices: { year: 99 } },
    { name: '不限时轻量包', kind: 'oneTime', gb: 100, prices: {}, oneTimePrice: 100 },
    { name: '不限时标准包', kind: 'oneTime', gb: 400, prices: {}, oneTimePrice: 360 },
    { name: '不限时大容量包', kind: 'oneTime', gb: 800, prices: {}, oneTimePrice: 700 },
    { name: '独享私人专线节点', kind: 'dedicated', gb: 500, prices: { month: 680 }, note: '独立带宽、独立公网 IP，约 2–3 个工作日交付' },
  ],
  longCycleNote: '季付 9 折、半年付 85 折、年付 8 折、两年付 7 折、三年付 6 折（两年/三年价格未逐项列出）',
  trafficRules: ['周期套餐按月重置（自然月 1 日或购买日，以账户显示为准），未用完不结转', '资料写明所有套餐不限速'],
  devices: '不限同时在线设备数',
  platforms: ['Windows', 'macOS', 'iOS', 'Android', '路由器'],
  clientMode: '官方客户端，账号登录即可连接',
  subscriptionPolicy: '订阅链接不在用户中心直接显示，需联系客服获取',
  streaming: ['Netflix', 'Hulu', 'HBO', 'Disney+', 'DAZN'],
  ai: ['ChatGPT', 'Claude'],
  unlockChecks: [],
  coupon: { code: 'qq88', discount: '8 折', rate: 0.8, excludes: '独享私人专线节点', limits: '新用户专享' },
  support: { channels: '工单、Telegram', hours: '7×24 小时', refund: '以客服答复为准', trial: '需联系客服询问', payments: '支付宝、微信、USDT' },
  tests: [],
  editorial: {
    summary:
      '全球云的价格表与 U1S1 几乎逐项相同（120/300/700/1500 GB 对应 ¥20/40/100/180，季付 9 折、半年 85 折、年付 8 折）。区别在于全球云有不限时流量包、独享专线和两年/三年付。它目前没有任何测速资料，本站只能做价格层面的比较。',
    highlights: [
      '长周期折扣最深：年付 8 折、三年付 6 折。',
      '不限时大容量包 800 GB ¥700（约 ¥0.875/GB）。',
      '资料列出路由器支持。',
    ],
    cautions: [
      '没有任何测速、解锁检测或连通性记录。',
      '流量重置日为“自然月 1 日或购买日”，以账户显示为准，不够明确。',
      '退款“以客服答复为准”，无明确条款。',
    ],
    fitFor: ['看重长周期折扣、并能接受先月付验证的读者', '需要路由器使用的家庭用户'],
    notFor: ['需要测速证据才决定的读者'],
  },
  faq: [
    { q: '全球云有测速数据吗？', a: '截至 2026-12-07，资料中全球云的测速栏为“待观察实测中”，本站没有它的任何测速或解锁检测记录。' },
    { q: '全球云和 U1S1 价格一样吗？', a: '四档周期套餐的流量和月付、季付、半年付、年付价格完全相同。全球云另有不限时流量包、独享专线，以及两年 7 折、三年 6 折；U1S1 另有欧洲节点与 ¥600/月的按需定制包。' },
    { q: '全球云支持路由器吗？', a: '资料列出的支持系统包括 Windows、macOS、iOS、Android 与路由器，具体型号与固件建议向客服确认。' },
  ],
  fieldStatus: { plans: 'author', officialSite: 'unpublished', nodes: 'author', coupon: 'author', thirdPartyClient: 'pending', serviceStatus: 'pending', refund: 'unpublished', streaming: 'author' },
  conflicts: ['无测速数据。', '流量重置口径“自然月 1 日或购买日”未确定。'],
  sourceFile: '14_全球云.md',
  lastChecked: LAST_CHECKED,
};

export default brand;
