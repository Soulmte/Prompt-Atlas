---
title: 三档定价表
description: 中间档用深色抬升，功能清单按用户关心程度排序，低于三档时给替代方案。
category: web-pricing
tags: [定价, 价格表, 订阅]
stack: Tailwind CSS + React
updated: 2026-11-30
outline: false
---

# 三档定价表

三档是定价页的默认解，但决定成败的不是卡片本身，而是**中间档为什么值得多付钱**。

<PromptPreview src="/previews/web/pricing/three-tier-pricing.html" label="pricing / three-tier" :height="560">
中间档用深色底 + 顶部黄牌抬升，功能列表前三行都是用户真正会对比的项，价格旁边始终跟着计费单位。
</PromptPreview>

<div class="pa-prompt-head">
  <h2>提示词</h2>
  <PromptLangSwitch />
</div>

::: promptlang en
```text
Build a three-tier pricing section with Tailwind CSS and React (TypeScript).

Header (centered)
- H1 "定价": 28px, weight 650, letter-spacing -0.025em.
- Subheading 13.5px, neutral-500: "按团队规模计费，随时可以降级。"
- Billing toggle below: a 3px-padded segmented control (border, rounded-lg, white bg) with "按月" / "按年"; the active segment is filled #1a1a1a with white text. A small note to its right: "按年省 20%".

Grid
- Three equal columns, gap 12px, max-width 860px, centered. Stack to one column below 900px.

Tier card (standard)
- White background, 1px border #e3e0da, radius 12px, padding 18px.
- Order inside the card: name (13px semibold), one-line description (11.5px, neutral-500, min-height 36px so prices align), price row, billing note, CTA button, feature list.
- Price row: number at 30px weight 650, followed by the billing unit at 12px neutral-500 — the unit must sit on the same baseline as the number, never hidden in a tooltip.
- CTA: 34px tall, rounded-lg; outline style for non-recommended tiers.
- Feature list: 11.5px, 13px check icon, 8px row gap. List the three items a buyer actually compares first; do not group by feature category.

Recommended tier (middle)
- Fill the card with #141414, white text, border same color, and a shadow 0 20px 38px -28px rgba(0,0,0,.7) so it lifts off the row by 1-2px visually but keeps the same width.
- A pill badge absolutely positioned at the top-left, offset -9px vertically: #fde68a background, #422006 text, 10.5px semibold, copy "最多人用".
- CTA becomes solid white with dark text — it must be the only fully filled button in the row.
- Descriptions and billing notes switch to neutral-400; check icons switch to a brighter green.

Footer note
- Centered, 11px, neutral-400: "所有档位都可随时取消，取消后数据保留 90 天。"

Technical requirements
- Prices must use a tabular numeral style so the three columns align.
- Do not add a fourth "Enterprise / contact us" card; the third tier already covers it.
- Every tier needs an explicitly different CTA verb.
```
:::

::: promptlang zh
```text
用 Tailwind CSS 和 React（TypeScript）构建一个三档定价区块。

标题区（居中）
- H1「定价」：28px，字重 650，letter-spacing -0.025em。
- 副标题 13.5px，neutral-500：「按团队规模计费，随时可以降级。」
- 下方计费开关：3px 内边距的分段控件（带边框，rounded-lg，白底），两个选项「按月」/「按年」；选中段填充 #1a1a1a 配白字。右侧跟一行小字：「按年省 20%」。

网格
- 三列等宽，间距 12px，最大宽度 860px，居中。低于 900px 折叠为单列。

档位卡片（常规）
- 白底，1px 边框 #e3e0da，圆角 12px，内边距 18px。
- 卡内顺序：名称（13px 半粗）、一行描述（11.5px，neutral-500，最小高度 36px 让价格对齐）、价格行、计费说明、CTA 按钮、功能列表。
- 价格行：数字 30px 字重 650，后面跟 12px neutral-500 的计费单位——单位必须与数字同基线，绝不能藏进 tooltip。
- CTA：高 34px，rounded-lg；非推荐档用描边样式。
- 功能列表：11.5px，13px 勾选图标，行间距 8px。只列买家真正会对比的前三项；不要按功能模块分组。

推荐档（中间）
- 卡片填充 #141414，白字，边框同色，阴影 0 20px 38px -28px rgba(0,0,0,.7)，让它在视觉上抬高 1-2px 但宽度不变。
- 一个胶囊徽标绝对定位在左上角，向上偏移 -9px：#fde68a 背景，#422006 文字，10.5px 半粗，文案「最多人用」。
- CTA 改为白底深字——它必须是这一排里唯一被完全填色的按钮。
- 描述和计费说明改 neutral-400；勾选图标改用更亮的绿色。

底部说明
- 居中，11px，neutral-400：「所有档位都可随时取消，取消后数据保留 90 天。」

技术要求
- 价格必须使用等宽数字（tabular-nums），保证三列对齐。
- 不要加第四张「Enterprise / 联系我们」卡片；第三档已经覆盖。
- 每个档位的 CTA 必须用不同的动词。
```
:::

## 为什么这样写

**把描述高度写死（`min-height: 36px`）。** 三张卡价格不齐是最常见的翻车点，原因永远是描述行数不同。约束高度比后期对齐省事。

**计费单位必须和价格同一行。** 只写 "$24" 会让人以为是总价，这是定价页里投诉率最高的一类误解。单位跟着数字走，不放进脚注。

**推荐档的同宽抬升。** 用底色和阴影制造层级，不要放大卡片宽度——宽度一变，三列网格就歪了。

**明确禁止第四档。** 不加约束时，模型习惯性补一个「Enterprise 联系我们」，把三档对比变成四选一，决策成本反而上升。

## 变体

- **两档**：删掉 Team，把 Pro 换成横向宽卡（左价格右功能），适合早期产品。
- **按量计费**：价格区改成滑块 + 实时估算，功能列表换成三行「包含 / 超出后单价」。
- **加对比表**：在三张卡下方加一张逐项对比表，只列有差异的 8 项，不要全量功能矩阵。
