---
title: Bento 特性网格
description: 一大四小的不对称网格，宽格配可视化，其余格只放因果一句。
category: web-features
tags: [Bento, 特性区, 网格]
stack: Tailwind CSS + React
updated: 2026-11-30
outline: false
---

# Bento 特性网格

Bento 的核心不是"格子好看"，是**用面积表达重要性**：最重要的特性拿两倍宽度并配一张可视化，其余各占一格。

<PromptPreview src="/previews/web/features/bento-grid.html" label="features / bento" :height="560">
2 : 3 的列比例，宽格左文右图，另外四格高度一致。每格只写一句因果，不堆参数。
</PromptPreview>

<div class="pa-prompt-head">
  <h2>提示词</h2>
  <PromptLangSwitch />
</div>

::: promptlang en
```text
Build a bento-style feature grid with Tailwind CSS and React (TypeScript).

Section header (left-aligned)
- H2: 22px, weight 650, letter-spacing -0.025em.
- One-line subhead: 12.5px, neutral-500, directly under the H2 with 4px gap.

Grid
- 3 columns, 2 rows. Row heights 1.15fr and 1fr so the top row breathes.
- Gap 10px. Total section padding 30px 36px.
- Cell 1 spans 2 columns (the primary feature). The remaining four cells occupy 1 column each.
- Below 768px, collapse to a single column and let every cell auto-height.

Cell anatomy
- 1px border #e7e3dc, radius 12px, white background, padding 16px, overflow hidden.
- 26x26 icon tile at the top: radius 7px, background #f4f1ec, a 14px inline SVG stroke icon at 1.7px. Use simple geometric paths — charts, shield, list, plus, arrow. No icon library.
- H3: 13px, weight 600, 5px below the icon.
- Body: 11.5px, line-height 1.6, neutral-500. One sentence, maximum 22 Chinese characters. Do not list parameters or version numbers.

Primary cell (span-2)
- Horizontal layout: text column on the left (flex 1), visualization on the right (flex 1, min-height 90px).
- Visualization: a rounded inset panel with a soft vertical gradient (#faf9f7 → #f4f1ec), containing 8 vertical bars with varied heights, aligned to the bottom, 5px apart. This represents throughput, not a real chart — no axes, no labels.
- Under the description, pin a monospace micro-label to the bottom: "rollout · 2.4s" at 10.5px neutral-400.

One inverted cell
- Exactly one cell uses a #141414 background with white text. Put the most security-sensitive feature there.
- Its icon tile becomes rgba(255,255,255,.1) with a white stroke; body text neutral-400.

Technical requirements
- No drop shadows. Depth comes from the border and one inverted cell only.
- Every cell must have the same border radius and internal padding so the grid reads as one system.
- Do not add hover animations; this is a static section.
```
:::

::: promptlang zh
```text
用 Tailwind CSS 和 React（TypeScript）构建一个 Bento 风格的特区块。

区块标题（左对齐）
- H2：22px，字重 650，letter-spacing -0.025em。
- 一行副标题：12.5px，neutral-500，紧跟 H2，间距 4px。

网格
- 3 列 2 行。行高分别 1.15fr 和 1fr，让上排更透气。
- 间距 10px，区块内边距 30px 36px。
- 第 1 格跨 2 列（主特性），其余四格各占 1 列。
- 低于 768px 时折叠为单列，每格高度自适应。

格子结构
- 1px 边框 #e7e3dc，圆角 12px，白底，内边距 16px，overflow hidden。
- 顶部 26x26 图标块：圆角 7px，背景 #f4f1ec，内部 14px 内联 SVG 描边图标，描边 1.7px。只用简单几何路径——图表、盾牌、列表、加号、箭头。不要引入图标库。
- H3：13px，字重 600，距图标下 5px。
- 正文：11.5px，行高 1.6，neutral-500。一句话，最多 22 个中文字。不要罗列参数或版本号。

主格（跨 2 列）
- 横向布局：左侧文字列（flex 1），右侧可视化（flex 1，最小高度 90px）。
- 可视化：圆角内嵌面板，柔和竖向渐变（#faf9f7 → #f4f1ec），内部 8 根高度不一的竖向柱子，底对齐，间距 5px。它代表吞吐量，不是真图表——没有坐标轴、没有标签。
- 描述下方贴底放一行等宽微标签：「rollout · 2.4s」，10.5px，neutral-400。

一个反色格
- 且只有一个格子用 #141414 背景配白字，放最与安全相关的那个特性。
- 它的图标块改成 rgba(255,255,255,.1) 白色描边；正文改 neutral-400。

技术要求
- 不要投影。层级只靠边框和一个反色格建立。
- 每格必须用相同的圆角和内边距，让整个网格读起来像一套系统。
- 不要加 hover 动效，这是静态区块。
```
:::

## 为什么这样写

**先定面积再定内容。** 写清「格 1 跨两列」之后，模型才会按重要程度分配文案长度；只给五段文字，它会平均分配，结果每格都像次要功能。

**限定每格一句话、22 字以内。** Bento 的失败模式高度一致：每格塞三条 bullet，网格退化成表格。

**只允许一格反色。** 两格以上反色时，视觉重心就散了，用户不知道该先看哪。

**可视化只准用几何图形。** 一旦允许放截图，生成结果会变成五张模糊的产品图占位。

## 变体

- **六格版**：改成 4 列 2 行，两格跨列，适合功能更多、篇幅更长的落地页。
- **产品截图版**：把宽格的柱状图换成 `object-cover` 的真实截图，其余格不变，注意截图必须和卡片同圆角。
- **移动端**：单列堆叠时，宽格改为纵向（先文后图），避免左右挤压。
