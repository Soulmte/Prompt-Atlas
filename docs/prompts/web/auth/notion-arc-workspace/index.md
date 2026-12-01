---
title: Notion / Arc 工作区 · 极简登录
description: 石墨色工作区入口、邮箱与第三方登录、企业 SSO 和 Passkey，去除展示站导航。
category: web-auth
kind: [登录, 工作区, SSO, Passkey]
tags: [登录, Notion, Arc, 工作区, SSO, Passkey]
stack: HTML + CSS + JavaScript
updated: 2026-12-01
outline: false
---

# Notion / Arc 工作区 · 极简登录

以工作区为中心的低干扰登录入口：Google/Apple 快捷方式、工作邮箱、企业 SSO 和 Passkey 分层呈现，背景与微弱品牌细节服务于任务而不形成产品导航。

<PromptPreview src="/previews/web/auth/notion-arc-workspace.html" label="web / notion-arc-workspace" :height="720">
登录列最大宽度 480px，第三方快捷登录先于工作邮箱；企业 SSO 次级折叠，底部保留一行支持与隐私链接。
</PromptPreview>

<div class="pa-prompt-head"><h2>提示词</h2><PromptLangSwitch /></div>

::: promptlang en

<p class="pa-prompt-label">Concise · one paragraph</p>

```text
Create a standalone Notion/Arc-inspired workspace sign-in on a graphite canvas. Center a 480px maximum column with a small geometric workspace mark, restrained eyebrow, concise heading, Google and Apple buttons, an email field with arrow submit, an expandable enterprise SSO option, a Passkey row, and quiet help/privacy links. Keep the rhythm sparse and calm; no gallery navigation, style selector, active-experience badge, or comparison footer. All controls are local demos with visible focus and accessible feedback; no external resources or credential transmission.
```
<p class="pa-prompt-label">Full prompt · dimensions, states, and constraints</p>

```text
Build a standalone, production-quality Notion/Arc-inspired workspace login with semantic HTML, CSS, and small inline JavaScript. This is only the auth surface; do not include a product marketing header or a style-comparison shell.

Visual hierarchy
- Full-height graphite canvas (#111316) with a restrained central radial lift. No large card around the form.
- Center a 470px maximum column. Top row: a cyan status dot plus a mono label “V3.42 · 工作区入口” on the left, and a pill language control on the right (globe icon, “简体中文”, chevron icon, 34px high, hover border and background change).
- Below: a 48px geometric workspace glyph with a small “ARC/OS” badge, a mono eyebrow “思考 · 写作 · 规划”, a 27px Chinese heading, and a single-line 13px helper that uses text-wrap: balance so it never breaks to one orphan character.
- Primary choices: two equal full-width dark-neutral OAuth buttons for Google and Apple, each 44px high with correctly colored inline marks.
- Separate with hairline rules and “或使用工作邮箱”. Use a 50px dark email field with an @ glyph and a 36px circular periwinkle arrow action.
- Add an enterprise SSO row as a secondary full-width control: 44px high, 1px border, transparent fill, building icon on the left, “使用企业单点登录（SSO）” as the label, and a chevron on the right that rotates 180° when open. Clicking toggles aria-expanded and aria-controls and reveals an inline hint panel (never a modal) with one short sentence.
- Add a 58px Passkey row with a cyan fingerprint tile, a title, a platform support note, and a “验证” pill.
- Bottom: one quiet quote block (1px border, 13px radius, italic serif text, small mono source line) followed by three centered text links: 隐私条例, 使用协议, 帮助中心. These are auth support, not product navigation.
- Palette: graphite #111316, elevated charcoal #1a1c20, thin gray borders, muted cool text, periwinkle #bfc5ff action, and a small cyan status accent. Avoid glowing blobs, glass gradients, emoji, oversized cards, or decorative dashboard chips.
- Never use text characters as icons: the language pill, SSO chevron, and Passkey mark must all be inline SVG.

Interaction and responsive behavior
- Email submit, OAuth, Passkey, and footer links prevent default and show a bottom-right toast announced through role="status" aria-live="polite", all in Chinese. SSO toggles aria-expanded plus aria-controls. Never make network requests or persist credentials.
- On <=560px: page max-width 420px, 20px gutters, heading 24px, tighter vertical spacing, links wrap and stay centered, and the page may scroll vertically.
- Provide semantic labels, visible focus, 44px touch targets, and reduced-motion support. No external images/fonts/scripts, analytics, or local storage.
```

