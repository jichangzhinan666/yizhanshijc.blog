/**
 * 一站式机场 · 品牌数据结构
 * 所有品牌资料来自作者提供的 Markdown（见 docs/brand-data-audit.md）。
 * 字段级核实状态见 FieldStatus：不得因为 MD 存在就把整个品牌标为“已核实”。
 */

/** 字段级资料状态 */
export type FieldStatus =
  | 'verified' // 已核实：有足够证据，记录来源与核实日期
  | 'author' // 作者提供：来自作者资料/MD，尚未完成外部核验
  | 'pending' // 待核实：当前证据不足或资料存在冲突
  | 'historical' // 历史资料：曾经有效，当前状态未知
  | 'unpublished'; // 暂未公开：没有获得相应信息

export const FIELD_STATUS_LABEL: Record<FieldStatus, string> = {
  verified: '已核实',
  author: '作者提供',
  pending: '待核实',
  historical: '历史资料',
  unpublished: '暂未公开',
};

/** 订阅周期 */
export type Cycle = 'month' | 'quarter' | 'half' | 'year' | 'twoYear' | 'threeYear';

export const CYCLE_MONTHS: Record<Cycle, number> = {
  month: 1,
  quarter: 3,
  half: 6,
  year: 12,
  twoYear: 24,
  threeYear: 36,
};

export const CYCLE_LABEL: Record<Cycle, string> = {
  month: '月付',
  quarter: '季付',
  half: '半年付',
  year: '年付',
  twoYear: '两年付',
  threeYear: '三年付',
};

export const CYCLE_ORDER: Cycle[] = ['month', 'quarter', 'half', 'year', 'twoYear', 'threeYear'];

export type PlanKind = 'cycle' | 'annualMini' | 'oneTime' | 'dedicated';

export const PLAN_KIND_LABEL: Record<PlanKind, string> = {
  cycle: '周期套餐',
  annualMini: '年付小包',
  oneTime: '不限时流量包',
  dedicated: '独享 / 定制线路',
};

export interface Plan {
  name: string;
  kind: PlanKind;
  /** 周期套餐/年付小包/独享：每月流量（GB）；不限时流量包：总流量（GB）；null 表示未公开或按需定制 */
  gb: number | null;
  /** 人民币价格；不限时流量包使用 month 以外的 oneTime 字段 */
  prices: Partial<Record<Cycle, number>>;
  /** 一次性价格（不限时流量包） */
  oneTimePrice?: number;
  /** 由资料公布的折扣比例推算出的周期价格（非资料直接列出） */
  derived?: Cycle[];
  note?: string;
}

export interface LatencyRegion {
  region: string;
  nodes: number;
  responded: number;
  /** 平均延迟 ms，全部超时时为 null */
  avg: number | null;
  min?: number;
  max?: number;
}

/**
 * 宽带节点实测图（客户端节点延迟）的提供方：
 * - brand：图片页脚注明“依据品牌站长提供的原套餐测试截图整理”，按品牌方资料处理（2026-12-07 作者确认）
 * - webmaster：资料只写“站长提供”，测试者身份待作者确认
 */
export type BroadbandProvider = 'brand' | 'webmaster';
export const BROADBAND_PROVIDER_LABEL: Record<BroadbandProvider, string> = {
  brand: '品牌方提供',
  webmaster: '站长提供',
};

/** 宽带节点实测图（客户端节点延迟） */
export interface BroadbandTest {
  kind: 'broadband';
  provider: BroadbandProvider;
  id: string;
  dateText: string;
  /** 用于排序的日期（取资料中给出的最早可确定日期） */
  sortDate: string;
  slot: string;
  slotLabel: string;
  source: string;
  protocol?: string;
  nodes: number;
  responded: number;
  avg: number;
  min: number;
  max: number;
  regions: LatencyRegion[];
  timeouts: string[];
  remarks: string[];
  suggestedHours: string;
}

/** 站长实测（IPCheck.ing / 手动晚高峰测试） */
export interface ManualTest {
  kind: 'manual';
  id: string;
  datetime: string;
  sortDate: string;
  tool: string;
  server?: string;
  network?: string;
  node: string;
  results: { label: string; down: number; up: number; latency: number; jitter: number }[];
  quality?: string;
  details: string[];
}

