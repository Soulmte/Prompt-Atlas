---
title: 品牌优先 · 第三方登录
description: 品牌优先的第三方登录，微信主推、Apple 实心、Google 白卡，手机号兜底清晰可发现。
category: app-auth

kind: [登录, 第三方]
tags: [登录, 第三方, 一键登录]
stack: Tailwind CSS + React
platform: app
updated: 2026-12-01
outline: false
---

# 品牌优先 · 第三方登录

App 里最快的一条路。重点不在按钮好看，而在**顺序、层级和合规**——以及彩色该给谁。

<PromptPreview src="/previews/app/auth/social-login.html" label="app / social-login" device="mobile" :height="720">
消费型布局：品牌与欢迎语先建立上下文；渠道按钮用各自品牌色分层——微信绿实心带「推荐」徽标、Apple 近黑实心、Google 白卡；再往下是手机号兜底行与两个文字退路。底部为协议文案与隐私承诺胶囊。
</PromptPreview>

<div class="pa-prompt-head">
  <h2>提示词</h2>
  <PromptLangSwitch />
</div>

::: promptlang en

<p class="pa-prompt-label">简版 · 一段话</p>

```text
Build a warm, consumer-feel mobile social sign-in screen with Tailwind CSS and React for a 375×812 viewport. Cream paper #faf7f2 with a faint peach radial wash at the top, ink #1e1b18. A 48px coral-gradient brand tile with a white notebook glyph, the app name with a small rose badge, and a 12px tagline. Then a 28px extra-bold "欢迎回来" heading and one 14px subline. Leave about 90px of air, then three 54px, radius-16 provider buttons: 微信 solid #07c160 with a translucent "推荐" pill and a chevron, Apple solid #171717, Google as a white card with a 1px warm border — every logo kept in its real brand color. Below them a 48px stone-tinted row with a phone icon reading "使用手机号验证码登录", then a 12px row of two text links separated by a real dot element. Finish with 11.5px consent copy containing underlined links and a 10.5px shield pill promising not to read third-party passwords or private data.
```

<p class="pa-prompt-label">完整版 · 含尺寸、状态与禁止项</p>

