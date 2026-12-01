---
title: iOS 原生 · 设备账号安全
description: 设备验证入口、分组账号密码字段与底部隐私说明，适合账号体系成熟的通用 App。
category: app-auth
kind: [登录, 账号密码, 生物识别]
tags: [登录, 账号密码, 生物识别, 隐私]
stack: Tailwind CSS + React
platform: app
updated: 2026-12-01
outline: false
---

# iOS 原生 · 设备账号安全

这类布局适合账号体系成熟、用户已有设备凭据的产品：先给设备验证的快捷入口，再提供账号密码路径，并把隐私说明留在屏幕底部。这里只借鉴结构，不使用任何厂商品牌、官方文案或真实认证接口。

<PromptPreview src="/previews/app/auth/account-privacy.html" label="app / account-privacy" device="mobile" :height="720">
通用设备账号登录概念稿：顶部取消 / 帮助导航，中部身份安全标记、设备验证快捷入口、账号与密码分组输入、主按钮及辅助链接，底部为不采集数据的隐私说明。图标均为内联 SVG，输入仅用于本地预览交互。
</PromptPreview>

<div class="pa-prompt-head">
  <h2>提示词</h2>
  <PromptLangSwitch />
</div>

::: promptlang en

<p class="pa-prompt-label">简版 · 一段话</p>

```text
Build a generic device-account sign-in screen for a 375×812 mobile viewport using React and Tailwind CSS. Use a neutral security emblem, a centered account sign-in heading, a device-verification shortcut card, grouped username and password fields, one prominent pill-shaped Continue button, recovery and create-account links, and a bottom privacy note above the home indicator. Keep the familiar native-account-flow rhythm without copying any company branding, logos, or proprietary copy. Use original inline SVG icons and make the demo explicitly local-only: never store or transmit entered credentials.
```

<p class="pa-prompt-label">完整版 · 含尺寸、状态与禁止项</p>

```text
Create a high-fidelity generic mobile account sign-in concept with React and Tailwind CSS for a 375 × 812 viewport. It should borrow the spatial rhythm of a mature native account flow, not reproduce any specific company's login screen.

Brand and safety
- Use an original neutral security/identity emblem. Do not use Apple, Google, Facebook, X, or any other company logo, wordmark, product name, or proprietary wording.
- Use generic labels: “登录账号”, “账号”, “密码”, “继续”, “忘记账号或密码？”, and “创建新账号”.
- This is a local concept preview, not a real authentication form. Do not persist, log, or send entered values. Explain this briefly in the privacy note and preview feedback.

Screen structure
- Simulated status bar: 44px high, 24px horizontal inset.
- Navigation row: 48px high, “取消” action on the left and “帮助” on the right, both in normal flow with at least 44 × 44px hit targets. Never absolutely position navigation over the content.
- Main content uses 22px horizontal inset. Keep the identity mark, title, helper copy, biometric option, credential fields, primary button, and recovery links in one readable vertical sequence.
- Center a 64px rounded-square security emblem above the title. Use an original shield-and-user line icon, a restrained border, white surface, and a soft shadow.
- Heading: 26px semibold, centered. Supporting copy: 14px / 1.6, centered, short enough to wrap naturally to no more than two lines.
- Device-verification shortcut: full-width white surface, 72px high, 14px radius, 40px icon tile, bold action title, one-line explanation, and a trailing chevron. Label it as an available device verification method without claiming that a biometric prompt actually ran.
- Credential group: one white rounded container with two rows separated by a hairline. Each row is 48px high. Left labels identify account and password; account accepts username or email; password uses type=password. Show fictional, read-only demo values only; never request real credentials. Add a clear-account control and a password visibility control with accessible labels and original inline SVG icons.
- Primary action: full-width black pill, 50px high, placed 24px below the credential group. Label “继续”. Keep it visually dominant but not oversized.
- Recovery and account-creation links are centered in two separate rows below the primary action, with 36px visual row height.
- Bottom privacy section: original shield/privacy icon, “账号与隐私” label, one or two lines describing account data handling, and a concise privacy link. Place it above a dedicated 30px home-indicator spacer.

Layout and responsive behavior
- In the available area between navigation and bottom privacy, vertically balance the main content group. Keep the form order intact; do not overlap the brand mark, navigation, inputs, privacy note, or home indicator.
- At short heights, reduce decorative spacing and emblem size first. Let the content scroll if needed rather than clipping fields or the privacy notice.
- Preserve readable type sizes and at least 44 × 44px targets. Support keyboard focus-visible states and visible input focus.

Interaction
- The password visibility control toggles only the local input type and updates its accessible label.
- The clear-account control clears only the local field.
- Submitting empty values shows an inline or toast validation message. Submitting non-empty demo values must only show that this is a concept preview; never report successful authentication.
- Device verification, help, recovery, and create-account actions may show non-blocking preview feedback. No network calls, analytics, local storage, or credential logging.
- Respect prefers-reduced-motion; transitions are subtle and limited to opacity or transform.
```
:::

