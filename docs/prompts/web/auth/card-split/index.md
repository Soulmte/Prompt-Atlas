---
title: 卡内分栏登录
description: 整屏居中一块 70% 宽的大卡，左介绍右表单，和全屏分屏是两种版式。
category: web-auth
kind: [登录]
tags: [登录, 布局, 卡片]
stack: Tailwind CSS + React
featured: true
updated: 2026-11-30
outline: false
---

# 卡内分栏登录

和「分屏登录页」的区别：那个是两栏铺满整个视口，这个是**一块有边界的卡片浮在背景上**，两侧留白。

<PromptPreview src="/previews/web/auth/card-split.html" label="auth / card-split" :height="560">
72% 宽的大卡居中，左区浅底放价值主张，右区白底放表单。四周留白让它在浅色页面上"浮"起来。
</PromptPreview>

<div class="pa-prompt-head">
  <h2>提示词</h2>
  <PromptLangSwitch />
</div>

::: promptlang en

<p class="pa-prompt-label">简版 · 一段话</p>

```text
Build a centered split-card sign-in page with Tailwind CSS. A 72%-wide floating card (max 980px, 468px tall, rounded 20px) on a light grid background: the left column in warm beige holds the brand, a two-line headline, three checked benefits and social proof pinned to the bottom; the right column in white holds email, password, a remember-me row and a primary button. Below 880px collapse to one column and hide the left content entirely.
```

<p class="pa-prompt-label">完整版 · 含尺寸、状态与禁止项</p>

```text
Build a centered split-card sign-in page with Tailwind CSS and React (TypeScript).

Stage
- Full viewport, background #eae6de with a 40px grid overlay at 5% black opacity.
- Center the card with grid place-items center; the stage itself carries no content.

Card
- Width 72% (max 980px), height 468px, radius 20px, overflow hidden.
- Two equal columns. Shadow: 0 40px 90px -50px rgba(26,26,26,.55) plus a 1px hairline ring at 6% opacity.
- This is a floating card, not a full-bleed split. The surrounding stage must stay visible on all four sides.

Left column (intro)
- Background #f1ede5, padding 34px, vertical flex.
- Brand row: 24px rounded-7px black tile + 12.5px semibold name, 9px gap, 26px bottom margin.
- H2: 22px, weight 650, line-height 1.35, letter-spacing -0.025em, max-width 300px so it wraps to two lines.
- Three benefit rows: 14px check icon in #15803d, 8px gap, 12px text in #4a463f. Phrase each as an outcome, not a feature name.
- Pin the social proof to the bottom with margin-top: auto — a 1px top divider, three overlapping 22px avatars (2px light border), then "2,300+ 个团队在用" at 10.5px.

Right column (form)
- White background, padding 34px 38px, vertically centered content.
- H1 "欢迎回来": 22px weight 650. Subline 12.5px neutral-500: "登录以继续你的工作区。"
- Fields: label 11.5px above a 38px input, radius 8px. Focus: border #141414 + 3px 7% ring.
- Row below: "记住我" checkbox left, "忘记密码？" right, both 11.5px.
- Primary button: full width, 38px, radius 8px, #141414.
- Footer line: "还没有账号？免费开始", centered, 11.5px.

Responsive
- Below 880px: the card becomes a single column, width 100% minus 32px, height auto.
- The intro column collapses to a compact brand header (logo + one-line heading) directly above the form, and the benefit list + social proof are hidden. Do not stack them below the form — they would never be reached.

Technical requirements
- The card must never exceed 90vh; if content grows, the form column scrolls internally rather than clipping the button.
- Intro column text is capped at two lines per row; no ellipsis inside benefit rows.
- No hover lift on the card — it is a static page, not an interactive tile.
```
:::

::: promptlang zh

<p class="pa-prompt-label">简版 · 一段话</p>

```text
用 Tailwind CSS 构建一个居中分栏卡片登录页。浅色网格背景上放一张 72% 宽（最大 980px、高 468px、圆角 20px）的浮起卡片：左栏暖米色，放品牌、两行标题、三条带勾的要点和贴底的社会证明；右栏纯白，放邮箱、密码、记住我行和主按钮。低于 880px 折叠为单列，左栏内容整体隐藏。
```

<p class="pa-prompt-label">完整版 · 含尺寸、状态与禁止项</p>

```text
用 Tailwind CSS 和 React（TypeScript）构建一个居中的卡内分栏登录页。

舞台
- 撑满视口，背景 #eae6de，叠一层 40px、5% 黑色透明度的网格。
- 用 grid place-items center 居中卡片；舞台本身不放任何内容。

卡片
- 宽 72%（最大 980px），高 468px，圆角 20px，溢出裁切。
- 两等列。阴影 0 40px 90px -50px rgba(26,26,26,.55)，外加 1px、6% 透明度的描边。
- 这是一张浮起来的卡片，不是铺满的分屏。四周的背景必须露出来。

左列（介绍）
- 背景 #f1ede5，内边距 34px，纵向 flex。
- 品牌行：24px 圆角 7px 黑色方块 + 12.5px 半粗名称，间距 9px，下边距 26px。
- H2：22px，字重 650，行高 1.35，letter-spacing -0.025em，最大宽度 300px，保证换成两行。
- 三条价值点：14px 勾图标（#15803d），间距 8px，12px 文字（#4a463f）。每条写成结果，不是功能名。
- 社会证明用 margin-top: auto 贴底：1px 顶分隔线、三个重叠的 22px 头像（2px 浅色描边），然后「2,300+ 个团队在用」10.5px。

右列（表单）
- 白底，内边距 34px 38px，内容垂直居中。
- H1「欢迎回来」：22px 字重 650。副标题 12.5px 次要色：「登录以继续你的工作区。」
- 字段：label 11.5px 在 38px 输入框上方，圆角 8px。焦点：边框 #141414 + 3px、7% 外环。
- 下方一行：「记住我」勾选在左，「忘记密码？」在右，均 11.5px。
- 主按钮：满宽，38px，圆角 8px，#141414。
- 页脚一行：「还没有账号？免费开始」，居中，11.5px。

响应式
- 低于 880px：卡片变单列，宽度 100% 减 32px，高度自适应。
- 介绍列折叠成紧凑的品牌头（logo + 一行标题），直接放在表单上方；价值点和社会证明隐藏。不要把它们堆到表单下面——永远不会有用户滚到那里。

技术要求
- 卡片高度不得超过 90vh；内容变多时让表单列内部滚动，而不是把按钮裁掉。
- 介绍列每行最多两行文字，价值点内不要出现省略号。
- 卡片不要做 hover 上浮——这是静态页，不是可点击的磁贴。
```
:::

## 为什么这样写

**「72% + 最大 980」两个值都要给。** 只写百分比，超宽屏上卡片会拉到 1300px 以上，左右留白消失，看起来又变成全屏分屏；只写最大值，窄屏上又会贴边。

**左列用 `margin-top: auto` 贴底放社会证明。** 不用这个，社会证明会跟在价值点后面浮在中间，左下的空白就浪费了。

**移动端直接隐藏左列，而不是堆到下面。** 手机用户打开登录页只想填表，让他先滑过三条价值点再看到表单，是明显的负优化。

**禁止 hover 上浮。** 卡片是静态容器，加位移会让人误以为可以点开。

## 变体

- **左列改深色**：背景换 #141414 配白字，卡片对比更强，适合品牌感重的产品。
- **左列放截图**：把价值点换成一张产品图，注意图要 4 : 3 且顶部对齐，不要拉伸。
- **右列加第三方登录**：在表单顶部插两个并排的 OAuth 按钮，主按钮权重不变。
