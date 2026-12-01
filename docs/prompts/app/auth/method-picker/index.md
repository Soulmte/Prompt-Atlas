---
title: 画报叙事 · 登录方式选择
description: 画报式登录入口：情绪封面、卷首语、赤陶红主操作与两种快捷登录，游客入口收在底部。
category: app-auth

kind: [登录, 登录方式, 一键登录]
tags: [登录, 画报, 快捷登录, 游客]
stack: Tailwind CSS + React
platform: app
updated: 2026-12-01
outline: false
---

# 画报叙事 · 登录方式选择

先把「这是什么产品」讲清楚，再问「你要怎么进来」。整屏按一本生活画报的扉页排版：封面照片负责情绪，卷首语负责定位，赤陶红主按钮负责唯一的重心，其余选择全部降到次级。

<PromptPreview src="/previews/app/auth/method-picker.html" label="app / method-picker" device="mobile" :height="720">
画报式布局：期号与节气刊头、情绪封面（诗句 + 光照注脚 + 收藏）、卷首语卡片，然后是赤陶红主操作「一键开启今日旅程」、手机与微信两个快捷入口、手记式分隔线、旅人游客入口，底部为协议与版权行。主操作带「推开画室之门」的加载与完成态。
</PromptPreview>

<div class="pa-prompt-head">
  <h2>提示词</h2>
  <PromptLangSwitch />
</div>

::: promptlang en

<p class="pa-prompt-label">简版 · 一段话</p>

```text
Build an editorial "journal frontispiece" style mobile sign-in chooser with Tailwind CSS and React for a 375×812 viewport. Warm off-white paper #fcf9f8 with ink #1c1b1b and one terracotta accent #a83223. Top: a 24px issue chip "04", the masthead "JOURNAL · 晨昏记录" in 11px tracked caps, and a live season label with a pulsing dot. Then a 252px rounded photo card holding a two-line serif poem, a "VOL. IV · 沉浸光影" pill, a circular favourite button, and a small sun icon meta line. Below it a greige manifesto card with an open-book icon, a 21px serif title and two lines of copy. Then the only heavy element on the screen: a 50px terracotta button "一键开启今日旅程" with a compass icon. Under it two 46px greige quick-sign-in buttons side by side, a hairline rule with the italic line "或，在此停留片刻", and a plain-text guest entry "以旅人身份暂歇慢览". Close with an 11px consent row containing a checkbox and two underlined links, plus a 10px tracked edition line. Use a serif stack for the poem, titles and the italic rule; a system sans everywhere else. No second accent color and no shadows except a soft one under the primary button.
```

<p class="pa-prompt-label">完整版 · 含尺寸、状态与禁止项</p>

