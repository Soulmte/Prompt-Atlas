---
title: 产品首屏
description: 居中标题 + 主次分明的双按钮 + 底部露出产品界面，用渐隐代替截图。
category: web-hero
tags: [首屏, 标题, CTA]
stack: Tailwind CSS + React
featured: true
updated: 2026-11-30
outline: false
---

# 产品首屏

居中排版，但不能只有居中。产品界面从底部露出、被视口裁掉一半，是让首屏"有内容"又不用放截图的关键做法。

<PromptPreview src="/previews/web/hero/product-hero.html" label="hero / product" :height="560">
标题两行、强调词用马克笔底色、按钮一实一虚，底部用一个纯 CSS 画的控制台替身露出半截。
</PromptPreview>

<div class="pa-prompt-head">
  <h2>提示词</h2>
  <PromptLangSwitch />
</div>

::: promptlang en
```text
Build a centered product hero section with Tailwind CSS and React (TypeScript).

Container
- Full viewport height, max-width 1100px, centered, padding-top 52px.
- Background #fbfaf9. Body text color #1a1a1a. No gradients on the background.

Content stack (centered, text-center)
- Status pill: inline-flex, height 26px, 1px border #e3e0da, rounded-full, white background, 11.5px text, a 5px green dot on the left. Copy: "Public beta · 无需信用卡". Margin-bottom 26px.
- H1: 46px, weight 650, line-height 1.12, letter-spacing -0.035em, max-width 640px, two lines with an explicit line break.
  Highlight exactly four consecutive characters with a marker effect: background linear-gradient(transparent 62%, #fde68a 62%). Do not use gradient text.
- Subheading: 15.5px, line-height 1.7, color #6b665d, max-width 500px, one or two lines.
- Actions row: gap 10px, margin-bottom 40px.
  Primary: 42px tall, padding 0 20px, rounded-lg, bg #1a1a1a, white text.
  Secondary: same size, white background, 1px border #dedad3, dark text.
  Only the primary button gets a filled background — never give both equal weight.

Product visual
- Below the actions, a browser-like mock: max-width 720px, top corners rounded 12px, 1px border #e3e0da with no bottom border, white background.
- This block must be cut by the viewport bottom — do not scale it down to fit. It should read as "the product continues below the fold".
- Inside the mock: a 34px title bar with three 7px dots and a rounded address bar; a 150px sidebar with five grey placeholder bars (the first one darker); a main area with three metric cards and one line chart drawn as inline SVG.
- The chart is a single 1.6px stroke path plus a 5% black fill underneath. No chart library.
- Overall mock shadow: 0 18px 40px -28px rgba(26,26,26,0.4).

Technical requirements
- No images, no external assets — everything drawn with CSS or inline SVG.
- The H1 line break must be explicit (two <span> blocks or <br>), not left to wrapping.
- Text stays exactly as specified.
```
:::

::: promptlang zh
```text
用 Tailwind CSS 和 React（TypeScript）构建一个居中的产品首屏。

容器
- 撑满视口高度，最大宽度 1100px，居中，顶部内边距 52px。
- 背景 #fbfaf9，正文颜色 #1a1a1a。背景不要加任何渐变。

内容堆叠（居中，text-center）
- 状态胶囊：inline-flex，高 26px，1px 边框 #e3e0da，rounded-full，白底，11.5px 文字，左侧一个 5px 绿点。文案：「Public beta · 无需信用卡」。下边距 26px。
- H1：46px，字重 650，行高 1.12，letter-spacing -0.035em，最大宽度 640px，两行，并显式换行。
  用马克笔效果高亮连续四个字：background linear-gradient(transparent 62%, #fde68a 62%)。不要用渐变文字。
- 副标题：15.5px，行高 1.7，颜色 #6b665d，最大宽度 500px，一到两行。
- 按钮行：间距 10px，下边距 40px。
  主按钮：高 42px，内边距 0 20px，rounded-lg，bg #1a1a1a，白字。
  次按钮：尺寸相同，白底，1px 边框 #dedad3，深色字。
  只有主按钮可以填色，绝不能让两个按钮权重相同。

产品视觉
- 按钮下方放一个浏览器式 mock：最大宽度 720px，上圆角 12px，1px 边框 #e3e0da，无下边框，白底。
- 这个块必须被视口底部裁断，不要缩小塞进首屏。要读作「产品还在下面」。
- mock 内部：34px 标题栏（三个 7px 圆点 + 一个圆角地址栏）；150px 侧边栏带五条灰色占位条（第一条更深）；主区域放三张指标卡和一条折线图。
- 折线图是一根 1.6px 描边路径加下方 5% 黑色填充，不要用图表库。
- mock 整体阴影：0 18px 40px -28px rgba(26,26,26,0.4)。

技术要求
- 不用图片、不用外部资源，所有图形用 CSS 或内联 SVG 画。
- H1 的换行必须显式指定（两个 span 块或 br），不能交给自动换行。
- 文案严格按上述内容。
```
:::

## 为什么这样写

**标题写死两行。** 不指定换行位置时，模型会把标题排成一行很长或三行很碎；指定两行 + 断点，节奏才稳定。

**强调用马克笔底色而不是渐变文字。** `linear-gradient(transparent 62%, #fde68a 62%)` 只染下半截，像荧光笔划过去。渐变文字是这轮生成最容易出现的 AI 味标志。

**要求产品图被视口裁断。** 完整塞进首屏的截图会让页面显得像 PPT；裁掉一半，视觉上"内容还没结束"，也更省高度。

**两个按钮必须不等权。** 都填色时用户会犹豫点哪个。次按钮只描边，是这一屏最容易做对也最容易被做错的地方。

## 变体

- **左对齐版**：把 `text-center` 换成 `text-left`，内容容器改为两列，右侧放产品图，移动端单列堆叠。
- **加社交证明**：在按钮下方加一行「已有 2,300 个团队在用」，字号 12.5px、灰色，不要做成数字大卡。
- **深色首屏**：背景换 `#0f0f0f`，文字白，马克笔底色换成 `rgba(253,230,138,0.22)`。
