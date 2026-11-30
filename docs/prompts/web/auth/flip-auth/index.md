---
title: 登录注册交替面板
description: 信息面板与表单左右换位，一次点击平滑切换登录与注册。
category: web-auth
kind: [登录, 注册, 动态]
tags: [登录, 注册, 动效, 布局]
stack: Tailwind CSS + React
featured: true
updated: 2026-11-30
outline: false
---

# 登录注册交替面板

一张卡片，两个状态。点击「创建账号」，左侧深色信息面板滑到右边，表单原地交叉淡换。

<PromptPreview src="/previews/web/auth/flip-auth.html" label="auth / flip-auth" :height="560">
点右侧的「还没有账号？创建」试试——信息面板会平移换边，表单交叉淡化。整个动作 0.72 秒。
</PromptPreview>

<div class="pa-prompt-head">
  <h2>提示词</h2>
  <PromptLangSwitch />
</div>

::: promptlang en

<p class="pa-prompt-label">简版 · 一段话</p>

```text
Build a sliding login/sign-up card with Tailwind CSS and React. One 880px card (486px tall, rounded 22px) holding a dark info panel on the left and a white form on the right. Clicking "还没有账号？创建" translates the info panel to the opposite side over 0.72s cubic-bezier(.2,0,0,1), flips its corner radius, and cross-fades the login form out while the sign-up form fades in from the left. Add pointer-events: none to the outgoing form and keep both forms exactly the same height.
```

<p class="pa-prompt-label">完整版 · 含尺寸、状态与禁止项</p>

```text
Build a sliding login/sign-up card with Tailwind CSS and React (TypeScript). Both panels live in one card and swap sides.

Stage
- Full viewport, background #ece8e0, card centered.

Card
- Width 880px (max 94%), height 486px, radius 22px, white, overflow hidden.
- Shadow 0 50px 100px -60px rgba(26,26,26,.6) plus a 1px ring at 6%.
- Two absolutely positioned faces, each 50% wide and full height.

Info face
- Dark panel: background #141414, white text, padding 44px 42px, vertical flex.
- Sits on the left in the login state; radius 0 22px 22px 0 (only the outer corners are round).
- Content: brand row at the top (auto margin pushes it up), then H2 at 27px weight 650 (max-width 320px, wraps to two lines), a 12.5px description in #a19b90, then a 38px outline button "还没有账号？创建" with a 1px white-28% border.
- Three 22×3px progress ticks at the bottom; the active one is solid white.

Form faces
- Two sections stacked at the right, both white, padding 40px 44px, content vertically centered.
- The login form and the sign-up form are siblings; only one is opaque at a time.

Transition
- The info panel moves with transform: translateX(0) → translateX(100%) over 0.72s cubic-bezier(.2, 0, 0, 1).
- Both borders of the info panel flip with it: login state rounds its right side, sign-up state rounds its left side.
- Forms cross-fade: outgoing gets opacity 0 plus translateX(-28px), incoming fades from 0 to 1 with translateX(28px → 0), 0.36s ease.
- The outgoing form must also get pointer-events: none, otherwise it keeps receiving clicks while fading.

Consistency rules
- Both forms must have identical height. If the sign-up form has one extra field, trim vertical padding rather than letting the card jump.
- Toggle triggers: the info panel's button goes to sign-up; the sign-up form's back arrow and its footer text go back to login.
- After switching, move keyboard focus to the first input of the newly visible form.

Responsive
- Below 820px the card becomes single-column and the sliding is disabled: the info panel collapses into a compact header above the form, and switching happens in place with only the cross-fade.

Technical requirements
- Animate transform and opacity only — never width, left, or margin.
- Respect prefers-reduced-motion: drop to a 120ms opacity swap with no translate.
- Do not add a third state (e.g. forgot password) inside this card; it belongs on its own page.
```
:::

::: promptlang zh

<p class="pa-prompt-label">简版 · 一段话</p>