```text
Build an editorial mobile sign-in chooser with Tailwind CSS and React (TypeScript). Design for a 375 × 812 viewport. The screen should read like the frontispiece of a lifestyle journal, not like a login form.

Visual language
- Paper #fcf9f8, ink #1c1b1b, secondary ink #58413d, tertiary #625b51.
- One accent only: terracotta #a83223 (hover/pressed #c94a38). It appears on the primary button, the manifesto book icon, the season dot, and the consent links — nowhere else.
- Neutrals for surfaces: #f0eded (manifesto), #eae7e7 (quick buttons), #e5e2e1 (hairlines).
- Typography does the hierarchy. Serif (Georgia → Songti/SimSun → serif) for the poem, the manifesto title and the italic rule; a system sans for everything functional. Sizes: 31px poem, 21px card title, 13.5px body, 13px button labels, 11px meta/consent, 10px edition line.
- One photograph only, inside the hero card. No icon fonts, no Material Symbols, no logo images: draw every icon as inline SVG.
- No shadows except a soft under-shadow on the primary button and on the hero card.

Shell
- Status bar row, 54px, 24px horizontal padding, bottom-aligned.
- Main column: 20px horizontal padding, 12px top, 6px bottom. min-height 0, no inner scrolling, no safe-area padding.
- Home indicator bar, 28px, a 130 × 5px rounded ink bar at 80% opacity.

Masthead
- One row, 24px tall, 8px gap, 16px below it.
- 24px circle in #ffdad2 with "04" at 11px weight 600 and #331108.
- "JOURNAL · 晨昏记录" at 11px weight 600, letter-spacing 0.1em, uppercase, #625b51.
- Pushed right: a 6px #a83223 dot pulsing between opacity 1 and 0.35 over 2.4s, then "秋分之序" at 11px weight 600 in #58413d.

Hero card
- 252px tall, radius 14px, 14px inner padding, flex column with space-between, overflow hidden.
- Background: one warm still-life photo, object-fit cover, absolutely filling the card. Behind it put a layered warm gradient (a soft window-light radial plus a terracotta linear) so the card still works if the photo never loads; remove the img on error.
- Scrim: linear-gradient to top, rgba(49,48,48,0.70) at the bottom, 0.10 near 48%, rgba(0,0,0,0.22) at the top.
- Top row: a pill "VOL. IV · 沉浸光影" (11px weight 600, 0.06em tracking, 4px 10px padding, radius 999, background rgba(252,249,248,0.9)) and a 32px circular favourite button with a 17px outline heart in rgba(252,249,248,0.86). Pressing it fills the heart and turns it #a83223; reflect the state with aria-pressed.
- Bottom block: a two-line poem in the serif at 31px/1.22, white, letter-spacing -0.01em, with a soft text shadow for legibility. Under it, 8px gap, a 14px sun icon plus "今日光照时数 06:42 · 宜记事入画" at 12.5px in rgba(243,240,239,0.9); icon and text share one vertical center.

Manifesto card
- 20px below the hero. Radius 14px, 14px padding, background #f0eded, 13px gap, items aligned to the top.
- A 22px open-book icon in #a83223 with a 2px top nudge, so it optically aligns with the title's cap height.
- Title 21px weight 500 serif, line-height 1.3. Body copy 13.5px/1.65 in #58413d, 5px below, two lines.
- This card is the page's only h1. The hero poem stays a paragraph — it is decoration, not structure.

Primary action
- 20px below the manifesto. Full width, 50px tall, radius 10px, background #a83223, white, 15.5px weight 500, 8px gap, a 19px compass icon on the left. Soft shadow 0 10px 22px -12px rgba(168,50,35,0.8).
- Press: scale(0.99). Do not add a hover style.
- Busy state: hide the compass, show an 17px ring spinner (2px rgba(255,255,255,0.38) border with a white top edge), label becomes "正在推开画室之门…", button disabled, for about 950ms.
- Success state: swap the spinner for a check icon and the label for "欢迎归来，今日宜晴朗" for 1.5s, then restore the original label and re-enable.
- If the consent checkbox is unchecked, do not start the sequence: shake the consent row 4px left/right twice over 320ms instead.

Quick sign-in
- 12px below the primary button. Two columns, 11px gap, each 46px tall, radius 10px, background #eae7e7, label 13px weight 600, 8px gap.
- Icons are 17px inline SVG in #835245: a phone outline for "手机快捷登录", a speech bubble for "微信静心访问". Icon and label share one vertical center.
- Press: background #e5e2e1.

Editorial rule and guest entry
- 14px below the quick buttons, 10px above the guest entry. Two 1px #e5e2e1 rules at flex 1 with a 12px gap, and the italic serif line "或，在此停留片刻" at 12.5px, 0.06em tracking, #625b51, nowrap.
- Guest entry: full width, 40px, transparent, centred, "以旅人身份暂歇慢览" at 13.5px in #58413d plus a 15px inline SVG arrow. Press turns it #a83223.
- Keep the guest entry as text. It is the lowest-priority path and must not look like a third button.

Colophon
- A flexible spacer of at least 10px sits above it so the footer rests on the bottom without being glued to it; the spacer currently absorbs about 50px.
- Consent row: centred, single line, 11px, #58413d, 7px gap. A 15px checkbox with accent-color #a83223, the label "阅读并认同", then "《画报慢读契约》" and "《光影隐私备忘》" as #a83223 links with a 1px underline offset 3px, joined by "与" in #625b51. It must never wrap at 375px.
- Edition line: 8px below, 10px, 0.12em tracking, #625b51, e.g. "ATELIER LUMIÈRE 出品 · 二〇二四年 · 秋之卷".

Technical requirements
- No hover styles. Focus-visible rings only for keyboard focus.
- Checkbox, favourite button and quick buttons need 44 × 44 hit areas without visually growing.
- Every icon is inline SVG; never use a character as an icon (no "→", "·", "✓").
- Respect prefers-reduced-motion: cancel the pulse, the spinner and the shake.
- The whole column fits the 730px content box with zero overflow at 812px height.
```
:::

::: promptlang zh

<p class="pa-prompt-label">简版 · 一段话</p>

