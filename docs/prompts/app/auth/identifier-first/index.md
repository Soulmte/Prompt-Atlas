---
title: 上下分屏 · 浮动抽屉式登录
description: 上半屏品牌舞台、下半屏浮动抽屉，一号直达授权卡、三档方式切换与通行钥匙坞。
category: app-auth
kind: [登录, 分屏, 抽屉]
tags: [登录, 分屏, 抽屉, 一键登录, 生物识别]
stack: Tailwind CSS + React
platform: app
updated: 2026-12-01
outline: false
---

# 上下分屏 · 浮动抽屉式登录

上半屏是展览海报，下半屏是随手抽出的抽屉。抽屉以 36px 圆角上浮 28px 盖住海报底边——这个“浮动”是整个版式的关键词；把它改成整块平铺，页面立刻变回一个普通登录页。

<PromptPreview src="/previews/app/auth/identifier-first.html" label="app / identifier-first" device="mobile" :height="720">
分屏抽屉布局：上半屏是晨光工作室照片 + 卷号徽标 + 斜体标题 + 在场人数，下半屏是白底圆角抽屉，含一键运营商授权卡、短信/密码/空间共创三档切换、通行钥匙坞（Apple / 微信 / 面容）与协议行。
</PromptPreview>

<div class="pa-prompt-head">
  <h2>提示词</h2>
  <PromptLangSwitch />
</div>

::: promptlang en

<p class="pa-prompt-label">简版 · 一段话</p>

```text
Build a split-stage mobile sign-in screen with Tailwind CSS and React for a 375×812 viewport. Top 320px is a photographic brand stage — warm paper #fcf9f8 wash top and bottom, a 50px status bar, a "VOL. 05 / 晨光特别篇" pill with a pulsing dot plus a 32px circular language button, and at the bottom an italic serif headline with a community pill (three initial avatars, "今日 14,209 位旅人在此记录"). Over it floats a white drawer with 36px top corners that overlaps the stage by 28px and carries a soft upward shadow. Inside: a drag handle, "即刻进入空间" with a 14px subline and a right-aligned "探索访客态" link, then a greige one-tap card (carrier name, 免密 badge, masked number, 换号 link, 52px terracotta "一键安全授权登录"), a three-way segmented switch (短信验证 / 密码登录 / 空间共创) with icons, an italic hairline rule "或静心使用通行钥匙", a single greige dock with Apple / 微信 / 面容 split by 1px separators, and an 11px consent row with a native checkbox. Terracotta #a83223 is the only accent.
```

<p class="pa-prompt-label">完整版 · 含尺寸、状态与禁止项</p>

