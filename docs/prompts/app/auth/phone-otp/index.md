---
title: 极简单色 · 手机验证码登录
description: 单色大字标题手机号登录，实心主按钮、号码校验反馈与底部其他登录方式。
category: app-auth

kind: [登录, 验证码]
tags: [登录, 手机号, 验证码]
stack: Tailwind CSS + React
platform: app
featured: true
updated: 2026-12-01
outline: false
---

# 极简单色 · 手机验证码登录

整屏只有一个重量块：号码填满后变成实心的主按钮。标题直接说明任务，输入区是唯一焦点，中间大片留白是刻意的呼吸；其他登录方式沉在底部，靠字号与灰阶区分，不靠分隔线。

<PromptPreview src="/previews/app/auth/phone-otp.html" label="app / phone-otp" device="mobile" :height="720">
单色大字标题布局：实心工作区入口、手机号输入带一键清除、近黑胶囊主按钮、协议单行，底部为找回入口与其他登录方式（Apple / 企业 SSO）。号码清空并失焦时才出现校验提示。
</PromptPreview>

<div class="pa-prompt-head">
  <h2>提示词</h2>
  <PromptLangSwitch />
</div>

::: promptlang en

<p class="pa-prompt-label">简版 · 一段话</p>

```text
Build a monochrome mobile phone-OTP sign-in screen with Tailwind CSS and React for a 375×812 viewport: one ink color, no shadows, no accent hue. Status bar, a 44px back row with a small solid near-black workspace button at the right, then a 32px bold heading and one-line helper copy. Follow with a 13px "手机号" label and a 56px rounded-16px field holding "+86" with a chevron, a 1px divider, an 18px tabular number, and a small round clear button. Put a full-width 52px pill primary action directly below: outlined ghost while the number is incomplete, solid ink with a white label and an inline SVG arrow once 11 digits are entered. Follow with a single-line terms row using a 17px checkbox and underlined links. Leave roughly 230px of deliberate whitespace, then a centered "收不到验证码？用密码登录" hint, a muted "其他登录方式" label, and a two-column grid of 48px outlined pill buttons with an icon each. Show validation feedback only after the user leaves the field while it is incomplete, using a heavier border instead of a second color.
```

<p class="pa-prompt-label">完整版 · 含尺寸、状态与禁止项</p>

```text
Build a monochrome mobile phone-OTP sign-in screen with Tailwind CSS and React (TypeScript). Design for a 375 × 812 viewport.

Design language — this is the whole point
- One ink color only: #171718 on paper #fbfbfa. No second hue anywhere, including errors.
- No shadows, no gradients, no filled gray panels.
- Every separation is a 1px hairline (#e4e4e2). Every hierarchy step is font size, font weight, or letter spacing.
- Exactly one heavy mass on the screen: the primary button when it becomes active. Everything else stays airy.

Shell
- Status bar row (9:41 + signal/battery), 54px tall, 26px horizontal padding, items bottom-aligned with 6px bottom padding.
- 48px navigation row, 20px horizontal padding. Left: a 34px round button with a 19px chevron, offset -6px so the glyph optically aligns to the 26px text margin. Right: a 38px solid #171718 button with 12px radius holding a white 17px four-square grid icon, offset -4px; it is the only other filled shape and it balances the primary button.

Header
- 16px of top padding after the navigation row.
- H1 "登录工作区": 32px, weight 700, line-height 1.2, letter-spacing -0.03em.
- Subline 14px below, 15px, color #85858b: "使用手机号继续，未注册号码验证后自动建号". Keep it on one line at 375px.

Phone field
- 30px below the subline. Label "手机号" above in 13px weight 500, color #85858b, 9px gap.
- The field is a quiet box: 56px tall, 1px #e4e4e2, radius 16px, white background.
- Inside: "+86" at 16px weight 600 with a 12px down chevron, a 1px vertical #e4e4e2 divider 20px tall with 12px margins, then the input at 18px weight 600 with tabular numerals.
- Right side: a 22px round clear button, #e7e7e4 fill with a 12px #9a9a9f cross. Hide it when the field is empty.
- Focus: border goes to #171718 plus a 3px rgba(23,23,24,0.10) outer ring.
- Default state shows a fictional 11-digit demo number so the page renders in its primary state; never use a real number.
- Validation appears only after the user leaves the field with an incomplete number: border goes to #171718 with an inset 1px ring, and a 13px line below shows a 13px circle-alert icon plus "还差 6 位数字" (recompute the count) or "请输入手机号" when empty. Never show it before the user has acted.

Primary action
- Full width, 52px tall, radius 999px, 22px below the field.
- Disabled is the quiet state: white background, 1px #c9c9c6 border, #a8a8ae label, cursor not-allowed. It reads as an outlined ghost, not a slab of gray.
- Ready: #171718 background, white label, no shadow.
- The label is a centered group: "获取验证码" plus a 17px inline SVG arrow, 8px apart. Never type an arrow character.
- On tap, swap the label to "已发送验证码" for about 1.8s, then restore it.

Legal
- 20px below the button, 13px, color #85858b.
- One line only: "已阅读并同意 服务条款 与 隐私政策". A native 17px checkbox with accent-color #171718, 10px gap, vertically centered with the sentence.
- The links are #171718 weight 500 with a 1px underline offset 3px.

Footer
- No separator line and no card: the whole bottom block floats on whitespace.
- A flexible spacer of roughly 230px sits between the legal row and the footer, so the content ends near 420px and the footer starts near 650px. Do not pin the footer to the very bottom edge.
- Hint row, centered: "收不到验证码？" in #85858b at 14px, then a 14px weight 600 button "用密码登录" in #171718 with a 44px tall hit area.
- 12px below: "其他登录方式" centered, 12.5px, color #a8a8ae.
- 10px below: a two-column grid, 12px gap, of 48px outlined pill buttons (1px #e4e4e2, white fill). Each holds an 19px inline SVG icon and a 14px weight 550 label, 8px apart, both vertically centered: an Apple mark with "Apple 登录" and a key with "企业 SSO".

Technical requirements
- No hover styles. Focus-visible ring only on keyboard focus.
- Back button, workspace button, clear button, and checkbox need 44 × 44 hit areas without visually growing.
- inputmode="numeric", autocomplete="tel-national", no autofocus on mount.
- On keyboard open, shift the content up so the primary button clears the keyboard by at least 24px.
- Do not add a second accent color, a red error state, a toast, or any shadow.
```
:::

