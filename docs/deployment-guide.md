# 部署指南（Cloudflare Pages）

> **状态：未部署。**开发过程中没有 Cloudflare 账号权限，以下步骤需要作者操作。完成前请不要对外声称网站已上线。

## 1. 本地确认

```powershell
npm install
npm test
npm run build
```

`npm run build` 最后应输出“全部通过。”。产物在 `dist/`。

## 2. 推送到 Git 仓库

项目目前不是 Git 仓库。建议：

```powershell
git init
git add .
git commit -m "Initial site"
```

然后推送到 GitHub 或 GitLab 的**私有或公开**仓库。`.gitignore` 已排除 `node_modules/`、`dist/`、`.env*`。

## 3. 创建 Cloudflare Pages 项目

Cloudflare 控制台 → Workers & Pages → Create → Pages → Connect to Git，选择仓库后填写：

| 设置 | 值 |
|---|---|
| Framework preset | Astro |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node.js 版本 | 环境变量 `NODE_VERSION` = `22`（或更新的 LTS） |

可选环境变量（Settings → Environment variables，Production）：

- `PUBLIC_BING_VERIFICATION`：Bing 的 msvalidate.01 内容值；
- `PUBLIC_GOOGLE_VERIFICATION`：Google 的验证内容值。

`INDEXNOW_KEY` 不需要加到 Cloudflare，也不要写进代码；它只在本机运行提交脚本时使用。

不想连接 Git 时，也可以直接上传：

```powershell
npx wrangler pages deploy dist --project-name yizhanshijc-blog
```

（需要先运行 `npx wrangler login`。）

## 4. 绑定域名

Pages 项目 → Custom domains → 添加 `yizhanshijc.blog`，再添加 `www.yizhanshijc.blog`。域名的 DNS 在 Cloudflare 时会自动创建记录。

### www 跳转到主域名

`_redirects` 只能匹配路径，不能匹配主机名，所以在 Cloudflare 控制台配置：

Rules → Redirect Rules → Create rule：

- 条件：Hostname equals `www.yizhanshijc.blog`
- 动作：Dynamic redirect，表达式 `concat("https://yizhanshijc.blog", http.request.uri.path)`，状态码 301，保留查询字符串。

### HTTPS

SSL/TLS → Edge Certificates → 打开 Always Use HTTPS。`_headers` 已经设置 HSTS（max-age 一年，不含 preload）。

## 5. 上线后检查

```powershell
curl.exe -sI https://yizhanshijc.blog/
curl.exe -s https://yizhanshijc.blog/robots.txt
curl.exe -s https://yizhanshijc.blog/sitemap.xml
curl.exe -sI https://www.yizhanshijc.blog/
curl.exe -sI https://yizhanshijc.blog/not-exist/
```

预期：首页 200；www 返回 301 到主域名；不存在的页面返回 404 并显示站点的 404 页。

然后按 [bing-webmaster-guide.md](bing-webmaster-guide.md) 提交搜索引擎。

## 文件说明

| 文件 | 作用 |
|---|---|
| `public/_headers` | 安全响应头；`/_astro/*` 长期缓存；不屏蔽爬虫 |
| `public/_redirects` | 少量路径跳转（如 `/recommend` → `/airport-recommendation/`） |
| `dist/404.html` | Pages 自动用作 404 页面 |
