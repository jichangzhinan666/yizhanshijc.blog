import { describe, expect, it } from 'vitest';
import {
  bestMonthly,
  calcPlanCost,
  compareCycles,
  costPerGb,
  entryPlan,
  estimateMonthlyTraffic,
  lowestPerGb,
  matchBrands,
  maxCycleGb,
  monthlyCost,
  oneTimeCostPerGb,
} from '../src/lib/calc';
import type { Plan } from '../src/data/types';

const fufeng: Plan = {
  name: '拂风',
  kind: 'cycle',
  gb: 100,
  prices: { month: 20, quarter: 57, half: 108, year: 204, twoYear: 384, threeYear: 540 },
};

describe('基础成本计算', () => {
  it('月均成本', () => {
    expect(monthlyCost(204, 12)).toBe(17);
    expect(monthlyCost(0, 1)).toBe(0);
  });
  it('每 GB 成本', () => {
    expect(costPerGb(204, 12, 100)).toBeCloseTo(0.17, 6);
    expect(costPerGb(1248, 12, 1800)).toBeCloseTo(0.0578, 4);
  });
  it('一次性流量包每 GB', () => {
    expect(oneTimeCostPerGb(600, 1000)).toBe(0.6);
  });
  it('非法输入抛错', () => {
    expect(() => monthlyCost(10, 0)).toThrow(RangeError);
    expect(() => monthlyCost(-1, 1)).toThrow(RangeError);
    expect(() => costPerGb(10, 1, 0)).toThrow(RangeError);
    expect(() => oneTimeCostPerGb(10, 0)).toThrow(RangeError);
    expect(() => calcPlanCost({ price: 10, months: 1, discountRate: 0 })).toThrow(RangeError);
    expect(() => calcPlanCost({ price: 10, months: 1, discountRate: 1.2 })).toThrow(RangeError);
  });
});

describe('套餐成本计算器', () => {
  it('含折扣', () => {
    const r = calcPlanCost({ price: 240, months: 12, gbPerMonth: 150, discountRate: 0.8 });
    expect(r.total).toBe(192);
    expect(r.monthly).toBe(16);
    expect(r.perGb).toBeCloseTo(0.107, 3);
    expect(r.totalGb).toBe(1800);
  });
  it('无流量时 perGb 为 null', () => {
    const r = calcPlanCost({ price: 600, months: 1, gbPerMonth: null });
    expect(r.perGb).toBeNull();
    expect(r.totalGb).toBeNull();
  });
});

describe('订阅周期比较', () => {
  const rows = compareCycles(fufeng);
  it('返回全部已公布周期并按顺序', () => {
    expect(rows.map((r) => r.cycle)).toEqual(['month', 'quarter', 'half', 'year', 'twoYear', 'threeYear']);
  });
  it('节省比例与回本月数', () => {
    const year = rows.find((r) => r.cycle === 'year')!;
    expect(year.monthly).toBe(17);
    expect(year.savingVsMonthly).toBeCloseTo(0.15, 3);
    expect(year.breakEvenMonths).toBe(10.2);
    const three = rows.find((r) => r.cycle === 'threeYear')!;
    expect(three.monthly).toBe(15);
    expect(three.savingVsMonthly).toBeCloseTo(0.25, 3);
  });
  it('月付行没有回本月数', () => {
    expect(rows[0].breakEvenMonths).toBeNull();
    expect(rows[0].savingVsMonthly).toBe(0);
  });
  it('无月付价时节省比例为 null', () => {
    const mini: Plan = { name: '小包', kind: 'annualMini', gb: 60, prices: { year: 96 } };
    const r = compareCycles(mini);
    expect(r).toHaveLength(1);
    expect(r[0].savingVsMonthly).toBeNull();
    expect(r[0].monthly).toBe(8);
  });
  it('推算值被标记', () => {
    const p: Plan = { name: 'x', kind: 'cycle', gb: 150, prices: { month: 25, year: 255 }, derived: ['year'] };
    expect(compareCycles(p).find((r) => r.cycle === 'year')!.derived).toBe(true);
  });
});

describe('套餐辅助函数', () => {
  const plans: Plan[] = [
    fufeng,
    { name: '节假日限时', kind: 'cycle', gb: 100, prices: { month: 14.9 } },
    { name: '凌霄', kind: 'cycle', gb: 1500, prices: { month: 180, year: 1836 } },
    { name: '穿云', kind: 'annualMini', gb: 70, prices: { year: 99 } },
  ];
  it('入门档排除限时套餐与小包', () => {
    expect(entryPlan(plans)?.name).toBe('拂风');
  });
  it('最大周期流量', () => {
    expect(maxCycleGb(plans)).toBe(1500);
    expect(maxCycleGb([])).toBe(0);
  });
  it('最低月均', () => {
    expect(bestMonthly(fufeng)).toBe(15);
  });
  it('最低每 GB 可排除推算值', () => {
    const p: Plan = { name: 'x', kind: 'cycle', gb: 100, prices: { month: 20, year: 120 }, derived: ['year'] };
    expect(lowestPerGb(p)).toEqual({ cycle: 'month', perGb: 0.2 });
    expect(lowestPerGb(p, true)).toEqual({ cycle: 'year', perGb: 0.1 });
  });
});

describe('流量预算', () => {
  it('按小时估算 30 天', () => {
    const r = estimateMonthlyTraffic({ web: 2, video1080: 1 });
    // 2*0.15*30 = 9；1*3*30 = 90
    expect(r.base).toBe(99);
    expect(r.withBuffer).toBe(118.8);
    expect(r.breakdown).toHaveLength(2);
  });
  it('负数与空值视为 0', () => {
    const r = estimateMonthlyTraffic({ web: -3 }, { buffer: 0 });
    expect(r.base).toBe(0);
    expect(r.breakdown).toHaveLength(0);
  });
  it('非法参数抛错', () => {
    expect(() => estimateMonthlyTraffic({}, { days: 0 })).toThrow(RangeError);
  });
});

describe('需求匹配器', () => {
  const list = [
    { slug: 'a', name: 'A', plans: [fufeng], platforms: ['Windows', 'iOS'], tags: [] },
    {
      slug: 'b',
      name: 'B',
      plans: [{ name: 'B1', kind: 'cycle', gb: 200, prices: { month: 25, year: 240 } } as Plan],
      platforms: ['Windows', 'Linux'],
      tags: ['noRefund'],
    },
  ];
  it('按流量与预算筛选，并按月均排序', () => {
    const r = matchBrands(list, { budget: 30, gbNeeded: 100, cycle: 'year' });
    expect(r.map((x) => x.slug)).toEqual(['a', 'b']);
    expect(r[0].monthly).toBe(17);
  });
  it('流量不足时排除', () => {
    expect(matchBrands(list, { budget: 100, gbNeeded: 150, cycle: 'month' }).map((x) => x.slug)).toEqual(['b']);
  });
  it('预算不足时排除', () => {
    expect(matchBrands(list, { budget: 18, gbNeeded: 50, cycle: 'month' })).toEqual([]);
  });
  it('平台与退款过滤', () => {
    expect(matchBrands(list, { budget: 50, gbNeeded: 50, cycle: 'month', platform: 'linux' }).map((x) => x.slug)).toEqual(['b']);
    expect(matchBrands(list, { budget: 50, gbNeeded: 50, cycle: 'month', excludeNoRefund: true }).map((x) => x.slug)).toEqual(['a']);
  });
  it('未公布该周期价格时不匹配', () => {
    expect(matchBrands(list, { budget: 100, gbNeeded: 50, cycle: 'half' }).map((x) => x.slug)).toEqual(['a']);
  });
});
