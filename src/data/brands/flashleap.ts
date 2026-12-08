import type { BrandInput } from './helpers';
import { LAST_CHECKED } from './helpers';

const brand: BrandInput = {
  no: 16,
  slug: 'flashleap',
  name: '闪跃',
  nameEn: 'FlashLeap',
  founded: '2026 年',
  overview:
    '闪跃（FlashLeap）是纯 IPLC 专线机场，品牌主打晚高峰稳定。与多数品牌不同，它的品牌方测速确实在晚间（2026-07-18 21:18）进行，这至少让“晚高峰”宣称有一个对应的数据点，尽管仍是品牌方在 9 Gbps 测试线路上的结果。',
  positioning: '纯 IPLC 专线机场，主打晚高峰稳定，入门档约 ¥0.16/GB',
  claimedAdvantage: '全 IPLC 专线、不限设备、不限速，品牌方晚高峰测速香港节点平均速度中位数约 540 MB/s',
  claimedAudience: ['长期高频使用 AI 或追剧的人', '在意 IPLC 线路的人', '想一年付一次的人'],
  affiliateUrl: 'https://vip02.flashleapaff.com/#/?code=lD8lLXqy',
  regions: [
    { name: '香港', nodes: 15 },
    { name: '台湾', nodes: 5 },
    { name: '日本', nodes: 10 },
    { name: '新加坡', nodes: 10 },
    { name: '美国', nodes: 10 },
  ],
  nodeTotal: '50',
  nodeNote: '2026-07-18 测速图统计',
  lineType: '全 IPLC 专线',
  protocols: ['VLESS'],
  multiplier: '全节点 1x',
  plans: [
    { name: '闪动 Flicker', kind: 'cycle', gb: 150, prices: { month: 24, quarter: 64, year: 230 } },
    { name: '飞跃 Leap', kind: 'cycle', gb: 300, prices: { month: 44, quarter: 118, year: 422 } },
    { name: '瞬移 Teleport', kind: 'cycle', gb: 600, prices: { month: 84, quarter: 226, year: 806 } },
    { name: '跃迁 Warp', kind: 'cycle', gb: 1000, prices: { month: 134, quarter: 369, year: 1315 } },
    { name: '闪跃年付版', kind: 'annualMini', gb: 60, prices: { year: 96 } },
  ],
  longCycleNote: '资料未列出半年付',
  trafficRules: ['周期套餐流量按月重置', '资料写明所有套餐不限速'],
  devices: '全套餐不限设备',
  platforms: ['Windows', 'macOS', 'iOS', 'Android', 'Linux'],
  clientMode: '官方客户端，账号登录即可连接',
  subscriptionPolicy: '订阅链接不在用户中心直接显示，需联系客服获取',
  streaming: ['Netflix', 'Disney+', 'HBO'],
  ai: ['ChatGPT', 'Claude', 'Gemini'],
  unlockChecks: [
    { datetime: '2026-07-18 21:19', source: '品牌方检测（MiaoKo，50 个节点）', text: 'YouTube 50/50、Netflix 50/50、Disney+ 50/50 解锁。' },
  ],
  coupon: { code: 'shanyue', discount: '8 折', rate: 0.8, appliesTo: '闪动、飞跃、瞬移、跃迁', excludes: '闪跃年付版' },
  support: { channels: '在线客服、工单', hours: '工单 24 小时内回复', refund: '可通过工单申请，以客服答复为准', trial: '无免费试用', payments: '支付宝、微信、USDT' },
  tests: [
    {
      kind: 'vendor',
      id: 'flashleap-2026-07-18-miaoko',
      datetime: '2026-07-18 21:18',
      sortDate: '2026-07-18',
      tool: 'MiaoKo 测速机器人（32 线程）',
      line: '珠海联通 9 Gbps 测试线路',
      protocol: 'VLESS',
      nodes: 50,
      regions: [
        { region: '香港', nodes: 15, mbs: 540, mbps: 4322, tls: 108 },
        { region: '台湾', nodes: 5, mbs: 77, mbps: 619, tls: 193 },
        { region: '日本', nodes: 10, mbs: 128, mbps: 1028, tls: 136 },
        { region: '新加坡', nodes: 10, mbs: 318, mbps: 2547, tls: 109 },
        { region: '美国', nodes: 10, mbs: 11, mbps: 89, tls: 245 },
      ],
      anomalies: ['新加坡 Singapore08 节点平均速度只有 9.60 KB/s'],
    },
  ],
  editorial: {
    summary:
      '闪跃的价格比同为 150/300/600/1000 GB 结构的飞猫云、Firefly 每档低 ¥1，年付价也略低（闪动年付 ¥230）。它的卖点是“晚高峰”，资料中唯一的测速确实在 21:18 进行，但这仍是品牌方在高带宽测试线路上的数据，读者应在自家网络上复核。',
    highlights: [
      '品牌方测速在晚间 21:18 进行，新加坡 10 个节点速度中位数约 2,547 Mbps（测试线路上限）。',
      '支持 Linux；工单 24 小时内回复。',
      '支付宝、微信、USDT 均可。',
    ],
    cautions: [
      '测速数据来自品牌方，且是 2026-07 的数据。',
      '美国节点速度中位数约 89 Mbps，TLS 延迟中位数 245 ms。',
      '没有不限时流量包，也没有半年付。',
    ],
    fitFor: ['在意 IPLC 线路、主要在晚间使用的读者', 'Linux 用户'],
    notFor: ['用量不固定、偏好不限时流量包的读者'],
  },
  faq: [
    { q: '闪跃的晚高峰测速可信吗？', a: '资料中的测速由品牌方提供，时间为 2026-07-18 21:18，使用珠海联通 9 Gbps 测试线路。它能说明节点在该时刻的带宽上限，但不代表家庭宽带下的实际速度，也不代表长期稳定。' },
    { q: '闪跃和飞猫云、Firefly 有什么区别？', a: '三者流量档位相同（150/300/600/1000 GB），闪跃月付每档便宜 ¥1，年付也略低；飞猫云有半年付和学生版，Firefly 公开了 AI 解锁检测细节。' },
    { q: '闪跃支持哪些系统？', a: '资料列出 Windows、macOS、iOS、Android、Linux。' },
  ],
  fieldStatus: { plans: 'author', officialSite: 'unpublished', nodes: 'author', coupon: 'author', thirdPartyClient: 'pending', serviceStatus: 'pending', refund: 'author', streaming: 'author' },
  conflicts: [],
  sourceFile: '16_闪跃.md',
  lastChecked: LAST_CHECKED,
};

export default brand;
