import type { BrandInput } from './helpers';
import { LAST_CHECKED } from './helpers';

const brand: BrandInput = {
  no: 3,
  slug: 'breezenet',
  name: '微风网络',
  nameEn: 'Breezenet',
  slogan: '微风网络，让每一次连接都轻松自如。',
  overview:
    '微风网络（Breezenet）主打“每 GB 成本低”：入门乘风档 ¥25 含 200 GB，资料写明全 IPLC 专线、全节点住宅 IP、所有设备共享同一份流量。需要特别注意的是，资料明确写着“不支持退款”。',
  positioning: '低单价入门机场，每 GB 成本低，不限设备、所有设备共享流量',
  claimedAdvantage: '¥25 含 200 GB、¥55 含 500 GB、¥125 含 1.2 TB，结合 IPLC 专线',
  claimedAudience: ['海外流媒体用户', '家庭多设备用户', '大流量用户', '高性价比用户', 'AI 工具用户', '跨境办公人员', '学生及开发者', '低频使用用户'],
  affiliateUrl: 'https://edp01.breezenetaff.com/#/?code=x2GbcDWz',
  regions: [
    { name: '香港', nodes: 14 },
    { name: '日本', nodes: 14 },
    { name: '新加坡', nodes: 10 },
    { name: '美国', nodes: 10 },
    { name: '台湾', nodes: 5 },
  ],
  nodeTotal: '53',
  nodeNote: '日本 14 个含直连；品牌方测速样本为 50 个',
  lineType: '全 IPLC 专线',
  protocols: ['VLESS'],
  multiplier: '1x',
  plans: [
    { name: '乘风 Riding', kind: 'cycle', gb: 200, prices: { month: 25, quarter: 67, half: 127, year: 240 } },
    { name: '破风 Breaking', kind: 'cycle', gb: 500, prices: { month: 55, quarter: 148, half: 280, year: 528 } },
    { name: '御风 Mastery', kind: 'cycle', gb: 1200, prices: { month: 125, quarter: 337, half: 637, year: 998 } },
    { name: '清风 Breeze', kind: 'annualMini', gb: 60, prices: { year: 99 }, note: '从购买日起每月自动重置' },
    { name: '微风·不限时', kind: 'oneTime', gb: 100, prices: {}, oneTimePrice: 100 },
    { name: '信风·不限时', kind: 'oneTime', gb: 270, prices: {}, oneTimePrice: 200 },
    { name: '长风·不限时', kind: 'oneTime', gb: 570, prices: {}, oneTimePrice: 370 },
  ],
  trafficRules: ['周期套餐从购买日起按月重置，未用完不结转', '不限时流量永不过期，用完为止', '资料写明所有套餐不限速'],
  devices: '不限同时在线设备数，所有设备共用同一份流量',
  platforms: ['Windows 10+', 'macOS 10.15+', 'Android 5.0+', 'iOS 15+（通过 Nextin 登录）'],
  clientMode: '官方客户端，账号登录即可连接',
  subscriptionPolicy: '购买套餐后联系客服，即可开通第三方客户端使用',
  streaming: ['Netflix', 'Disney+', 'HBO Max', 'TikTok'],
  ai: ['ChatGPT', 'Claude', 'Gemini'],
  unlockChecks: [
    { datetime: '2026-07-19 18:29', source: '品牌方检测（MiaoKo，50 个节点）', text: 'YouTube 50/50、Netflix 50/50、Disney+ 50/50 解锁。资料另写全节点使用住宅 IP。' },
  ],
  coupon: { code: 'weifeng90', discount: '9 折', rate: 0.9, appliesTo: '乘风、破风、御风', excludes: '清风及三档不限时流量包' },
  support: { channels: '用户中心工单（在线客服是否开放以官网为准）', hours: '7×24 小时，夜间由 AI 客服值守', refund: '不支持退款', trial: '无免费试用', payments: '支付宝、微信、USDT' },
  tests: [
    {
      kind: 'vendor',
      id: 'breezenet-2026-07-19-miaoko',
      datetime: '2026-07-19 18:38',
      sortDate: '2026-07-19',
      tool: 'MiaoKo 测速机器人（32 线程）',
      line: '珠海联通 9 Gbps 测试线路',
      protocol: 'VLESS',
      nodes: 50,
      regions: [
        { region: '香港', nodes: 15, mbs: 539, mbps: 4309, tls: 108 },
        { region: '台湾', nodes: 5, mbs: 92, mbps: 734, tls: 176 },
        { region: '日本', nodes: 10, mbs: 157, mbps: 1257, tls: 137 },
        { region: '新加坡', nodes: 10, mbs: 287, mbps: 2299, tls: 87 },
        { region: '美国', nodes: 10, mbs: 13, mbps: 106, tls: 246 },
      ],
      anomalies: ['台湾 02 节点速度为 0', '日本 05 节点只有 8 KB/s'],
    },
  ],
  editorial: {
    summary:
      '如果只看资料中的“每 GB 单价”，微风网络属于本站收录品牌里较低的一组：御风年付 ¥998 / 每月 1200 GB，折合约 ¥0.069/GB（跨界云无界年付约 ¥0.058/GB 更低）。代价是资料写明“不支持退款”，测速也只有一次品牌方在 9 Gbps 测试线路上跑出的带宽上限数据。',
    highlights: [
      '御风年付 ¥998，相当于月付价的约 66.5%，是本站资料中折扣幅度最大的年付价。',
      '不限时流量包单价低：长风 570 GB ¥370，约 ¥0.65/GB。',
      '支付宝、微信、USDT 三种付款方式都直接可用。',
    ],
    cautions: [
      '资料明确“不支持退款”，长周期付款前务必先用月付确认体验。',
      '唯一测速是品牌方 2026-07-19 的 MiaoKo 数据，测试线路带宽远高于家庭宽带，不代表日常速度；美国节点速度中位数仅约 106 Mbps。',
      '“所有设备共用同一份流量”意味着家庭多设备会更快耗尽额度。',
    ],
    fitFor: ['每月用量大、对单价敏感的读者', '偏好不限时流量包、用量不固定的读者'],
    notFor: ['需要退款保障的读者', '主要依赖美国节点的读者'],
  },
  faq: [
    { q: '微风网络可以退款吗？', a: '资料明确写明“不支持退款”。因此建议先买乘风月付（¥25）测试，确认满意后再考虑季付或年付。' },
    { q: '微风网络的御风年付为什么这么便宜？', a: '资料列出御风 1200 GB/月的年付价为 ¥998，而月付为 ¥125，年付约为 12 个月月付价的 66.5%。这是资料中的标价，实际以结算页为准；本站未核实该价格是否为限时活动。' },
    { q: '微风网络的 iOS 怎么使用？', a: '资料写明 iOS 15 及以上通过 Nextin 登录，Windows、macOS、Android 使用官方客户端。' },
  ],
  fieldStatus: { plans: 'author', officialSite: 'unpublished', nodes: 'author', coupon: 'author', thirdPartyClient: 'pending', serviceStatus: 'pending', refund: 'author', streaming: 'author' },
  conflicts: ['节点总数 53 与品牌方测速样本 50 个不一致（测速时点不同）。', '资料未注明成立时间。', '客服渠道注明“在线客服是否开放以官网为准”。'],
  sourceFile: '03_微风网络.md',
  lastChecked: LAST_CHECKED,
};

export default brand;
