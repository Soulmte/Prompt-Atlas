---
title: 第三方一键登录
description: Apple / 微信 / Google 三个大按钮，手机号登录降为次级但不隐藏。
category: app-auth
kind: [登录, 第三方]
tags: [登录, 第三方, 一键登录]
stack: Tailwind CSS + React
platform: app
updated: 2026-11-30
outline: false
---

# 第三方一键登录

App 里最快的一条路。重点不在按钮好看，而在**顺序、层级和合规**。

<PromptPreview src="/previews/app/auth/social-login.html" label="app / social-login" device="mobile" :height="720">
Apple 排第一且是唯一深色按钮，微信和 Google 用描边；手机号登录作为等宽次级入口保留在下方。
</PromptPreview>

<div class="pa-prompt-head">
  <h2>提示词</h2>
  <PromptLangSwitch />
</div>

::: promptlang en

<p class="pa-prompt-label">简版 · 一段话</p>

```text
Build a mobile social sign-in screen with Tailwind CSS and React for a 375×812 viewport. Centered black logo tile, a "欢迎回来" heading, then three 52px stacked buttons: Apple (solid dark, first), 微信 (outline, green icon) and Google (outline, multicolor icon). An "或" divider, an equal-width "使用手机号登录" outline button, and small legal text above the home indicator. Drop the Apple button on Android and add no hover states.
```

<p class="pa-prompt-label">完整版 · 含尺寸、状态与禁止项</p>

```text
Build a mobile social sign-in screen with Tailwind CSS and React (TypeScript). Design for a 375 × 812 viewport.

Shell
- Status bar row with 14px top padding. Main area: 28px horizontal padding, starting 40px below the status bar.
- Bottom: 10.5px legal text sits directly above a 24px home-indicator spacer.

Brand block
- 58px rounded-16px black logo tile with a 26px inline SVG mark, 26px below.
- H1 "欢迎回来": 27px, weight 700, line-height 1.2, letter-spacing -0.03em.
- Subline 13.5px neutral-500: "用你已有的账号一键登录，不用记密码。"

Provider buttons
- Vertical stack, 10px gap, each 52px tall, radius 13px, padding 0 16px.
- Layout: 18px icon, 11px gap, 14.5px weight 500 label, then a chevron pinned right in #c9c3b8.
- Order is fixed by platform convention and review rules:
  1. Apple — solid #141414 background, white label (the only filled button on the screen).
  2. WeChat — white with 1px #e3e0da border, #07C160 icon.
  3. Google — white with 1px border, multicolor inline SVG.
- On Android builds, drop the Apple button and keep WeChat + Google. Never show Apple sign-in on Android.

Secondary path
- A 1px divider with the word "或" 22px below the stack.
- Then a 48px outline button "使用手机号登录" — equal width, not a text link. Social login depends on a provider the user may not have; hiding the fallback makes the screen a dead end.

Legal
- 10.5px, line-height 1.7, centered, neutral-400, two lines:
  "继续即表示同意《服务条款》与《隐私政策》。我们不会获取你在第三方平台的密码。"
- Terms and privacy are links. This block must never be covered by a fixed element.

Technical requirements
- Pressed state: opacity 0.85 for 120ms. No hover styles.
- Each provider button is at least 52px tall and full width — thumb targets, not text buttons.
- Do not request name/email scopes in copy; the platform sheet handles consent.
- No "skip login" or "继续作为游客" link on this screen.
```
:::

::: promptlang zh

<p class="pa-prompt-label">简版 · 一段话</p>

```text
用 Tailwind CSS 和 React 构建 375×812 的第三方登录屏。居中黑色 logo 方块、「欢迎回来」标题，然后三个 52px 堆叠按钮：Apple（实色深底，排第一）、微信（描边，绿图标）、Google（描边，彩色图标）。「或」分隔线后是一个等宽的「使用手机号登录」描边按钮，Home 指示条上方放小字合规文案。Android 去掉 Apple，不要任何 hover 态。
```

<p class="pa-prompt-label">完整版 · 含尺寸、状态与禁止项</p>

```text
用 Tailwind CSS 和 React（TypeScript）构建一个移动端第三方登录页。按 375 × 812 视口设计。

外壳
- 状态栏一行，上内边距 14px。主区域左右 28px 内边距，从状态栏下方 40px 开始。
- 底部：10.5px 的合规文案，紧挨着 24px 的 Home 指示条占位。

品牌区
- 58px 圆角 16px 黑色 logo 方块，内含 26px 内联 SVG 图标，下方 26px。
- H1「欢迎回来」：27px，字重 700，行高 1.2，letter-spacing -0.03em。
- 副标题 13.5px 次要色：「用你已有的账号一键登录，不用记密码。」

登录按钮
- 纵向排列，间距 10px，每个高 52px，圆角 13px，内边距 0 16px。
- 布局：18px 图标 + 11px 间距 + 14.5px 字重 500 文案，右侧固定一个 #c9c3b8 的箭头。
- 顺序由平台惯例和审核要求决定，固定为：
  1. Apple —— #141414 实色背景配白字（全屏唯一填色按钮）。
  2. 微信 —— 白底 + 1px #e3e0da 边框，#07C160 图标。
  3. Google —— 白底 + 1px 边框，彩色内联 SVG。
- Android 版本去掉 Apple，只保留微信和 Google。绝不要在 Android 上展示 Apple 登录。

次级入口
- 按钮组下方 22px 处一条 1px 分隔线，中间一个「或」。
- 然后一个 48px 的描边按钮「使用手机号登录」——等宽，不是文字链接。第三方登录依赖用户可能没有的账号，隐藏兜底路径等于把用户堵死。

合规文案
- 10.5px，行高 1.7，居中，次要色，两行：
  「继续即表示同意《服务条款》与《隐私政策》。我们不会获取你在第三方平台的密码。」
- 条款与隐私是可点击链接。这一段不能被任何固定元素遮挡。

技术要求
- 按下态：120ms 内透明度 0.85。不要 hover 样式。
- 每个第三方按钮至少 52px 高且满宽——是拇指目标，不是文字按钮。
- 文案里不要写「将获取你的姓名和邮箱」，授权范围由系统弹窗说明。
- 这一屏不要出现「跳过登录」或「以游客身份继续」。
```
:::

## 为什么这样写

**Apple 排第一、且是唯一实色按钮。** App Store 审核对第三方登录有顺序要求；视觉上也只能有一个主按钮，三个都填色就没有主次了。

**手机号登录不能降级成文字链接。** 用户的第三方账号可能停用、可能没装微信，兜底路径必须等宽可见。

**把「不会获取密码」写进合规文案。** 这是用户点按钮前最后的疑虑，写在按钮下方比写在帮助中心有效。

**明确 Android 去掉 Apple。** 不写这条，同一套代码会在 Android 上渲染出一个点了必然失败的按钮。

## 变体

- **加邮箱注册**：在「或」下面并排放两个等宽按钮：「手机号登录」「邮箱注册」。
- **企业微信优先**：B 端产品把微信换成企业微信，并把 Apple 降到第三位。
- **带上次登录提示**：如果本地存过某个 provider，在对应按钮右侧加一行 10.5px 的「上次使用」。
