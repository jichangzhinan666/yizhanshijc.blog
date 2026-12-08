import type { BrandInput } from './helpers';
import { LAST_CHECKED } from './helpers';

const brand: BrandInput = {
  no: 11,
  slug: 'firefly',
  name: 'Firefly',
  founded: '2026 年',
  overview:
    'Firefly 是 IPLC 专线入门机场，周期套餐四档价格与飞猫云完全相同。它的特别之处是资料公开了较详细的 AI 解锁检测：OpenAI 31/49、Gemini 34/49、Copilot 0/49，香港 15 个节点的 OpenAI、Gemini 均失败——这对以 AI 工具为主要用途的读者是关键信息。',
  positioning: 'IPLC 专线入门机场，月付 ¥25 含 150 GB，主打低延迟与晚高峰稳定',
  claimedAdvantage: 'IPLC 专线，不限设备、不限速，原生 IP',
  claimedAudience: ['常用 AI 办公或深夜追剧的人', '多设备用户', '用量不大想年付的人'],
  affiliateUrl: 'https://vip02.fireflyaff.com/#/?code=xoDD1QBg',
  regions: [
    { name: '香港', nodes: 15 },
    { name: '台湾', nodes: 5 },
    { name: '日本', nodes: 10 },
    { name: '新加坡', nodes: 10 },
    { name: '美国', nodes: 9 },
  ],
  nodeTotal: '49',
  nodeNote: '2026-07-16 测速图统计；品牌概述称“约 50 个”',
  lineType: 'IPLC 专线',
  protocols: ['VLESS'],
  multiplier: '资料未列出',
  plans: [
    { name: 'Lite', kind: 'cycle', gb: 150, prices: { month: 25, quarter: 67, year: 240 } },
    { name: 'Plus', kind: 'cycle', gb: 300, prices: { month: 45, quarter: 121, year: 432 } },
    { name: 'Blaze', kind: 'cycle', gb: 600, prices: { month: 85, quarter: 229, year: 816 } },
    { name: 'Nova', kind: 'cycle', gb: 1000, prices: { month: 150, quarter: 400, year: 1360 } },
    { name: '年付版', kind: 'annualMini', gb: 60, prices: { year: 96 } },
    { name: '不限时套餐', kind: 'oneTime', gb: 100, prices: {}, oneTimePrice: 100 },
  ],
  longCycleNote: '没有半年付',
  trafficRules: ['周期套餐流量每月重置，未用完不结转', '资料写明所有套餐不限速'],
  devices: '不限同时在线设备数',
  platforms: ['Windows 10+', 'macOS 10.15+', 'Android 5.0+', 'iOS 12.0+'],
  clientMode: '官方客户端，账号登录即可连接',
  subscriptionPolicy: '订阅链接不在用户中心直接显示，需联系客服获取',
  streaming: ['YouTube', 'Netflix', 'Disney+', 'HBO'],
  ai: ['ChatGPT', 'Gemini', 'Meta AI'],
  unlockChecks: [
    { datetime: '2026-07-17 11:48', source: '品牌方检测（MiaoKo，49 个节点）', text: 'OpenAI 31/49、Copilot 0/49、Gemini 34/49、Meta AI 49/49 解锁；Claude 一列无结果；香港 15 个节点的 OpenAI、Copilot、Gemini 均为失败。' },
    { datetime: '2026-07-17 12:11', source: '品牌方检测（MiaoKo，49 个节点）', text: 'YouTube 48/49、Netflix 49/49、Disney+ 49/49 解锁；香港0001 节点 YouTube 结果为“送中(CN)”。' },
  ],
  coupon: { code: 'firefly', discount: '8 折', rate: 0.8, appliesTo: 'Lite、Plus、Blaze、Nova', excludes: '年付版', limits: '新用户专享' },
  support: { channels: '在线客服', hours: '7×24 小时，夜间由 AI 客服值守', refund: '通过工单申请，以客服答复为准', trial: '无免费试用，可购买最低月付套餐体验', payments: '支付宝、USDT' },
  tests: [
    {
      kind: 'vendor',
      id: 'firefly-2026-07-16-miaoko',
      datetime: '2026-07-16 01:14',
      sortDate: '2026-07-16',
      tool: 'MiaoKo 测速机器人（32 线程）',
      line: '珠海联通 9 Gbps 测试线路',
      protocol: 'VLESS',
      nodes: 49,
      regions: [
        { region: '香港', nodes: 15, mbs: 542, mbps: 4335, tls: 108 },
        { region: '台湾', nodes: 5, mbs: 77, mbps: 612, tls: 184 },
        { region: '日本', nodes: 10, mbs: 45, mbps: 357, tls: 134 },
        { region: '新加坡', nodes: 10, mbs: 266, mbps: 2126, tls: 104 },
        { region: '美国', nodes: 9, mbs: 11, mbps: 90, tls: 248 },
      ],
      anomalies: ['香港0001 节点速度为 0', '新加坡0004 节点只有 6.40 KB/s', '图中没有美国0007'],
    },
  ],
  editorial: {
    summary:
      'Firefly 资料最有用的部分恰恰是它的“不足”：品牌方自己的 AI 解锁检测显示香港节点无法使用 OpenAI 与 Gemini、所有节点 Copilot 失败。以 ChatGPT 为主要用途的读者需要选择非香港节点。品牌方测速时间为凌晨 01:14，不能代表晚高峰表现。',
    highlights: [
      '公开了逐项 AI 解锁检测结果（含失败项），信息透明度相对较高。',
      '年付版 ¥96/年（60 GB/月）与 100 GB 不限时套餐 ¥100，入门选择简单。',
      '7×24 在线客服。',
    ],
    cautions: [
      '香港 15 个节点 OpenAI、Gemini、Copilot 均检测失败；Copilot 全部 49 个节点失败。',
      '品牌方测速在凌晨 01:14 进行，非晚高峰数据；美国 9 个节点速度中位数约 90 Mbps。',
      '资料未列出倍率；付款仅支付宝、USDT，无微信。',
      '没有半年付。',
    ],
    fitFor: ['会根据用途手动选择节点、看重流媒体解锁的读者', '想要简单入门年付小包的读者'],
    notFor: ['习惯用香港节点访问 ChatGPT/Gemini 的读者', '需要 Copilot 的读者', '需要微信付款的读者'],
  },
  faq: [
    { q: 'Firefly 能用 ChatGPT 吗？', a: '品牌方 2026-07-17 检测显示 OpenAI 在 49 个节点中 31 个可用，香港 15 个节点均失败。如主要用于 ChatGPT，应选择台湾、日本、新加坡或美国节点，并以实际测试为准。' },
    { q: 'Firefly 和飞猫云的价格一样吗？', a: '周期套餐的流量与月付、季付、年付价格相同（150/300/600/1000 GB 对应 ¥25/45/85/150）。差别在于飞猫云有半年付与 ¥84 学生版，Firefly 年付版为 ¥96、60 GB/月。' },
    { q: 'Firefly 有微信付款吗？', a: '资料列出的付款方式为支付宝、USDT，没有微信。' },
  ],
  fieldStatus: { plans: 'author', officialSite: 'unpublished', nodes: 'author', coupon: 'author', thirdPartyClient: 'pending', serviceStatus: 'pending', refund: 'author', streaming: 'author' },
  conflicts: ['品牌概述称“约 50 个节点”，测速图统计为 49 个。', '资料称主打“晚高峰稳定”，但唯一测速时间为凌晨 01:14。', '资料未列出倍率。', 'Nova 年付 ¥1360 约为月付 ×12 的 75.6%，其他档为 80%。'],
  sourceFile: '11_Firefly.md',
  lastChecked: LAST_CHECKED,
};

export default brand;
