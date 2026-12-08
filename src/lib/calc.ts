/**
 * 消费决策计算函数（纯函数，均有单元测试：tests/calc.test.ts）
 * 所有金额单位为人民币元；流量单位为 GB。
 */
import { CYCLE_MONTHS, CYCLE_ORDER, type Cycle, type Plan } from '../data/types';

export const round2 = (n: number) => Math.round(n * 100) / 100;
export const round3 = (n: number) => Math.round(n * 1000) / 1000;

/** 月均成本 = 周期总价 ÷ 月数 */
export function monthlyCost(price: number, months: number): number {
  if (!(price >= 0) || !(months > 0)) throw new RangeError('price 必须 ≥ 0，months 必须 > 0');
  return price / months;
}

/** 每 GB 成本 = 月均成本 ÷ 每月流量 */
export function costPerGb(price: number, months: number, gbPerMonth: number): number {
  if (!(gbPerMonth > 0)) throw new RangeError('gbPerMonth 必须 > 0');
  return monthlyCost(price, months) / gbPerMonth;
}

/** 一次性流量包每 GB 成本 */
export function oneTimeCostPerGb(price: number, totalGb: number): number {
  if (!(price >= 0) || !(totalGb > 0)) throw new RangeError('price 必须 ≥ 0，totalGb 必须 > 0');
  return price / totalGb;
}

export interface CostResult {
  monthly: number;
  perGb: number | null;
  total: number;
  totalGb: number | null;
}

/** 套餐成本计算器 */
export function calcPlanCost(input: { price: number; months: number; gbPerMonth?: number | null; discountRate?: number }): CostResult {
  const rate = input.discountRate ?? 1;
  if (!(rate > 0 && rate <= 1)) throw new RangeError('discountRate 必须在 (0, 1] 之间');
  const total = input.price * rate;
  const monthly = monthlyCost(total, input.months);
  const gb = input.gbPerMonth ?? null;
  return {
    total: round2(total),
    monthly: round2(monthly),
    perGb: gb && gb > 0 ? round3(monthly / gb) : null,
    totalGb: gb && gb > 0 ? gb * input.months : null,
  };
}

export interface CycleRow {
  cycle: Cycle;
  months: number;
  price: number;
  monthly: number;
  perGb: number | null;
  /** 相对于按月连续付费的节省比例（0.15 = 省 15%），无月付价时为 null */
  savingVsMonthly: number | null;
  /** 年付需要多少个月月付价才回本（仅对 ≥ 3 个月的周期） */
  breakEvenMonths: number | null;
  derived: boolean;
}

/** 订阅周期成本比较：返回该套餐全部已公布周期的对比行 */
export function compareCycles(plan: Plan): CycleRow[] {
  const monthPrice = plan.prices.month;
  return CYCLE_ORDER.filter((c) => plan.prices[c] !== undefined).map((cycle) => {
    const months = CYCLE_MONTHS[cycle];
    const price = plan.prices[cycle] as number;
    const monthly = price / months;
    return {
      cycle,
      months,
      price,
      monthly: round2(monthly),
      perGb: plan.gb ? round3(monthly / plan.gb) : null,
      savingVsMonthly: monthPrice ? round3(1 - price / (monthPrice * months)) : null,
      breakEvenMonths: monthPrice && months > 1 ? round2(price / monthPrice) : null,
      derived: plan.derived?.includes(cycle) ?? false,
    };
  });
}

/** 周期套餐中的入门档（按月付价最低；无月付价时按任一周期月均最低） */
export function entryPlan(plans: Plan[]): Plan | undefined {
  const cycles = plans.filter((p) => p.kind === 'cycle' && !/限时/.test(p.name));
  return [...cycles].sort((a, b) => bestMonthly(a) - bestMonthly(b))[0];
}

/** 套餐已公布周期中最低的月均价 */
export function bestMonthly(plan: Plan): number {
  const vals = CYCLE_ORDER.filter((c) => plan.prices[c] !== undefined).map(
    (c) => (plan.prices[c] as number) / CYCLE_MONTHS[c],
  );
  return vals.length ? Math.min(...vals) : Infinity;
}

/** 周期套餐中最大的每月流量 */
export function maxCycleGb(plans: Plan[]): number {
  return Math.max(0, ...plans.filter((p) => p.kind === 'cycle' && p.gb).map((p) => p.gb as number));
}

/** 套餐已公布周期（不含推算值）中最低的每 GB 成本 */
export function lowestPerGb(plan: Plan, includeDerived = false): { cycle: Cycle; perGb: number } | null {
  if (!plan.gb) return null;
  let best: { cycle: Cycle; perGb: number } | null = null;
  for (const c of CYCLE_ORDER) {
    const price = plan.prices[c];
    if (price === undefined) continue;
    if (!includeDerived && plan.derived?.includes(c)) continue;
    const v = price / CYCLE_MONTHS[c] / plan.gb;
    if (!best || v < best.perGb) best = { cycle: c, perGb: round3(v) };
  }
  return best;
}