```text
用 Tailwind CSS 和 React 构建 375×812 的「画报扉页」式登录入口。暖白纸色 #fcf9f8 打底，墨色 #1c1b1b，全屏只有一个赤陶红主色 #a83223。顶部是 24px 的期号「04」、11px 字距放大的「JOURNAL · 晨昏记录」，右侧一个脉动圆点配「秋分之序」。往下是 252px 圆角封面卡：两行衬线诗句、「VOL. IV · 沉浸光影」胶囊、圆形收藏按钮、一行带太阳图标的注脚。封面下方是灰米色卷首语卡，含翻开的书图标、21px 衬线标题和两行正文。接着是整屏唯一的重色——50px 赤陶红按钮「一键开启今日旅程」，配罗盘图标；下面并排两个 46px 浅灰快捷登录按钮，一条手记式分隔线（斜体「或，在此停留片刻」），以及纯文字游客入口「以旅人身份暂歇慢览」。底部是 11px 协议行（勾选框 + 两个下划线链接）和 10px 字距放大的版权行。诗句、标题和斜体线用衬线字族，其余用系统无衬线；除主按钮与封面卡的柔和投影外不要任何阴影。
```

<p class="pa-prompt-label">完整版 · 含尺寸、状态与禁止项</p>

```text
用 Tailwind CSS 和 React（TypeScript）构建一个画报式的移动端登录入口。按 375 × 812 视口设计。整屏要像一本生活画报的扉页，而不是一个登录表单。

视觉语言
- 纸色 #fcf9f8，墨色 #1c1b1b，次级文字 #58413d，三级文字 #625b51。
- 只有一个强调色：赤陶红 #a83223（按下 #c94a38）。它只出现在主按钮、卷首语书本图标、节气圆点和协议链接上，别处不要用。
- 中性表面：#f0eded（卷首语卡）、#eae7e7（快捷按钮）、#e5e2e1（发丝线）。
- 层级交给字体。诗句、卷首语标题和斜体分隔线用衬线字族（Georgia → 宋体 → serif），功能性文字全部用系统无衬线。字号：诗句 31px、卡标题 21px、正文 13.5px、按钮 13px、说明与协议 11px、版权行 10px。
- 只放一张照片，就在封面卡里。不要图标字体、Material Symbols 或 logo 图片：所有图标一律内联 SVG 手绘。
- 除主按钮和封面卡的柔和投影外，全屏不加阴影。

外壳
- 状态栏一行，高 54px，左右 24px，底部对齐。
- 主内容列左右 20px、顶部 12px、底部 6px 内边距。min-height 0，内部不滚动，也不加安全区内边距。
- Home 指示条高 28px，中间一条 130 × 5px、80% 透明度的墨色圆角条。

刊头
- 一行，高 24px，间距 8px，下方留 16px。
- 24px 圆形 #ffdad2 底，内含 11px 字重 600、颜色 #331108 的「04」。
- 「JOURNAL · 晨昏记录」11px 字重 600、字距 0.1em、大写、颜色 #625b51。
- 右侧推到底：6px #a83223 圆点，在 2.4s 内于透明度 1 与 0.35 之间脉动，后接 11px 字重 600、颜色 #58413d 的「秋分之序」。

封面卡
- 高 252px，圆角 14px，内边距 14px，纵向 flex 两端对齐，overflow hidden。
- 背景是一张暖调静物照片，object-fit cover 绝对铺满。照片底下再垫一层分层暖色渐变（柔和的窗帘光径向 + 赤陶线性渐变），保证照片取不到时卡片依然成立；图片加载失败时移除 img。
- 遮罩：向上渐变的 linear-gradient，底部 rgba(49,48,48,0.70)，48% 处 0.10，顶部 rgba(0,0,0,0.22)。
- 顶部一行：胶囊「VOL. IV · 沉浸光影」（11px 字重 600、字距 0.06em、内边距 4px 10px、圆角 999px、背景 rgba(252,249,248,0.9)）和一个 32px 圆形收藏按钮（17px 描边心形，底色 rgba(252,249,248,0.86)）。点击后心形填充并变 #a83223，用 aria-pressed 反映状态。
- 底部区块：两行诗句，衬线 31px/1.22，白色，字距 -0.01em，带柔和文字投影保证可读。下方 8px 是 14px 太阳图标 + 12.5px、颜色 rgba(243,240,239,0.9) 的「今日光照时数 06:42 · 宜记事入画」，图标与文字共用一个垂直中线。

卷首语卡
- 距封面 20px。圆角 14px，内边距 14px，背景 #f0eded，间距 13px，顶部对齐。
- 22px 翻开的书图标，颜色 #a83223，向上微调 2px，与标题的字冠对齐。
- 标题 21px 字重 500、衬线、行高 1.3。正文 13.5px/1.65、颜色 #58413d，距标题 5px，占两行。
- 这张卡的标题是页面唯一的 h1。封面诗句只是段文字——它是装饰，不承担结构。

主操作
- 距卷首语 20px。满宽、高 50px、圆角 10px、背景 #a83223、白字、15.5px 字重 500、间距 8px，左侧 19px 罗盘图标。柔和投影 0 10px 22px -12px rgba(168,50,35,0.8)。
- 按下缩放到 0.99。不要做 hover 样式。
- 加载态：隐藏罗盘，改显 17px 环形加载圈（2px rgba(255,255,255,0.38) 边框、顶部白色），文案变「正在推开画室之门…」，按钮禁用，持续约 950ms。
- 完成态：加载圈换成对勾图标，文案变「欢迎归来，今日宜晴朗」持续 1.5s，然后恢复原文案并解禁。
- 若协议勾选框未勾选，不要进入这个流程，改为让协议行左右抖动 4px、320ms 内抖动两次。

快捷登录
- 距主按钮 12px。两列、间距 11px，每个高 46px、圆角 10px、背景 #eae7e7、文字 13px 字重 600、间距 8px。
- 图标为 17px 内联 SVG，颜色 #835245：「手机快捷登录」用手机轮廓，「微信静心访问」用气泡轮廓。图标与文字共用一个垂直中线。
- 按下背景变 #e5e2e1。

手记式分隔线与游客入口
- 距快捷按钮 14px，距游客入口 10px。两条 flex 1 的 1px #e5e2e1 细线，中间 12px 间距，夹住斜体衬线「或，在此停留片刻」（12.5px、字距 0.06em、颜色 #625b51、不换行）。
- 游客入口：满宽、高 40px、透明底、居中，「以旅人身份暂歇慢览」13.5px、颜色 #58413d，后接 15px 内联 SVG 箭头。按下变 #a83223。
- 游客入口必须保持纯文字。它是最低优先级的路径，不能看起来像第三个按钮。

版权页脚
- 上方放一个至少 10px 的弹性占位，让页脚落在底部而不是死贴；当前约吸收 50px。
- 协议行：居中、单行、11px、颜色 #58413d、间距 7px。15px 勾选框、accent-color #a83223，接着是「阅读并认同」，然后「《画报慢读契约》」与「《光影隐私备忘》」两个 #a83223 链接（1px 下划线、偏移 3px），中间用 #625b51 的「与」连接。375px 下绝不允许折行。
- 版权行：距协议 8px，10px、字距 0.12em、颜色 #625b51，例如「ATELIER LUMIÈRE 出品 · 二〇二四年 · 秋之卷」。

技术要求
- 不要 hover 样式，只在键盘聚焦时给 focus-visible 环。
- 勾选框、收藏按钮和快捷按钮需要 44 × 44 热区，但视觉上不要放大。
- 所有图标必须内联 SVG，绝不用字符充当图标（不要「→」「·」「✓」）。
- 尊重 prefers-reduced-motion：取消脉动、加载圈与抖动。
- 812px 高度下整列内容要装进 730px 的内容区，且零溢出。
```
:::

