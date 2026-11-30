---
title: 移动端信息流
description: 状态栏、分段切换、卡片列表与底部标签栏，按 375 × 812 设计。
category: app-feed
tags: [信息流, 标签栏, 移动端]
stack: Tailwind CSS + React
platform: app
featured: true
updated: 2026-11-30
outline: false
---

# 移动端信息流

和 Web 列表不同，这一屏要同时处理状态栏、安全区、拇指区和底部固定标签栏。

<PromptPreview src="/previews/app/feed/mobile-feed.html" label="app / mobile-feed" device="mobile" :height="720">
375 × 812 的完整屏幕：顶部状态栏、分段胶囊、一张通栏大卡 + 三张横向卡、底部四个标签。所有可点区域不小于 44px。
</PromptPreview>

<div class="pa-prompt-head">
  <h2>提示词</h2>
  <PromptLangSwitch />
</div>

::: promptlang en
```text
Build a mobile feed screen with Tailwind CSS and React (TypeScript). Design for a 375 × 812 viewport.

Safe areas
- Top status bar (9:41 + signal/battery placeholders): 14px top padding, 22px horizontal.
- Bottom home indicator: 22px tall with a centered 116 × 4 px rounded bar. The tab bar sits above it and must never overlap it.
- All content keeps 16-20px horizontal padding; nothing touches the screen edge.

Header
- Row with title "今日" (22px, weight 680, tracking-tight) and a 30px circular avatar pushed right.
- Segmented pills below: 28px tall, rounded-full, inactive background #ece9e2 with 12px neutral text, active solid #1a1a1a with white text, 6px gap.

Feed
- Vertical list, 10px gap, starting 12px below the segments.
- First item is a lead card: a full-width cover placeholder (86px, radius 10px), then a 10.5px meta line, a 15px/600 title, and a 2-line description.
- Remaining items are horizontal: 62px rounded thumbnail on the left, text column on the right with meta (author · time), title at 13.5px clamped to 2 lines, description at 11.5px neutral-500 clamped to 2 lines.
- Every title and description uses line clamping. Never shrink the font or let text push the card height.

Tab bar
- Fixed at the bottom: 64px plus a 12px bottom inset.
- Four equal columns, 19px icon above a 9.5px label; inactive neutral-400, active #1a1a1a weight 600.
- Background rgba(255,255,255,0.92) with backdrop blur and a 1px top border.

Technical requirements
- No hover states anywhere — touch devices have none.
- Every tappable row is at least 44px tall; tab targets are 64px.
- Use line-clamp for overflow, never a smaller font size.
- Do not add a floating action button; this screen is read-only.
```
:::

::: promptlang zh
```text
用 Tailwind CSS 和 React（TypeScript）构建一个移动端信息流屏幕。按 375 × 812 视口设计。

安全区
- 顶部状态栏（9:41 + 信号/电池占位）：上内边距 14px，左右 22px。
- 底部 Home 指示条：高 22px，中间一条 116 × 4 px 的圆角条。标签栏在它上方，绝不能重叠。
- 所有内容保持 16-20px 左右内边距，任何元素都不贴屏幕边缘。

头部
- 一行：标题「今日」（22px，字重 680，tracking-tight），右侧 30px 圆形头像。
- 下方分段胶囊：高 28px，rounded-full，未选中背景 #ece9e2 配 12px 次要色文字，选中为 #1a1a1a 实色配白字，间距 6px。

列表
- 竖向排列，间距 10px，距分段胶囊 12px。
- 第一项是通栏卡：整宽封面占位（86px，圆角 10px），然后是 10.5px 的元信息行、15px/600 的标题、两行描述。
- 其余为横向卡：左侧 62px 圆角缩略图，右侧文字列，含元信息（作者 · 时间）、13.5px 标题（截断两行）、11.5px 次要色描述（截断两行）。
- 所有标题和描述都必须用行截断。不要缩小字号，也不要让文字把卡片撑高。

标签栏
- 固定在底部：64px 高度 + 12px 底部内边距。
- 四等分，19px 图标在上、9.5px 文字在下；未选中 neutral-400，选中 #1a1a1a 字重 600。
- 背景 rgba(255,255,255,0.92) + 背景模糊，顶部 1px 边框。

技术要求
- 任何地方都不要 hover 态——触屏没有悬停。
- 每个可点行至少 44px 高；标签栏目标为 64px。
- 溢出用行截断处理，不要用更小的字号。
- 不要加浮动操作按钮，这一屏是只读的。
```
:::

## 为什么这样写

**先写安全区。** 移动端预览最容易翻车的地方是内容贴边、标签栏压住 Home 条。把 375 × 812、状态栏、指示条尺寸写死后，生成结果才是一块"屏幕"而不是一个窄网页。

**明确禁止 hover。** 不写这条，模型会把 Web 那套 `hover:bg-neutral-50` 直接搬过来，在真机上是死代码。

**行截断写死。** 卡片高度由内容决定时，标题一长整列就参差不齐。`line-clamp` 比调字号可靠。

**读屏不加 FAB。** 信息流加浮动按钮会让拇指区被遮挡，且和"只读"的定位冲突。

## 变体

- **带下拉刷新**：列表顶部加 40px 的刷新提示区，静止时隐藏，下拉时露出。
- **改为双列瀑布流**：`grid-cols-2`，封面比例 4 : 3，文字只保留标题一行。
- **置顶公告**：在分段胶囊下方插入一条 36px 的公告条，可关闭，关闭后高度塌陷而不是留白。