```text
Build a split-stage mobile sign-in screen with Tailwind CSS and React (TypeScript). Design for a 375 × 812 viewport. The screen is two vertical halves that overlap: a photographic stage and an elevated drawer sheet.

Visual language
- Paper #fcf9f8, ink #1c1b1b, secondary ink #58413d, tertiary #625b51.
- One accent: terracotta #a83223. It appears on the primary button, the vol dot, the active tab icon, the "探索访客态" link, the WeChat glyph and the consent checkbox — nowhere else.
- Surfaces: #f6f3f2 (one-tap card, dock), #f0eded (tab track), #eae7e7 / #e5e2e1 (handle, hairlines), #ffdad4 (icon circle).
- Serif (Georgia → Songti/SimSun → serif) only for the stage headline and the italic rule; a system sans everywhere else.
- One photograph only, used as the stage backdrop. All icons are inline SVG: no icon fonts, no Material Symbols, no logo images.

Stage (top 320px)
- Fixed 320px, 20px horizontal padding, 44px bottom padding so the copy clears the drawer overlap, overflow hidden, flex column.
- Backdrop: one warm atelier photograph, absolutely filling, object-fit cover, object-position 50% 0%, opacity 0.85, transform scale(1.06) with origin 50% 0. If the asset is a composite (photo plus a mock UI), crop to the photographic half with object-position. Behind it, a warm fallback gradient so the stage still works when the image never loads; remove the img on error.
- Two washes: top 46% fades rgba(252,249,248,0.82) to transparent, so the status bar and pill keep dark-text contrast; bottom 62% fades rgba(252,249,248,0.98) to transparent so the photo melts into the sheet.
- Status bar: 50px tall, 22px horizontal padding, bottom aligned, inherits full-bleed width by negative 20px margins.
- Nav row, 6px below: left a pill "VOL. 05 / 晨光特别篇" (11px weight 600, 0.06em tracking, 5px 11px padding, radius 999, background rgba(255,255,255,0.8)) with a 6px #a83223 dot pulsing between opacity 1 and 0.3 over 2.6s; right a 32px circular button with a 17px globe icon.
- Bottom copy, pushed down with margin-top auto: an italic serif headline at 28px/1.28 in ink, then a 10px gap, then a presence pill (background rgba(255,255,255,0.9), 11px weight 600): three 16px overlapping initials avatars (8px glyph, −4px overlap, 1.5px white ring) then "今日 14,209 位旅人在此记录".
- The headline and pill must sit entirely above the drawer's top edge. The 44px bottom padding is what buys that clearance; do not reduce it.

Drawer
- White, top radius 36px, overlaps the stage by −28px, flex column, padding 10px 20px 6px, shadow 0 -16px 36px -6px rgba(90,74,62,0.14) plus 0 -4px 12px rgba(90,74,62,0.06).
- Drag handle: a 40 × 6px pill in #e5e2e1, centred in a 20px row, 6px below.
- Header: "即刻进入空间" at 22px weight 600 letter-spacing −0.02em, a 14px subline in #58413d 3px below, and a right-aligned text button "探索访客态" at 13px weight 600 in #a83223. Baseline-align the header and the link. 18px below.
- One-tap card: radius 16px, padding 14px, background #f6f3f2. Row: a 30px #ffdad4 circle with a 16px phone icon in #a83223; then on two lines "中国联通提供认证" (13px weight 600) with a small "免密" chip (10px, 1px 5px, radius 4, background #f0eded) and the masked number "+86 188 ···· 8820" (14px weight 500, 0.04em tracking); then a 换号 text button at 11px weight 600 in #58413d with a 1px underline offset 3px. 12px below the row: a full-width 52px button, radius 12px, background #a83223, white, 13px weight 600, 0.02em tracking, an 18px filled bolt glyph and 8px gap, shadow 0 8px 18px -10px rgba(168,50,35,0.85), pressed scale 0.99.
- Busy state: hide the bolt, show a 16px ring spinner (2px rgba(255,255,255,0.38) border with a white top edge), label becomes "正在静心验证…", disable the button for 1600ms, then restore.
- Segmented switch, 14px below: track background #f0eded, 4px padding, three equal columns, 4px gap, radius 12px. Each 34px tall, 9px radius, 12.5px weight 600 with a 15px icon and 5px gap. Inactive is transparent with #58413d text; the active segment is white with 0 1px 3px rgba(60,45,38,0.10) and turns its icon #a83223. Labels: 短信验证 / 密码登录 / 空间共创. Use role=tablist plus aria-selected, and actually keep the selection.
- Poetic rule, 16px below with 4px after: one 1px #e5e2e1 line with a white-backgrounded italic serif label centred on top, 13px, 0.04em tracking, #58413d: "或静心使用通行钥匙".
- Key dock, 12px below: a single rounded container (radius 16px, padding 6px, background #f6f3f2) holding three equal 38px items separated by 1px #e0bfba rules 18px tall. Each item: a 17px inline SVG plus a 12.5px weight 600 label, 6px gap, vertically centred. Apple's glyph is filled ink, WeChat's is filled #a83223, the face glyph is stroked in #835245.
- Consent, pushed to the bottom with margin-top auto and 14px top padding: a native 15px checkbox with accent-color #a83223, 9px gap, then an 11px/1.6 line: "已阅读并同意 《浅梦生活策展公约》、《隐私与静心条例》 及《中国联通认证协议》". The two 公约 links are ink with a 1px underline offset 2px; the carrier agreement stays plain text.
- Home indicator bar, 26px, a 130 × 5px rounded ink bar at 80% opacity.

Technical requirements
- No hover styles. Pressed states only.
- 换号, 探索访客态, the language button and the docking items need 44 × 44 hit areas without visually growing.
- Never use a character as an icon (no "→", "·", "✓"): every glyph is inline SVG.
- Respect prefers-reduced-motion: cancel the pulse and the spinner.
- The drawer's content must fit its 520px box with zero overflow at 812px height.
```
:::

::: promptlang zh

<p class="pa-prompt-label">简版 · 一段话</p>

