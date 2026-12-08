/**
 * 从品牌资料生成 docs/brand-data-audit.md 的“逐品牌明细”部分。
 * 用法：npx vite-node scripts/brand-audit.ts > docs/_brand-audit-detail.md
 * 资料更新后重新运行，避免文档与网站内容不一致。
 */
import { brands } from '../src/data/brands/index';
import { FIELD_STATUS_LABEL } from '../src/data/types';

const FIELD_LABEL: Record<string, string> = {
  plans: '套餐价格', officialSite: '官网', nodes: '节点', coupon: '优惠码',
  thirdPartyClient: '第三方客户端', serviceStatus: '服务状态', refund: '退款', streaming: '流媒体',
};
const KIND: Record<string, string> = { broadband: '宽带客户端延迟', manual: '站长手动测速', vendor: '品牌方测速' };

const out: string[] = [];
for (const b of brands) {
  out.push(`### ${b.editorialRank}. ${b.name}（资料编号 ${b.no}）（\`${b.slug}\`）`, '');
  const testLabel = (t: (typeof b.tests)[number]) => (t.kind === 'broadband' ? `${KIND[t.kind]}（${t.provider === 'brand' ? '品牌站长提供' : '站长提供'}）` : KIND[t.kind]);
  out.push(`- 资料文件：\`${b.sourceFile}\`；套餐 ${b.plans.length} 个；测速：${b.tests.map(testLabel).join('、') || '**无**'}；官网字段：${b.officialSite ? '有' : '**缺**'}`);
  out.push('- 字段状态：' + Object.entries(b.fieldStatus).map(([k, v]) => `${FIELD_LABEL[k] ?? k} ${FIELD_STATUS_LABEL[v]}`).join(' · '));
  if (b.conflicts.length) {
    out.push('- 资料冲突 / 缺失：');
    for (const c of b.conflicts) out.push(`  - ${c}`);
  } else out.push('- 资料冲突 / 缺失：未发现');
  out.push('');
}
console.log(out.join('\n'));