```text
用 Tailwind CSS 和 React 构建一个可滑动的登录/注册卡。一张 880px（高 486px、圆角 22px）的卡片，左侧深色信息面板、右侧白色表单。点击「还没有账号？创建」后，信息面板以 0.72s cubic-bezier(.2,0,0,1) 平移换边并翻转圆角，登录表单淡出、注册表单从左侧淡入。退出的表单要加 pointer-events: none，两个表单必须等高。
```

<p class="pa-prompt-label">完整版 · 含尺寸、状态与禁止项</p>

```text
用 Tailwind CSS 和 React（TypeScript）构建一个登录/注册滑动卡片。两个面板在同一张卡片里换边。

舞台
- 撑满视口，背景 #ece8e0，卡片居中。

卡片
- 宽 880px（最大 94%），高 486px，圆角 22px，白底，溢出裁切。
- 阴影 0 50px 100px -60px rgba(26,26,26,.6)，外加 1px、6% 的描边。
- 两个绝对定位的面板，各占 50% 宽、满高。

信息面板
- 深色面板：背景 #141414，白字，内边距 44px 42px，纵向 flex。
- 登录态在左侧；圆角 0 22px 22px 0（只有外侧两个角是圆的）。
- 内容：顶部品牌行（用 auto 外边距顶上去），接着 27px 字重 650 的 H2（最大宽 320px，换成两行），12.5px、#a19b90 的描述，然后一个 38px 描边按钮「还没有账号？创建」，边框 1px 白 28%。
- 底部三条 22×3px 的进度短条，当前一条纯白。

表单面板
- 两个 section 叠在右侧，都是白底，内边距 40px 44px，内容垂直居中。
- 登录表单与注册表单是兄弟节点，同一时刻只有一个不透明。

过渡
- 信息面板用 transform: translateX(0) → translateX(100%)，时长 0.72s，曲线 cubic-bezier(.2, 0, 0, 1)。
- 圆角跟着位置翻转：登录态圆右边，注册态圆左边。
- 表单交叉淡化：退出的那层 opacity 0 加 translateX(-28px)；进入的那层从 0 到 1，位移 translateX(28px → 0)，0.36s ease。
- 退出的表单必须同时加 pointer-events: none，否则淡出过程中还能被点到。

一致性规则
- 两个表单高度必须一致。注册表单多一个字段时，压缩垂直内边距，不要让卡片跳高。
- 触发点：信息面板的按钮切到注册；注册表单的返回箭头和底部文字切回登录。
- 切换后把键盘焦点移到新表单的第一个输入框。

响应式
- 低于 820px 卡片变单列并禁用滑动：信息面板收成表单上方的紧凑头部，切换只保留交叉淡化。

技术要求
- 只对 transform 和 opacity 做动画，不要动 width、left、margin。
- 尊重 prefers-reduced-motion：退化成 120ms 的透明度切换，不做位移。
- 不要在这张卡片里塞第三个状态（例如忘记密码），它应该有自己的页面。
```
:::

## 为什么这样写

**只动 transform 和 opacity。** 用 left 或 margin 做位移会触发逐帧布局，0.7 秒的动画在低端机上会掉帧；transform 走合成层，稳定 60fps。

**退出的表单必须失活。** 淡出只有 0.36 秒，但那半秒里两个表单叠在同一个位置，不加 `pointer-events: none` 会点到下面那个。

**圆角跟着换边。** 面板滑到右边后如果还圆右边，贴卡片内侧的角就会多出一块圆角，卡片看起来"漏了"。这条不写，生成结果基本都会漏。

**两个表单必须等高。** 注册多一个姓名字段，切换时卡片高度一跳，整个动效就废了。

**减少动效模式要单独处理。** `prefers-reduced-motion` 下还做 0.7 秒平移，对前庭敏感的用户很不友好。

## 变体

- **信息面板换插画**：把文字换成一张 4 : 3 的产品图，面板滑动的视觉冲击更强。
- **三态（登录/注册/找回）**：面板固定不动，只做表单左右滑轨，缺点是无法体现"换边"的记忆点。
- **纵向交替**：卡片改为上下两段，切换时信息面板上下换位，适合窄屏为主的场景。
