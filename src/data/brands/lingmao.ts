import type { BrandInput } from './helpers';
import { LAST_CHECKED } from './helpers';

const brand: BrandInput = {
  no: 13,
  slug: 'lingmao',
  name: '灵猫网络',
  aliases: ['灵猫'],
  founded: '2026 年',
  overview:
    '灵猫网络是本站资料中套餐最精简的品牌：只有 Small（150 GB）与 Big（300 GB）两档周期套餐，外加 ¥85/年小包和直播电商定制线路。它的年付折扣异常大——Big 年付 ¥295，仅为月付 ×12 的约 55%，折合约 ¥0.082/GB。',
  positioning: '全 IPLC 专线、不限设备的机场，年付性价比高',
  claimedAdvantage: '年付 Big ¥295 含每月 300 GB，每 GB 约 ¥0.082',
  claimedAudience: ['愿意年付的长期用户', '多设备用户', '需要直播电商定制线路的人'],
  affiliateUrl: 'https://vip02.civetaff.com/#/?code=hYsychWj',
  regions: [
    { name: '香港', nodes: 15 },
    { name: '台湾', nodes: 5 },
    { name: '日本', nodes: 10 },
    { name: '新加坡', nodes: 10 },
    { name: '美国', nodes: 10 },
  ],
  nodeTotal: '50',
  nodeNote: '2026-07-19 测速图统计',
  lineType: '全 IPLC 专线',
  protocols: ['Shadowsocks', 'VLESS'],
  multiplier: '全节点 1x',
  plans: [
    { name: 'Small', kind: 'cycle', gb: 150, prices: { month: 25, quarter: 65, year: 195 } },
    { name: 'Big', kind: 'cycle', gb: 300, prices: { month: 45, quarter: 125, year: 295 } },
    { name: '年付小包', kind: 'annualMini', gb: 45, prices: { year: 85 } },
    { name: '大流量定制（直播、电商专线）', kind: 'dedicated', gb: null, prices: { month: 999 }, note: '细节以客服报价为准' },
  ],
  longCycleNote: '没有半年付',
  trafficRules: ['按订单日每月自动重置流量', '流量用完可购买加油包补充', '资料写明不限速，最大带宽 1000 Mbps'],
  devices: '不限同时在线设备数',
  platforms: ['Windows', 'macOS', 'iOS', 'Android'],
  clientMode: '官方客户端，账号登录即可连接',
  subscriptionPolicy: '购买套餐后联系客服，即可开通第三方客户端使用',
  streaming: ['Netflix', 'Hulu', 'HBO', 'Disney+', 'HUGO'],
  ai: ['ChatGPT', 'Gemini'],
  unlockChecks: [
    { datetime: '2026-07-19 18:18', source: '品牌方检测（MiaoKo，50 个节点）', text: 'YouTube 50/50、Netflix 50/50、Disney+ 50/50 解锁。' },
  ],
  coupon: { code: 'lingmao', discount: '8 折', rate: 0.8, appliesTo: 'Small、Big', excludes: '年付小包' },
  support: { channels: '在线客服、工单（增加节点需提交工单）', hours: '全天在线', refund: '未公布正式退款条款，需咨询客服', trial: '无免费试用', payments: '支付宝、微信' },
  tests: [
    {
      kind: 'vendor',
      id: 'lingmao-2026-07-19-miaoko',
      datetime: '2026-07-19 17:24',
      sortDate: '2026-07-19',
      tool: 'MiaoKo 测速机器人（32 线程）',
      line: '珠海联通 9 Gbps 测试线路',
      protocol: 'VLESS',
      nodes: 50,
      regions: [
        { region: '香港', nodes: 15, mbs: 530, mbps: 4238, tls: 105 },
        { region: '台湾', nodes: 5, mbs: 78, mbps: 626, tls: 176 },
        { region: '日本', nodes: 10, mbs: 134, mbps: 1074, tls: 137 },
        { region: '新加坡', nodes: 10, mbs: 231, mbps: 1851, tls: 96 },
        { region: '美国', nodes: 10, mbs: 12, mbps: 92, tls: 252 },
      ],
      anomalies: [],
    },
  ],
  editorial: {
    summary:
      '灵猫网络是“年付型”品牌：Small 年付 ¥195、Big 年付 ¥295，折扣力度远大于常见的 8–85 折。代价是必须一次付清一年，而资料写明“未公布正式退款条款”。长期使用前，建议先用 ¥25 月付确认体验。',
    highlights: [
      'Big 年付 ¥295 / 每月 300 GB，约 ¥0.082/GB，年付折合约 ¥24.6/月。',
      'Small 年付 ¥195，折合约 ¥16.25/月（月付 ×12 的 65%）。',
      '品牌方解锁检测三项流媒体均 50/50。',
    ],
    cautions: [
      '年付折扣大，但退款条款未公布，提前终止的损失风险较高。',
      '只有两档周期套餐，没有不限时流量包，也没有半年付。',
      '资料写“最大带宽 1000 Mbps”，而品牌方测速香港速度中位数约 4,238 Mbps，口径不一致。',
      '付款方式仅支付宝、微信。',
    ],
    fitFor: ['确定要长期使用、每月 150–300 GB 的读者', '愿意一次性年付换取低单价的读者'],
    notFor: ['不确定会用满一年的读者', '需要 USDT 付款或不限时流量包的读者'],
  },
  faq: [
    { q: '灵猫网络年付为什么这么便宜？', a: '资料列出 Big 年付 ¥295、Small 年付 ¥195，分别约为月付 ×12 的 55% 与 65%。这是资料标价，本站未核实是否为限时价格，实付以结算页为准。' },
    { q: '灵猫网络流量用完怎么办？', a: '资料写明流量用完可购买加油包补充，流量按订单日每月自动重置。' },
    { q: '灵猫网络可以退款吗？', a: '资料写明“未公布正式退款条款，需咨询客服”。年付前建议先取得客服的书面答复。' },
  ],
  fieldStatus: { plans: 'author', officialSite: 'unpublished', nodes: 'author', coupon: 'author', thirdPartyClient: 'pending', serviceStatus: 'pending', refund: 'unpublished', streaming: 'author' },
  conflicts: ['资料写“最大带宽 1000 Mbps”，品牌方 MiaoKo 测速香港速度中位数约 4,238 Mbps。'],
  sourceFile: '13_灵猫.md',
  lastChecked: LAST_CHECKED,
};

export default brand;
