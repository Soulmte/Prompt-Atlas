---
title: 分析面板
description: 三个指标卡 + 趋势图 + 异常列表，指标按「决策依据 / 确认信号 / 背景」分级。
category: web-dashboard
tags: [Dashboard, 指标, 图表]
stack: Tailwind CSS + React
updated: 2026-11-30
outline: false
---

# 分析面板

后台界面的密度高于营销页，所以留白不是重点，**分层才是**。三个指标必须能回答"要不要动手"。

<PromptPreview src="/previews/web/dashboard/analytics-overview.html" label="dashboard / analytics" :height="560">
左侧图标栏 52px、顶栏 54px、三个指标卡等宽、趋势图占剩余高度、底部两行异常列表。指标数值用等宽数字对齐。
</PromptPreview>

<div class="pa-prompt-head">
  <h2>提示词</h2>
  <PromptLangSwitch />
</div>

::: promptlang en
```text
Build an analytics overview dashboard with Tailwind CSS and React (TypeScript).

Shell
- Full-height flex layout: 52px icon rail on the left, content fills the rest.
- Icon rail: white background, right border 1px #e7e3dc, a 22px rounded black logo tile at the top, then three 30px icon buttons (30px tap targets are acceptable only because this is a desktop tool). Active item uses #f2efe9 background.
- Top bar: 54px, white, bottom border. Contains H2 "概览" (13.5px semibold), a live badge (5px green dot + "实时", #ecfdf5 background), and a segmented range control pinned right with options 1h / 24h / 7d.

KPI row
- Three equal cards, gap 10px, white, 1px border #e7e3dc, radius 10px, padding 12px 13px.
- Label row: 10.5px neutral-500 with a 5px status dot. Only the metric that currently needs attention gets a red dot; the rest use a grey dot.
- Value: 22px weight 650, font-variant-numeric tabular-nums, unit at 11px neutral-500 on the same baseline.
- Delta line: 10.5px. Rising error metrics use #b91c1c, improving latency/cost metrics use #15803d. Never rely on color alone — the text must also say "较昨日 +1.8 个百分点".

Trend card
- Fills the remaining vertical space. White, border, radius 10px.
- Header row: metric name 11.5px semibold on the left, aggregation note ("每 10 分钟聚合") 10.5px on the right.
- Chart: inline SVG, no chart library. Three horizontal gridlines at 1px #f2efe9, one 1.6px stroke path, a 7% red fill underneath, and a 3px endpoint dot. The path must trend upward at the end to match the red KPI.
- Below the chart: a compact two-column list. First row is a header (10px, neutral-400). Rows: monospace endpoint on the left, impact text in the middle, a status pill right-aligned. Pills: "异常" on #fef2f2/#b91c1c, "观察" on #fffbeb/#b45309.

Technical requirements
- Every number uses tabular numerals so columns align.
- Do not add a chart legend, a date picker, or a filter bar. The range control is the only filter.
- Dark text on white cards; page background stays #f7f6f3 to separate surfaces without borders everywhere.
```
:::

::: promptlang zh
```text
用 Tailwind CSS 和 React（TypeScript）构建一个分析概览面板。

外壳
- 整屏 flex 布局：左侧 52px 图标栏，内容区占满剩余宽度。
- 图标栏：白底，右边框 1px #e7e3dc，顶部一个 22px 圆角黑色 logo 方块，下面三个 30px 图标按钮（30px 点击区只在桌面工具里可接受）。选中项背景 #f2efe9。
- 顶栏：高 54px，白底，下边框。包含 H2「概览」（13.5px 半粗）、一个实时徽标（5px 绿点 +「实时」，#ecfdf5 背景）、右侧固定一个分段范围控件（1h / 24h / 7d）。

指标行
- 三张等宽卡片，间距 10px，白底，1px 边框 #e7e3dc，圆角 10px，内边距 12px 13px。
- 标签行：10.5px neutral-500，前面一个 5px 状态点。只有当前需要关注的那个指标用红点，其余用灰点。
- 数值：22px 字重 650，font-variant-numeric tabular-nums，单位 11px neutral-500 与数值同基线。
- 变化行：10.5px。上升的错误类指标用 #b91c1c，改善的延迟/成本类指标用 #15803d。绝不能只靠颜色——文字里必须同时写出「较昨日 +1.8 个百分点」。

趋势卡
- 占满剩余竖向空间。白底，边框，圆角 10px。
- 标题行：指标名 11.5px 半粗在左，聚合说明（「每 10 分钟聚合」）10.5px 在右。
- 图表：内联 SVG，不用图表库。三条 1px #f2efe9 横向网格线，一条 1.6px 描边路径，下方 7% 红色填充，末端一个 3px 圆点。路径末端必须上扬，与红色指标一致。
- 图表下方：紧凑的两列列表。首行是表头（10px，neutral-400）。每行：左侧等宽字体端点名，中间影响描述，右侧状态胶囊。「异常」用 #fef2f2/#b91c1c，「观察」用 #fffbeb/#b45309。

技术要求
- 所有数字使用等宽数字，保证列对齐。
- 不要图表图例、日期选择器或筛选栏。范围控件是唯一的筛选。
- 卡片内深色文字配白底；页面背景保持 #f7f6f3，靠表面色差分隔，不必到处加边框。
```
:::

## 为什么这样写

**指标只有一个红点。** 三个都标红等于没有优先级。让当前最该关注的那一个承担视觉权重，是面板设计的核心动作。

**delta 必须带文字说明。** 只靠红绿箭头，色弱用户读不出方向；而且"涨了"是好是坏取决于指标——错误率涨是坏，延迟降是好。

**图表不用库。** 一条折线加三条网格线，用库会带进几百 KB 和一套自己的配色。原生长这样反而更贴近设计稿。

**明确禁止筛选栏。** 24 小时概览页加筛选栏，是把"看状态"变成"做分析"，使用频次高的面板最怕这个。

## 变体

- **多页签版**：顶栏加"概览 / 接口 / 部署"三个 tab，注意 tab 切换不改变页面框架，只换主体。
- **表格主视图**：把趋势图换成可排序表格，指标卡保留，适合以排查为主的场景。
- **空数据态**：所有数值显示 `—` 而不是 0，并加一行"数据源未连接，检查探针状态"，避免被读成"一切正常"。