::: promptlang zh

<p class="pa-prompt-label">简版 · 一段话</p>

```text
用 Tailwind CSS 和 React 构建 375×812 的单色手机号验证码登录屏：只用一个墨色，没有阴影、没有第二个色相。状态栏之后是 44px 返回行，右侧放一枚近黑实心工作区按钮；接着是 32px 加粗标题和单行说明。然后用 13px「手机号」标签配一个 56px、圆角 16px 的输入框，内含「+86」与下拉箭头、1px 竖分隔线、18px 等宽数字和右侧小圆清除按钮。紧跟一个满宽 52px 胶囊主按钮：号码不完整时是描边幽灵态，填满 11 位后变实心近黑、白字加内联 SVG 箭头。再下面是单行协议（17px 勾选框 + 下划线链接）。之后留约 230px 空白，底部居中放「收不到验证码？用密码登录」、次级「其他登录方式」，以及两列 48px 描边胶囊按钮（各带一个图标）。校验提示只在用户带着不完整号码离开输入框后出现，用加重边框而不是第二种颜色表达错误。
```

<p class="pa-prompt-label">完整版 · 含尺寸、状态与禁止项</p>

```text
用 Tailwind CSS 和 React（TypeScript）构建一个单色的移动端手机号验证码登录页。按 375 × 812 视口设计。

视觉语言——这是重点
- 只用一种墨色：#171718 配纸色 #fbfbfa。全屏不要第二种色相，包括错误态。
- 完全不要阴影、渐变、灰色填充面板。
- 所有分隔都是 1px 发丝线（#e4e4e2）；所有层级递进都靠字号、字重、字距。
- 整屏只允许一个重量块：主按钮激活后的实心态。其余一切保持轻盈。

外壳
- 状态栏一行（9:41 + 信号/电池），高 54px，左右 26px，底部对齐并留 6px 下内边距。
- 48px 导航行，左右 20px。左侧 34px 圆形按钮内嵌 19px 箭头，向左偏移 -6px，让图标在视觉上与 26px 的正文边距对齐。右侧是 38px、圆角 12px 的 #171718 实心按钮，内嵌 17px 白色四宫格图标，向右偏移 -4px；它是画面上除主按钮外唯一的实心形状，用来平衡构图。

头部
- 导航行下方留 16px 顶部内边距。
- H1「登录工作区」：32px，字重 700，行高 1.2，letter-spacing -0.03em。
- 下方 14px 一行副标题，15px，颜色 #85858b：「使用手机号继续，未注册号码验证后自动建号」。375px 屏宽下保持一行。

手机号输入
- 距副标题 30px。上方 label「手机号」13px 字重 500，颜色 #85858b，间隔 9px。
- 输入框是一个安静的方框：高 56px、1px #e4e4e2、圆角 16px、白底。
- 内部：「+86」16px 字重 600 加一个 12px 向下箭头，一条 20px 高、左右 12px 间距的 1px 竖分隔线，再是 18px 字重 600、等宽数字的输入框。
- 右侧放 22px 圆形清除按钮，#e7e7e4 底、12px #9a9a9f 叉号；输入为空时隐藏。
- 聚焦：边框变 #171718，外加 3px rgba(23,23,24,0.10) 外环。
- 默认展示一串虚构的 11 位演示号码，让页面以主状态呈现；绝不使用真实号码。
- 校验只在用户带着不完整号码离开输入框后出现：边框变 #171718 并加 inset 1px 实线，下方 13px 一行显示 13px 圆形感叹号图标加「还差 6 位数字」（按实际位数计算），输入为空时显示「请输入手机号」。用户操作前不要展示错误。

主操作
- 满宽、高 52px、圆角 999px，距输入框 22px。
- 禁用态是安静态：白底、1px #c9c9c6 边框、#a8a8ae 文字、not-allowed 鼠标。它读起来是一个描边幽灵，而不是一块灰。
- 可用：背景 #171718，白字，无阴影。
- 文案是一个居中的组合：「获取验证码」加一个 17px 内联 SVG 箭头，间距 8px。不要用箭头字符。
- 点击后把文案切成「已发送验证码」，约 1.8s 后复原。

协议
- 距按钮 20px，13px，颜色 #85858b。
- 只允许一行：「已阅读并同意 服务条款 与 隐私政策」。使用原生 17px 勾选框、accent-color #171718，间隔 10px，与文字垂直居中。
- 链接为 #171718 字重 500，1px 下划线、偏移 3px。

底部
- 不要分隔线、不要卡片：整块内容直接浮在留白上。
- 协议行与底部之间留约 230px 的弹性空白，让内容在 420px 附近结束、底部在 650px 附近开始。不要把底部死贴到屏幕最底。
- 提示行居中：「收不到验证码？」用 #85858b 14px，随后是 14px 字重 600 的「用密码登录」按钮、颜色 #171718、44px 高的热区。
- 下方 12px：「其他登录方式」居中，12.5px，颜色 #a8a8ae。
- 再下方 10px：两列网格、间距 12px，由 48px 描边胶囊按钮组成（1px #e4e4e2、白底）。每个按钮内含 19px 内联 SVG 图标和 14px 字重 550 的文案，间距 8px、垂直居中：Apple 标记配「Apple 登录」，钥匙图标配「企业 SSO」。

技术要求
- 不要 hover 样式。只在键盘聚焦时给 focus-visible 环。
- 返回按钮、工作区按钮、清除按钮与勾选框需要 44 × 44 热区，但视觉上不要放大。
- inputmode="numeric"、autocomplete="tel-national"，挂载时不要自动聚焦。
- 键盘弹出时内容上移，保证主按钮高出键盘至少 24px。
- 不要加第二个强调色、红色错误态、toast 或任何阴影。
```
:::

