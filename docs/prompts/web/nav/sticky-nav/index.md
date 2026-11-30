---
title: 吸顶导航
description: 毛玻璃底、32px 行高、44px 触控目标，滚动前后只变一层背景。
category: web-nav
tags: [导航, 吸顶, 移动端菜单]
stack: Tailwind CSS + React
updated: 2026-11-30
outline: false
---

# 吸顶导航

导航的评判标准只有一个：**在任何滚动位置，用户都能判断自己在哪、能去哪。**

<PromptPreview src="/previews/web/nav/sticky-nav.html" label="nav / sticky" :height="560">
半透明毛玻璃底 + 1px 下边框，菜单项 32px 行高但点击区域 44px，右侧只保留一个填色按钮。
</PromptPreview>

<div class="pa-prompt-head">
  <h2>提示词</h2>
  <PromptLangSwitch />
</div>

::: promptlang en
```text
Build a sticky top navigation bar with Tailwind CSS and React (TypeScript).

Bar
- Height 60px, position sticky at top 0, z-index 10.
- Background rgba(251,250,249,0.82) with backdrop-filter: saturate(180%) blur(12px).
- Single bottom border 1px #eae6df. No shadow, even after scrolling.
- Horizontal padding 28px. Three zones: brand (left), links (center-left), actions (right, pushed with margin-left auto).

Brand
- 22px rounded-6px black tile containing a 12px inline SVG chevron pair, then the wordmark at 14px weight 650, letter-spacing -0.01em. Total gap 9px.

Links
- Horizontal list, 2px gaps. Each item: 32px tall, 0 11px padding, radius 7px, 13px text in #4a463f.
- Hover: background #f2efe9 and text #1a1a1a. The current page item uses #1a1a1a at weight 500 and no background.
- Keep the hit area at least 44px tall by adding vertical padding on the anchor while keeping the visual pill at 32px.

Actions
- "登录" as a plain text link (32px, 13px, neutral-700, hover darkens).
- "免费开始" as the only filled element: 32px tall, 0 14px padding, radius 7px, background #141414, white 13px medium.
- Never give both actions equal weight.

Responsive
- Below 860px: hide the link list, show a 44x44 hamburger button on the right that opens a full-width dropdown panel with the same links at 16px and 12px vertical padding. Keep the "免费开始" button visible; hide only "登录".

Technical requirements
- The nav must stay readable over both light and dark page sections — that is why the background is translucent with blur rather than solid white.
- Focus-visible outline: 2px solid #141414 with 2px offset, applied to every link and button.
- No layout shift on scroll: the bar has a fixed height and never changes padding.
```
:::

::: promptlang zh
```text
用 Tailwind CSS 和 React（TypeScript）构建一个吸顶导航栏。

导航栏
- 高度 60px，sticky 固定在 top 0，z-index 10。
- 背景 rgba(251,250,249,0.82)，配合 backdrop-filter: saturate(180%) blur(12px)。
- 只有一条 1px 下边框 #eae6df。即使滚动后也不加阴影。
- 左右内边距 28px。三个区域：品牌（左）、链接（中左）、操作（右，用 margin-left auto 推到底）。

品牌
- 22px 圆角 6px 黑色方块，内含 12px 内联 SVG 双箭头，后面跟 14px 字重 650 的文字标，letter-spacing -0.01em。总间距 9px。

链接
- 横向列表，间距 2px。每项：高 32px，内边距 0 11px，圆角 7px，13px 文字，颜色 #4a463f。
- 悬停：背景 #f2efe9，文字 #1a1a1a。当前页项用 #1a1a1a 配字重 500，不加背景。
- 在锚点上加垂直内边距，让点击区域至少 44px 高，同时保持视觉胶囊为 32px。

操作区
- 「登录」为纯文字链接（32px，13px，neutral-700，悬停加深）。
- 「免费开始」是唯一填色元素：高 32px，内边距 0 14px，圆角 7px，背景 #141414，白色 13px 中等字重。
- 绝不能让两个操作权重相同。

响应式
- 低于 860px：隐藏链接列表，右侧显示 44x44 汉堡按钮，点击展开全宽下拉面板，链接 16px、垂直内边距 12px。保留「免费开始」按钮，只隐藏「登录」。

技术要求
- 导航在浅色和深色区块上都必须清晰可读——这就是背景要用半透明加模糊而不是纯白的原因。
- 焦点样式：2px 实线 #141414 加 2px 偏移，应用于每个链接和按钮。
- 滚动时不得出现布局位移：高度固定，任何情况下都不改内边距。
```
:::

## 为什么这样写

**视觉高度和点击高度分开写。** 32px 的胶囊好看，但手指点不准。让锚点留 44px 的垂直内边距、视觉仍保持 32px，是移动端最容易漏掉的一条。

**禁止滚动后加阴影。** 很多实现在滚动时切换阴影，结果页面每次滚动都有一次视觉跳动。固定 1px 下边框更稳。

**毛玻璃是为了跨背景。** 导航下方可能是浅色首屏，也可能是深色区块，纯白底会在深色区"断"出一条白带。

**只给一个填色按钮。** 登录和注册同等权重时，两个按钮互相削弱，点击率是两者都下降。

## 变体

- **置顶公告条**：在导航上方加 36px 高的公告条，滚动时公告条消失、导航吸顶，注意用 `sticky top-0` 而不是 JS 监听滚动。
- **带下拉菜单**：把"产品"改成可展开的分组，面板宽度对齐触发项，左侧分组标题 + 右侧两项说明。
- **放大镜搜索**：在 actions 左侧插入一个 32px 图标按钮，点击展开全宽输入框，`Esc` 关闭。
