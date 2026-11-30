---
title: 企业 SSO 登录
description: 输入工作邮箱后识别域名，提示将跳转到身份提供商。
category: web-auth
kind: [登录, SSO]
tags: [登录, SSO, 企业版]
stack: Tailwind CSS + React
updated: 2026-11-30
outline: false
---

# 企业 SSO 登录

企业客户的登录页只做一件事：**在跳转之前，让用户确信自己输对了邮箱、会被送到正确的地方。**

<PromptPreview src="/previews/web/auth/sso-signin.html" label="auth / sso-signin" :height="560">
输入框下方一条蓝色提示带出「已识别 acme.com，将走 Okta」，主按钮文案同步变成「继续前往 Okta」，而不是笼统的「登录」。
</PromptPreview>

<div class="pa-prompt-head">
  <h2>提示词</h2>
  <PromptLangSwitch />
</div>

::: promptlang en

<p class="pa-prompt-label">简版 · 一段话</p>

```text
Build an enterprise SSO sign-in card with Tailwind CSS. A 392px card on warm gray: brand row, heading, work-email input, and a blue hint strip reading "检测到 acme.com，将通过 Okta 单点登录。密码不会经过本页面。" Below it a full-width "继续前往 Okta" button, an "或" divider, an equal-width outline password-login button, and a support footer. When SSO is enforced, never render a password field.
```

<p class="pa-prompt-label">完整版 · 含尺寸、状态与禁止项</p>

```text
Build an enterprise SSO sign-in screen with Tailwind CSS and React (TypeScript).

Card
- 392px wide, white, radius 14px, 1px border, padding 28px 30px, centered on #f4f2ed.
- Brand row at the top: 28px rounded black tile + 13px semibold product name, 10px gap.
- H1 "登录到 Acme Cloud": 20px weight 650. Subline 12.5px neutral-500: "使用你的工作邮箱继续。"

Email field
- Label "工作邮箱" 12px weight 500 above a 40px input, radius 9px.
- Prefilled value shown as a realistic address, e.g. zhang.wei@acme.com.
- Focus state: border #141414 with a 3px 8% ring.

Domain detection hint
- Appears 12px below the input, only after the domain resolves to a known identity provider.
- Container: 1px border #dbeafe, background #eff6ff, radius 9px, padding 10px 12px.
- A 14px shield-check icon on the left, then one sentence at 11.5px in #1e40af:
  "检测到 acme.com，将通过 Okta 单点登录。密码不会经过本页面。"
- The domain and provider names are bold. This sentence is the whole point of the component — it answers "我的密码安全吗" before it is asked.

Actions
- Primary button: full width, 40px, #141414. Its label must follow the detected provider:
  no provider → "继续"; provider detected → "继续前往 Okta".
- Below it a 1px divider with the word "或", then an outline button "使用密码登录" for accounts outside the SSO domain.
- Secondary path must stay visible at equal width, never a small text link — admins frequently need it during migration.

Footer
- 1px top border, centered 11.5px neutral-500: "账号已停用？联系 IT 管理员", link in neutral-700.

Behavior
- Detection is debounced 400ms after the domain part is complete; while pending, keep the previous state instead of flickering.
- Unknown domain: hide the hint entirely and keep the primary label as "继续".
- Known domain with SSO enforced: hide the "使用密码登录" button so users cannot fall back to a path that will be rejected server-side.

Technical requirements
- Never collect the password when SSO is enforced — no password field, not even disabled.
- The hint container uses role="status" so screen readers announce the detection.
- Button label changes must not shift layout; reserve width for the longer provider name.
```
:::

::: promptlang zh

<p class="pa-prompt-label">简版 · 一段话</p>

```text
用 Tailwind CSS 构建企业 SSO 登录卡。暖灰背景上放一张 392px 卡：品牌行、标题、工作邮箱输入框，下面一条蓝色提示带「检测到 acme.com，将通过 Okta 单点登录。密码不会经过本页面。」再往下是满宽「继续前往 Okta」按钮、「或」分隔线、等宽的描边密码登录按钮和支持页脚。强制 SSO 时绝不出现密码框。
```

<p class="pa-prompt-label">完整版 · 含尺寸、状态与禁止项</p>

```text
用 Tailwind CSS 和 React（TypeScript）构建一个企业 SSO 登录页。

卡片
- 宽 392px，白底，圆角 14px，1px 边框，内边距 28px 30px，居中于 #f4f2ed。
- 顶部品牌行：28px 圆角黑色方块 + 13px 半粗产品名，间距 10px。
- 标题「登录到 Acme Cloud」：20px 字重 650。副标题 12.5px 次要色：「使用你的工作邮箱继续。」

邮箱字段
- label「工作邮箱」12px 字重 500，下方 40px 输入框，圆角 9px。
- 预填一个真实的地址，例如 zhang.wei@acme.com。
- 焦点态：边框 #141414 + 3px、8% 透明度外环。

域名识别提示
- 在输入框下方 12px 处出现，且仅在域名能匹配到已知身份提供商时显示。
- 容器：1px 边框 #dbeafe，背景 #eff6ff，圆角 9px，内边距 10px 12px。
- 左侧 14px 盾牌勾图标，右侧一句 11.5px、#1e40af 的说明：
  「检测到 acme.com，将通过 Okta 单点登录。密码不会经过本页面。」
- 域名和服务商名加粗。这句话是整个组件的重点——它在用户发问之前回答了「我的密码安全吗」。

操作区
- 主按钮：满宽，40px，#141414。文案必须跟随识别结果：
  未识别 → 「继续」；已识别 → 「继续前往 Okta」。
- 下方 1px 分隔线和「或」，再一个描边按钮「使用密码登录」，供非 SSO 域名的账号使用。
- 次要入口必须等宽显示，不能做成小号文字链接——迁移期管理员经常需要它。

页脚
- 1px 顶边框，居中 11.5px 次要色：「账号已停用？联系 IT 管理员」，链接用深一档的颜色。

行为
- 域名部分输入完整后防抖 400ms 再检测；等待期间保持上一次状态，不要闪。
- 未知域名：完全隐藏提示，主按钮文案保持「继续」。
- 已知域名且强制 SSO：隐藏「使用密码登录」，避免用户走一条会被服务端拒绝的路。

技术要求
- 强制 SSO 时绝不收集密码——不要出现密码框，哪怕是禁用状态。
- 提示容器使用 role="status"，让读屏软件播报识别结果。
- 按钮文案变化不能引起布局位移，为较长的服务商名预留宽度。
```
:::

## 为什么这样写

**把「密码不经过本页面」写进提示条。** 企业用户看到第三方登录跳转时的第一反应是钓鱼，这句话必须由界面主动说出来，而不是藏在帮助文档里。

**按钮文案跟着识别结果变。** 「继续」是未知状态，「继续前往 Okta」是已知状态。文案一致时，用户到了 Okta 页面会怀疑被跳转到了别处。

**强制 SSO 时要删掉密码入口。** 保留一个必然失败的入口，比不给入口更伤信任。这条不写，模型默认会保留"使用密码登录"。

**检测要防抖。** 逐字输入邮箱时域名会不断变化，不防抖会让提示条在"检测中 / 已识别"之间反复横跳。

## 变体

- **多 IdP**：识别出域名后如果对应多家（如 Google Workspace + Okta），提示条改成两个并列按钮让用户选。
- **域名字段独立**：把邮箱拆成「用户名 + @域名」两段，域名段做成下拉，适合只服务少数几家客户的产品。
- **带品牌换肤**：SSO 域名识别后，卡片顶部换成客户 logo 和主色，让企业用户确认"这是我们公司的登录页"。
