---
title: 品牌分屏 · 邮箱登录
description: 左侧表单卡片，右侧深色品牌证言，整屏高度，窄屏自动折叠。
category: web-auth
kind: [登录]
tags: [登录, 分屏, 表单, OAuth]
stack: Tailwind CSS + React
featured: true
updated: 2026-11-30
outline: false
---

# 品牌分屏 · 邮箱登录

左侧表单卡片，右侧深色品牌证言板，整屏高度。

<PromptPreview src="/previews/web/auth/split-signin.html" label="auth / split-signin" :height="560">
左表单、右深色证言板。宽度低于 1024px 时右侧整块隐藏，表单占满全宽——这是这类布局最容易被漏掉的一步。
</PromptPreview>

<div class="pa-prompt-head">
  <h2>提示词</h2>
  <PromptLangSwitch />
</div>

::: promptlang en

<p class="pa-prompt-label">简版 · 一段话</p>

```text
Build a full-height split-screen sign-in page with Tailwind CSS. On the left, a centered login card (~360px wide) with a logo, an email and password field, a "Remember me" checkbox with a "Forgot password?" link on the same row, a full-width primary button, and a divider before a "Continue with Google" outline button. On the right half, a solid brand-colored panel with a large headline and a short testimonial, hidden below the lg breakpoint. Use rounded-xl inputs, subtle borders, and clear focus rings.
```

<p class="pa-prompt-label">完整版 · 含尺寸、状态与禁止项</p>

```text
Build a full-height split-screen sign-in page with Tailwind CSS and React (TypeScript).

Layout
- Two equal columns filling 100vh. Left: white background, content centered both axes. Right: solid #111111, content aligned bottom-left.
- Below the lg breakpoint (1024px), hide the right column entirely and let the form column take full width.

Left column (sign-in card)
- Card width max-w-[340px], no border, no shadow.
- 34px rounded-square logo block (rounded-lg bg-neutral-900), margin-bottom 22px.
- Heading "Welcome back": 26px, font-semibold, tracking-tight.
- Subheading "Sign in to continue to your account.": 13.5px, text-neutral-500, margin-bottom 26px.
- Each field: label above input, 12.5px font-medium text-neutral-700, 6px gap.
- Inputs: height 40px, rounded-lg, border border-neutral-200, px-3, 13.5px text.
  Focus state: focus:border-neutral-900 focus:ring-4 focus:ring-neutral-900/10 focus:outline-none.
- Email placeholder "you@example.com"; password placeholder six dots.
- Single row below the password: "Remember me" checkbox on the left, "Forgot password?" link on the right, both 12.5px, justify-between.
- Primary button: full width, 40px, rounded-lg, bg-neutral-900, white 13.5px medium, hover bg-black.
- Divider: centered "OR" (11px, tracking-wider, text-neutral-400) with 1px rules on both sides.
- Secondary button: full width, 40px, rounded-lg border border-neutral-200, inline Google SVG logo at 15px + "Continue with Google".
- Footer: "New here? Create an account", centered, 12.5px, link in medium weight.

Right column (brand panel)
- Background #111111, white text, padding 40px, content pinned to the bottom.
- A subtle radial highlight in the top-right (white at 8% opacity fading out) so the flat black does not look empty.
- Quote: 21px, medium weight, line-height 1.5, tracking-tight, max-width 420px.
- Attribution below: 12.5px, text-neutral-400, format "Name — Role, Company".

Technical requirements
- Semantic form: <form>, <label htmlFor> on every input, <button type="submit">.
- Every interactive element keeps a visible focus ring; never remove outlines.
- No external icon or font dependencies; inline the Google logo as SVG.
- Keep the copy exactly as written. Do not add extra fields, social buttons, or a "sign up with email" option.
```
:::

::: promptlang zh

<p class="pa-prompt-label">简版 · 一段话</p>

