/**
 * 用品牌数据重新生成 README 中的“机场梯子推荐 TOP 20”表格。
 * 用法：npm run readme:top20
 * 只替换 README 中 <!-- TOP20:START --> 与 <!-- TOP20:END --> 之间的内容。
 * 计算口径与首页卡片（src/components/Top20Card.astro）一致。
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { brands } from '../src/data/brands';
import { EDITORIAL_RANK_DATE } from '../src/data/editorial';
import { SITE } from '../src/data/site';
import { summarize, yuan } from '../src/lib/format';

const NA = '暂无资料';
const README = new URL('../README.md', import.meta.url);
const START = '<!-- TOP20:START -->';
const END = '<!-- TOP20:END -->';

function annualOf(b: (typeof brands)[number]) {
  const ys = b.plans
    .filter((p) => p.kind === 'cycle' && !/限时/.test(p.name) && p.prices.year !== undefined)
    .map((p) => ({ price: p.prices.year as number, derived: !!p.derived?.includes('year') }));
  const listed = ys.filter((y) => !y.derived);
  return (listed.length ? listed : ys).sort((x, y) => x.price - y.price)[0];
}

const esc = (s: string) => s.replace(/\|/g, '\\|');

const rows = brands.map((b) => {
  const s = summarize(b);
  const a = annualOf(b);
  const en = b.nameEn && b.nameEn !== b.name ? `<br><sub>${esc(b.nameEn)}</sub>` : '';
  const monthly = s.entryMonthly !== null ? `${yuan(s.entryMonthly)} / ${s.entryGb} GB` : NA;
  const annual = a ? `${yuan(a.price)}（≈${yuan(a.price / 12)}/月${a.derived ? '，推算' : ''}）` : NA;
  const perGb = s.bestPerGb !== null ? `¥${s.bestPerGb.toFixed(3)}` : NA;
  const nodes = `${b.nodeTotal} 个 · ${b.regions.length} 地区`;
  const tests = b.tests.length > 0 ? `${b.tests.length} 条` : NA;
  const url = new URL(`/brands/${b.slug}/`, SITE.url).href;
  return `| ${b.editorialRank} | [${esc(b.name)}](${url})${en} | ${monthly} | ${annual} | ${s.maxGb} GB | ${perGb} | ${nodes} | ${tests} |`;
});

const block = [
  START,
  `| 顺序 | 品牌 | 最低常规月付 | 最低年付 | 最大月流量 | 最低每 GB | 节点（官方资料） | 测速记录 |`,
  `|:-:|---|--:|--:|--:|--:|---|--:|`,
  ...rows,
  '',
  `<sub>编辑推荐顺序 ${EDITORIAL_RANK_DATE} 版｜资料日期 ${SITE.dataDate}｜由 \`npm run readme:top20\` 根据 \`src/data/brands\` 生成，请勿手动修改表格。</sub>`,
  END,
].join('\n');

const md = readFileSync(README, 'utf8');
const i = md.indexOf(START);
const j = md.indexOf(END);
if (i < 0 || j < 0) throw new Error('README 中缺少 TOP20 标记');
writeFileSync(README, md.slice(0, i) + block + md.slice(j + END.length));
console.log(`已更新 README 中的 TOP ${rows.length} 表格。`);