::: promptlang zh

<p class="pa-prompt-label">简版 · 一段话</p>

```text
用 React 和 Tailwind CSS 构建 375×812 的通用设备账号登录概念页。用中性的原创安全标记、居中标题、设备验证快捷卡、分组账号与密码输入、胶囊形「继续」主按钮、找回和创建账号链接，以及 Home 指示条上方的隐私说明，保留成熟原生账号流程的布局节奏，但不要复刻任何公司的品牌、logo 或专属文案。图标使用原创内联 SVG；明确这是仅在本地展示的概念稿，不保存或发送输入内容。
```

<p class="pa-prompt-label">完整版 · 含尺寸、状态与禁止项</p>

```text
用 React 和 Tailwind CSS 创建一个高保真通用移动端账号登录概念页，按 375 × 812 视口设计。借鉴成熟原生账号流程的空间节奏，不复刻任何特定公司的登录页面。

品牌与安全
- 使用原创、中性的安全/身份标记。不要使用 Apple、Google、Facebook、X 或其他公司的 logo、字标、产品名与专属文案。
- 使用通用文案：「登录账号」「账号」「密码」「继续」「忘记账号或密码？」「创建新账号」。
- 这是本地概念预览，不是真实认证表单。不要持久化、记录或发送输入值；在隐私说明和交互反馈中明确这一点。

页面结构
- 模拟状态栏：高 44px，左右 24px 内边距。
- 导航行：高 48px，左侧「取消」、右侧「帮助」，都放在正常布局流中，点击热区至少 44 × 44px。不要把导航绝对定位覆盖在内容上。
- 主内容左右 22px 留白。身份标记、标题、说明、设备验证入口、账号字段、主按钮和找回链接保持为清晰连续的纵向阅读顺序。
- 标题上方居中放 64px 圆角身份安全标记。使用原创盾牌与人物线性图标、克制边框、白色表面和柔和阴影。
- 标题 26px 半粗体、居中。说明文字 14px / 1.6，居中，控制长度，最多自然换成两行。
- 设备验证快捷入口：满宽白色表面，高 72px、圆角 14px，包含 40px 图标底、加粗操作标题、一行解释和尾部箭头。只说明设备支持的验证方式，不要谎称已经弹出或完成了生物识别。
- 账号输入组：一个白色圆角容器，内含两行并用发丝线分隔。每行高 48px。左侧标签区分账号与密码；账号接受用户名或邮箱；密码使用 type=password，只展示虚构只读示例，不要求真实凭据。提供清空账号和显示/隐藏密码控件，使用有无障碍名称的原创内联 SVG 图标。
- 主操作：满宽黑色胶囊按钮，高 50px，距输入组 24px，文案「继续」。保持明显主次，但不要做得过度夸张。
- 找回账号和创建新账号放在主按钮下方，分成两行居中，每行视觉高度 36px。
- 底部隐私区：原创盾牌/隐私图标、「账号与隐私」标题、一到两行账号数据说明和简洁隐私链接；放在独立 30px Home 指示条占位上方。

布局与响应式
- 在导航与底部隐私区之间的空间中平衡主内容组。保持表单阅读顺序，不要让品牌标记、导航、输入框、隐私说明或 Home 指示条互相覆盖。
- 矮屏时先缩小装饰性间距和身份标记；必要时允许滚动，不要裁切字段或隐私说明。
- 保持文字可读和至少 44 × 44px 的触控区。提供键盘 focus-visible 状态和清晰的输入焦点态。

交互
- 密码显隐只切换本地输入类型，并同步更新无障碍标签。
- 清空账号只清空本地字段。
- 提交空值时显示行内或轻提示校验。提交非空演示值时只提示这是概念预览，绝不显示认证成功。
- 设备验证、帮助、找回和创建账号动作可以给出非阻断式预览反馈。禁止网络请求、分析埋点、本地存储和凭据日志。
- 尊重 prefers-reduced-motion；动效克制，仅使用透明度或 transform。
```
:::

## 设计说明

- **身份标记替代品牌 logo**：保留登录页顶部的视觉锚点，但用原创安全符号表达账号保护，不暗示第三方官方认证。
- **快捷验证不取代密码入口**：设备验证是便利路径，账号密码仍然完整可见，符合通用产品的账号恢复预期。
- **隐私说明留在页面底部**：在用户提交前说明概念预览不会存储或发送输入，避免 demo 被误认为真实登录。

## 变体

- **企业 SSO**：把设备验证卡替换为「使用工作账号登录」，并显示企业域名识别说明。
- **无密码账号**：移除密码行，将主按钮改为「发送一次性验证码」，并明确验证码发送到哪个账号标识。
- **多用户设备**：在身份标记下增加账号头像/名称切换，但不要预填真实个人资料。
