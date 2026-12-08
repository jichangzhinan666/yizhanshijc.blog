import type { Brand, Plan } from '../data/types';
import { CYCLE_LABEL, CYCLE_MONTHS, CYCLE_ORDER } from '../data/types';
import { entryPlan, lowestPerGb, maxCycleGb, round2 } from './calc';

export const yuan = (n: number) => `¥${Number.isInteger(n) ? n : round2(n).toFixed(2).replace(/\.?0+$/, '')}`;
export const gb = (n: number | null) => (n === null ? '按需定制' : n >= 1000 && n % 100 === 0 ? `${n} GB` : `${n} GB`);
export const pct = (n: number) => `${Math.round(n * 1000) / 10}%`;

/** 品牌 monogram 文字：中文取首字，英文取首字母 */
export function monogram(b: Pick<Brand, 'name'>): string {
  const m = b.name.match(/[A-Za-z0-9]{1,2}|[一-龥]/);
  return m ? m[0].toUpperCase() : b.name.slice(0, 1);
}

/** 每个品牌一个稳定的标识色（只用于 monogram，不代表品牌官方色） */
const MARK_COLORS = ['#142D45', '#176B59', '#7A5214', '#2E4A66', '#0F5A4A', '#5B3D12', '#1F3B57', '#245E52'];
export const markColor = (no: number) => MARK_COLORS[(no - 1) % MARK_COLORS.length];

export interface BrandSummary {
  entryName: string;
  entryGb: number | null;
  entryMonthly: number | null;
  maxGb: number;
  bestPerGb: number | null;
  bestPerGbLabel: string | null;
  annualMini: Plan | undefined;
  cyclesOffered: string[];
}

export function summarize(b: Brand): BrandSummary {
  const entry = entryPlan(b.plans);
  let bestPerGb: number | null = null;
  let bestLabel: string | null = null;
  for (const p of b.plans.filter((x) => x.kind === 'cycle' && !/限时/.test(x.name))) {
    const l = lowestPerGb(p);
    if (l && (bestPerGb === null || l.perGb < bestPerGb)) {
      bestPerGb = l.perGb;
      bestLabel = `${p.name} ${CYCLE_LABEL[l.cycle]}`;
    }
  }
  const cycles = new Set<string>();
  for (const p of b.plans.filter((x) => x.kind === 'cycle')) {
    for (const c of CYCLE_ORDER) if (p.prices[c] !== undefined) cycles.add(CYCLE_LABEL[c]);
  }
  return {
    entryName: entry?.name ?? '—',
    entryGb: entry?.gb ?? null,
    entryMonthly: entry?.prices.month ?? null,
    maxGb: maxCycleGb(b.plans),
    bestPerGb,
    bestPerGbLabel: bestLabel,
    annualMini: b.plans.find((p) => p.kind === 'annualMini'),
    cyclesOffered: CYCLE_ORDER.map((c) => CYCLE_LABEL[c]).filter((l) => cycles.has(l)),
  };
}

export const monthsOf = CYCLE_MONTHS;

export function formatDateZh(d: Date | string): string {
  const date = typeof d === 'string' ? new Date(d) : d;
  return `${date.getUTCFullYear()} 年 ${date.getUTCMonth() + 1} 月 ${date.getUTCDate()} 日`;
}
export const isoDate = (d: Date) => d.toISOString().slice(0, 10);
