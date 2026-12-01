---
title: 居中注册卡片 · 双 OAuth
description: 单卡片、双 OAuth、条款勾选放在按钮上方，移动端不用改布局。
category: web-auth
kind: [注册]
tags: [注册, OAuth, 表单]
stack: Tailwind CSS + React
updated: 2026-11-30
outline: false
---

# 居中注册卡片 · 双 OAuth

和分屏版不同，这个版本把视觉重心全部收在一张卡上，适合没有品牌图可用、或者需要嵌入弹窗的场景。

<PromptPreview src="/previews/web/auth/centered-signup.html" label="auth / centered-signup" :height="560">
396px 单卡居中，两个 OAuth 按钮并排，条款勾选压在提交按钮上方——顺序调换会让转化率下降一截。
</PromptPreview>

<div class="pa-prompt-head">
  <h2>提示词</h2>
  <PromptLangSwitch />
</div>

::: promptlang en

<p class="pa-prompt-label">简版 · 一段话</p>

```text
Build a centered sign-up card with Tailwind CSS. A 396px card on a warm gray background: black logo tile, a "创建账号" heading, two side-by-side OAuth buttons (Google and GitHub), an "或使用邮箱" divider, email and password inputs with a helper line, a terms checkbox, a full-width primary button, and a footer login link. Keep the terms checkbox above the button and use rounded-lg inputs with visible focus rings.
```

<p class="pa-prompt-label">完整版 · 含尺寸、状态与禁止项</p>

```text
Build a centered sign-up card with Tailwind CSS and React (TypeScript).

Stage
- Full-height grid with place-items center. Page background #f4f2ed, so the white card separates without a heavy border.

Card
- Width 396px (max-width: calc(100% - 40px)), white, 1px border #e7e3dc, radius 14px, padding 26px 28px 22px.
- Shadow 0 20px 44px -32px rgba(26,26,26,.5) — soft and low, not a floating card.

Content order (must not be reordered)
1. 30px rounded-8px black logo tile, centered, 16px below.
2. H1 "Create your account": 21px, weight 650, letter-spacing -0.02em, centered.
3. Subhead 12.5px centered: "开始 14 天试用，不需要信用卡。"
4. Two OAuth buttons side by side, gap 8px, each 36px tall, 1px border #e3e0da, radius 8px. Left: Google with the inline multicolor SVG at 14px. Right: GitHub with a black inline mark. Both labels 12.5px.
5. Divider with the text "或使用邮箱" at 10.5px #b3ada3, 1px lines on both sides.
6. Email field, then password field. Labels 12px weight 500, inputs 38px tall, radius 8px, border #e3e0da, focus state border #141414 with a 3px ring at 8% opacity. Password helper text 10.5px #a3a3a3: "建议包含数字和大小写字母。"
7. Terms checkbox row: 11px, line-height 1.55, 13px checkbox, links in dark weight. The sentence must state what happens after the trial ends.
8. Full-width submit button: 38px, radius 8px, #141414, white 13px medium.
9. Footer separated by a 1px top border: "已经有账号？直接登录", 12px.

Copy rules
- Never put the terms checkbox below the submit button.
- The submit label is a verb: "创建账号". Do not write "提交" or "继续".
- Trial length and payment requirement must appear above the first input, not in fine print.

Technical requirements
- The card must stay usable at 360px width without horizontal scrolling.
- OAuth buttons must have accessible names containing the provider ("Continue with Google" as aria-label even if the visible label is just "Google").
- No carousel, no background illustration, no testimonial inside the card.
```
:::

::: promptlang zh

<p class="pa-prompt-label">简版 · 一段话</p>

```text
用 Tailwind CSS 构建一个居中的注册卡片。在暖灰背景上放一张 396px 的卡：黑色 logo 方块、「创建账号」标题、并排的 Google 与 GitHub 两个第三方按钮、「或使用邮箱」分隔线、带辅助说明的邮箱与密码输入框、条款勾选、满宽主按钮，以及底部的登录链接。条款勾选必须在按钮上方，输入框用 rounded-lg 和可见焦点环。
```

<p class="pa-prompt-label">完整版 · 含尺寸、状态与禁止项</p>

```text
用 Tailwind CSS 和 React（TypeScript）构建一个居中的注册卡片。

舞台
- 整屏高度，grid + place-items center。页面背景 #f4f2ed，让白卡片不用重边框就能分离。

卡片
- 宽度 396px（max-width: calc(100% - 40px)），白底，1px 边框 #e7e3dc，圆角 14px，内边距 26px 28px 22px。
- 阴影 0 20px 44px -32px rgba(26,26,26,.5)，要淡要低，不是悬浮感。

内容顺序（不得调整）
1. 30px 圆角 8px 黑色 logo 方块，居中，下边距 16px。
2. H1「Create your account」：21px，字重 650，letter-spacing -0.02em，居中。
3. 副标题 12.5px 居中：「开始 14 天试用，不需要信用卡。」
4. 两个 OAuth 按钮并排，间距 8px，各高 36px，1px 边框 #e3e0da，圆角 8px。左：Google 彩色内联 SVG 14px；右：GitHub 黑色内联图标。文字均为 12.5px。
5. 分隔线文字「或使用邮箱」，10.5px，#b3ada3，两侧 1px 细线。
6. 邮箱字段，然后密码字段。label 12px 字重 500，输入框高 38px，圆角 8px，边框 #e3e0da，焦点态边框 #141414 + 8% 透明度 3px 外环。密码辅助文案 10.5px #a3a3a3：「建议包含数字和大小写字母。」
7. 条款勾选行：11px，行高 1.55，13px 复选框，链接为深色中等字重。句子必须说明试用结束后会发生什么。
8. 满宽提交按钮：38px，圆角 8px，#141414，白色 13.5px 中等字重。
9. 顶部 1px 分隔线包裹的页脚：「已经有账号？直接登录」，12px。

文案规则
- 条款勾选绝不能放在提交按钮下方。
- 提交按钮用动词：「创建账号」。不要写「提交」或「继续」。
- 试用时长和是否需要付款必须出现在第一个输入框之前，不能藏在细则里。

技术要求
- 卡片在 360px 宽度下不得出现横向滚动。
- OAuth 按钮的无障碍名称必须包含服务商（即使可见文字只有「Google」，也要有 aria-label="Continue with Google"）。
- 卡片内不要轮播、不要背景插画、不要放证言。
```
:::

## 为什么这样写

**条款勾选必须在按钮上方。** 放下面时用户先点提交、再回来勾选，等于强迫一次失败操作。这个顺序在注册页里几乎没有争议。

**试用信息前置。** "14 天试用、不需要信用卡"放在副标题，直接消掉最大的两个犹豫点；放进页脚小字等于没写。

**OAuth 用并排而不是堆叠。** 两个并排只占一行的视觉重量，堆叠会让人以为要选一条"主路径"，反而增加决策。

**明确禁止轮播和插画。** 单卡片场景里加这些东西，会把注意力从表单本身移开。

## 变体

- **嵌在弹窗里**：去掉外层背景和阴影，卡片改 `rounded-none`，宽度由弹窗决定。
- **加密码强度**：在密码框下方加一条 3 段进度条（弱/中/强），不要用文字列表。
- **邀请制**：把邮箱字段换成邀请码字段，隐藏 OAuth，副标题改为"输入邀请码以继续"。
