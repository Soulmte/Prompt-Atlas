---
title: 两步入场登录
description: 先输邮箱，卡片横向滑到密码步，不用填第二次邮箱。
category: web-auth
kind: [登录, 动态]
tags: [登录, 分步, 动效]
stack: Tailwind CSS + React
updated: 2026-11-30
outline: false
---

# 两步入场登录

首屏只有一个字段。输入邮箱回车，卡片横向滑到第二步，邮箱变成一个可修改的 chip。

<PromptPreview src="/previews/web/auth/stepped.html" label="auth / stepped" :height="560">
点「继续」看第二步：卡片整体左移，邮箱收成一行 chip，点「修改」退回第一步。
</PromptPreview>

<div class="pa-prompt-head">
  <h2>提示词</h2>
  <PromptLangSwitch />
</div>

::: promptlang en

<p class="pa-prompt-label">简版 · 一段话</p>

```text
Build a two-step sign-in card with Tailwind CSS and React. A 404px card containing a 200%-wide flex track. Step one asks only for an email with a "继续" button; step two slides in with translateX(-50%) over 0.52s and shows the email as an editable chip with a "修改" link, a password field and a login button. Keep the footer outside the track and make both steps exactly the same height.
```

<p class="pa-prompt-label">完整版 · 含尺寸、状态与禁止项</p>

```text
Build a two-step sign-in card with Tailwind CSS and React (TypeScript). Both steps live in one card and slide horizontally.

Card
- 404px wide (max 92%), white, 1px border #e7e3dc, radius 18px, overflow hidden.
- Shadow 0 30px 70px -50px rgba(26,26,26,.55).
- Inside: a 200%-wide flex track containing the two steps, plus a static footer that never slides.

Track
- transform: translateX(0) → translateX(-50%), 0.52s cubic-bezier(.2, 0, 0, 1).
- Each step is 50% wide, padding 32px 34px 28px.

Step 1 — email only
- H1 "先输入邮箱": 23px weight 650, letter-spacing -0.025em.
- Subline 12.5px neutral-500: "我们会检查这个邮箱是否已有账号。"
- One field: label 11.5px, input 42px tall, radius 9px, focus border #141414 with a 3px 7% ring.
- Primary button: full width, 42px, #141414, with a 14px right arrow. It advances to step 2 and is disabled until the input contains an @.
- Footer hint: "没有账号？创建一个" at 11.5px.

Step 2 — password
- A 28px back button at the top: 1px border, radius 7px, 13px chevron plus "返回" label. It slides back to step 1.
- H1 "输入密码". Subline 12.5px: "这是你上次登录用的账号。"
- Email chip: inline-flex, background #f4f1ec, radius 8px, 12px text, with an underlined "修改" button that also returns to step 1.
- Password field, then the primary button "登录".
- "忘记密码？" as a centered 11.5px link.

Static footer
- 1px top border, 11px muted text on the left ("两步完成，不用填第二次邮箱"), "帮助" link on the right.
- It sits outside the track so it does not move with the steps.

Consistency rules
- Both steps must be the same height; the second step has a back button + chip, so reduce its top padding to compensate. The card must not resize between steps.
- Enter key in step 1 advances to step 2; Enter in step 2 submits.
- When advancing, focus the password input after the transition ends (not immediately, or the browser scrolls mid-animation).
- Going back must preserve the typed email.

Responsive
- Below 480px the card fills the width minus 32px; the slide distance is unchanged because the track is percentage-based.
- Prefers-reduced-motion: replace the slide with a 120ms fade.

Technical requirements
- Only transform is animated. The footer is fixed outside the track.
- Do not auto-detect the account and skip step 1 entirely — the user should always see which email is being used.
- No password strength meter in step 2; this is sign-in, not registration.
```
:::

::: promptlang zh

<p class="pa-prompt-label">简版 · 一段话</p>