```text
Build a warm, consumer-feel mobile social sign-in screen with Tailwind CSS and React (TypeScript). Design for a 375 × 812 viewport.

Design language
- Warm paper #faf7f2, ink #1e1b18, muted #6b6560, faint #9e9790, hairline #f0ece4.
- Page background is the paper plus one very faint peach radial wash: radial-gradient(circle at 50% 2%, rgba(255,232,226,0.92), rgba(250,247,242,0) 72%). It sets the temperature without becoming a colored panel.
- Provider logos keep their real brand colors. Never desaturate, tint, or grayscale them — they are identifiers, not decoration.
- The product accent (#ff6464 → #ffa07a) appears only on the brand tile. Do not spend it on buttons.

Shell
- Status bar row, 54px, 26px horizontal padding, bottom-aligned.
- Main column: 26px horizontal padding, 18px top padding, 10px bottom padding, min-height 0, no inner scrolling.

Brand block
- 48px tile, radius 17px, background linear-gradient(135deg, #ff6464, #ff6b6b 52%, #ffa07a), with an inset 1px rgba(255,255,255,0.32) ring and a 0 12px 26px -10px rgba(255,100,100,0.62) glow.
- Inside: a 23px white stroke notebook glyph (rounded page, spine, two text lines), stroke-width 2.1.
- 13px to the right: a name row with the app name at 19px weight 700 and a small badge — 10px weight 600, 2px 6px padding, radius 6px, background rgba(255,228,230,0.78), text #d6435a. Then a 12px #6b6560 tagline 3px below.
- 28px below the brand row.

Header
- H1 "欢迎回来": 28px, weight 800, line-height 1.28, letter-spacing -0.035em.
- Subline 8px below, 14px #6b6560: "选一个常用账号，两秒开启治愈记录。" One line, no forced mid-phrase break.

Vertical rhythm
- Between the subline and the provider stack put a flexible spacer with an 18px minimum. Between the text links and the footer put a second flexible spacer. They split the leftover height roughly 1 : 1.35, so the provider stack sits optically centred rather than glued under the heading.
- Do not add an "或" divider: the spacing already separates the two groups, and a rule would compete with the warm gradient.

Provider buttons
- Vertical stack, 14px gap. Each 54px tall, radius 16px, padding 0 18px, 12px gap between logo and label, label 16px weight 600 left-aligned.
- Right end: a 15px chevron. Never type a "›" character.
  1. WeChat — solid #07c160, white label, white opaque logo, soft shadow 0 12px 24px -14px rgba(7,193,96,0.95). Before the chevron, a "推荐" pill: 11px weight 600, 2px 8px padding, radius 999px, background rgba(0,0,0,0.16), white text. Chevron rgba(255,255,255,0.78).
  2. Apple — solid #171717, white label, white apple glyph, chevron rgba(255,255,255,0.55). Apple's own identity is black; an outlined card reads weaker than the brand does.
  3. Google — white card, 1px #ebe6df border, 0 2px 8px rgba(30,27,24,0.035), four-color logo, chevron #c8c1b7.
- Order by daily use, not by brand size. Lead with the provider most users actually have.
- Each button is filled with the channel's own color, not the product accent: users recognize the green, and a coral button holding a green logo is a real color clash.
- Pressed state: scale(0.985) for 160ms with cubic-bezier(0.22, 1, 0.36, 1). Google card also tints to #fdfaf6.
- On Android builds, drop Apple. Never show Apple sign-in on Android.

Secondary paths
- 20px below the stack: a full-width 48px row, radius 12px, border 1px rgba(214,211,208,0.7), background rgba(245,242,237,0.68), centered: a 16px phone icon in #9e9790 plus "使用手机号验证码登录" at 13.5px weight 500 in #6b6560. One label only — do not split it into two text weights.
- 12px below: a centered 12px row of two text buttons, "账号密码" and "找回账号", colour #9e9790, each with a 44px tall hit area. Separate them with a 3 × 3px round element filled #d6d0c8; never use a "·" character.
- Keep both visually weaker than WeChat but unmistakably tappable. Social login depends on an account the user may not have.

Legal
- Centred, 11.5px, line-height 1.7, colour #6b6560: "登录或注册即表示同意 用户协议 与 隐私政策". Links are #1e1b18 weight 500 with a 1px underline offset 2px.
- 9px below: a single pill, inline-flex, 6px gap, 4px 12px padding, radius 999px, background rgba(231,228,224,0.55), 10.5px in #6b6560: a 14px shield-check icon plus "我们不会读取您第三方账号的密码与私密数据". Icon and text must share one vertical center.
- The block sits directly above a 30px home-indicator bar. Nothing fixed may ever cover it.

Technical requirements
- No hover styles. Pressed states only.
- Every provider button is full width and at least 54px tall; text rows get 44px hit areas without visually growing.
- Do not request name/email scopes in copy; the platform sheet handles consent.
- No "skip login" or "继续作为游客" link on this screen.
```
:::

::: promptlang zh

<p class="pa-prompt-label">简版 · 一段话</p>

```text
用 Tailwind CSS 和 React 构建 375×812 的暖色消费型第三方登录屏。米白纸色 #faf7f2 打底，顶部叠一层极淡的桃色径向光。品牌区是 48px 珊瑚渐变方块（内含白色笔记本描边图形）、应用名配一枚浅玫瑰色小徽标、以及 12px 简介；下面是 28px 加粗的「欢迎回来」和一行 14px 说明。留约 90px 空白后，接三个 54px、圆角 16px 的渠道按钮：微信 #07c160 实心并带半透明「推荐」胶囊、Apple #171717 实心、Google 白卡加暖色细边框，所有 logo 保留真实品牌色。再往下是 48px 的浅灰手机号行（含手机图标，文案「使用手机号验证码登录」），以及一行 12px 的「账号密码 / 找回账号」文字入口（用真实圆点分隔，不用「·」字符）。底部放 11.5px 协议文案（链接下划线）和一枚 10.5px 带盾牌图标的隐私承诺胶囊。
```