/** 品牌方提供测速（MiaoKo 测速机器人） */
export interface VendorTest {
  kind: 'vendor';
  id: string;
  datetime: string;
  sortDate: string;
  tool: string;
  line: string;
  protocol: string;
  nodes: number;
  regions: { region: string; nodes: number; mbs: number; mbps: number; tls: number }[];
  anomalies: string[];
}

export type SpeedTest = BroadbandTest | ManualTest | VendorTest;

export interface UnlockCheck {
  datetime: string;
  source: string;
  text: string;
}

export interface Coupon {
  code: string;
  discount: string;
  /** 折扣系数，如 0.8 */
  rate: number;
  appliesTo?: string;
  excludes?: string;
  limits?: string;
}

export interface Brand {
  /** 资料文件编号（如 08_飞V.md 的 8），只用于对应来源文件，不代表推荐顺序 */
  no: number;
  /** 作者指定的编辑推荐顺序（见 src/data/editorial.ts），由 index.ts 注入 */
  editorialRank: number;
  /** 首页卡片“定位与适用人群”导读（见 src/data/editorial.ts），由 index.ts 注入 */
  cardBlurb: string;
  slug: string;
  name: string;
  nameEn?: string;
  aliases?: string[];
  founded?: string;
  /** 品牌自述口号/标语（品牌宣传语，非本站观点） */
  slogan?: string;
  /** 本站对品牌资料的概括（编辑撰写） */
  overview: string;
  /** 品牌资料自述定位 */
  positioning: string;
  /** 品牌资料自述最大优势 */
  claimedAdvantage: string;
  claimedAudience: string[];
  affiliateUrl: string;
  officialSite?: string;
  regions: { name: string; nodes: number | null }[];
  nodeTotal: string;
  nodeNote?: string;
  lineType: string;
  protocols: string[];
  multiplier: string;
  plans: Plan[];
  longCycleNote?: string;
  trafficRules: string[];
  devices: string;
  platforms: string[];
  clientMode: string;
  subscriptionPolicy: string;
  streaming: string[];
  ai: string[];
  unlockChecks: UnlockCheck[];
  coupon?: Coupon;
  support: {
    channels: string;
    hours?: string;
    refund: string;
    trial?: string;
    payments: string;
  };
  tests: SpeedTest[];
  /** 编辑研究笔记：每个品牌单独撰写，基于资料特征 */
  editorial: {
    summary: string;
    highlights: string[];
    cautions: string[];
    fitFor: string[];
    notFor: string[];
  };
  faq: { q: string; a: string }[];
  /** 需求标签，用于筛选与匹配器 */
  tags: BrandTag[];
  fieldStatus: Record<
    'plans' | 'officialSite' | 'nodes' | 'coupon' | 'thirdPartyClient' | 'serviceStatus' | 'refund' | 'streaming',
    FieldStatus
  >;
  conflicts: string[];
  sourceFile: string;
  lastChecked: string;
}

export type BrandTag =
  | 'budget' // 入门月付 ≤ ¥20
  | 'heavy' // 顶档 ≥ 1500 GB/月
  | 'annualMini' // 有年付小包
  | 'oneTime' // 有不限时流量包
  | 'dedicated' // 有独享/定制线路
  | 'halfYear' // 提供半年付
  | 'multiRegion' // 5 个以上地区
  | 'router' // 路由器/软路由/Linux
  | 'noRefund' // 资料明确写不支持退款
  | 'hasBroadbandTest'; // 有宽带节点实测图

export const BRAND_TAG_LABEL: Record<BrandTag, string> = {
  budget: '入门 ≤ ¥20/月',
  heavy: '大流量档 ≥ 1500 GB',
  annualMini: '有年付小包',
  oneTime: '有不限时流量包',
  dedicated: '有独享/定制线路',
  halfYear: '提供半年付',
  multiRegion: '5 个以上地区',
  router: '支持 Linux/路由器',
  noRefund: '资料写明不退款',
  hasBroadbandTest: '有宽带节点实测图',
};