```text
用 Tailwind CSS 构建一个整屏分栏登录页。左侧是一张约 360px 宽的居中登录卡：logo、邮箱与密码输入框、同一行里的「记住我」复选框和「忘记密码？」链接、满宽主按钮，以及分隔线后的「使用 Google 继续」描边按钮。右侧是一块品牌色实心面板，放一句大标题和一条简短证言，在 lg 断点以下隐藏。输入框用 rounded-xl 圆角、克制的边框和清晰的焦点环。
```

<p class="pa-prompt-label">完整版 · 含尺寸、状态与禁止项</p>

```text
用 Tailwind CSS 和 React（TypeScript）构建一个整屏高度的左右分屏登录页。

布局
- 两列等宽，撑满 100vh。左侧白底，内容水平垂直居中；右侧纯色 #111111，内容靠左下对齐。
- 低于 lg 断点（1024px）时，右侧整列隐藏，表单列占满全宽。

左列（登录卡片）
- 卡片宽度 max-w-[340px]，无边框、无阴影。
- 顶部一个 34px 圆角方块 logo（rounded-lg bg-neutral-900），下边距 22px。
- 标题「Welcome back」：26px，font-semibold，tracking-tight。
- 副标题「Sign in to continue to your account.」：13.5px，text-neutral-500，下边距 26px。
- 每个字段：label 在输入框上方，12.5px，font-medium，text-neutral-700，间距 6px。
- 输入框：高 40px，rounded-lg，border border-neutral-200，px-3，文字 13.5px。
  焦点态：focus:border-neutral-900 focus:ring-4 focus:ring-neutral-900/10 focus:outline-none。
- 邮箱占位符「you@example.com」；密码占位符六个点。
- 密码下方一行：左侧「Remember me」复选框，右侧「Forgot password?」链接，均为 12.5px，两端对齐。
- 主按钮：满宽，40px，rounded-lg，bg-neutral-900，白色 13.5px 中等字重，hover bg-black。
- 分隔线：居中的「OR」（11px，tracking-wider，text-neutral-400），两侧各一条 1px 细线。
- 次按钮：满宽，40px，rounded-lg border border-neutral-200，内联 Google SVG logo 15px +「Continue with Google」。
- 底部：「New here? Create an account」，居中，12.5px，链接中等字重。

右列（品牌面板）
- 背景 #111111，白色文字，内边距 40px，内容贴底。
- 右上角加一层极淡的径向高光（白色 8% 透明度向外淡出），避免纯黑显得空。
- 引言：21px，中等字重，行高 1.5，tracking-tight，最大宽度 420px。
- 下方署名：12.5px，text-neutral-400，格式为「姓名 — 职位，公司」。

技术要求
- 语义化表单：<form>、每个输入框配 <label htmlFor>、<button type="submit">。
- 所有可交互元素保留可见焦点环，不要移除 outline。
- 不引用任何外部图标或字体，Google logo 用内联 SVG。
- 文案严格按上述内容，不要额外增加字段、第三方登录按钮或「用邮箱注册」选项。
```
:::

## 为什么这样写

**宽度写成具体数值**（`max-w-[340px]`、40px 高）。只说"居中卡片"时，模型通常会生成一张占满半屏的大卡片，视觉重心全错。

**明确焦点态。** 输入框的 focus 样式是最常被省略的细节，而它是这个页面唯一真正影响可用性的地方。`ring-4 ring-neutral-900/10` 比"加个边框"更容易被正确还原。

**规定右侧面板的内容贴底。** 证言放在垂直居中位置会显得像占位符；贴底并留 40px 内边距，才有杂志插图的感觉。

**写死"不要加东西"。** 不写的话，几乎每次生成都会多出"Sign up"标签页、GitHub 按钮、隐私协议勾选框。

## 变体

- **改成注册页**：把卡片复制一份，字段换成姓名 + 邮箱 + 密码，标题改 "Create your account"，并在密码下加一行 `At least 8 characters.`。
- **右侧换成产品截图**：把深色块替换成 `bg-neutral-100` 的容器，内部放一张 `object-cover` 的产品图，同样在 lg 以下隐藏。
- **保持品牌色**：把 `neutral-900` 全部替换成品牌色，但注意仅用于按钮和 logo，输入框边框仍保持中性灰。