<p class="pa-prompt-label">完整版 · 含尺寸、状态与禁止项</p>

```text
用 Tailwind CSS 和 React（TypeScript）构建一个暖色调、消费型调的移动端第三方登录页。按 375 × 812 视口设计。

视觉语言
- 暖纸色 #faf7f2，墨色 #1e1b18，次要色 #6b6560，弱化色 #9e9790，发丝线 #f0ece4。
- 页面背景是纸色叠加一层极淡的桃色径向光：radial-gradient(circle at 50% 2%, rgba(255,232,226,0.92), rgba(250,247,242,0) 72%)。它负责定调，但不能变成一块彩色面板。
- 渠道 logo 保留真实品牌色。绝不去色、染色或置灰——它们是识别标识，不是装饰。
- 产品主色（#ff6464 → #ffa07a）只出现在品牌方块上，不要花在按钮上。

外壳
- 状态栏一行，高 54px，左右 26px，底部对齐。
- 主内容列左右 26px、顶部 18px、底部 10px 内边距，min-height 0，内部不滚动。

品牌区
- 48px 方块，圆角 17px，背景 linear-gradient(135deg, #ff6464, #ff6b6b 52%, #ffa07a)，加内描边 inset 0 0 0 1px rgba(255,255,255,0.32) 与 0 12px 26px -10px rgba(255,100,100,0.62) 的暖光。
- 内含 23px 白色描边笔记本图形（圆角页面 + 书脊 + 两条文字线），描边宽 2.1。
- 右侧相隔 13px：名称行，应用名 19px 字重 700，配一枚小徽标——10px 字重 600、内边距 2px 6px、圆角 6px、背景 rgba(255,228,230,0.78)、文字 #d6435a。下方 3px 是 12px #6b6560 的简介。
- 品牌区下方留 28px。

头部
- H1「欢迎回来」：28px，字重 800，行高 1.28，letter-spacing -0.035em。
- 下方 8px 一行 14px #6b6560 的副标题：「选一个常用账号，两秒开启治愈记录。」保持一行，不要在词组中间断开。

纵向节奏
- 副标题与渠道列表之间放一个弹性占位（最小 18px）；文字入口与底部之间再放第二个弹性占位。两者按约 1 : 1.35 分配剩余高度，让渠道按钮在视觉上居中，而不是紧贴标题。
- 不要加「或」分隔线：间距已经完成分组，再来一条线会和顶部暖光打架。

渠道按钮
- 纵向排列，间距 14px。每个高 54px，圆角 16px，左右内边距 18px，图标与文字间距 12px，文字 16px 字重 600 左对齐。
- 右端放 15px 箭头。绝不要用「›」字符。
  1. 微信 —— #07c160 实心，白字，不透明白色 logo，阴影 0 12px 24px -14px rgba(7,193,96,0.95)。箭头前加「推荐」胶囊：11px 字重 600、内边距 2px 8px、圆角 999px、背景 rgba(0,0,0,0.16)、白字。箭头颜色 rgba(255,255,255,0.78)。
  2. Apple —— #171717 实心，白字，白色苹果标，箭头 rgba(255,255,255,0.55)。Apple 自己的身份就是黑色，描边卡反而比品牌更弱。
  3. Google —— 白卡，1px #ebe6df 边框，0 2px 8px rgba(30,27,24,0.035)，四色 logo，箭头 #c8c1b7。
- 排序按日常使用频率，不按品牌大小。把用户真的有的那个渠道放第一位。
- 每个按钮填的是渠道自己的颜色，不是产品主色：用户认的是那个绿，而珊瑚色底配绿 logo 是真实的撞色错误。
- 按下态：160ms 缩放到 0.985，缓动 cubic-bezier(0.22, 1, 0.36, 1)。Google 白卡同时变 #fdfaf6。
- Android 版本去掉 Apple。绝不要在 Android 上展示 Apple 登录。

次级入口
- 渠道列表下方 20px：满宽 48px、圆角 12px 的行，边框 1px rgba(214,211,208,0.7)，背景 rgba(245,242,237,0.68)，内容居中：16px #9e9790 手机图标 + 13.5px 字重 500、颜色 #6b6560 的「使用手机号验证码登录」。只用一个文案权重，不要拆成两段。
- 再往下 12px：居中 12px 的一行两个文字按钮「账号密码」「找回账号」，颜色 #9e9790，各带 44px 高热区。两者之间用一个 3 × 3px、填充 #d6d0c8 的真实圆形元素分隔，不要用「·」字符。
- 这两行都要比微信弱，但必须一眼能认成可点击入口——第三方账号不可用时得有条退路。

合规文案
- 居中，11.5px，行高 1.7，颜色 #6b6560：「登录或注册即表示同意 用户协议 与 隐私政策」。链接为 #1e1b18 字重 500，1px 下划线、偏移 2px。
- 下方 9px：一枚胶囊，inline-flex、间距 6px、内边距 4px 12px、圆角 999px、背景 rgba(231,228,224,0.55)、10.5px #6b6560：14px 盾牌勾图标 +「我们不会读取您第三方账号的密码与私密数据」。图标与文字必须共用一个垂直中线。
- 整块紧贴上方 30px 的 Home 指示条。任何固定元素都不能遮挡它。

技术要求
- 不要 hover 样式，只做按下态。
- 每个渠道按钮满宽且至少 54px 高；文字行用 44px 热区，但视觉上不要放大。
- 文案里不要写「将获取你的姓名和邮箱」，授权范围由系统弹窗说明。
- 这一屏不要出现「跳过登录」或「以游客身份继续」。
```
:::

