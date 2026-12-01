---
title: Google Material You · Google 账号登录
description: 深色 Material 3 分栏登录，突出邮箱识别、Passkey 与共享设备安全提示。
category: web-auth
kind: [登录, Passkey, OAuth]
tags: [登录, Google, Material You, Passkey, 分栏]
stack: HTML + CSS + JavaScript
updated: 2026-12-01
outline: false
---

# Google Material You · Google 账号登录

将账号识别与安全说明放在左侧，邮箱、Passkey 和下一步操作放在右侧。只保留登录所需的语言、帮助与隐私入口，不显示风格切换或比较站导航。

<PromptPreview src="/previews/web/auth/google-material-signin.html" label="web / google-material-signin" :height="660">
1000px 内部分栏在桌面端呈现，760px 以下改为上下布局；Passkey 与共享设备说明都保留为真实登录任务的一部分。
</PromptPreview>

<div class="pa-prompt-head"><h2>提示词</h2><PromptLangSwitch /></div>

::: promptlang en

<p class="pa-prompt-label">Concise · one paragraph</p>

```text
Build a standalone dark Material-You-inspired Google account sign-in page in Simplified Chinese, as one rounded two-column surface on a near-black canvas: an identity panel on the left (Google G, eyebrow, two-line headline, one-sentence support copy, Workspace chip, shared-device note pinned low) and a sign-in panel on the right (language pill top-right, heading, helper line, 56px email-or-phone field, 68px passkey row, right-aligned 创建账号 + 下一步 group, then a meta row pairing the three trust chips on the left with 忘记了邮箱？on the right). Keep spacing on an 8px scale, use inline SVG icons only, and finish with a minimal help/privacy/terms footer. Collapse to one column below 760px. No external assets, no network calls, no credential handling: every action shows a local toast.
```
<p class="pa-prompt-label">Full prompt · dimensions, states, and constraints</p>

