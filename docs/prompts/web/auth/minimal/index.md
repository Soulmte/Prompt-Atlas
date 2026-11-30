---
title: 极简无卡登录
description: 不要卡片、不要边框，表单直接落在页面留白里。
category: web-auth
kind: [登录]
tags: [登录, 极简, 布局]
stack: Tailwind CSS + React
updated: 2026-11-30
outline: false
---

# 极简无卡登录

另一种极端：**没有卡片、没有边框、没有阴影**，整页只有一块表单和大量留白。

<PromptPreview src="/previews/web/auth/minimal.html" label="auth / minimal" :height="560">
纯白页面，左上角只有 logo 和注册入口，表单 344px 居中，输入框用一条底线。信息密度降到最低。
</PromptPreview>

<div class="pa-prompt-head">
  <h2>提示词</h2>
  <PromptLangSwitch />
</div>

::: promptlang en

<p class="pa-prompt-label">简版 · 一段话</p>

```text
Build a minimal borderless sign-in page with Tailwind CSS. Pure white, no card, no shadow: a 64px top bar with the logo and a create-account link, a 344px centered panel with a 30px heading and one-line subline, underline-only inputs (1px bottom border, no box, no padding), a full-width black button, and a footer with copyright and a help link. Use 40px horizontal padding everywhere; the whitespace is the design.
```

<p class="pa-prompt-label">完整版 · 含尺寸、状态与禁止项</p>

```text
Build a minimal borderless sign-in page with Tailwind CSS and React (TypeScript).

Page
- Pure white background. No card, no border, no shadow, no background pattern.
- Three zones: a 64px top bar, a centered main area, and a 28px footer. All share 40px horizontal padding.

Top bar
- Left: 22px rounded-6px black tile + 13px semibold product name, 9px gap.
- Right, pushed with margin-left: auto: 12.5px muted text "还没有账号？" followed by a medium-weight link "创建一个".

Main
- Flex 1 with align-items center; the panel is max 344px, horizontally centered.
- H1 "登录": 30px, weight 680, line-height 1.15, letter-spacing -0.035em. This is the only large element on the page — do not add a subtitle paragraph longer than one line.
- Subline 13.5px neutral-500, one sentence, 34px bottom margin.
- Fields: label 11px in neutral-400 with 0.02em tracking (looks like a caption, not a form label), 7px below.
- Input: no box. 32px tall, zero horizontal padding, only a 1px bottom border #e3e0da that turns #1a1a1a on focus. Font size 15px.
- Field spacing 22px — generous, because there is no card to create rhythm.
- Primary button: full width, 40px, radius 9px, #141414, 8px above it.
- Link row 16px below the button: "忘记密码？" on the left in medium weight, "使用验证码登录" on the right in neutral-500.

Footer
- 11px neutral-400, copyright on the left, "帮助中心" on the right. Same 40px padding as the top bar.

Responsive
- Below 640px: horizontal padding drops to 24px, H1 to 26px, and the top bar's right-side text hides (keep only the link).

Technical requirements
- Borders only on input underlines — no other visible lines on the page.
- Focus must remain visible: the underline thickens from 1px to 2px on focus via border-color change plus a subtle box-shadow-free style. Do not remove outline without a replacement.
- No card, no rounded container, no max-width wrapper with a background. The whitespace is the design.
```
:::

::: promptlang zh

<p class="pa-prompt-label">简版 · 一段话</p>

```text
用 Tailwind CSS 构建一个极简无边框登录页。纯白背景，无卡片无阴影：64px 顶栏放 logo 和注册链接，居中一个 344px 面板，30px 大标题加一行副标题，只有下划线的输入框（1px 底边、无边框、无内边距），满宽黑色按钮，页脚放版权和帮助链接。左右统一 40px 内边距，留白就是设计本身。
```

<p class="pa-prompt-label">完整版 · 含尺寸、状态与禁止项</p>

```text
用 Tailwind CSS 和 React（TypeScript）构建一个极简、无卡片的登录页。

页面
- 纯白背景。不要卡片、不要边框、不要阴影、不要背景纹理。
- 三个区域：64px 顶栏、居中的主区、28px 页脚。三者左右内边距都是 40px。

顶栏
- 左侧：22px 圆角 6px 黑色方块 + 13px 半粗产品名，间距 9px。
- 右侧用 margin-left: auto 推到底：12.5px 次要色文字「还没有账号？」，后面跟中等字重的链接「创建一个」。

主区
- flex 1 且垂直居中；面板最大宽 344px，水平居中。
- H1「登录」：30px，字重 680，行高 1.15，letter-spacing -0.035em。这是页面上唯一的大元素——不要再加一段超过一行的副标题。
- 副标题 13.5px 次要色，一句话，下边距 34px。
- 字段：label 11px 次要色，0.02em 字距（看起来像注释，不像表单标签），下边距 7px。
- 输入框：不要方框。高 32px，左右内边距为 0，只有一条 1px 的 #e3e0da 下划线，聚焦变 #1a1a1a。字号 15px。
- 字段间距 22px——要宽松，因为这里没有卡片帮忙建立节奏。
- 主按钮：满宽，40px，圆角 9px，#141414，距上方 8px。
- 按钮下方 16px 一行链接：左侧「忘记密码？」中等字重，右侧「使用验证码登录」次要色。

页脚
- 11px 次要色，左侧版权，右侧「帮助中心」。左右内边距与顶栏一致，40px。

响应式
- 低于 640px：左右内边距降到 24px，H1 降到 26px，顶栏右侧的文字隐藏，只留链接。

技术要求
- 全页只有输入框下划线这一种边框，不要出现其他可见线条。
- 焦点必须可见：聚焦时下划线由 1px 变 2px（通过颜色变化实现），不要直接去掉 outline 又不给替代。
- 不要卡片、不要圆角容器、不要带背景的最大宽度包裹层。留白本身就是设计。
```
:::

## 为什么这样写

**明确禁止一切容器。** 不写这条，模型会默认塞一个 `max-w-md rounded-xl border` 的卡片——那就变成另一种版式了，和这个模板的意图相反。

**输入框去掉左右内边距。** 有内边距时文字会离下划线起点几像素，看起来像"退化了的方框"；归零后文字和线左对齐，才干净。

**字段间距 22px 而不是 14px。** 没有卡片兜住视线，间距不足会让整块表单显得松散地贴在页面中间。

**顶栏和页脚内边距一致。** 40px 是这页唯一的横向节奏来源，三处不一致整页就会歪。

## 变体

- **深色版**：背景 #0c0b0a，文字白，下划线 #2a2a28，按钮白底黑字。
- **加验证码入口**：把「使用验证码登录」提到主按钮下方做成等宽描边按钮，两条路径并列。
- **带侧边说明**：在 344px 面板右侧 80px 处加一列 12px 的辅助文案（安全提示、客服邮箱），保持无边框。