## 设计要点

- **先说明产品，再问如何进入**：封面照片和卷首语负责“这是什么”，登录方式退到第二位，用户不会一进页面就被按钮包围。
- **整屏只有一个重色块**：赤陶红只给主操作，两个快捷入口用同一档浅灰，游客入口是纯文字——三条路径的重量差一眼可辨。
- **照片是情绪，不是信息**：照片失败时暖色渐变兜底，诗句依然可读；文字永远压在遮罩上，不依赖照片具体内容。
- **斜体分隔线替代「或使用其他方式」**：它承担分组，但语气是手记而不是表单提示，和整页的画报气质一致。
- **加载与完成态写进主操作**：点下去先“推门”，再“欢迎归来”，比一个转两秒就消失的 toast 更像这个产品。

## 变体

- **纯阅读应用**：把「微信静心访问」换成「邮箱订阅」，快捷按钮仍保持同权重浅灰。
- **会员体系**：在卷首语卡下方加一条 11px 的会员权益说明，主按钮文案换成「领取今日阅读」。
- **夜间版**：纸色换成 #1b1918、墨色反白，赤陶红提亮到 #d9553f，照片遮罩加重到 0.82，其余结构不动。
- **无照片版**：去掉封面卡的照片，改用纯色渐变配大号诗句，把卡片高度降到 200px，把省下的空间还给快捷入口与协议行。