```text
Build one complete Google Material-You-inspired account sign-in screen with semantic HTML, CSS, inline SVG, and a short local script. Do not build any surrounding gallery, style switcher, or comparison chrome. Every visible string is Simplified Chinese.

Canvas and shell
- Full-viewport near-black graphite canvas: linear-gradient(135deg, #17191d, #101114 54%, #13151a), padding 48px 32px 32px, content centered.
- One shell: max-width 1000px, 1px #2e3138 border, radius 28px, background #1b1d21, box-shadow 0 28px 80px #00000052, overflow hidden.
- Two columns: grid-template-columns .88fr 1fr. Do not nest a second card inside the shell.

Left panel (padding 44px, gradient #202226 to #1a1c20)
- Multicolor Google G, 36px, 26px below.
- Eyebrow "谷歌账号 · 统一登录": 11px, weight 600, letter-spacing .08em, color #a0a3ac, 20px below.
- Headline "一个账号，畅享全部谷歌服务。" across two lines: clamp(26px, 3.4vw, 34px), line-height 1.3, weight 500, letter-spacing -.03em, max-width 340px.
- Support copy "登录后可继续使用你的工作区、云端文件和已连接的服务。": 14px/1.7, #a4a7af, max-width 330px, margin-top 14px.
- Workspace chip "谷歌 Workspace": inline-flex, 8px gap, padding 8px 13px, radius 999px, 1px #2f3239 border, background #26282d, 12px text #d5d7dd, 14px inline icon stroked #8ab4f8, margin-top 28px.
- Shared-device note pinned low with margin-top auto and 28px top padding: 32px rounded icon tile (#242a33 background, #8ab4f8 icon) plus "在共用设备上登录？" (12.5px, weight 600) and "建议使用无痕窗口，用完后及时退出账号。" (12px/1.6, #9fa2aa). Compose it from icon and text; never use a colored left border or stripe.

Right panel (padding 32px 44px 36px, vertical flex)
- Language pill aligned right: min-height 40px, padding 0 12px 0 11px, 1px #393c43 border, radius 999px, background #22252a, 12px text "简体中文（中国）", 14px globe icon, 11px chevron at 65% opacity, Chinese aria-label. Hover raises the border to #4d515a and the background to #262a30.
- Form body: flex 1, vertically centered, padding-top 20px.
- Heading "登录": 24px/1.3, weight 500. Helper "使用你的谷歌账号继续": 13px/1.6, #a4a7af, margin 8px 0 26px.
- Field: 56px tall, 1px #6b707b border, radius 8px, padding 0 15px, transparent background, 14px input text, placeholder "电子邮箱或手机号" at #bcc0c8. Focus sets the border to #a8c7fa plus a 2px rgba(168,199,250,.15) ring.
- Passkey row 22px below the field: min-height 68px, radius 14px, 1px #30333a border, background #222429, padding 12px 12px 12px 14px, 12px gap. 34px circular icon tile (#2a303a background, #a8c7fa fingerprint SVG), title "使用通行密钥" 12.5px weight 600, subtitle "用指纹、面容或屏幕锁快速登录" 11.5px/1.5 #b3b6be, and a compact trailing pill "验证" (padding 7px 13px, radius 999px, 1px #414852 border, background #2a3038, 11px weight 600, #cfe0ff). Hover lightens border and background.
- Action row 26px below, right aligned with 8px gap: text action "创建账号" (min-height 40px, padding 0 12px, radius 999px, 13px weight 600, #a8c7fa, hover background rgba(168,199,250,.08)) followed by the filled button "下一步" (height 42px, min-width 112px, padding 0 20px, radius 999px, background #b9ccfa, color #10213b, 13.5px weight 600, 9px gap to a 15px arrow icon; hover #d0dcff with a soft shadow).
- Meta row 30px below the action row: flex, space-between, align-items center, wrap allowed, gap 12px 16px. Left: three chips "FIDO2 支持", "TLS 1.3", "安全登录" (each inline-flex, 6px gap, padding 6px 10px, radius 999px, 1px #34373d border, background #22252a, 11px #c3c7cf, 13px inline SVG stroked #a8c7fa). Right: "忘记了邮箱？" text link, 12.5px weight 600, #a8c7fa, nowrap, hover underline with 3px offset. The link sits on the same line and the same vertical center as the chips.

Footer
- Max-width 1000px, margin 20px auto 0, space-between, 11.5px #a0a3aa, link gap 20px. Left: "账号登录 · 概念预览". Right: 帮助, 隐私, 条款. No navigation bar, tabs, badges, or comparison footer.

Interaction and accessibility
- Every action element prevents default and shows a bottom-right toast (radius 12px, 12.5px text, 2.2s) announced through role="status" aria-live="polite". Submitting must only report "继续 · 本地概念预览，不会发送账号信息".
- Provide visible focus-visible outlines: 2px #a8c7fa with 3px offset. Keep interactive targets at least 40px tall; mark decorative SVGs aria-hidden and label real controls in Chinese.
- Respect prefers-reduced-motion. No fetch, XHR, storage, analytics, or credential collection.

Responsive
- At widths ≤760px: one column, canvas padding 20px 16px 24px, identity padding 26px 22px 18px, G 30px, headline 26px, support copy 13px, trust note margin-top 20px with no top padding, form panel padding 16px 22px 22px, form body padding-top 10px, passkey margin-top 18px, action row margin-top 22px, meta row margin-top 22px with 10px gap, and the recovery link keeps margin-left auto so it stays right aligned when it wraps. Footer flex-wraps with 10px gaps.

Rejected patterns
- English UI copy, character glyph icons such as the chevron or filled-circle text symbols, colored left stripes, purple gradients, nested cards inside the shell, external fonts or images, and any real authentication request.
```

:::

::: promptlang zh

<p class="pa-prompt-label">简版 · 一段话</p>

