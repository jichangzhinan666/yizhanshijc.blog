import { describe, expect, it } from 'vitest';
import { brands } from '../src/data/brands';
import { CYCLE_MONTHS, type Cycle } from '../src/data/types';

/** 品牌数据格式校验：防止录入错误进入页面 */
describe('品牌数据校验', () => {
  it('共 20 个品牌，编号连续，slug 唯一', () => {
    expect(brands).toHaveLength(20);
    expect([...brands.map((b) => b.no)].sort((x, y) => x - y)).toEqual(Array.from({ length: 20 }, (_, i) => i + 1));
    expect(new Set(brands.map((b) => b.slug)).size).toBe(20);
  });

  it('编辑推荐顺序与作者指定一致（不受价格、节点或名称影响）', () => {
    expect(brands.map((b) => b.slug)).toEqual([
      'lingdongyun', 'twilight', 'breezenet', 'flycat', 'dalaoyun', 'flyv', 'wavenet', 'invisible', 'laddercloud', 'wuyou',
      'firefly', 'quanqiuyun', 'onlyrabbit', 'lingmao', 'flashleap', 'lightspeed', 'kuajie', 'sogo', 'u1s1', 'stardream',
    ]);
    expect(brands.map((b) => b.editorialRank)).toEqual(Array.from({ length: 20 }, (_, i) => i + 1));
  });

  it('指定名称：FLYV 与 Firefly', () => {
    const flyv = brands.find((b) => b.slug === 'flyv')!;
    expect(flyv.name).toBe('FLYV');
    expect(flyv.nameEn).toBe('FLYV');
    const firefly = brands.find((b) => b.slug === 'firefly')!;
    expect(`${firefly.name} ${firefly.nameEn ?? ''}`).toContain('Firefly');
    expect(JSON.stringify(brands)).not.toMatch(/Flyfire/i);
  });

  it('首页卡片导读为第三人称、长度 80–120 字', () => {
    for (const b of brands) {
      expect(b.cardBlurb.length, b.slug).toBeGreaterThanOrEqual(80);
      expect(b.cardBlurb.length, b.slug).toBeLessThanOrEqual(120);
      expect(b.cardBlurb, b.slug).not.toMatch(/我|笔者|全网最|100%/);
    }
    expect(new Set(brands.map((b) => b.cardBlurb)).size).toBe(20);
  });

  for (const b of brands) {
    describe(b.name, () => {
      it('slug 合法', () => expect(b.slug).toMatch(/^[a-z0-9-]+$/));
      it('推广链接为 https', () => expect(b.affiliateUrl).toMatch(/^https:\/\/[^\s]+$/));
      it('至少一个周期套餐，价格与流量为正数', () => {
        const cycles = b.plans.filter((p) => p.kind === 'cycle');
        expect(cycles.length).toBeGreaterThan(0);
        for (const p of b.plans) {
          for (const v of Object.values(p.prices)) expect(v).toBeGreaterThan(0);
          if (p.gb !== null) expect(p.gb).toBeGreaterThan(0);
          if (p.kind === 'oneTime') expect(p.oneTimePrice).toBeGreaterThan(0);
        }
      });
      it('长周期月均不高于月付（推算值除外允许相等）', () => {
        for (const p of b.plans.filter((x) => x.kind === 'cycle' && x.prices.month)) {
          for (const [c, price] of Object.entries(p.prices) as [Cycle, number][]) {
            expect(price / CYCLE_MONTHS[c]).toBeLessThanOrEqual((p.prices.month as number) + 1e-9);
          }
        }
      });
      it('编辑内容齐全', () => {
        expect(b.editorial.summary.length).toBeGreaterThan(40);
        expect(b.editorial.highlights.length).toBeGreaterThanOrEqual(2);
        expect(b.editorial.cautions.length).toBeGreaterThanOrEqual(2);
        expect(b.faq.length).toBeGreaterThanOrEqual(3);
      });
      it('宽带测速地区节点数之和等于总数', () => {
        for (const t of b.tests) {
          if (t.kind === 'broadband') {
            expect(t.regions.reduce((s, r) => s + r.nodes, 0)).toBe(t.nodes);
            expect(t.regions.reduce((s, r) => s + r.responded, 0)).toBe(t.responded);
          }
          if (t.kind === 'vendor') {
            expect(t.regions.reduce((s, r) => s + r.nodes, 0)).toBe(t.nodes);
            // MB/s 与 Mbps 换算误差应在 1 MB/s 舍入范围内
            for (const r of t.regions) expect(Math.abs(r.mbs * 8 - r.mbps)).toBeLessThanOrEqual(8);
          }
        }
      });
      it('没有任何字段被标记为已核实（目前无外部核验证据）', () => {
        expect(Object.values(b.fieldStatus)).not.toContain('verified');
      });
    });
  }

  it('不同品牌的编辑摘要互不相同', () => {
    expect(new Set(brands.map((b) => b.editorial.summary)).size).toBe(brands.length);
  });

  it('宽带延迟图的提供方与图片页脚一致：5 家品牌站长提供，灵动云为站长提供', () => {
    const providers = Object.fromEntries(
      brands.flatMap((b) => b.tests.filter((t) => t.kind === 'broadband').map((t) => [b.slug, t.kind === 'broadband' ? t.provider : null])),
    );
    expect(providers).toEqual({
      lingdongyun: 'webmaster',
      twilight: 'brand',
      flycat: 'brand',
      invisible: 'brand',
      laddercloud: 'brand',
      flyv: 'brand',
    });
    for (const b of brands) {
      for (const t of b.tests) {
        if (t.kind === 'broadband') expect(t.source.startsWith(t.provider === 'brand' ? '品牌站长提供' : '站长提供')).toBe(true);
      }
    }
  });
});
