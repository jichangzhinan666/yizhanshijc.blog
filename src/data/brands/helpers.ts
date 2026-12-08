import type { Brand, Cycle, Plan } from '../types';

export type BrandInput = Omit<Brand, 'tags' | 'editorialRank' | 'cardBlurb'>;

/** 由资料公布的折扣比例推算长周期价格（保留两位小数），并标记为 derived */
export function derivedPrices(
  monthly: number,
  ratios: Partial<Record<Exclude<Cycle, 'month'>, number>>,
): Pick<Plan, 'prices' | 'derived'> {
  const months: Record<Exclude<Cycle, 'month'>, number> = {
    quarter: 3,
    half: 6,
    year: 12,
    twoYear: 24,
    threeYear: 36,
  };
  const prices: Partial<Record<Cycle, number>> = { month: monthly };
  const derived: Cycle[] = [];
  for (const [cycle, ratio] of Object.entries(ratios) as [Exclude<Cycle, 'month'>, number][]) {
    prices[cycle] = Math.round(monthly * months[cycle] * ratio * 100) / 100;
    derived.push(cycle);
  }
  return { prices, derived };
}

export const MD_DIR = '12月 7日 MD';
export const LAST_CHECKED = '2026-12-07';