```text
用简体中文制作一个独立的深色 Material You 风格 Google 账号登录页：近黑画布上放一张圆角双栏表面，左侧是身份识别栏（彩色 Google G、眉标、两行标题、一句说明、Workspace 胶囊、贴在底部的共用设备提示），右侧是登录栏（右上语言胶囊、标题、一行说明、56px 邮箱输入框、68px 通行密钥行、右对齐的「创建账号 + 下一步」，以及一行元信息：三个安全标签居左、「忘记了邮箱？」居右）。间距遵循 8px 栅格，图标一律用内联 SVG，底部只保留帮助、隐私、条款。760px 以下改为单列。不引用外部资源、不发起网络请求、不处理凭据，所有交互只弹本地提示。
```
<p class="pa-prompt-label">完整版 · 含尺寸、状态与禁止项</p>

```text
使用语义化 HTML、CSS、内联 SVG 和少量本地脚本，构建一个完整的 Google Material You 风格账号登录界面。不要制作外围展示站、风格切换器或比较栏。所有可见文案使用简体中文。

画布与主壳
- 全屏近黑石墨画布：linear-gradient(135deg, #17191d, #101114 54%, #13151a)，内边距 48px 32px 32px，内容居中。
- 一张主壳：最大宽 1000px，1px #2e3138 边框，圆角 28px，背景 #1b1d21，阴影 0 28px 80px #00000052，overflow hidden。
- 双栏 grid-template-columns: .88fr 1fr。主壳内不要再套第二层卡片。

左栏（内边距 44px，背景从 #202226 渐变到 #1a1c20）
- 彩色 Google G，36px，下方 26px。
- 眉标「谷歌账号 · 统一登录」：11px、字重 600、字距 .08em、颜色 #a0a3ac，下方 20px。
- 标题「一个账号，畅享全部谷歌服务。」分两行：clamp(26px, 3.4vw, 34px)，行高 1.3，字重 500，字距 -.03em，最大宽 340px。
- 说明「登录后可继续使用你的工作区、云端文件和已连接的服务。」：14px/1.7，#a4a7af，最大宽 330px，上间距 14px。
- Workspace 胶囊「谷歌 Workspace」：inline-flex，间距 8px，内边距 8px 13px，圆角 999px，1px #2f3239 边框，背景 #26282d，12px 文字 #d5d7dd，14px 内联图标描边 #8ab4f8，上间距 28px。
- 共用设备提示：用 margin-top auto 与 28px 上内边距压到底部；32px 圆角图标块（背景 #242a33，图标 #8ab4f8）加「在共用设备上登录？」（12.5px，字重 600）与「建议使用无痕窗口，用完后及时退出账号。」（12px/1.6，#9fa2aa）。必须由图标加文字组成，禁止使用左侧色条或竖线。

右栏（内边距 32px 44px 36px，纵向 flex）
- 语言胶囊右对齐：最小高 40px，内边距 0 12px 0 11px，1px #393c43 边框，圆角 999px，背景 #22252a，12px 文字「简体中文（中国）」，14px 地球图标，11px 箭头（65% 不透明度），并给出中文 aria-label。hover 时边框变 #4d515a、背景变 #262a30。
- 表单主体：flex 1、纵向居中、上内边距 20px。
- 标题「登录」：24px/1.3，字重 500。说明「使用你的谷歌账号继续」：13px/1.6，#a4a7af，外边距 8px 0 26px。
- 输入框：高 56px，1px #6b707b 边框，圆角 8px，内边距 0 15px，透明背景，14px 输入文字，占位符「电子邮箱或手机号」颜色 #bcc0c8。聚焦时边框变 #a8c7fa，外加 2px rgba(168,199,250,.15) 环。
- 通行密钥行，距输入框 22px：最小高 68px，圆角 14px，1px #30333a 边框，背景 #222429，内边距 12px 12px 12px 14px，间距 12px。34px 圆形图标块（背景 #2a303a，#a8c7fa 指纹 SVG），标题「使用通行密钥」12.5px 字重 600，副文案「用指纹、面容或屏幕锁快速登录」11.5px/1.5 #b3b6be，右侧紧凑药丸「验证」（内边距 7px 13px，圆角 999px，1px #414852 边框，背景 #2a3038，11px 字重 600，#cfe0ff）。hover 时边框与背景变亮。
- 操作行，距上方 26px，右对齐、间距 8px：先文字按钮「创建账号」（最小高 40px，内边距 0 12px，圆角 999px，13px 字重 600，#a8c7fa，hover 背景 rgba(168,199,250,.08)），后实心按钮「下一步」（高 42px，最小宽 112px，内边距 0 20px，圆角 999px，背景 #b9ccfa，文字 #10213b，13.5px 字重 600，与 15px 箭头图标间距 9px；hover #d0dcff 并带轻微阴影）。
- 元信息行，距操作行 30px：flex、两端对齐、垂直居中、允许换行、间距 12px 16px。左侧三个标签「FIDO2 支持」「TLS 1.3」「安全登录」（每个 inline-flex、间距 6px、内边距 6px 10px、圆角 999px、1px #34373d 边框、背景 #22252a、11px #c3c7cf、13px 内联 SVG 描边 #a8c7fa）。右侧「忘记了邮箱？」文字链接：12.5px 字重 600，#a8c7fa，不换行，hover 显示下划线（偏移 3px）。该链接必须与标签在同一行、同一垂直中线上。

页脚
- 最大宽 1000px，上外边距 20px，两端对齐，11.5px #a0a3aa，链接间距 20px。左侧「账号登录 · 概念预览」，右侧「帮助」「隐私」「条款」。不要导航栏、标签页、状态徽标或比较页脚。

交互与无障碍
- 所有可点元素阻止默认行为，并在右下角弹出提示（圆角 12px、12.5px 文字、2.2 秒），通过 role="status" aria-live="polite" 播报。提交时只能提示「继续 · 本地概念预览，不会发送账号信息」。
- 提供可见的 focus-visible 轮廓：2px #a8c7fa、偏移 3px。可点目标至少 40px 高；装饰性 SVG 加 aria-hidden，真实控件用中文标注。
- 尊重 prefers-reduced-motion。禁止 fetch、XHR、本地存储、分析埋点与任何凭据收集。

响应式
- 宽度 ≤760px 时改单列：画布内边距 20px 16px 24px，身份栏 26px 22px 18px，G 30px，标题 26px，说明 13px，共用设备提示上外边距 20px 且取消上内边距，表单栏 16px 22px 22px，表单主体上内边距 10px，通行密钥行上边距 18px，操作行上边距 22px，元信息行上边距 22px、间距 10px，并给找回链接保留 margin-left auto，使其换行后仍靠右。页脚允许换行，间距 10px。

禁止项
- 英文界面文案；用字符充当图标（如箭头、实心圆、菱形、勾号这类文字符号）；左侧色条；紫色渐变；主壳内套卡片；外部字体或图片；任何真实认证请求。
```

:::

## 设计取舍

- **账号标识先于密码**：复用常见的账号识别步骤，避免把双字段密码表单误认为唯一认证路径。
- **安全说明是登录任务的一部分**：共享设备提示和 Passkey 会影响用户选择，不将其放进展示站导航。
- **找回链接与安全标签同排**：把「忘记了邮箱？」放到三个安全标签的右侧，让底部形成一条稳定的元信息行，而不是在输入框下方挤一个孤立链接。

## 变体

- **组织账号**：邮箱识别后在本地演示域名路由提示；不连接真实身份提供商。
- **无 Passkey 环境**：保留入口但用说明反馈，不隐藏账号输入。
- **浅色主题**：把画布换成 #f6f7fb、表面 #ffffff、操作色 #1a73e8，其余尺寸与间距不变。