```text
用 Tailwind CSS 和 React 构建 375×812 的上下分屏登录页。上半屏是 320px 的照片舞台：纸色 #fcf9f8 在上下各叠一层渐隐，50px 状态栏，一个带脉动圆点的「VOL. 05 / 晨光特别篇」胶囊和 32px 圆形语言按钮，底部是斜体衬线标题与「今日 14,209 位旅人在此记录」的在场胶囊（三个首字母头像）。下半屏是一张白色抽屉，顶部 36px 圆角、上浮 28px 盖住照片底边，带向上的柔和投影。抽屉内容依次是：拖动柄、「即刻进入空间」+ 14px 副标题 + 右对齐「探索访客态」、灰米色一号直达卡（运营商名、免密标签、掩码号码、换号、52px 赤陶红「一键安全授权登录」）、三档分段切换（短信验证 / 密码登录 / 空间共创）、斜体细线「或静心使用通行钥匙」、Apple / 微信 / 面容 三格通行钥匙坞，以及 11px 协议行（原生勾选框）。全屏只用赤陶红 #a83223 一个强调色。
```

<p class="pa-prompt-label">完整版 · 含尺寸、状态与禁止项</p>

```text
用 Tailwind CSS 和 React（TypeScript）构建一个上下分屏的移动端登录页。按 375 × 812 视口设计。页面由上下两块叠合而成：照片舞台与上浮的抽屉。

视觉语言
- 纸色 #fcf9f8，墨色 #1c1b1b，次级文字 #58413d，三级文字 #625b51。
- 只有一个强调色：赤陶红 #a83223。它只出现在主按钮、卷号圆点、选中分段的图标、「探索访客态」链接、微信图形和协议勾选框上，别处不要用。
- 表面色：#f6f3f2（一号卡、钥匙坞）、#f0eded（分段轨道）、#eae7e7 / #e5e2e1（拖动柄、发丝线）、#ffdad4（图标圆底）。
- 衬线字族（Georgia → 宋体 → serif）只用于舞台标题和斜体分隔线，其余全部系统无衬线。
- 全屏只放一张照片，用作舞台背景。所有图标一律内联 SVG：不要图标字体、Material Symbols 或 logo 图片。

舞台（上半屏 320px）
- 固定 320px，左右 20px 内边距，底部 44px 内边距（保证文案让开抽屉的压边），overflow hidden，纵向 flex。
- 背景是一张暖调工作室照片，绝对铺满、object-fit cover、object-position 50% 0、透明度 0.85、transform scale(1.06) 且原点 50% 0。如果素材是「照片 + 模拟界面」的合成图，就用 object-position 裁到照片那一半。照片底下垫一层暖色兜底渐变，图片加载失败时移除 img。
- 两层渐变：顶部 46% 从 rgba(252,249,248,0.82) 渐隐到透明，保证状态栏与胶囊的深色文字可读；底部 62% 从 rgba(252,249,248,0.98) 渐隐到透明，让照片化进抽屉。
- 状态栏高 50px、左右 22px、底部对齐；用负 20px 外边距让它通栏。
- 下方 6px 是导航行：左侧胶囊「VOL. 05 / 晨光特别篇」（11px 字重 600、字距 0.06em、内边距 5px 11px、圆角 999、背景 rgba(255,255,255,0.8)），内含 6px #a83223 圆点，在 2.6s 内于透明度 1 与 0.3 之间脉动；右侧 32px 圆形按钮内嵌 17px 地球图标。
- 底部文案用 margin-top auto 推到底：28px/1.28 的斜体衬线标题，颜色墨色；下方 10px 是在场胶囊（背景 rgba(255,255,255,0.9)、11px 字重 600）：三个 16px 首字母头像（字形 8px、重叠 −4px、1.5px 白描边），后接「今日 14,209 位旅人在此记录」。
- 标题和胶囊必须完整落在抽屉上缘之上。那 44px 的底部内边距就是为这段间隙留的，不要压小。

抽屉
- 白底、顶部圆角 36px、向上重叠 −28px、纵向 flex、内边距 10px 20px 6px，投影 0 -16px 36px -6px rgba(90,74,62,0.14) 叠加 0 -4px 12px rgba(90,74,62,0.06)。
- 拖动柄：40 × 6px、颜色 #e5e2e1 的胶囊，居中放在 20px 高的行里，下方 6px。
- 标题行：「即刻进入空间」22px 字重 600、字距 −0.02em；下方 3px 是 14px #58413d 副标题；右侧是 13px 字重 600、颜色 #a83223 的文字按钮「探索访客态」。标题与右侧链接按基线对齐。整行下方 18px。
- 一号直达卡：圆角 16px、内边距 14px、背景 #f6f3f2。行内依次是 30px #ffdad4 圆底 + 16px #a83223 手机图标；两行文字：「中国联通提供认证」（13px 字重 600）配一枚「免密」小标签（10px、内边距 1px 5px、圆角 4px、背景 #f0eded）与掩码号码「+86 188 ···· 8820」（14px 字重 500、字距 0.04em）；最右是 11px 字重 600、颜色 #58413d、1px 下划线（偏移 3px）的「换号」。行下方 12px 是满宽 52px 按钮：圆角 12px、背景 #a83223、白字、13px 字重 600、字距 0.02em、18px 实心闪电图标 + 8px 间距、投影 0 8px 18px -10px rgba(168,50,35,0.85)，按下缩放到 0.99。
- 加载态：隐藏闪电，改显 16px 环形加载圈（2px rgba(255,255,255,0.38) 边框、顶部白色），文案变「正在静心验证…」，按钮禁用 1600ms 后恢复。
- 分段切换，上方 14px：轨道背景 #f0eded、内边距 4px、三等分、间距 4px、圆角 12px。每档高 34px、圆角 9px、12.5px 字重 600，配 15px 图标与 5px 间距。未选中透明底 + #58413d 文字；选中项白底 + 0 1px 3px rgba(60,45,38,0.10)，图标转 #a83223。文案：短信验证 / 密码登录 / 空间共创。用 role=tablist 与 aria-selected，并真正保持选中状态。
- 手记式分隔线，上方 16px、下方 4px：一条 1px #e5e2e1 细线，中间压一个白底斜体衬线标签（13px、字距 0.04em、颜色 #58413d）：「或静心使用通行钥匙」。
- 通行钥匙坞，上方 12px：一个整体容器（圆角 16px、内边距 6px、背景 #f6f3f2）里放三个等宽 38px 的条目，用 1px #e0bfba、高 18px 的分隔线隔开。每项是 17px 内联 SVG + 12.5px 字重 600 文案，间距 6px，垂直居中。Apple 图形填充墨色，微信图形填充 #a83223，面容图形用 #835245 描边。
- 协议：用 margin-top auto 推到底、上方 14px 内边距；原生 15px 勾选框、accent-color #a83223，间距 9px，后接 11px/1.6 的一行：「已阅读并同意 《浅梦生活策展公约》、《隐私与静心条例》 及《中国联通认证协议》」。前两个公约链接用墨色 + 1px 下划线（偏移 2px），运营商协议保持纯文本。
- Home 指示条高 26px，中间一条 130 × 5px、80% 透明度的墨色圆角条。

技术要求
- 不要 hover 样式，只做按下态。
- 换号、探索访客态、语言按钮和钥匙坞条目需要 44 × 44 热区，但视觉上不要放大。
- 绝不用字符充当图标（不要「→」「·」「✓」）：每个图形都是内联 SVG。
- 尊重 prefers-reduced-motion：取消脉动与加载圈动画。
- 812px 高度下抽屉内容必须装进 520px 的盒子里，零溢出。
```
:::

