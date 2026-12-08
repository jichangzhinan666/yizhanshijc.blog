#!/usr/bin/env node
/**
 * 构建后检查（零依赖）：扫描 dist/ 中的 HTML，报告
 *  - 站内链接 / 图片 / 资源指向不存在的文件
 *  - title 或 meta description 重复、缺失、过长
 *  - 每页 H1 数量不为 1
 *  - canonical 缺失或与页面路径不一致
 *  - 公开代码中疑似泄露的订阅链接 / 密钥
 *  - sitemap 中出现 noindex 页面
 * 有错误时退出码为 1。
 */
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIST = fileURLToPath(new URL('../dist/', import.meta.url));
const SITE = 'https://yizhanshijc.blog';
const errors = [];
const warns = [];

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

if (!existsSync(DIST)) {
  console.error('dist/ 不存在，请先运行 astro build');
  process.exit(1);
}

const files = walk(DIST);
const htmlFiles = files.filter((f) => f.endsWith('.html'));
const urlOf = (f) => {
  const r = '/' + relative(DIST, f).split(sep).join('/');
  return r.endsWith('/index.html') ? r.slice(0, -10) : r;
};

function resolveTarget(href) {
  const clean = decodeURIComponent(href.split('#')[0].split('?')[0]);
  if (!clean) return true;
  const p = join(DIST, clean);
  if (existsSync(p) && statSync(p).isFile()) return true;
  if (existsSync(join(p, 'index.html'))) return true;
  return false;
}

const titles = new Map();
const descs = new Map();
const pageInfo = new Map();
const attr = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];

for (const f of htmlFiles) {
  const html = readFileSync(f, 'utf8');
  const url = urlOf(f);
  const is404 = url === '/404.html' || url === '/404/';
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1]?.trim();
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
  const noindex = /<meta name="robots" content="[^"]*noindex/.test(html);
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  pageInfo.set(url, { noindex });

  if (!title) errors.push(`${url}: 缺少 <title>`);
  else {
    if (!titles.has(title)) titles.set(title, []);
    titles.get(title).push(url);
    if (title.length > 60) warns.push(`${url}: title 较长（${title.length} 字符）`);
  }
  if (!desc) errors.push(`${url}: 缺少 meta description`);
  else {
    if (!descs.has(desc)) descs.set(desc, []);
    descs.get(desc).push(url);
    if (desc.length > 160) warns.push(`${url}: description 超过 160 字符（${desc.length}）`);
  }
  if (h1 !== 1) errors.push(`${url}: H1 数量为 ${h1}`);
  if (!is404) {
    if (!canonical) errors.push(`${url}: 缺少 canonical`);
    else if (canonical !== SITE + url) errors.push(`${url}: canonical 不一致 → ${canonical}`);
  }

  // 去掉内联脚本正文，避免把 JS 模板字符串里的 <a href="${...}"> 当成真实链接
  const markup = html.replace(/(<script\b[^>]*>)[\s\S]*?<\/script>/g, '$1</script>');
  for (const m of markup.matchAll(/<(a|link|img|script|source)\b[^>]*>/g)) {
    const tag = m[0];
    for (const name of ['href', 'src']) {
      const v = attr(tag, name);
      if (!v || !v.startsWith('/') || v.startsWith('//')) continue;
      if (!resolveTarget(v)) errors.push(`${url}: 失效的站内引用 ${v}`);
    }
    if (m[1] === 'a') {
      const href = attr(tag, 'href') || '';
      const internal = href.startsWith('/') && !href.startsWith('//');
      if (internal && !/\.[a-z0-9]+($|[?#])/i.test(href) && !href.split(/[?#]/)[0].endsWith('/')) {
        warns.push(`${url}: 站内链接缺少结尾斜杠 ${href}`);
      }
      if (/^https?:/.test(href) && !href.startsWith(SITE) && /推广|sponsored/.test(tag) && !/rel="[^"]*sponsored/.test(tag)) {
        errors.push(`${url}: 推广链接缺少 rel=sponsored ${href}`);
      }
    }
    if (m[1] === 'img' && attr(tag, 'alt') === undefined) errors.push(`${url}: 图片缺少 alt`);
  }
}

for (const [t, urls] of titles) if (urls.length > 1) errors.push(`重复 title「${t}」: ${urls.join(', ')}`);
for (const [d, urls] of descs) if (urls.length > 1) errors.push(`重复 description: ${urls.join(', ')}（${d.slice(0, 30)}…）`);

// 敏感信息扫描：订阅链接、常见密钥格式
const SECRET = [/\/api\/v1\/client\/subscribe\?token=/i, /[?&]token=[A-Za-z0-9]{16,}/, /sk-[A-Za-z0-9]{20,}/, /AKIA[0-9A-Z]{16}/, /(vmess|vless|trojan|ss|ssr|hysteria2?):\/\/[A-Za-z0-9]/i];
for (const f of files.filter((x) => /\.(html|js|json|xml|txt)$/.test(x))) {
  const txt = readFileSync(f, 'utf8');
  for (const re of SECRET) if (re.test(txt)) errors.push(`${urlOf(f)}: 疑似敏感信息 ${re}`);
}

// sitemap 检查
const smPath = join(DIST, 'sitemap.xml');
if (!existsSync(smPath)) errors.push('缺少 sitemap.xml');
else {
  const sm = readFileSync(smPath, 'utf8');
  const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(SITE, ''));
  for (const l of locs) {
    const info = pageInfo.get(l);
    if (!info) errors.push(`sitemap 中的 ${l} 没有对应页面`);
    else if (info.noindex) errors.push(`sitemap 包含 noindex 页面 ${l}`);
  }
  for (const [u, info] of pageInfo) {
    if (!info.noindex && u.endsWith('/') && !locs.includes(u)) warns.push(`可索引页面 ${u} 不在 sitemap 中`);
  }
  if ([...sm.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].some((m) => m[1] > new Date().toISOString().slice(0, 10))) {
    errors.push('sitemap 中存在未来日期的 lastmod');
  }
}

console.log(`检查了 ${htmlFiles.length} 个 HTML 页面，${files.length} 个文件。`);
for (const w of warns) console.log('  [提示] ' + w);
for (const e of errors) console.log('  [错误] ' + e);
if (errors.length) {
  console.log(`\n共 ${errors.length} 个错误。`);
  process.exit(1);
}
console.log('全部通过。');