:::

::: promptlang zh

<p class="pa-prompt-label">简版 · 一段话</p>

```text
创建一个独立的 Notion / Arc 风格工作区登录页，使用石墨色画布和居中的 480px 窄内容列。顶部放几何工作区标记、克制眉题、简洁标题；提供 Google 与 Apple 登录、带箭头的工作邮箱输入、可展开的企业 SSO、Passkey 行，以及安静的帮助/隐私链接。留白稀疏平静，不要图库导航、风格切换器、体验状态或比较页脚。所有控件只做本地演示，提供焦点和无障碍反馈；不引用外部资源、不传递凭据。
```
<p class="pa-prompt-label">完整版 · 含尺寸、状态与禁止项</p>

```text
使用语义化 HTML、CSS 和少量内联 JavaScript，构建一个独立、精致的 Notion / Arc 风格工作区登录页。仅呈现认证界面，不添加产品营销头部或风格比较外壳。

视觉层级
- 全屏石墨色画布 #111316，中央仅有克制的径向提亮，不要给表单套一张大卡片。
- 居中最大宽度 470px 的内容列。顶部一行：左侧青色状态点加等宽标签「V3.42 · 工作区入口」，右侧语言胶囊（地球图标、「简体中文」、箭头图标，高 34px，hover 时边框与背景变化）。
- 其下依次为：48px 几何工作区图标配「ARC/OS」小徽标、等宽眉题「思考 · 写作 · 规划」、27px 中文标题，以及一行 13px 说明；说明使用 text-wrap: balance，避免最后只剩一个字单独成行。
- 首要方式为 Google 与 Apple 两个等宽深灰按钮，高 44px，内联标志颜色正确。
- 用细线和「或使用工作邮箱」分隔。邮箱区高 50px、深色底，含 @ 图标和 36px 圆形长春花蓝箭头操作。
- 企业 SSO 做成一条次级满宽控件：高 44px、1px 边框、透明底，左侧楼宇图标，文案「使用企业单点登录（SSO）」，右侧箭头在展开时旋转 180°。点击切换 aria-expanded 与 aria-controls，并展开一条行内提示面板（不要弹窗），内放一句说明。
- 再放 58px 的通行密钥行，含青色指纹图标块、标题、平台支持说明和「验证」药丸。
- 底部先放一个安静的引言块（1px 边框、圆角 13px、衬线斜体正文、等宽小字出处），再放居中的三个文字链接：隐私条例、使用协议、帮助中心。这些是认证支持，不是产品导航。
- 配色：石墨 #111316、抬升炭灰 #1a1c20、细灰边线、低对比冷灰文字、长春花蓝 #bfc5ff 操作色和少量青色状态点。不要光斑、玻璃渐变、emoji、过大卡片或装饰性数据芯片。
- 禁止用文字当图标：语言胶囊、SSO 箭头、通行密钥标记都必须使用内联 SVG。

交互与响应式
- 邮箱提交、OAuth、Passkey 和页脚链接阻止默认行为，并在右下角弹出中文提示，通过 role="status" aria-live="polite" 播报；SSO 同时更新 aria-expanded 与 aria-controls。禁止网络请求或凭据持久化。
- ≤560px 时：页面最大宽 420px、边距 20px、标题 24px、纵向间距收紧，链接允许换行并保持居中，页面可纵向滚动。
- 提供语义标签、可见焦点、至少 44px 触控区和 reduced-motion 支持。不使用外部图片/字体/脚本、分析埋点或本地存储。
```

:::

## 设计取舍

- **工作区先于营销**：OAuth 和邮箱作为真实登录路径，品牌标记与引言维持轻量，避免把登录变成首页。
- **SSO 次级但可发现**：企业用户可继续走 SSO，普通用户不被企业入口打断。

## 变体

- **仅企业部署**：把 Google/Apple 换成企业 IdP，但维持同样的邮箱识别和错误态。
- **邀请制工作区**：标题下方补充邀请目标团队，不改变主要认证顺序。
