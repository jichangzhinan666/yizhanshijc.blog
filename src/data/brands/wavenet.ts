import type { BrandInput } from './helpers';
import { LAST_CHECKED } from './helpers';

const brand: BrandInput = {
  no: 9,
  slug: 'wavenet',
  name: '浪网',
  nameEn: 'WaveNet',
  founded: '2026 年 7 月',
  overview:
    '浪网（WaveNet）是大流量档位的 IEPL 专线机场，商业档每月 2000 GB 为本站资料中最大的周期套餐流量。入门价 ¥30/月含 150 GB，在本站资料的入门档中偏高；年付小包「年付标准」写明为全 IPLC 专线。',
  positioning: '大流量档位的 IEPL 专线机场，月付 ¥30 起，商业档每月 2 TB（官方标注）',
  claimedAdvantage: '四档都有月付、季付、半年付、年付，最高每月 2 TB；全节点 1x 倍率、不限设备',
  claimedAudience: ['流量用量大的人', '团队用户', '需要定制线路的人', '多设备用户'],
  affiliateUrl: 'https://varnexa.wavenetaff.com/#/?code=FYTbyfNp',
  regions: [
    { name: '香港', nodes: 20 },
    { name: '台湾', nodes: 10 },
    { name: '日本', nodes: 10 },
    { name: '新加坡', nodes: 10 },
    { name: '美国', nodes: 10 },
  ],
  nodeTotal: '60',
  nodeNote: '后台节点统计',
  lineType: '企业级 IEPL 专线 + 三网优化 + 智能负载均衡',
  protocols: ['VLESS'],
  multiplier: '全节点 1x',
  plans: [
    { name: '入门', kind: 'cycle', gb: 150, prices: { month: 30, quarter: 85.5, half: 162, year: 306 } },
    { name: '进阶', kind: 'cycle', gb: 400, prices: { month: 70, quarter: 199.5, half: 378, year: 714 } },
    { name: '高端', kind: 'cycle', gb: 800, prices: { month: 120, quarter: 342, half: 648, year: 1224 } },
    { name: '商业', kind: 'cycle', gb: 2000, prices: { month: 200, quarter: 570, half: 1080, year: 2040 } },
    { name: '年付标准（全 IPLC）', kind: 'annualMini', gb: 80, prices: { year: 119 } },
    { name: '小流量包', kind: 'oneTime', gb: 180, prices: {}, oneTimePrice: 239 },
    { name: '标准流量包', kind: 'oneTime', gb: 450, prices: {}, oneTimePrice: 569 },
    { name: '精英流量包', kind: 'oneTime', gb: 900, prices: {}, oneTimePrice: 1099 },
    { name: '定制线路包', kind: 'dedicated', gb: 500, prices: { month: 640 }, note: '独享专线、独立公网 IP，约 2–3 个工作日交付' },
  ],
  longCycleNote: '季付 95 折、半年付 9 折、年付 85 折',
  trafficRules: ['流量从购买当日起按月重置，未用完不结转', '当月流量用完可以复购，也支持叠加流量包（价格以官网为准）', '资料写明所有套餐不限速'],
  devices: '不限同时在线设备数',
  platforms: ['Windows 10+', 'macOS 10.15+', 'iOS 12.0+', 'Android 5.0+'],
  clientMode: '官方客户端，账号登录即可连接',
  subscriptionPolicy: '订阅链接不在用户中心直接显示，需联系客服获取',
  streaming: ['Netflix', 'Disney+', 'HBO', 'YouTube', 'TikTok'],
  ai: ['ChatGPT', 'Gemini'],
  unlockChecks: [
    { datetime: '2026-11-10', source: '站长实测（香港节点，IPCheck.ing）', text: '连通性测试 23 项服务全部可用，延迟 13–256 ms。' },
  ],
  coupon: { code: 'lw888', discount: '8 折', rate: 0.8, limits: '新用户首单专享' },
  support: { channels: 'Telegram 真人客服、工单', hours: '后台咨询客服，未及时回复可提交工单', refund: '需联系客服', trial: '需联系客服', payments: '支付宝、微信、USDT' },
  tests: [
    {
      kind: 'manual',
      id: 'wavenet-2026-11-10-ipcheck',
      datetime: '2026-11-10 13:31',
      sortDate: '2026-11-10',
      tool: 'IPCheck.ing（Cloudflare 测速）',
      server: 'HKG 香港',
      node: '香港节点（出口：香港中西區，AS32167）',
      results: [{ label: '香港', down: 218.92, up: 3.47, latency: 112.75, jitter: 48.49 }],
      quality: '在线视频良好｜在线游戏较差｜视频会议较差',
      details: ['满载延迟：下载 79.4 ms｜上传 77.6 ms', '22:00–23:00 宽带节点实测图：待补充（站长原图尚未上传）'],
    },
  ],
  editorial: {
    summary:
      '浪网的定位很明确——为大流量用户准备：商业档 2000 GB/月，年付 ¥2040 折合约 ¥0.085/GB。入门档 ¥30/月则比多数品牌高 ¥5–10。资料中的 22:00–23:00 宽带节点实测图仍待补充，目前只有一次 IPCheck 单节点测速，上传仅 3.47 Mbps。',
    highlights: [
      '商业档每月 2000 GB，是本站资料中最大的周期套餐流量。',
      '定制线路包 ¥640/月，略低于多数品牌 ¥680 的独享报价。',
      '支持叠加流量包，用量突增时不必升级整档套餐。',
    ],
    cautions: [
      '入门档 ¥30/月 / 150 GB，入门门槛在本站资料中偏高。',
      'IPCheck 单节点测速上传 3.47 Mbps、抖动 48.49 ms，视频会议评级“较差”。',
      '宽带节点实测图（22:00–23:00）尚未提供，晚间数据缺失。',
      '退款、试用均写“需联系客服”，无明确条款。',
    ],
    fitFor: ['每月需要 800 GB 以上流量的家庭或小团队', '需要叠加流量包灵活扩容的读者'],
    notFor: ['每月只用几十 GB 的轻度用户', '对上传带宽有要求的读者'],
  },
  faq: [
    { q: '浪网的最大流量套餐是多少？', a: '资料中商业档为每月 2000 GB，月付 ¥200、年付 ¥2040（85 折）。' },
    { q: '浪网流量用完了怎么办？', a: '资料写明当月流量用完可以复购，也支持叠加流量包，价格以官网为准。' },
    { q: '浪网有晚间测速数据吗？', a: '截至 2026-12-07，资料中 22:00–23:00 的宽带节点实测图仍为“待补充”。目前只有 2026-11-10 13:31 的一次 IPCheck 单节点测速。' },
  ],
  fieldStatus: { plans: 'author', officialSite: 'unpublished', nodes: 'author', coupon: 'author', thirdPartyClient: 'pending', serviceStatus: 'pending', refund: 'unpublished', streaming: 'author' },
  conflicts: ['宽带节点实测总览将浪网列为 22:00–23:00 时段，但实测数据“待补充原图”。', '优惠码未写明适用套餐范围。'],
  sourceFile: '09_浪网.md',
  lastChecked: LAST_CHECKED,
};

export default brand;
