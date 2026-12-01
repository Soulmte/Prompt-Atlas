---
title: 蓝紫安全 · 账号验证登录
description: 推荐账号卡、验证码与密码切换、单卡分组表单与一行安全说明。
category: app-auth
kind: [登录, 验证码, 账号密码, 安全验证]
tags: [登录, 验证码, 账号密码, 手机号, 安全]
stack: Tailwind CSS + React
platform: app
updated: 2026-12-01
outline: false
---

# 蓝紫安全 · 账号验证登录

适用于支持推荐账号、短信验证码与密码登录的通用服务。页面把“继续使用已有账号”与“改用其他验证方式”分成两组呈现，手机号与验证码合并在一张表单卡内，靠分组间距而不是堆叠边框来区分层级。

<PromptPreview src="/previews/app/auth/account-verification.html" label="app / account-verification" device="mobile" :height="720">
通用账号安全登录：语言与更多操作导航、服务标记、推荐账号卡、验证码/密码切换、合并的手机号与验证码表单、单行协议确认、主操作及一行安全说明。账号均为虚构演示数据，预览不发送凭据。
</PromptPreview>

<div class="pa-prompt-head">
  <h2>提示词</h2>
  <PromptLangSwitch />
</div>

::: promptlang en

<p class="pa-prompt-label">简版 · 一段话</p>

```text
Build a generic mobile account-verification screen for a 390×844 viewport. Use a pale blue-lavender background, compact status and navigation bars with back, language, and overflow actions, then a small original identity mark, heading, and one-line explanation. Show a recommended-account card with a fictional avatar and .test email on a pale indigo fill, then a hairline divider and a two-way SMS-code/password switch. Put the phone row and the code or password row inside one white card separated by a single inset hairline, follow it with a one-line checked terms row, a large indigo pill-shaped primary button with a separate biometric shortcut, and finish with one quiet security line rather than a second card or footer. Use generous 24–30px gaps between the four groups so nothing reads as a stack of identical boxes. Match the reference spacing and proportions; do not use Google branding or real credentials. All demo identifiers must be fictional and read-only, and all actions stay local.
```

<p class="pa-prompt-label">完整版 · 含尺寸、状态与禁止项</p>

```text
Create a high-fidelity generic mobile account-verification concept with React and Tailwind CSS. Design for a 390 × 844 viewport. Follow the supplied reference's layout rhythm and visual hierarchy, while using original product identity and fictional data only.

Visual system
- Background: very pale cool lavender-blue (#f7f8ff); white grouped surfaces; dark blue-gray text; indigo primary action (#4b45d8); pale blue secondary surfaces.
- Use a system sans stack. No external fonts, icon fonts, Material Symbols, brand logos, or remote assets. Draw status, language, menu, field, fingerprint, and security icons with inline SVG.
- Use 18–22px rounded grouped surfaces, thin cool-gray borders, subtle shadows, and restrained indigo emphasis. Avoid a generic floating login card; the screen itself is the surface.
- Spend the vertical budget on separation, not on new containers. Four groups: identity, recommended account, verification form, and a closing security line.

Top chrome
- Status bar: 44px high, 24px horizontal insets, time on the left, signal/Wi-Fi/battery icons on the right.
- Navigation row: 48px high. Back action at left, language pill centered, overflow action at right. Keep all controls in normal layout flow with 44px minimum hit areas.

Identity and recommendation
- Main content width: 100%, max 420px, horizontal inset 18px, top inset 22px.
- Small original outlined identity/security mark, about 42px square, top-aligned. Then a 23px bold heading and a short 13px explanation with a 5px gap.
- Recommended account card: margin-top about 26px, minimum 80px high, 20px radius, very pale indigo fill (#eff2ff) with a light indigo border, so it reads as the primary shortcut instead of a fourth white box. Include a 46px circular white avatar with a fictional initial, the display name, a small “推荐” badge, a fictional address on example.test, and a compact white pill action “继续” with an arrow.
- Never use real personal names, real email domains, third-party logos, or copied provider copy.

Verification form
- Add one centered hairline divider with “或选择其他登录方式”: about 28px above, 18px below, 11px muted text.
- Two-option segmented control: “短信验证码” and “账号密码”, 52px tall pale blue track with 5px padding, 14px white active segment with a soft shadow. Use aria-selected / aria-pressed and visibly switch the form mode.
- Put the phone row and the code or password row inside ONE 20px white card separated by a single inset hairline, so the form is one surface instead of two stacked boxes. Leave 12px between the segmented control and the card.
- Phone row: 62px minimum height. Country prefix “CN +86” with a chevron, a 1px inset divider, a small indigo label “手机号 / 电子邮件”, and a 16px one-line value. Use type=tel and inputmode=tel.
- Code mode: a second row with the small indigo label “6 位数验证码”, masked dots, and a 38px pale indigo pill action “获取验证码” on the right. Do not display a real code.
- Password mode: replace the code row with a password row that keeps the same label style (“登录密码”), shows masked dots, and adds a local show/hide eye control. Keep the phone/account row visible in both modes.
- Terms row: 24px below the form card, one line only, 16px checked checkbox, separate service and privacy links, 12px text. Never let it wrap to two lines.
- Action row: 24px below, a wide indigo pill button “验证并登录” about 56px high plus a separate 56px circular device-verification button. Keep them as two distinct accessible controls.

Security line
- Close with a single quiet row, not a card: 36px below the action row, a 34px pale indigo circular shield, a 12px line “账号信息仅用于登录验证”, and an 11px muted line “全程 TLS 加密传输，不会用于推送或营销”. No second footer, no repeated security claim.
- Keep the whole stack inside the 692px scroll area with about 50px of air above the 28px home indicator and no overflow. At short heights tighten the gaps before shrinking controls; allow scrolling rather than overlap or clipping.

Interaction and privacy
- Mode switch updates selected state and swaps code/password controls.
- Clear account, request code, device verification, locale, overflow, and legal links provide local preview feedback only.
- Use fictional data and read-only demo fields. Never store, log, or transmit credentials; never claim a code was sent or authentication succeeded.
- Provide visible focus rings, semantic labels, and 44px minimum touch targets. Respect prefers-reduced-motion.
```
:::

