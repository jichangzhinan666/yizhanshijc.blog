import type { Brand, BrandTag } from '../types';
import type { BrandInput } from './helpers';
import lingdongyun from './lingdongyun';
import twilight from './twilight';
import breezenet from './breezenet';
import flycat from './flycat';
import dalaoyun from './dalaoyun';
import invisible from './invisible';
import laddercloud from './laddercloud';
import flyv from './flyv';
import wavenet from './wavenet';
import wuyou from './wuyou';
import firefly from './firefly';
import onlyrabbit from './onlyrabbit';
import lingmao from './lingmao';
import quanqiuyun from './quanqiuyun';
import kuajie from './kuajie';
import flashleap from './flashleap';
import sogo from './sogo';
import stardream from './stardream';
import lightspeed from './lightspeed';
import u1s1 from './u1s1';
import { entryPlan, maxCycleGb } from '../../lib/calc';
import { CARD_BLURB, EDITORIAL_RANK } from '../editorial';

const raw: BrandInput[] = [
  lingdongyun, twilight, breezenet, flycat, dalaoyun, invisible, laddercloud, flyv, wavenet, wuyou,
  firefly, onlyrabbit, lingmao, quanqiuyun, kuajie, flashleap, sogo, stardream, lightspeed, u1s1,
];

export function computeTags(b: BrandInput): BrandTag[] {
  const tags: BrandTag[] = [];
  const entry = entryPlan(b.plans);
  if (entry && (entry.prices.month ?? Infinity) <= 20) tags.push('budget');
  if (maxCycleGb(b.plans) >= 1500) tags.push('heavy');
  if (b.plans.some((p) => p.kind === 'annualMini')) tags.push('annualMini');
  if (b.plans.some((p) => p.kind === 'oneTime')) tags.push('oneTime');
  if (b.plans.some((p) => p.kind === 'dedicated')) tags.push('dedicated');
  if (b.plans.some((p) => p.kind === 'cycle' && p.prices.half !== undefined)) tags.push('halfYear');
  if (b.regions.length > 5) tags.push('multiRegion');
  if (b.platforms.some((p) => /Linux|路由/.test(p))) tags.push('router');
  if (/不支持退款/.test(b.support.refund) && !/特殊商品/.test(b.support.refund)) tags.push('noRefund');
  if (b.tests.some((t) => t.kind === 'broadband')) tags.push('hasBroadbandTest');
  return tags;
}

function rankOf(slug: string): number {
  const r = EDITORIAL_RANK[slug];
  if (r === undefined) throw new Error(`品牌 ${slug} 缺少 editorialRank（src/data/editorial.ts）`);
  return r;
}
function blurbOf(slug: string): string {
  const t = CARD_BLURB[slug];
  if (!t) throw new Error(`品牌 ${slug} 缺少首页卡片导读（src/data/editorial.ts）`);
  return t;
}

/** 按编辑推荐顺序（editorialRank）排列；不按价格、节点数或名称排序 */
export const brands: Brand[] = raw
  .map((b) => ({ ...b, tags: computeTags(b), editorialRank: rankOf(b.slug), cardBlurb: blurbOf(b.slug) }))
  .sort((a, b) => a.editorialRank - b.editorialRank);

export function getBrand(slug: string): Brand | undefined {
  return brands.find((b) => b.slug === slug);
}

/** 暂不推荐（资料保留，不再更新）的品牌名单，来自 00_总目录.md */
export const notRecommended = [
  '极连云', '光年梯', '宇宙云', '二猫云', '一翻云', '边缘节点', '可信云', '速界', '快狸', '榴莲云', '闪电云', '环球云', '神行云', '云界云',
];
