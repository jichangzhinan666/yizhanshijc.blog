import type { BrandInput } from './helpers';
import { LAST_CHECKED } from './helpers';

const brand: BrandInput = {
  no: 17,
  slug: 'sogo',
  name: 'Sogo云',
  nameEn: 'SOGO Cloud',
  founded: '2026 年',
  overview:
    'Sogo云（SOGO Cloud）是 IEPL 专线 + 三网 BGP 优化的机场，提供 4 档周期套餐、¥98/年小包与 4 档不限时流量包，并写明支持主流软路由。需要注意两点：资料明确“不支持退款”，且基础版、顶配版的年付价高于两个半年付之和。',
  positioning: 'IEPL 专线机场，入门 ¥25 含 150 GB，另有 4 档不限时流量包',
  claimedAdvantage: 'IEPL 专线 + 三网 BGP 优化，全节点 1x 倍率，支持主流软路由',
  claimedAudience: ['多设备用户', '偶尔使用的人', '需要软路由的人'],
  affiliateUrl: 'https://wzjc.sogoyunaff.cc/#/?code=NVvbkIIM',
  regions: [
    { name: '香港', nodes: 20 },
    { name: '台湾', nodes: 5 },
    { name: '日本', nodes: 10 },
    { name: '新加坡', nodes: 10 },
    { name: '美国', nodes: 10 },
  ],
  nodeTotal: '55',
  nodeNote: '其他地区需联系客服增加',
  lineType: 'IEPL 专线 + 三网 BGP 优化',
  protocols: ['VLESS', 'Shadowsocks'],
  multiplier: '全节点 1x',
  plans: [
    { name: '基础版', kind: 'cycle', gb: 150, prices: { month: 25, quarter: 65, half: 120, year: 250 } },
    { name: '优选版', kind: 'cycle', gb: 350, prices: { month: 45, quarter: 125, half: 245, year: 485 } },
    { name: '强化版', kind: 'cycle', gb: 550, prices: { month: 80, quarter: 230, half: 450, year: 850 } },
    { name: '顶配版', kind: 'cycle', gb: 1100, prices: { month: 150, quarter: 440, half: 870, year: 1750 } },
    { name: '小包·年付版', kind: 'annualMini', gb: 60, prices: { year: 98 } },
    { name: '基础餐不限时版', kind: 'oneTime', gb: 120, prices: {}, oneTimePrice: 120 },
    { name: '优选餐不限时版', kind: 'oneTime', gb: 250, prices: {}, oneTimePrice: 220 },
    { name: '强化餐不限时版', kind: 'oneTime', gb: 500, prices: {}, oneTimePrice: 450 },
    { name: '至尊餐不限时版', kind: 'oneTime', gb: 1000, prices: {}, oneTimePrice: 850 },
  ],
  trafficRules: ['每 30 天刷新流量', '资料写明所有套餐不限速'],
  devices: '不限同时在线设备数',
  platforms: ['Windows', 'macOS', 'iOS', 'Android', '主流软路由'],
  clientMode: '官方客户端，账号登录即可连接（品牌概述称“只能使用自研官方客户端”）',
  subscriptionPolicy: '设备章节写：订阅链接不在用户中心直接显示，需联系客服获取（与品牌概述冲突，待核实）',
  streaming: ['Netflix', 'Disney+', 'HBO Max', 'Hulu', 'YouTube Premium'],
  ai: ['ChatGPT', 'Claude', 'Midjourney'],
  unlockChecks: [],
  coupon: { code: 'SOGO10000', discount: '8 折', rate: 0.8 },
  support: { channels: '工单', hours: '24 小时在线客服', refund: '不支持退款', trial: '无免费试用', payments: '支付宝、微信、USDT' },
  tests: [],
  editorial: {
    summary:
      'Sogo云的价格表有一个读者容易忽略的细节：基础版年付 ¥250，比两个半年付（¥240）还贵；顶配版同样如此（¥1750 对比 ¥1740）。也就是说，这两档在该品牌中半年付单价最低。加上“不支持退款”，更适合先短周期验证。',
    highlights: [
      '半年付单价最低：基础版半年付 ¥120（每月 ¥20）。',
      '4 档不限时流量包，1000 GB ¥850（¥0.85/GB）。',
      '支持主流软路由。',
    ],
    cautions: [
      '资料明确“不支持退款”。',
      '基础版、顶配版的年付价高于两个半年付之和（优选版、强化版年付更低）。',
      '品牌概述称“只能使用自研官方客户端”，设备章节又写可联系客服获取订阅链接，说法冲突。',
      '没有任何测速资料（待观察实测中）。',
    ],
    fitFor: ['需要软路由部署的读者', '偶尔使用、偏好不限时流量包的读者'],
    notFor: ['需要退款保障的读者', '必须使用第三方客户端的读者（需先确认）'],
  },
  faq: [
    { q: 'Sogo云年付划算吗？', a: '按资料价格，基础版年付 ¥250 高于两个半年付 ¥240，顶配版年付 ¥1750 高于两个半年付 ¥1740；优选版年付 ¥485 低于 ¥490，强化版年付 ¥850 低于 ¥900。是否买年付需逐档计算。' },
    { q: 'Sogo云能用 Clash 吗？', a: '资料存在冲突：品牌概述写“只能使用自研官方客户端”，设备章节写可联系客服获取订阅链接导入 Clash。请以客服答复为准。' },
    { q: 'Sogo云可以退款吗？', a: '资料明确写明“不支持退款”。' },
  ],
  fieldStatus: { plans: 'author', officialSite: 'unpublished', nodes: 'author', coupon: 'author', thirdPartyClient: 'pending', serviceStatus: 'pending', refund: 'author', streaming: 'author' },
  conflicts: ['品牌概述“只能使用自研官方客户端”与设备章节“可导入 Clash、联系客服获取订阅链接”冲突。', '基础版、顶配版年付价高于两个半年付之和。', '无测速数据。', '优惠码未写明适用范围。'],
  sourceFile: '17_Sogo云.md',
  lastChecked: LAST_CHECKED,
};

export default brand;