/* ---------------- 流量需求预算 ---------------- */

/**
 * 每小时流量估算（GB/小时）。
 * 假设来源：主流视频平台公开的大致数据量级（标清约 1 GB/h、高清约 3 GB/h、超高清约 7 GB/h），
 * 网页与 AI 对话为本站保守估算。实际消耗受平台编码、码率自适应、广告、图片等影响，本工具不保证准确。
 */
export const USAGE_RATES = {
  web: { label: '网页浏览 / 社交图文', gbPerHour: 0.15 },
  ai: { label: 'AI 对话（文字为主）', gbPerHour: 0.05 },
  video720: { label: '视频 720p / 标清', gbPerHour: 1 },
  video1080: { label: '视频 1080p / 高清', gbPerHour: 3 },
  video4k: { label: '视频 4K / 超高清', gbPerHour: 7 },
  meeting: { label: '视频会议', gbPerHour: 1 },
  download: { label: '下载 / 同步（直接填 GB/天）', gbPerHour: 1 },
} as const;

export type UsageKey = keyof typeof USAGE_RATES;

/** 根据每天各项使用时长（小时）估算每月流量（30 天），并加安全余量 */
export function estimateMonthlyTraffic(
  hoursPerDay: Partial<Record<UsageKey, number>>,
  options: { days?: number; buffer?: number } = {},
): { base: number; withBuffer: number; breakdown: { key: UsageKey; gb: number }[] } {
  const days = options.days ?? 30;
  const buffer = options.buffer ?? 0.2;
  if (!(days > 0) || !(buffer >= 0)) throw new RangeError('days 必须 > 0，buffer 必须 ≥ 0');
  const breakdown = (Object.keys(USAGE_RATES) as UsageKey[])
    .map((key) => ({ key, gb: Math.max(0, hoursPerDay[key] ?? 0) * USAGE_RATES[key].gbPerHour * days }))
    .filter((r) => r.gb > 0)
    .map((r) => ({ ...r, gb: round2(r.gb) }));
  const base = round2(breakdown.reduce((s, r) => s + r.gb, 0));
  return { base, withBuffer: round2(base * (1 + buffer)), breakdown };
}

/* ---------------- 需求匹配器 ---------------- */

export interface MatchableBrand {
  slug: string;
  name: string;
  plans: Plan[];
  platforms: string[];
  tags: string[];
}

export interface MatchCriteria {
  /** 每月预算上限（元，按所选周期的月均价计算） */
  budget: number;
  /** 每月需要的流量（GB） */
  gbNeeded: number;
  /** 可接受的付款周期 */
  cycle: Cycle;
  /** 需要支持的平台关键词，如 'Linux' / '路由' / 'iOS' */
  platform?: string;
  /** 只看资料未写明“不支持退款”的品牌 */
  excludeNoRefund?: boolean;
}

export interface MatchResult {
  slug: string;
  name: string;
  plan: string;
  gb: number;
  price: number;
  monthly: number;
  perGb: number;
  derived: boolean;
}

/** 在每个品牌中找出满足流量与周期、且月均价不超过预算的最低价周期套餐 */
export function matchBrands(list: MatchableBrand[], c: MatchCriteria): MatchResult[] {
  const out: MatchResult[] = [];
  for (const b of list) {
    if (c.platform && !b.platforms.some((p) => p.toLowerCase().includes(c.platform!.toLowerCase()))) continue;
    if (c.excludeNoRefund && b.tags.includes('noRefund')) continue;
    const candidates = b.plans
      .filter((p) => p.kind === 'cycle' && p.gb !== null && (p.gb as number) >= c.gbNeeded && p.prices[c.cycle] !== undefined)
      .filter((p) => !/限时/.test(p.name))
      .map((p) => {
        const price = p.prices[c.cycle] as number;
        const monthly = price / CYCLE_MONTHS[c.cycle];
        return { p, price, monthly };
      })
      .filter((x) => x.monthly <= c.budget + 1e-9)
      .sort((a, b) => a.monthly - b.monthly);
    const best = candidates[0];
    if (best) {
      out.push({
        slug: b.slug,
        name: b.name,
        plan: best.p.name,
        gb: best.p.gb as number,
        price: best.price,
        monthly: round2(best.monthly),
        perGb: round3(best.monthly / (best.p.gb as number)),
        derived: best.p.derived?.includes(c.cycle) ?? false,
      });
    }
  }
  return out.sort((a, b) => a.monthly - b.monthly || a.perGb - b.perGb);
}
