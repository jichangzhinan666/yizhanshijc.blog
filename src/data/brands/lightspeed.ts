import type { BrandInput } from './helpers';
import { LAST_CHECKED } from './helpers';

const brand: BrandInput = {
  no: 19,
  slug: 'lightspeed',
  name: '光速云',
  nameEn: 'LightSpeed',
  founded: '2020 年',
  overview:
    '光速云（LightSpeed）资料写明成立于 2020 年，是本站收录品牌中最早成立的一家。它只公布了月付价格（极速版 ¥23 / 138 GB 起），另有美国原生家宽 IP 定制套餐。目前资料中没有测速数据。',
  positioning: '专线机场，月付套餐 IEPL、轻量版 IPLC，有美国原生家宽 IP 定制',
  claimedAdvantage: '有美国原生家宽 IP 定制，不限设备、不限速，单节点最高 2.5 Gbps（品牌说明）',
  claimedAudience: ['看重每 GB 单价的人', '需要多出口地区的人', '需要固定 IP 的人'],
  affiliateUrl: 'https://eszqd.guangzssytt.cyou/#/?code=nnRRD56A',
  regions: [
    { name: '香港', nodes: 20 },
    { name: '台湾', nodes: 5 },
    { name: '日本', nodes: 10 },
    { name: '新加坡', nodes: 10 },
    { name: '美国', nodes: 10 },
  ],
  nodeTotal: '50+',
  nodeNote: '分地区合计 55 个',
  lineType: '月付套餐 IEPL 专线；轻量版 IPLC 专线',
  protocols: ['VLESS', 'Shadowsocks'],
  multiplier: '资料未列出',
  plans: [
    { name: '极速版', kind: 'cycle', gb: 138, prices: { month: 23 } },
    { name: '流光版', kind: 'cycle', gb: 220, prices: { month: 34 } },
    { name: '量子版', kind: 'cycle', gb: 450, prices: { month: 68 } },
    { name: '无界版', kind: 'cycle', gb: 900, prices: { month: 130 } },
    { name: '轻量版', kind: 'annualMini', gb: 59, prices: { year: 99 } },
    { name: '不限时套餐', kind: 'oneTime', gb: 1000, prices: {}, oneTimePrice: 680 },
    { name: '定制套餐（美国原生家宽 IP）', kind: 'dedicated', gb: 500, prices: { month: 680 }, note: '全 IPLC 专线接入' },
  ],
  longCycleNote: '资料只列出月付价格，长周期价格未公布',
  trafficRules: ['每 30 天自动刷新流量', '资料写明所有套餐不限速', '单节点最高 2.5 Gbps（品牌说明）'],
  devices: '不限设备，多端同时在线',
  platforms: ['Windows', 'macOS', 'iOS', 'Android', 'Linux'],
  clientMode: '官方客户端，账号登录即可连接',
  subscriptionPolicy: '购买套餐后联系客服，即可开通第三方客户端使用',
  streaming: ['YouTube', 'Netflix', 'Disney+', 'Hulu', 'HBO', 'TikTok'],
  ai: ['ChatGPT', 'Gemini'],
  unlockChecks: [],
  coupon: { code: 'AMM', discount: '8 折', rate: 0.8, excludes: '年付', limits: '新用户专享' },
  support: { channels: '工单、Telegram', hours: '7×24 小时运维支持', refund: '特殊商品不支持退款', trial: '无免费试用', payments: '支付宝、微信、USDT' },
  tests: [],
  editorial: {
    summary:
      '光速云的差异化在于“美国原生家宽 IP”定制套餐（¥680/月，500 GB），面向需要固定美国住宅 IP 的跨境业务。常规套餐只有月付价，无法与其他品牌比较长周期成本；资料也未提供测速。',
    highlights: [
      '成立于 2020 年，是本站资料中运营时间最长的品牌。',
      '提供美国原生家宽 IP 定制（品牌说明）。',
      '不限时套餐 1000 GB ¥680；支持 Linux。',
    ],
    cautions: [
      '只公布月付价，长周期价格与折扣未知。',
      '“特殊商品不支持退款”，哪些属于特殊商品未说明。',
      '没有测速数据（待观察实测中）；资料未列出倍率。',
      '优惠码 AMM 不适用年付。',
    ],
    fitFor: ['需要固定美国住宅 IP 的跨境业务', '只打算按月付费的读者'],
    notFor: ['想通过长周期锁定低价的读者', '需要测速证据的读者'],
  },
  faq: [
    { q: '光速云有年付套餐吗？', a: '资料只列出常规套餐的月付价，另有轻量版 ¥99/年（每月 59 GB）。长周期价格未公布，请以官网为准。' },
    { q: '光速云的美国原生家宽 IP 是什么？', a: '资料写明定制套餐提供美国原生家宽 IP、全 IPLC 专线接入，500 GB/月、¥680/月。本站未对 IP 属性做独立检测。' },
    { q: '光速云哪些商品不退款？', a: '资料只写“特殊商品不支持退款”，未说明具体范围，购买前应向客服确认。' },
  ],
  fieldStatus: { plans: 'pending', officialSite: 'unpublished', nodes: 'author', coupon: 'author', thirdPartyClient: 'pending', serviceStatus: 'pending', refund: 'author', streaming: 'author' },
  conflicts: ['只列出月付价格，长周期价格缺失。', '“特殊商品”范围未定义。', '无测速数据；倍率未列出。'],
  sourceFile: '19_光速云.md',
  lastChecked: LAST_CHECKED,
};

export default brand;
