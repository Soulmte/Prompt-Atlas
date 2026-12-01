---
title: Apple iOS 原生 · Apple ID 登录
description: 深色原生质感、Apple ID 输入、Passkey 与记住登录，去除展示型导航，仅保留完整登录流程。
category: web-auth
kind: [登录, Passkey, Apple]
tags: [登录, Apple ID, iOS, Passkey, 暗色]
stack: HTML + CSS + JavaScript
updated: 2026-12-01
outline: false
---

# Apple iOS 原生 · Apple ID 登录

从 iOS / macOS 账户登录体验提取克制的深色登录流程。页面没有风格切换器或产品展示导航，只有身份输入、Passkey、记住登录、找回和隐私帮助。

<PromptPreview src="/previews/web/auth/apple-ios-signin.html" label="web / apple-ios-signin" :height="740">
深色背景只提供环境感；账号输入、Passkey 和隐私说明都收在一个清晰的认证流程里。顶栏切换菜单和设计比较页脚已移除。
</PromptPreview>

<div class="pa-prompt-head"><h2>提示词</h2><PromptLangSwitch /></div>

::: promptlang en

<p class="pa-prompt-label">Concise · one paragraph</p>

```text
Build a standalone Apple iOS/macOS-inspired account sign-in screen, not a style-comparison gallery. Use a near-black full-viewport canvas with one centered charcoal sign-in panel. All interface copy is Simplified Chinese. Include an Apple mark, “使用 Apple ID 登录”, one 邮箱或电话号码 field with a circular continue action, a quiet 或 divider, a 使用通行密钥登录 row noting touch ID / face ID support, a 保持登录状态 switch, account recovery, and a compact privacy note. Put only account-help links below the panel. No top navigation, style tabs, active-experience pill, comparison footer, remote assets, or real authentication. All actions remain local and show an accessible toast.
```

<p class="pa-prompt-label">Full prompt · dimensions, states, and constraints</p>

```text
Create a polished, standalone Apple iOS/macOS-inspired sign-in screen using semantic HTML, CSS, and small inline JavaScript. This is one account screen, not an authentication-style comparison site.

Canvas and hierarchy
- Fill the viewport with a near-black #0b0b0e background and a restrained graphite radial lift behind the content.
- Center a 412px maximum-width charcoal panel; at 1440×900 it should occupy roughly 580px in height and remain the only dominant surface.
- Use system UI typography. Heading 28–29px, supporting copy 14px, helper text 11–12px. Text is cool white; secondary copy is muted gray.
- Place a compact “Apple ID · 安全登录” eyebrow above the panel. Do not add a product navbar, style switcher, “experiences active” status, or comparison footer.

Sign-in panel
- Center a 48px Apple mark above “使用 Apple ID 登录” and one concise explanatory line (max-width about 322px, text-wrap: balance).
- Identifier field: 54px tall, dark elevated surface, leading @ glyph, email-or-phone input, circular trailing arrow submit button. Provide clear focus ring and required-field semantics.
- Insert a fine-rule 或 divider.
- Passkey action: one 58px row with fingerprint symbol, “使用通行密钥登录”, “已支持触控 ID / 面容 ID”, and a trailing chevron drawn as an inline SVG rather than a text character.
- “保持登录状态” row includes one accessible switch and a brief device-local explanation. Initial state on; toggles locally.
- Include an account-recovery link and a separated privacy disclosure: “你的账号信息仅用于登录。了解更多”. Render it as a flex row with the shield icon and the sentence vertically centered on the same axis, so the icon is never higher than the text block.
- Beneath the panel, keep only account support links: 创建 Apple ID, Apple ID 常见问题, 系统状态, 隐私政策.

Behavior and safety
- Submitting a valid-looking identifier shows a local “继续 · 本地概念预览” status message. Do not make network requests or claim authentication success.
- Passkey, recovery, privacy, and support actions show short local feedback. The switch updates aria-checked.
- Use a polite live region, semantic form labels, keyboard-operable buttons, and visible focus states.
- No external assets, fonts, scripts, analytics, storage, or credential persistence. Respect prefers-reduced-motion.

Responsive behavior
- On narrow screens, reduce outer padding and panel padding, preserve full-width fields and 44px minimum targets, and allow vertical scrolling without clipping the privacy/help content.
```
:::