## 为什么这样写

**整屏只留一个重量块。** 号码不完整时主按钮是描边幽灵，填满 11 位才变成唯一的实心块——用户的视线自然被引到“下一步”，而不是同时看到四五个同样重的元素。右上角的实心工作区按钮刻意做成第二小的实心形状，用来平衡构图，但它只有按钮的三分之一大，不会抢焦点。

**大标题承担信息层级，而不是靠卡片。** 32px 的标题已经说明“这是登录工作区”，再套一张卡片只会多一层边界。标题、说明、标签三级字号递减，读者不用看分隔线也知道结构。

**中间的大片空白是构图的一部分。** 登录页内容本来就不多，把剩余空间一次性留在中间，比均分成七八个 20px 的缝更克制：上面是“要做什么”，下面是“还可以怎么做”，中间的空告诉你两者不是一件事。

**禁用态用描边，不用灰块。** 灰块会成为屏幕上最重的一块，而且暗示“这里有个按钮只是暂时不能点”。描边幽灵态说的是另一件事：它是按钮的占位，等号码填完才真正出现。

**校验不一定是红色。** 红色是这套语言里唯一没用过的色相，突然出现会破坏单色的可信度。改成图标 + 加粗数字 + 加重的边框，用户一样知道哪里错了，但不需要引入第四个色相。

## 变体

- **验证码同屏**：号码填满后不跳转，原地展开 6 格验证码，主按钮变「验证并登录」。少一次页面跳转让转化明显更高。
- **带国家选择**：+86 变成可点击的下拉，唤起全屏国家列表，常用国家置顶；分隔线保留，因为它是两个控件之间唯一的边界。
- **企业场景**：副标题改成「使用公司预留的手机号」，并去掉自动注册那句；底部第二列的「企业 SSO」升为主入口。
