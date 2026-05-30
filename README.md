# KillerQueen Portfolio

Andy Chen 的个人网站 — Next.js 15 (App Router) + Tailwind CSS + TypeScript.

单页 portfolio：Hero / About / Work / Projects / Contact 五个区块，深色科技感 + 紫青色高亮。

---

## 本地跑起来

需要 Node 18.18+。

```bash
cd _personal/portfolio-site
npm install
npm run dev
```

浏览器打开 http://localhost:3000

---

## 改内容（90% 的修改只动这一个文件）

所有文字、链接、项目、经历都在 [`lib/data.ts`](./lib/data.ts)。

要改：
- **基本信息（姓名、tagline、社交链接）** → 改 `profile`
- **About 那三段** → 改 `about`
- **工作经历** → 改 `experience`（按时间倒序）
- **项目卡片** → 改 `projects`（`highlight: true` 的会显示在顶部大卡）
- **技能标签** → 改 `skills`

文件里有几个 `// TODO:` 标记，是需要你补全的地方（邮箱、Alibaba 实习被截断的描述、FORTIS Lab 的具体研究方向）。

---

## 改风格

- **颜色** → [`tailwind.config.ts`](./tailwind.config.ts) 里的 `colors` 部分。当前用紫 (`#a78bfa`) + 青 (`#22d3ee`)
- **字体** → [`app/globals.css`](./app/globals.css) 顶部的 Google Fonts import。当前 Inter + JetBrains Mono
- **背景渐变 / 噪点** → 也在 `globals.css` 里

---

## 部署到 Vercel（免费 + 5 分钟搞定）

### 1. 把代码推到 GitHub

```bash
cd _personal/portfolio-site
git init
git add .
git commit -m "init portfolio"

# 在 https://github.com/new 新建一个空仓库，例如叫 killerqueen-site
git remote add origin https://github.com/KillerQueen-Z/killerqueen-site.git
git branch -M main
git push -u origin main
```

### 2. 连 Vercel

1. 去 https://vercel.com/signup，用 GitHub 登录
2. Dashboard 点 **Add New → Project**
3. Import 刚才那个仓库
4. 框架自动识别为 Next.js，**全部默认**，点 Deploy
5. ~30 秒后会拿到一个 `xxx.vercel.app` 的网址

之后每次 `git push`，Vercel 会自动重新部署。

### 3. 绑自己的域名（可选）

1. 在 Namecheap / Porkbun / Cloudflare 买个域名（`andychen.dev`、`killerqueen.ai` 这种）
2. Vercel 项目里 **Settings → Domains** 添加域名
3. Vercel 会告诉你要加哪条 DNS 记录，去域名注册商后台填上
4. 等几分钟 SSL 自动配好

---

## 文件结构

```
portfolio-site/
├── app/
│   ├── layout.tsx       # HTML 外壳、metadata
│   ├── page.tsx         # 把所有 section 拼到一起
│   └── globals.css      # 全局样式 + 背景
├── components/
│   ├── Nav.tsx          # 顶部导航
│   ├── Hero.tsx         # 首屏
│   ├── Section.tsx      # 通用 section 标题样式
│   ├── About.tsx
│   ├── Work.tsx
│   ├── Projects.tsx
│   └── Contact.tsx
├── lib/
│   └── data.ts          # ← 所有内容在这里
├── tailwind.config.ts
└── package.json
```

---

## 后续可以加的东西

- **Blog** — 加 `app/blog/[slug]/page.tsx` 用 MDX 写文章
- **暗 / 亮模式切换** — Tailwind 的 `dark:` + `next-themes`
- **动效** — Framer Motion，给 hero 文字加打字机或滚动 reveal
- **简历下载按钮** — 把 PDF 放到 `public/resume.pdf`，hero 加个 button
- **Open Graph 大图** — `app/opengraph-image.tsx` 自动生成，分享到 X / LinkedIn 时好看