::: promptlang zh

<p class="pa-prompt-label">简版 · 一段话</p>

```text
用语义化 HTML、CSS 和少量 JavaScript 构建一个独立的 Apple iOS/macOS 风格账号登录页，不做风格对比图库。全屏近黑画布中央放一张石墨色登录面板，界面文案全部使用简体中文，包含 Apple 标记、「使用 Apple ID 登录」、邮箱或电话号码输入与圆形继续按钮、「或」分隔线、标明触控 ID / 面容 ID 就绪的通行密钥入口、「保持登录状态」开关、账号找回和隐私说明。面板下只保留账号帮助链接。不要顶部导航、风格切换、体验状态条或比较页脚，不引用远程资源，不实现真实认证；所有操作仅在本地通过无障碍提示反馈。
```

<p class="pa-prompt-label">完整版 · 含尺寸、状态与禁止项</p>

```text
使用语义化 HTML、CSS 和少量内联 JavaScript，制作一个独立的 Apple iOS/macOS 风格登录页面。它是一张完整认证页，不是认证风格展示站。

画布与层级
- 全屏近黑 #0b0b0e 背景；内容后方只加一层克制的石墨色径向提亮。
- 居中一张最大宽度 412px 的深灰面板；在 1440×900 下主体高度约 580px，是唯一主视觉。
- 使用系统 UI 字体：标题 28–29px、说明 14px、辅助信息 11–12px。主文字冷白，次级文字灰色。
- 面板上方放小型「Apple ID · secure sign-in」眉题。不要产品导航、风格切换标签、「体验已启用」状态或比较页脚。

登录面板
- 顶部居中 48px Apple 标记、「使用 Apple ID 登录」及一句简洁说明。
- 标识输入框高 54px，深色抬升表面；左侧 @ 符号，邮箱/手机号输入，右侧圆形箭头提交。使用必填语义和清晰焦点环。
- 下方以细线构成「或」分隔。
- Passkey 入口高 58px，包含指纹符号、「使用 Passkey 登录」、「Touch ID / Face ID 已就绪」和尾部箭头。
- 「保持登录」行包含无障碍名称明确的开关和设备本地说明，初始开启且可切换。
- 包含账号找回链接，以及有分隔线的隐私说明和帮助链接。
- 面板下方只放账号支持链接：创建 Apple ID、Apple ID 常见问题、系统状态、隐私政策。

行为与安全
- 提交格式有效的标识后显示本地状态「继续 · 概念预览」，不发网络请求、不伪装认证成功。
- Passkey、找回、隐私和支持入口只显示简短本地反馈；开关同步更新 aria-checked。
- 使用 polite live region、语义表单标签、键盘可操作按钮和可见焦点态。
- 不引用外部资源、字体、脚本，不添加分析、存储或凭据持久化；尊重 prefers-reduced-motion。

响应式
- 窄屏收紧外边距和面板内边距，输入区保持满宽和至少 44px 触控高度；内容允许纵向滚动，不裁切隐私或帮助信息。
```
:::

## 设计取舍

- **不保留展示站导航**：用户在认证页面中只需要完成登录或找回，不应看到风格切换和体验比较控件。
- **保留账户上下文，不仿造真实服务端**：Passkey、记住登录、帮助等入口展示可信流程，但所有动作仅在本地反馈。

## 变体

- **无 Passkey 设备**：保留入口但显示不可用说明，不隐藏邮箱登录。
- **组织管理 Apple ID**：在隐私提示下增加组织账户说明，不改变主表单层级。
