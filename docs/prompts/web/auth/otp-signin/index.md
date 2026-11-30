---
title: 邮箱验证码登录
description: 六格验证码、粘贴即填充、重发倒计时与错误态。
category: web-auth
kind: [登录, 验证码]
tags: [登录, 验证码, OTP]
stack: Tailwind CSS + React
featured: true
updated: 2026-11-30
outline: false
---

# 邮箱验证码登录

无密码登录的核心不是六个格子，是**粘贴、退格、重发、错误**这四个动作要顺。

<PromptPreview src="/previews/web/auth/otp-signin.html" label="auth / otp-signin" :height="560">
已完成 3 位、第 4 位带闪烁光标，按钮保持禁用。重发倒计时在右侧而不是藏在角落。
</PromptPreview>

<div class="pa-prompt-head">
  <h2>提示词</h2>
  <PromptLangSwitch />
</div>

::: promptlang en

<p class="pa-prompt-label">简版 · 一段话</p>

```text
Build an email OTP verification screen with Tailwind CSS. A 420px centered card on off-white: an envelope icon tile, a heading that names the email and expiry, six 50px code cells (filled ones tinted, the active one with a dark border and a blinking caret), a resend row with a live countdown, a primary button disabled until all six digits are present, and footer links. Support paste-to-fill and backspace navigation across the cells.
```

<p class="pa-prompt-label">完整版 · 含尺寸、状态与禁止项</p>

```text
Build an email OTP verification screen with Tailwind CSS and React (TypeScript).

Card
- 420px wide, white, 1px border #e7e3dc, radius 14px, padding 32px, centered on #fbfaf9.
- 40px rounded icon tile (#f1eee7) with a 20px inline envelope SVG at the top.
- H1 "检查你的邮箱": 21px, weight 650. Subline 13px neutral-500 that names the address in bold and states the expiry: "验证码已发送至 zhang@acme.com，10 分钟内有效。".

Code cells
- Six equal cells in a row, 8px gap, 50px tall, radius 9px, 1px border.
- Empty: border #e3e0da. Filled: border #d4cec3 plus #faf9f7 background, digit at 18px weight 600 with tabular numerals.
- Active cell: border #141414 plus a 3px 8%-opacity ring, and a 1.5px blinking caret centered (1.1s steps animation).
- Behavior: pasting a 6-digit code fills every cell at once; typing advances the caret; Backspace on an empty cell moves back one cell. Never require six separate clicks.

Resend and submit
- Row under the cells: left "没有收到？检查垃圾邮件" at 12px neutral-400, right "重新发送（00:42）" in the same muted color.
- The resend control is a button that stays disabled and shows a live countdown until the cooldown ends, then becomes a dark, clickable "重新发送".
- Primary button: full width, 40px, radius 9px, #141414. It is disabled (#e3e0da background, muted text) until all six digits are present. Do not auto-submit on the sixth digit — let the user confirm.

Errors
- Wrong code: replace the subline with "验证码不正确，还可以试 2 次" in #b91c1c, clear the cells, refocus the first one. Do not use a toast.
- Expired: keep the cells visible, show "验证码已过期，请重新发送" and enable the resend button immediately.

Footer
- 1px top border, centered 12.5px: "改用 密码登录 · 更换邮箱", links in medium weight.

Technical requirements
- The six inputs form a single logical field: use one hidden input or manage focus explicitly, and expose an aria-label per cell ("验证码第 1 位").
- No countdown text jitter — use tabular numerals.
- Do not add a QR code, a captcha, or a "remember me" checkbox on this screen.
```
:::

::: promptlang zh

<p class="pa-prompt-label">简版 · 一段话</p>

```text
用 Tailwind CSS 构建邮箱验证码页。米白背景上放一张 420px 卡片：信封图标块、标明邮箱和有效期的标题、六个 50px 验证码格（已填格带底色、当前格深边框加闪烁光标）、带实时倒计时的重发行、六位未填满时禁用的主按钮，以及页脚链接。支持粘贴一次性填充和退格跨格回退。
```

<p class="pa-prompt-label">完整版 · 含尺寸、状态与禁止项</p>

```text
用 Tailwind CSS 和 React（TypeScript）构建一个邮箱验证码验证页。

卡片
- 宽 420px，白底，1px 边框 #e7e3dc，圆角 14px，内边距 32px，居中于 #fbfaf9。
- 顶部 40px 圆角图标块（#f1eee7），内含 20px 内联信封 SVG。
- 标题「检查你的邮箱」：21px，字重 650。副标题 13px 次要色，用加粗标明邮箱地址并说明有效期：「验证码已发送至 zhang@acme.com，10 分钟内有效。」

验证码格
- 六格等宽一行，间距 8px，高 50px，圆角 9px，1px 边框。
- 空态：边框 #e3e0da。已填：边框 #d4cec3 + 背景 #faf9f7，数字 18px 字重 600，使用等宽数字。
- 当前格：边框 #141414 + 3px、8% 透明度的外环，中间一根 1.5px 闪烁光标（1.1s steps 动画）。
- 行为：粘贴 6 位验证码时一次性填满全部格子；输入后光标自动前移；在空格上按退格回退一格。绝不能让用户点六次。

重发与提交
- 格子下方一行：左侧「没有收到？检查垃圾邮件」12px 次要色，右侧「重新发送（00:42）」同色。
- 重发是一个按钮：冷却期内保持禁用并显示实时倒计时，结束后变成深色可点的「重新发送」。
- 主按钮：满宽，40px，圆角 9px，#141414。六位未填满时禁用（#e3e0da 背景、灰色文字）。不要在第六位输入后自动提交——让用户确认。

错误态
- 验证码错误：副标题换成「验证码不正确，还可以试 2 次」，颜色 #b91c1c，清空格子并重新聚焦第一格。不要用 toast。
- 已过期：保留格子，显示「验证码已过期，请重新发送」，并立即让重发按钮可用。

页脚
- 1px 顶边框，居中 12.5px：「改用 密码登录 · 更换邮箱」，链接中等字重。

技术要求
- 六个输入框是一个逻辑字段：用单个隐藏输入或显式管理焦点，并为每格提供 aria-label（「验证码第 1 位」）。
- 倒计时文字不能抖动——使用等宽数字。
- 这一屏不要加二维码、滑块验证或「记住我」勾选框。
```
:::

## 为什么这样写

**粘贴和退格必须写进提示词。** 只说"六个输入框"时，生成结果通常每格一个独立 input，用户收到验证码后得逐个点、逐个填，这是无密码登录最劝退的一步。

**禁止自动提交。** 第六位输完立即跳转，会让打错一位的用户来不及改。留一次确认，代价很小。

**错误用文案替换而不是 toast。** 验证码错误是"就地修正"的场景，浮层消失后用户不知道该看哪。把副标题换掉，视线自然落在格子上。

**冷却时间用等宽数字。** 倒计时每秒变化时，比例字体让整行宽度来回跳，看起来像在抖。

## 变体

- **短信验证码**：把副标题的邮箱换成手机号，并加一行「+86 138****8888 更换号码」。
- **加设备信任**：验证成功后插入「信任这台设备 30 天」勾选框，只在成功回调里出现。
- **6 位改 4 位**：格子宽度不变，居中排布，格与格间距加到 12px，避免显得空。
