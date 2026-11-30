---
title: 证言墙
description: 六条带数字的证言，一条反色强调；没有真实证言时给替代方案。
category: web-social
tags: [证言, 社会证明, 评价]
stack: Tailwind CSS + React
updated: 2026-11-30
outline: false
---

# 证言墙

证言区的作用不是"显得有人用"，是**提供一个可核实的参照**。所以每条都必须带数字或具体动作。

<PromptPreview src="/previews/web/social/testimonial-wall.html" label="social / testimonials" :height="560">
六张卡，每张顶部一枚结果徽章，证言里至少一处具体细节，署名带职位和公司。只有一张反色，用来打破平均感。
</PromptPreview>

<div class="pa-prompt-head">
  <h2>提示词</h2>
  <PromptLangSwitch />
</div>

::: promptlang en
```text
Build a testimonial wall section with Tailwind CSS and React (TypeScript).

Header (centered)
- H2: 22px, weight 650, letter-spacing -0.025em.
- Subhead: 12.5px, neutral-500: "六条来自真实团队的反馈，都带具体数字。"

Grid
- 3 columns, 2 rows, gap 10px, section padding 32px 36px.
- Cards fill their rows equally; collapse to a single column below 900px.

Card anatomy
- 1px border #e7e3dc, radius 12px, white, padding 15px 16px, vertical flex with 10px gap.
- Result badge at the top, self-start: 10.5px semibold, 2px 7px padding, rounded-full, background #ecfdf5, text #166534. Text is always a measurable outcome: "对账时间 -92%", "迁移耗时 3 小时", "工单量 -68%".
- Quote: 12.5px, line-height 1.72, color #33302b, flex 1 so the footer aligns across cards. Mark exactly one phrase inside each quote with a soft yellow underline (linear-gradient(transparent 64%, #fef3c7 64%)).
- Footer: 1px top border #f2efe9, 10px padding, then a 26px circular monogram avatar (colored background, white 10.5px initial), name at 11.5px semibold, role and company at 10.5px neutral-400 on a single truncated line.

One inverted card
- Exactly one card uses #141414 with white text, placed in the second column. Its badge turns translucent green, the avatar keeps a solid color, role text drops to neutral-500.

Content rules
- Every quote must contain a number, a duration, or a specific before/after contrast. Vague praise is a defect.
- Attribution must include a role and a company name — "一位用户" is not acceptable.
- Do not add star ratings, logos, or a "trusted by 10,000 teams" strip in this section.

Technical requirements
- Equal card heights per row, achieved with grid rows not min-height hacks.
- Avatar initials are derived from the person's name; no external avatar images.
```
:::

::: promptlang zh
```text
用 Tailwind CSS 和 React（TypeScript）构建一个证言墙区块。

标题（居中）
- H2：22px，字重 650，letter-spacing -0.025em。
- 副标题：12.5px，neutral-500：「六条来自真实团队的反馈，都带具体数字。」

网格
- 3 列 2 行，间距 10px，区块内边距 32px 36px。
- 卡片等高填满各自行；低于 900px 折叠为单列。

卡片结构
- 1px 边框 #e7e3dc，圆角 12px，白底，内边距 15px 16px，纵向 flex，间距 10px。
- 顶部结果徽标，self-start：10.5px 半粗，内边距 2px 7px，rounded-full，背景 #ecfdf5，文字 #166534。内容必须是可衡量的结果：「对账时间 -92%」「迁移耗时 3 小时」「工单量 -68%」。
- 证言：12.5px，行高 1.72，颜色 #33302b，flex 1 让页脚在各卡间对齐。每段证言里用柔和黄色下划线标出恰好一处短语（linear-gradient(transparent 64%, #fef3c7 64%)）。
- 页脚：1px 顶边框 #f2efe9，内边距 10px，然后一个 26px 圆形字母头像（彩色背景，白色 10.5px 首字），姓名 11.5px 半粗，职位与公司 10.5px neutral-400，单行截断。

一张反色卡
- 且只有一张用 #141414 背景配白字，放在第二列。其徽标改成半透明绿色，头像保持实色，职位文字降为 neutral-500。

内容规则
- 每条证言都必须包含数字、时长或具体的前后对比。空泛的赞美视为缺陷。
- 署名必须包含职位和公司名，「一位用户」不可接受。
- 本节不要加星级、logo 墙或「已有 10,000 个团队在用」横幅。

技术要求
- 每行卡片等高，用 grid 行高实现，不要用 min-height 硬凑。
- 头像首字从人名推导；不要使用外部头像图片。
```
:::

## 为什么这样写

**徽章放结果而不是赞美。** "对账时间 -92%" 本身就是证言，读者不需要读完文字就被说服；"非常满意" 则什么也没说。

**规定每段必须有数字。** 不写这条，生成的证言几乎全是"大幅提升效率""体验非常好"这类无法验证的句子。

**只允许一张反色。** 六张一样会显得像价目表，两张反色又会打架。一张反色是让视线有落点的最省办法。

**禁止星级和 logo 墙。** 这两个元素在早期产品上反而暴露样本量少，信任度是负收益。

## 没有真实证言时

这条提示词默认你已经有素材。如果还没有：

- 换成**使用场景**而不是评价：「财务每月要导出 12 张表」这类描述同样能建立可信度，且不需要署名。
- 用**可验证的数字**替代人：「已处理 4.2 万条工单」比任何赞美都硬。
- 留白。空着的证言区比编造的证言区伤害小得多。
