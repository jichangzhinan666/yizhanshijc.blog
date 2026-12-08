# Bing 站长工具与 IndexNow 指南

> **状态：未验证、未提交。**作者尚未提供 Bing 验证文件、验证码或 IndexNow key。代码里没有放任何伪造的验证文件。以下步骤需要在网站部署后由作者操作。

## 1. 添加站点并验证

登录 Bing Webmaster Tools → Add a site → 输入 `https://yizhanshijc.blog/`。

推荐方式（任选其一）：

### 方式 A：从 Google Search Console 导入

如果已经在 Google Search Console 验证过，直接选择 Import，最快。

### 方式 B：meta 标签

1. 在 Bing 选择 “HTML Meta Tag”，复制 `content="..."` 里的值；
2. Cloudflare Pages → Settings → Environment variables → 添加 `PUBLIC_BING_VERIFICATION` = 该值；
3. 重新部署；确认首页源代码出现 `<meta name="msvalidate.01" content="...">`；
4. 回到 Bing 点击 Verify。

### 方式 C：BingSiteAuth.xml 文件

1. 在 Bing 选择 “XML File”，下载 `BingSiteAuth.xml`；
2. 放到项目的 `public/BingSiteAuth.xml`（不要改内容）；
3. 构建并部署；确认 `https://yizhanshijc.blog/BingSiteAuth.xml` 能打开；
4. 回到 Bing 点击 Verify。

## 2. 提交 Sitemap

Bing Webmaster → Sitemaps → Submit sitemap → `https://yizhanshijc.blog/sitemap.xml`。

robots.txt 中已经声明 sitemap 地址。sitemap 只包含可索引页面（目前 48 个），lastmod 是真实修改日期。

## 3. IndexNow

IndexNow 让 Bing 更快发现**实际变化**的页面。只在内容真的新增、修改或删除时提交。

### 一次性设置

1. 生成 key（8–128 位字母数字），例如在 PowerShell 中：
   ```powershell
   -join ((48..57)+(97..102) | Get-Random -Count 32 | ForEach-Object {[char]$_})
   ```
2. 设置环境变量并写入 key 文件：
   ```powershell
   $env:INDEXNOW_KEY = "<你的 key>"
   node scripts/indexnow.mjs --write-key
   ```
   这会生成 `public/<key>.txt`。部署后确认 `https://yizhanshijc.blog/<key>.txt` 能打开。

### 每次更新后

```powershell
$env:INDEXNOW_KEY = "<你的 key>"
node scripts/indexnow.mjs /brands/flyv/ /pricing/ --dry-run
node scripts/indexnow.mjs /brands/flyv/ /pricing/
```

或者提交 sitemap 中 lastmod 不早于某个日期的全部 URL：

```powershell
node scripts/indexnow.mjs --changed-since 2026-12-07
```

脚本打印接口的真实 HTTP 状态码。200 / 202 只表示请求被接受，不代表已经收录。

## 4. Google Search Console（可选）

添加网域或网址前缀资源。网址前缀方式可用 HTML 标签：把 content 值设为 `PUBLIC_GOOGLE_VERIFICATION` 环境变量并重新部署。然后在 “站点地图” 提交 `sitemap.xml`。

## 5. 上线后观察

- Bing “网站扫描（Site Scan）”：检查 SEO 问题；
- “搜索效果”：两到四周后查看实际展示的查询词，用来校正 [seo-keyword-map.md](seo-keyword-map.md) 和 [search-intent-analysis.md](search-intent-analysis.md)；
- “URL 检查”：确认品牌页和文章已被收录。
