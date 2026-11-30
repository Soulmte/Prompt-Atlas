# Prompt Atlas

一个纯静态的**界面构建提示词库**：每条提示词对应一个 UI 区块（登录页、定价表、Hero、Bento 特性区……），
配一张真实渲染的预览，粘进 v0 / Cursor / Claude 就能出可用的组件代码。

不需要服务器、数据库或后台，构建产物直接部署到 GitHub Pages。

## 它解决什么

- **提示词可直接执行**：英文构建指令，写死尺寸、间距、状态和禁止项，不是"做一个好看的页面"。
- **预览是真的**：每条配一个独立 HTML 文件，用 iframe 嵌在页面里。看的和抄的是同一套数值。
- **按区块分类**：认证表单、首屏 Hero、特性区块、定价页、社会证明、导航与页脚、后台与数据。
- **能搜到**：Pagefind 构建期建索引，搜索在浏览器里跑，零外部请求；产物缺失时回退到 `search.json`。

## 本地开发

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # 生成 dist + Pagefind 索引
npm run preview  # 预览构建产物
```

`dev` 和 `build` 都会先跑 `scripts/gen-data.mjs`，扫描 `docs/prompts/` 生成索引数据。

## 目录结构

```
docs/
  .vitepress/
    config.mts                    # 侧边栏按分类自动生成（详情页只展开当前分类）
    theme/
      components/PromptThumb.vue  # 缩略图（iframe 缩放）
      components/PreviewFrame.vue # 详情页大预览（PromptPreview）
  prompts/
    web/<区块>/index.md           # 分类页
    web/<区块>/<slug>/index.md    # 一条提示词的正文
    web/<区块>/<slug>/preview.html # 它的渲染预览（可选）
    app/feed/<slug>/...           # App 平台同理
    method/  other/               # 设计方法、其他
  public/previews/                # 构建产物：脚本会把 preview.html 复制到这里
  public/search.json              # 构建产物，不入库
```

一个样例的所有文件都在同一个子目录里，改内容不用在 md 和 public 之间来回找。
`gen-data.mjs` 会把 `preview.html` 复制到 `public/previews/<分类>/<slug>.html`，供 iframe 访问。

分类分四个 group：`Web` 与 `App`（两个平级平台，各自挂区块分类）、`设计方法`、`其他`。
group 和排序来自各分类 `index.md` 的 frontmatter；条目里的 `platform: app` 会让预览套上手机框。

## 新增一条提示词

两部分放在同一个目录里：

```
docs/prompts/web/auth/split-signin/
  index.md      # 提示词正文
  preview.html  # 渲染预览
```

Markdown 结构：

```markdown
---
title: 分屏登录页
description: 左侧表单卡片，右侧深色品牌证言，整屏高度，窄屏自动折叠。
category: web-auth
tags: [登录, 分屏, 表单]
stack: Tailwind CSS + React
updated: 2026-11-30
outline: false
---

# 分屏登录页

一句话说明这个界面在解决什么。

<PromptPreview src="/previews/web/auth/split-signin.html" label="auth / split-signin" :height="560">
预览说明：指出最值得注意的那一条约束。
</PromptPreview>

<div class="pa-prompt-head">
  <h2>提示词</h2>
  <PromptLangSwitch />
</div>

::: promptlang en

```text
Build a full-height split-screen sign-in page with Tailwind CSS and React (TypeScript).
...
```
:::

::: promptlang zh

```text
用 Tailwind CSS 和 React（TypeScript）构建一个整屏高度的左右分屏登录页。
...
```
:::

## 为什么这样写
## 变体
```

预览 HTML 要求：不引用外部资源，样式全内联，按 100% 宽度自适应，高度填满 `:height`。

保存后分类计数、首页精选和搜索索引都会在下次构建时更新，不需要手动注册。

## 部署到 GitHub Pages

1. 仓库推到 GitHub。
2. Settings → Pages → Source 选 **GitHub Actions**。
3. 推到 `main` 即触发 `.github/workflows/deploy.yml` 构建并发布。

`base` 自动从 `GITHUB_REPOSITORY` 推导：普通仓库用 `/<repo>/`，`<user>.github.io` 用 `/`。
本地构建默认 `/`，需要模拟时设置 `DOCS_BASE`。

## 设计取舍

选择静态站点而不是「GitHub Issues 当后端」：写入 GitHub 必须有令牌，放前端等于公开仓库写权限；
未认证 API 每小时 60 次，几个人同时打开就会耗尽。投稿因此改成 Issue 表单 + 人工合入。

预览不用图片：截图看不清细节、不能复制、和代码对不上。独立 HTML 预览和提示词是同一套数值，
可以「新窗口打开」放大、可以用开发者工具检查结构。