```text
用 Tailwind CSS 和 React 构建两步式登录卡。404px 卡片内是一条 200% 宽的 flex 滑轨。第一步只问邮箱，配「继续」按钮；第二步以 translateX(-50%)、0.52s 滑入，显示可修改的邮箱 chip、密码框和登录按钮。页脚放在滑轨外，两步高度保持一致。
```

<p class="pa-prompt-label">完整版 · 含尺寸、状态与禁止项</p>

```text
用 Tailwind CSS 和 React（TypeScript）构建一个两步式登录卡片。两个步骤在同一张卡片里横向滑动。

卡片
- 宽 404px（最大 92%），白底，1px 边框 #e7e3dc，圆角 18px，溢出裁切。
- 阴影 0 30px 70px -50px rgba(26,26,26,.55)。
- 内部：一条 200% 宽的 flex 滑轨装两个步骤，外加一个不参与滑动的固定页脚。

滑轨
- transform: translateX(0) → translateX(-50%)，0.52s cubic-bezier(.2, 0, 0, 1)。
- 每个步骤占 50% 宽，内边距 32px 34px 28px。

第一步 —— 只要邮箱
- H1「先输入邮箱」：23px 字重 650，letter-spacing -0.025em。
- 副标题 12.5px 次要色：「我们会检查这个邮箱是否已有账号。」
- 一个字段：label 11.5px，输入框高 42px，圆角 9px，焦点边框 #141414 + 3px、7% 外环。
- 主按钮：满宽，42px，#141414，右侧一个 14px 箭头。点击进入第二步；输入框里没有 @ 时保持禁用。
- 底部提示：「没有账号？创建一个」，11.5px。

第二步 —— 密码
- 顶部 28px 返回按钮：1px 边框，圆角 7px，13px 箭头加「返回」文字。点击滑回第一步。
- H1「输入密码」。副标题 12.5px：「这是你上次登录用的账号。」
- 邮箱 chip：inline-flex，背景 #f4f1ec，圆角 8px，12px 文字，内含带下划线的「修改」按钮，点它也回第一步。
- 密码字段，然后是主按钮「登录」。
- 「忘记密码？」作为居中 11.5px 的链接。

固定页脚
- 1px 顶边框，左侧 11px 次要文字（「两步完成，不用填第二次邮箱」），右侧「帮助」链接。
- 它在滑轨之外，所以不跟着步骤移动。

一致性规则
- 两步高度必须相同；第二步多了返回按钮和 chip，要压缩它的顶部内边距补回来。卡片在切换时不能变高。
- 第一步按回车进入第二步；第二步按回车提交。
- 前进时，等过渡结束再聚焦密码框（立刻聚焦会让浏览器在动画中途滚动）。
- 返回时必须保留已输入的邮箱。

响应式
- 低于 480px 时卡片占满宽度减 32px；因为滑轨用百分比，滑动距离不用改。
- 减少动效模式下，把滑动换成 120ms 的淡化。

技术要求
- 只对 transform 做动画。页脚固定在滑轨外面。
- 不要做「自动识别账号并跳过第一步」——用户需要始终知道当前用的是哪个邮箱。
- 第二步不要放密码强度条；这是登录，不是注册。
```
:::

## 为什么这样写

**首屏只放一个字段。** 登录页最大的流失点是"看到一屏要填的东西"，先问邮箱把动作拆成两步，第一步的完成率通常高出一截。

**邮箱要收成一个可修改的 chip，而不是复述一遍。** 复述会让用户以为要重新输入；chip 加下划线按钮，明确表达"这是刚才那个，可以改"。

**等过渡结束再聚焦。** 立即 focus 会触发浏览器滚动到输入框，跟正在进行的 translate 打架，视觉上像卡了一下。

**页脚放在滑轨外。** 放在里面会跟着一起滑，第二步的页脚位置就错了。

## 变体

- **三条滑轨**：第三步放验证码（验证码同屏），适合没有密码体系的产品。
- **带账号识别**：第一步输入后，如果检测到是新用户，直接滑到「设置密码」而不是「输入密码」，文案随状态变。
- **纵向滑轨**：改成上下滑动，适合高度充裕的移动端弹层。
