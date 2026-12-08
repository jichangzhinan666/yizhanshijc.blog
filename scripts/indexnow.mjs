#!/usr/bin/env node
/**
 * IndexNow 提交脚本：只提交本次变更的 URL。
 *
 * 用法：
 *   $env:INDEXNOW_KEY = "<你的 key>"
 *   node scripts/indexnow.mjs /brands/flyv/ /pricing/          # 提交指定路径
 *   node scripts/indexnow.mjs --changed-since 2026-12-07       # 提交 sitemap 中 lastmod ≥ 该日期的 URL
 *   加 --dry-run 只打印不提交
 *
 * 前提：
 *   1) key 文件 /<key>.txt（内容为 key）已部署在站点根目录。
 *      构建前运行 `node scripts/indexnow.mjs --write-key` 会把它写入 public/。
 *   2) key 只通过环境变量提供，不要写进代码仓库。
 * 脚本输出的是 IndexNow 接口的真实返回码；200/202 表示请求被接受，不代表已经收录。
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const HOST = 'yizhanshijc.blog';
const SITE = `https://${HOST}`;
const KEY = process.env.INDEXNOW_KEY;
const args = process.argv.slice(2);
const dry = args.includes('--dry-run');

if (!KEY || !/^[A-Za-z0-9-]{8,128}$/.test(KEY)) {
  console.error('未设置有效的 INDEXNOW_KEY 环境变量（8–128 位字母、数字或短横线）。');
  process.exit(1);
}

if (args.includes('--write-key')) {
  writeFileSync(new URL(`../public/${KEY}.txt`, import.meta.url), KEY);
  console.log(`已写入 public/${KEY}.txt（请确认 .gitignore 是否需要忽略它）。`);
  process.exit(0);
}

let urls;
const sinceIdx = args.indexOf('--changed-since');
if (sinceIdx >= 0) {
  const since = args[sinceIdx + 1];
  const sm = new URL('../dist/sitemap.xml', import.meta.url);
  if (!existsSync(sm)) { console.error('请先构建（dist/sitemap.xml 不存在）。'); process.exit(1); }
  const xml = readFileSync(sm, 'utf8');
  urls = [...xml.matchAll(/<url><loc>([^<]+)<\/loc><lastmod>([^<]+)<\/lastmod><\/url>/g)]
    .filter((m) => m[2] >= since)
    .map((m) => m[1]);
} else {
  urls = args.filter((a) => a.startsWith('/')).map((p) => SITE + p);
}

if (!urls.length) { console.error('没有需要提交的 URL。'); process.exit(1); }
if (urls.length > 10000) { console.error('单次最多 10000 个 URL。'); process.exit(1); }

const payload = { host: HOST, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: urls };
console.log(`准备提交 ${urls.length} 个 URL：\n  ` + urls.join('\n  '));
if (dry) { console.log('--dry-run：未提交。'); process.exit(0); }

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});
console.log(`IndexNow 返回 HTTP ${res.status} ${res.statusText}`);
if (![200, 202].includes(res.status)) process.exit(1);
