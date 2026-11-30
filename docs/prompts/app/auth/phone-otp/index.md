---
title: 手机号验证码登录
description: 大字号号码输入、底部细线、键盘避让与协议位置。
category: app-auth
kind: [登录, 验证码]
tags: [登录, 手机号, 验证码]
stack: Tailwind CSS + React
platform: app
featured: true
updated: 2026-11-30
outline: false
---

# 手机号验证码登录

App 的登录输入框不画方框，用一条底线——键盘弹起时方框会被挤出可视区，底线不会。

<PromptPreview src="/previews/app/auth/phone-otp.html" label="app / phone-otp" device="mobile" :height="720">
20px 大字号号码、+86 前缀、2px 底线；号码不足 11 位时按钮保持灰色禁用，错误就地显示在输入框下方。
</PromptPreview>

<div class="pa-prompt-head">
  <h2>提示词</h2>
  <PromptLangSwitch />
</div>

::: promptlang en

<p class="pa-prompt-label">简版 · 一段话</p>

```text
Build a mobile phone sign-in screen with Tailwind CSS and React for a 375×812 viewport. Status bar, back button, a "手机号登录" heading, and one underline-only phone input with a +86 prefix (20px text, 2px bottom border). Below it a 48px primary button that stays disabled until 11 digits are entered, a terms checkbox, and a "收不到验证码？用密码登录" link above the home indicator. Shift the whole area up when the keyboard opens.
```

<p class="pa-prompt-label">完整版 · 含尺寸、状态与禁止项</p>

```text
Build a mobile phone-number sign-in screen with Tailwind CSS and React (TypeScript). Design for a 375 × 812 viewport.

Shell
- Status bar row (9:41 + signal/battery) with 14px top padding.
- A 44px back row with a 32px icon button (18px chevron) at the left, 18px inset.
- Main area: 24px horizontal padding, sits directly under the back row.

Header
- H1 "手机号登录": 26px, weight 700, letter-spacing -0.03em.
- Subline 13px neutral-500, two lines max: "未注册的号码会自动创建账号，验证码 5 分钟内有效。"

Phone input
- Label above in 11.5px neutral-400: "手机号".
- No box. One 2px bottom border in #1a1a1a while focused, #e3e0da when blurred.
- Inside: "+86" at 20px weight 600 with a thin 1.5px divider after it, then the input.
- Input text at 20px weight 600 with tabular numerals and 0.02em letter spacing. Placeholder #cfc9bf.
- Error line 8px below in 11.5px #b91c1c, e.g. "手机号还差 5 位". Show it only after the field has been blurred once with an incomplete number.

Primary action
- 48px tall, radius 12px, full width, 24px below the input.
- Disabled: #e3e0da background with #a19b90 text. Ready: #141414 background with white text.
- Label stays "获取验证码" in both states; do not change it to "下一步" to fake progress.

Legal
- 18px below the button, 11px neutral-400, one line: "已阅读并同意《服务条款》与《隐私政策》" with a 15px square checkbox at the left.
- The checkbox must be tappable at 44px even though it renders at 15px.

Bottom
- Push a 13px helper line to the bottom of the screen, above the home indicator: "收不到验证码？用密码登录".
- Never place the legal text below the home indicator.

Keyboard
- When the keyboard opens, the whole main area shifts up so the primary button stays visible at least 24px above the keyboard.
- The input uses inputmode="numeric" and autocomplete="tel-national"; no auto-focus on mount (it blocks the screen on iOS).

Technical requirements
- No hover styles. Pressed state: buttons get opacity 0.85 for 120ms.
- Back button and checkbox must be at least 44 × 44 without visually growing.
- Do not add social login buttons here; this screen is the phone-only path.
```
:::

::: promptlang zh

<p class="pa-prompt-label">简版 · 一段话</p>

```text
用 Tailwind CSS 和 React 构建 375×812 的手机号登录屏。状态栏、返回按钮、「手机号登录」标题，以及一个带 +86 前缀、只有下划线的手机号输入框（20px 字号、2px 底边）。下面是 11 位未填满时禁用的 48px 主按钮、条款勾选，以及 Home 指示条上方的「收不到验证码？用密码登录」。键盘弹出时整块区域上移。
```

<p class="pa-prompt-label">完整版 · 含尺寸、状态与禁止项</p>

```text
用 Tailwind CSS 和 React（TypeScript）构建一个移动端手机号登录页。按 375 × 812 视口设计。

外壳
- 状态栏一行（9:41 + 信号/电池），上内边距 14px。
- 44px 的返回行，左侧 32px 图标按钮（18px 箭头），左右 18px 内边距。
- 主区域：左右 24px 内边距，紧接返回行下方。

头部
- H1「手机号登录」：26px，字重 700，letter-spacing -0.03em。
- 副标题 13px 次要色，最多两行：「未注册的号码会自动创建账号，验证码 5 分钟内有效。」

手机号输入
- 上方 label 11.5px 次要色：「手机号」。
- 不画方框。聚焦时一条 2px 的 #1a1a1a 底边，失焦为 #e3e0da。
- 内部：「+86」20px 字重 600，后面一条 1.5px 细分隔线，再是输入框。
- 输入文字 20px 字重 600，等宽数字，letter-spacing 0.02em。占位符 #cfc9bf。
- 错误行在下方 8px，11.5px #b91c1c，例如「手机号还差 5 位」。仅在号码不完整且失焦过一次后显示。

主操作
- 高 48px，圆角 12px，满宽，距输入框 24px。
- 禁用：背景 #e3e0da、文字 #a19b90。可用：背景 #141414、白字。
- 两种状态下文案都保持「获取验证码」，不要为了伪造进度改成「下一步」。

协议
- 按钮下方 18px，11px 次要色，一行：「已阅读并同意《服务条款》与《隐私政策》」，左侧 15px 方形勾选框。
- 勾选框视觉尺寸 15px，但可点区域必须是 44px。

底部
- 一行 13px 的辅助文案推到屏幕底部、Home 指示条上方：「收不到验证码？用密码登录」。
- 协议文字绝不能放到 Home 指示条下面。

键盘
- 键盘弹出时整个主区域上移，保证主按钮至少露出键盘上方 24px。
- 输入框使用 inputmode="numeric" 和 autocomplete="tel-national"；不要在挂载时自动聚焦（iOS 上会闪一下遮住整屏）。

技术要求
- 不要 hover 样式。按下态：按钮 120ms 内透明度 0.85。
- 返回按钮和勾选框的可点区域至少 44 × 44，但视觉上不要放大。
- 这一屏不要放第三方登录按钮，它是纯手机号路径。
```
:::

## 为什么这样写

**用底线而不是方框。** 键盘弹起后可视高度只剩约 400px，方框输入框会连同按钮一起被顶出屏幕；底线不占垂直空间，也顺带把注意力收到号码上。

**字号写到 20px。** 手机上 14px 的输入框看起来像网页缩小版，而且指纹/视线偏移时更容易输错。

**按钮文案不跟着状态变。** 很多实现会在号码填完后把「获取验证码」改成「下一步」，这会让用户以为已经跨过了一个步骤。

**协议必须在指示条上方。** 底部安全区是 24px，压上去的内容在全面屏机型上会被系统横条挡住。

## 变体

- **验证码同屏**：号码填满后不跳转，原地展开 6 格验证码，主按钮变「验证并登录」。少一次页面跳转让转化明显更高。
- **带国家选择**：+86 变成可点击的下拉，唤起全屏国家列表，常用国家置顶。
- **企业场景**：副标题改成「使用公司预留的手机号」，并去掉自动注册那句。
