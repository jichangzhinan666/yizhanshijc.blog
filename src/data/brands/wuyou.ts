import type { BrandInput } from './helpers';
import { LAST_CHECKED } from './helpers';

const brand: BrandInput = {
  no: 10,
  slug: 'wuyou',
  name: '无忧连接',
  aliases: ['无忧'],
  founded: '2026 年',
  overview:
    '无忧连接是低门槛入门机场：舒心链接 ¥19/月含 100 GB，MINI 链接 ¥79/年（每月 40 GB）是本站资料中价格最低的年付小包。它是少数同时支持 VLESS、Trojan、Hysteria2 三种协议的品牌，并把 TikTok 跨区直连与直播作为主打场景。',
  positioning: '低门槛入门机场，月付 ¥19 起，年付 MINI ¥79，主打跨境电商与 TikTok',
  claimedAdvantage: '门槛低、全线 1x 倍率、不限设备，支持 TikTok 跨区直连与直播',
  claimedAudience: ['预算有限想先试一个月的人', '跨境电商与 TikTok 用户', '需要备用机场的人'],
  affiliateUrl: 'https://wep01.worryfreeaff.com/#/?code=PQKobbDW',
  regions: [
    { name: '香港', nodes: 15 },
    { name: '台湾', nodes: 5 },
    { name: '日本', nodes: 10 },
    { name: '新加坡', nodes: 10 },
    { name: '美国', nodes: 10 },
  ],
  nodeTotal: '50',
  nodeNote: '2026-07-18 测速图统计',
  lineType: 'IPLC 专线',
  protocols: ['VLESS', 'Trojan', 'Hysteria2'],
  multiplier: '全线 1x',
  plans: [
    { name: '舒心链接', kind: 'cycle', gb: 100, prices: { month: 19, quarter: 51, year: 182 } },
    { name: '省心链接', kind: 'cycle', gb: 200, prices: { month: 33, quarter: 89, year: 316 } },
    { name: '随心链接', kind: 'cycle', gb: 500, prices: { month: 77, quarter: 207, year: 739 } },
    { name: '忘忧链接', kind: 'cycle', gb: 1000, prices: { month: 117, quarter: 315, year: 1123 } },
    { name: 'MINI 链接', kind: 'annualMini', gb: 40, prices: { year: 79 } },
    { name: '100G 永久不限时', kind: 'oneTime', gb: 100, prices: {}, oneTimePrice: 108 },
    { name: '300G 永久不限时', kind: 'oneTime', gb: 300, prices: {}, oneTimePrice: 298 },
  ],
  longCycleNote: '没有半年付',
  trafficRules: ['周期套餐流量每月重置，未用完不结转', '资料写明所有套餐不限速'],
  devices: '不限同时在线设备数',
  platforms: ['Windows', 'macOS', 'iOS', 'Android'],
  clientMode: '官方客户端，账号登录即可连接',
  subscriptionPolicy: '购买套餐后联系客服，即可开通第三方客户端使用',
  streaming: ['Netflix', 'Disney+', 'YouTube', 'TikTok'],
  ai: ['ChatGPT', 'Gemini'],
  unlockChecks: [
    { datetime: '2026-07-18 21:47', source: '品牌方检测（MiaoKo，50 个节点）', text: 'YouTube 49/50、Netflix 50/50、Disney+ 50/50 解锁；香港 HKG-01 节点 YouTube 结果为“送中(CN)”，即被识别为中国大陆地区。' },
  ],
  coupon: { code: 'wuyou666', discount: '8 折', rate: 0.8, excludes: 'MINI 链接' },
  support: { channels: '在线客服', hours: '7×24 小时，夜间由 AI 客服值守', refund: '依实际订单条件处理，以客服答复为准', trial: '无免费试用，可购买常规月付套餐体验', payments: '支付宝、微信、USDT' },
  tests: [
    {
      kind: 'vendor',
      id: 'wuyou-2026-07-18-miaoko',
      datetime: '2026-07-18 21:40',
      sortDate: '2026-07-18',
      tool: 'MiaoKo 测速机器人（32 线程）',
      line: '珠海联通 9 Gbps 测试线路',
      protocol: 'VLESS',
      nodes: 50,
      regions: [
        { region: '香港', nodes: 15, mbs: 540, mbps: 4320, tls: 105 },
        { region: '台湾', nodes: 5, mbs: 80, mbps: 642, tls: 181 },
        { region: '日本', nodes: 10, mbs: 94, mbps: 748, tls: 139 },
        { region: '新加坡', nodes: 10, mbs: 192, mbps: 1540, tls: 128 },
        { region: '美国', nodes: 10, mbs: 13, mbps: 104, tls: 245 },
      ],
      anomalies: ['新加坡 SIN-02 节点平均速度只有 17.59 KB/s'],
    },
  ],
  editorial: {
    summary:
      '无忧连接的价值在“低门槛”：¥19/月或 ¥79/年即可开始，适合作为第一次尝试或备用连接。它的品牌方测速在 21:40（晚间）进行，香港速度中位数很高，但美国仅约 104 Mbps；解锁检测里有 1 个香港节点被 YouTube 识别为中国大陆，这类细节对 TikTok、YouTube 用户很重要。',
    highlights: [
      'MINI 链接 ¥79/年（40 GB/月），折合每月约 ¥6.6，是本站资料中最低价的年付小包。',
      '协议支持 VLESS、Trojan、Hysteria2，选择较多。',
      '品牌方晚间（21:40）测速，香港 15 个节点速度中位数约 4,320 Mbps（测试线路上限）。',
    ],
    cautions: [
      '没有半年付。',
      'HKG-01 节点曾被 YouTube 识别为中国大陆（送中），依赖地区识别的用户需挑选节点。',
      '测速与解锁检测均为 2026-07 的品牌方数据，时效较旧。',
      'TikTok 跨区直连为品牌说明，本站未核实。',
    ],
    fitFor: ['第一次购买、想用最低成本试用的读者', '需要一个便宜备用连接的读者'],
    notFor: ['需要较新测速数据才下单的读者', '想用优惠码买 MINI 链接的读者'],
  },
  faq: [
    { q: '无忧连接最便宜的方案是什么？', a: '资料中 MINI 链接 ¥79/年（每月 40 GB）；周期套餐舒心链接 ¥19/月（100 GB）。优惠码 wuyou666（8 折）不适用于 MINI 链接。' },
    { q: '无忧连接支持 Hysteria2 吗？', a: '资料列出的协议为 VLESS、Trojan、Hysteria2。具体哪些节点使用哪种协议，资料未说明。' },
    { q: '什么是“送中”？', a: '指节点 IP 被 YouTube 等服务识别为中国大陆地区，可能导致部分功能或内容不可用。资料中无忧连接的 HKG-01 节点在 2026-07-18 检测中出现这一情况。' },
  ],
  fieldStatus: { plans: 'author', officialSite: 'unpublished', nodes: 'author', coupon: 'author', thirdPartyClient: 'pending', serviceStatus: 'pending', refund: 'author', streaming: 'author' },
  conflicts: ['测速与解锁检测均为 2026-07-18 品牌方数据，距今已超过 4 个月。'],
  sourceFile: '10_无忧.md',
  lastChecked: LAST_CHECKED,
};

export default brand;