## 为什么这样写

**两个实心、一个描边，靠颜色而不是靠深浅分层。** 微信绿和 Apple 黑都是用户扫一眼就能认出来的品牌色，它们同时实心不会打架，因为色相完全不同；Google 留成白卡，四色 logo 才有呼吸空间。真正会打架的是拿应用主色去包一个渠道 logo——珊瑚色底上的微信绿是真实的撞色错误。

**Apple 用实心而不是描边。** 描边白卡会把 Apple 降到和 Google 一样的视觉重量，但 Apple 的品牌识别本来就是“黑底白苹果”。顺着品牌走，比为了统一而统一更省用户的理解成本。

**logo 不去色。** 微信绿、Google 四色、Apple 黑都是用户下意识扫视时认出来的东西。把它们统一成灰，页面会“高级”，但会变慢——用户得逐字读按钮。

**「推荐」胶囊只出现在主推渠道上。** 它是一句带语气的排序解释，不是第二个按钮。做成 11px 的半透明黑底小胶囊，既足够被读到，又不会让绿色按钮多出一层边界。

**手机号入口是次级操作，但必须看得见。** 纯文字链接容易被忽略，等权重的大按钮又会和渠道主操作竞争。用一行浅灰底、单段文字的整行入口，在可发现性和层级之间取得平衡；「账号密码 / 找回账号」再降一级，做成纯文字，用真实圆点分隔而不是「·」字符。

**把「不会读取密码」做成胶囊。** 这是用户点按钮前最后的疑虑。写进协议段落里会被当成法务噪声，单独做成带盾牌的胶囊，才像是在回答一个问题。

**顶部那层极淡的桃色光负责温度。** 换一个纯白背景，整屏会立刻变成后台管理界面；加很淡的一层径向光，成本几乎为零，却把“日记与生活”的气质交代了。

**明确 Android 去掉 Apple。** 不写这条，同一套代码会在 Android 上渲染出一个点了必然失败的按钮。

## 变体

- **加邮箱注册**：把「账号密码」换成「用手机号登录 · 收验证码」与「用邮箱注册」两项并列，仍然只做纯文字，不加描边按钮。
- **企业微信优先**：B 端产品把微信换成企业微信并保留绿底实心，Apple 降到第三位。
- **带上次登录提示**：如果本地存过某个 provider，把它的按钮提到第一位，并在「推荐」胶囊的位置换成 11px「上次使用」。
- **换主推渠道**：如果把微信换成手机号（比如工具类产品），就把实心色换成产品主色，此时不存在渠道 logo 撞色的问题。