::: promptlang zh

<p class="pa-prompt-label">简版 · 一段话</p>

```text
用 React 和 Tailwind CSS 构建 390×844 的通用账号验证页。采用淡蓝紫底色，顶部放状态栏和含返回、语言、更多操作的紧凑导航；下方是原创小型标记、标题和一句说明。推荐账号卡用极浅靛蓝填充配虚构头像和 .test 邮箱；分隔线之后放短信验证码/账号密码双选切换；手机号行与验证码（或密码）行放进同一张白卡、只用一条内缩细线分隔；再接单行协议勾选、靛蓝胶囊主按钮与独立的设备验证入口，最后用一行安全说明收尾，不再加第二张卡或页脚。四组之间留 24–30px，避免一堆同权重的圆角框。按参考图的间距和比例布局，不使用 Google 品牌或真实凭据；演示账号虚构只读，交互只在本地反馈。
```

<p class="pa-prompt-label">完整版 · 含尺寸、状态与禁止项</p>

```text
用 React 和 Tailwind CSS 创建一个高保真通用移动端账号验证概念页，按 390 × 844 视口设计。遵循参考图的布局节奏和视觉层级，但使用原创产品身份和虚构数据。

视觉系统
- 背景使用极浅冷调蓝紫（#f7f8ff），分组表面白色，正文深蓝灰，主操作靛蓝（#4b45d8），次级表面浅蓝。
- 使用系统无衬线字体栈。不要加载外部字体、图标字体、Material Symbols、品牌 logo 或远程资源。状态栏、语言、更多、表单、指纹和安全图标全部用内联 SVG 绘制。
- 分组表面圆角 18–22px，细冷灰边框和轻微阴影，靛蓝只用于关键操作。不要把整屏内容再塞进一个漂浮的大登录卡片。
- 纵向预算花在“间隔”上，而不是新增容器。全页只有四组：身份、推荐账号、验证表单、收尾安全说明。

顶部区域
- 状态栏高 44px，左右 24px；左侧时间，右侧信号、Wi-Fi、电池图标。
- 导航行高 48px：左侧返回，中间语言胶囊，右侧更多操作。所有控件保持正常文档流，点击热区至少 44px。

身份与推荐账号
- 主内容宽度 100%，最大 420px，左右内边距 18px，顶部 22px。
- 顶部左对齐的原创身份/安全标记约 42px，随后是 23px 加粗标题和 13px 简短说明，间距 5px。
- 推荐账号卡距上方约 26px，至少高 80px，圆角 20px，用极浅靛蓝填充（#eff2ff）配浅靛蓝边框，让它读起来是“首选快捷入口”，而不是第四个白框。内含 46px 白色圆形虚构首字头像、显示名、小号「推荐」标记、example.test 虚构邮箱，以及白色胶囊「继续」按钮带箭头。
- 不要使用真实个人姓名、真实邮箱域名、第三方 logo 或复制渠道文案。

验证表单
- 使用一条居中细线和「或选择其他登录方式」分隔：上方约 28px，下方约 18px，11px 次级文字。
- 双选分段控件：「短信验证码」「账号密码」，轨道高 52px、内边距 5px，选中项为 14px 圆角白底加轻微阴影。用 aria-selected / aria-pressed 表示选中并实际切换表单模式。
- 手机号行与验证码（或密码）行放进同一张白色卡（圆角 20px），中间只用一条内缩细线分隔，让表单成为一个整体而不是两个上下摞着的框。分段控件与表单卡之间留 12px。
- 手机号行至少高 62px：包含「CN +86」国家前缀及箭头、1px 内缩分隔线、小号靛蓝标签「手机号 / 电子邮件」和 16px 单行值。使用 type=tel、inputmode=tel。
- 验证码模式：第二行放小号靛蓝标签「6 位数验证码」、掩码圆点和右侧 38px 浅靛蓝胶囊「获取验证码」，不展示真实验证码。
- 密码模式：把验证码行替换成密码行，保留同样的标签样式（「登录密码」），显示掩码圆点，并加一个仅本地的显隐眼睛控件。两种模式都保留手机号/账号行。
- 协议行：位于表单卡下方 24px，必须只占一行，16px 已勾选复选框，服务条款与隐私链接分开，12px 文字，不允许折成两行。
- 主操作行：下方 24px，宽靛蓝胶囊「验证并登录」高约 56px，旁边独立放 56px 圆形设备验证按钮，两者是两个清晰、可访问的操作。

安全说明
- 用一行安静的文字收尾，不要做成卡片：主操作行下方 36px，34px 浅靛蓝圆形盾牌图标、「账号信息仅用于登录验证」12px，以及「全程 TLS 加密传输，不会用于推送或营销」11px 次级文字。不要再加第二个页脚，也不要重复同一条安全承诺。
- 整列内容控制在 692px 的滚动区内，底部留约 50px 空隙接 28px Home 指示条，且不出现溢出。矮屏先收紧间距，不要缩小控件；必要时允许滚动，禁止重叠或裁切。

交互与隐私
- 切换方式时更新选中状态，并切换验证码/密码控件。
- 清除账号、获取验证码、设备验证、语言、更多菜单和协议链接只显示本地预览反馈。
- 使用虚构只读数据，绝不保存、记录或发送凭据；不要声称验证码已发送或认证成功。
- 提供可见焦点环、语义标签和至少 44px 触控区；尊重 prefers-reduced-motion。
```
:::

## 设计要点

- **推荐账号与手动登录是两条清晰路径**：推荐卡用浅靛蓝填充做首选快捷入口，分隔线之后才是验证码/密码表单。
- **表单合成一张卡**：手机号与验证码只靠一条内缩细线分隔，减少同权重白色框的堆叠感。
- **安全说明只出现一次**：结尾用一行脚注式文字承载“仅用于登录验证 + 加密传输”，不再额外加页脚重复同一句承诺。
- **间距承担层级**：四组之间 24–30px，协议保持单行，整页在 692px 滚动区内不溢出。
- **演示数据不会伪装真实用户**：使用 `.test` 邮箱和虚构姓名，输入只读，操作不访问网络。

## 变体

- **只用手机号**：移除推荐账号卡，仅保留验证码和密码两种模式。
- **企业账号**：把推荐账号卡改成工作空间和企业邮箱，安全说明换成组织 SSO。
- **设备列表**：推荐卡显示多个虚构账号时，使用简短列表和明确的「使用其他账号」入口。