## 设计要点

- **两块叠合，而不是上下拼接**：抽屉上浮 28px 盖住照片底边，画面才有“从下面抽出来”的感觉；平铺成两段会立刻变回普通登录页。
- **照片负责氛围，抽屉负责决断**：上半屏只有卷号、氛围标题和在场人数，一个可点的东西都没有；所有决策集中在白底的抽屉里。
- **一号直达优先于方式列表**：运营商免密是这条路径里最短的一步，所以它单独成卡、带自己的号码和换号入口；短信/密码/共创降级为三档分段，不再各占一行。
- **三档分段而不是三个按钮**：它们是同一件事的三种实现，分段切换表达“换一种方式”而不是“多一个入口”。
- **通行钥匙坞用分隔线而不是三个胶囊**：Apple / 微信 / 面容是并列的替代品，一个容器加两条细线比三个独立按钮更安静。
- **只在提示里写明裁切规则**：这类素材常常是「照片 + 模拟界面」的合成图，`object-position: 50% 0` 是必须写进提示词的一步，否则会把别人的界面截进自己的页面。

## 变体

- **上滑展开**：抽屉初始只露头部与一号卡（约 300px），用户上滑后展开完整方式列表；其余尺寸不变。
- **无照片版**：把舞台换成纯纸色 + 大号斜体标题，抽屉上浮改为 16px，整体更接近工具型产品。
- **企业空间**：一号卡换成「企业 SSO 提供认证」，三档切换的「空间共创」改为「邀请码加入」。
- **夜间版**：抽屉底色换 #1f1b19、文字反白，赤陶红提亮到 #d9553f，照片的上下渐隐改成深色，其余结构不动。
