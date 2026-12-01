---
title: Airbnb 分屏 · 手机号登录
description: 暖调住宿主视觉、房源故事与手机号验证登录并置，移动端转为图像横幅加单列表单。
category: web-auth
kind: [登录, 手机号, OAuth]
tags: [登录, Airbnb, 分屏, 手机号, 房源]
stack: HTML + CSS + JavaScript
updated: 2026-12-01
outline: false
---

# Airbnb 分屏 · 手机号登录

左侧住宿故事承担情绪和信任，右侧把手机号验证设为主路，邮箱与其他方式作为并行备选。房源和价格均为虚构演示内容。

<PromptPreview src="/previews/web/auth/airbnb-split-signin.html" label="web / airbnb-split-signin" :height="740">
桌面端房源图像区与登录表单平衡分栏；窄屏收成上方图片故事和下方表单，并保留可读的第三方入口。
</PromptPreview>

<div class="pa-prompt-head"><h2>提示词</h2><PromptLangSwitch /></div>

::: promptlang en

<p class="pa-prompt-label">Concise · one paragraph</p>

```text
Design a standalone Airbnb-inspired sign-in page with no gallery header or comparison footer. Use a warm full-height split: a photographic Nordic fjord cabin hero behind a readability scrim, fictional host quote, rating and booking stats on the left; a clean phone/email login flow on the right with locale, segmented method tabs, country code, SMS disclosure, coral Continue button, Apple/Google/WeChat/Passkey alternatives, each with an inline SVG mark rather than a font glyph, terms, and a security note. At tablet/mobile widths turn the hero into a short banner and place the form below. All property data is fictional and all interactions are local; the single remote asset allowed is the hero photo.
```
<p class="pa-prompt-label">Full prompt · dimensions, states, and constraints</p>

```text
Create a standalone Airbnb-inspired account access page with semantic HTML/CSS and small inline JavaScript. Treat this as a login experience, not a hospitality-company website shell. Do not add a marketing navbar or comparison-gallery footer.

Desktop split
- Viewport-height composition with a 51/49 split. Left: a full-bleed architectural photograph of a timber fjord cabin at golden hour, applied as an `<img>` with `object-fit: cover` and `object-position: center 58%`, covered by a top-to-bottom scrim that keeps overlay text readable. Overlay a small location/collection line near the top.
- Give the photo container a warm gradient background so the panel still looks intentional if the image fails to load; hide the broken image on error instead of showing a broken-icon placeholder.
- At the lower left, add one restrained listing-story panel: fictional host Astrid & Lars, verified-host mark, 4.98 rating, a short italic guest quote, and fictional nightly price. A separate bottom metrics row can show rounded, fictional platform-scale stats.
- Right: bright white login canvas with generous horizontal padding (clamp 30–86px), small brand mark and a pill-shaped language control (globe icon, label, chevron), 32–34px “Welcome to Airbnb” heading, one-line travel invitation, phone/email segmented tabs, then a contact row built from a compact country-code select (about 124px wide, max 38% of the row) with its own chevron, plus a flexible phone input, SMS disclosure, full-width warm coral Continue action, divider, four secondary methods with inline SVG brand marks (Apple, Google, WeChat, Face ID/passkey), terms, and a lock/security note.
- Use Airbnb-adjacent coral #ff5a5f with warm neutrals. The hero is the only remote asset permitted; everything else stays inline (SVG icons, CSS gradients, no external fonts).

Behavior and responsive rules
- Phone mode shows the country-code select plus the phone input; email mode hides the country selector entirely and shows one full-width email field. Never leave a dial code such as +86 attached to an email field.
- Tabs update aria-selected, label, required flags, and disclosure copy.
- Continue validates required input then shows a local-only preview message. Apple, Google, WeChat, Passkey, language, and legal links show polite local feedback; never transmit data.
- At ≤820px, stack the scene as a 28–34vh banner above the form and hide the listing overlay/metrics rather than squeezing the two columns. At ≤480px, stack social methods into a single column.
- Preserve visible keyboard focus, semantic labels, 44px targets, reduced-motion behavior, and readable contrast. No remote fonts, images, scripts, APIs, storage, or tracking.
```

:::

::: promptlang zh

<p class="pa-prompt-label">简版 · 一段话</p>

```text
设计一个独立的 Airbnb 风格登录页，不要图库顶部导航或比较页脚。采用暖调全屏分栏：左侧是真实摄影的峡湾木屋主视觉（object-fit: cover，叠加可读性压暗层）、虚构房东故事、评分和房源数据；右侧是清晰的手机号/邮箱登录流程，包含地区选择、方式切换、短信说明、珊瑚色继续按钮、Apple/Google/微信/Passkey 备选（各带内联 SVG 图标，不用 ◎ ● 这类字符占位）、条款和安全提示。平板/手机下把主视觉变为短横幅，表单移到下方。房源数据全部虚构，交互只在本地；除这张主视觉照片外不引用任何外部资源。
```
<p class="pa-prompt-label">完整版 · 含尺寸、状态与禁止项</p>

```text
使用语义化 HTML/CSS 和少量内联 JavaScript，构建独立的 Airbnb 风格账号登录页。它是认证体验，不是住宿品牌官网外壳，不添加营销导航栏或比较图库页脚。

桌面分栏
- 视口高度布局，左右约 51/49。左侧铺满一张黄金时刻的峡湾木屋摄影照片，用 `<img>` 配 `object-fit: cover` 与 `object-position: center 58%`，再叠加自上而下的暗色压暗层保证文字可读；顶部放小型地点/精选系列标签。
- 给照片容器设置暖色渐变底色，图片加载失败时整块仍是合理画面；图片出错时移除 img，不要出现裂图占位符。
- 左下放一张轻量房源故事面板：虚构房东 Astrid & Lars、认证房东标记、4.98 评分、一句斜体房客评价和虚构每晚价格；底部可放一行概略且虚构的平台数据。
- 右侧使用明亮白色登录画布，横向内边距 clamp(30px, 6vw, 86px)。顶部放小型品牌标记与药丸形语言控件（地球图标 + 语言名 + 箭头）；标题 32–34px「欢迎来到 Airbnb」，一行旅行邀请；手机号/邮箱分段切换；手机号模式是「窄的国家区号下拉（约 124px，自带箭头）+ 弹性手机号输入」，不是左右各半；邮箱模式隐藏区号下拉，只留整宽邮箱输入框、满宽暖珊瑚色「继续」、分隔线、四个次级方式、条款与锁形安全说明。
- 使用 Airbnb 邻近珊瑚红 #ff5a5f 与暖中性色。主视觉照片是唯一允许的外部资源，其余全部内联（SVG 图标、CSS 渐变、不加载外部字体）。

交互与响应式
- 手机号模式显示国家区号下拉加手机号输入；邮箱模式彻底隐藏区号下拉，改为整宽邮箱输入框。邮箱字段绝不能保留 +86 这类区号。
- 切换时同步更新 aria-selected、标签、必填状态和说明文字。
- 继续操作先校验必填，再显示本地预览提示。Apple、Google、微信、Passkey、语言和法律链接通过 polite 提示做本地反馈，不传输数据。
- ≤820px 时改为上下布局：住宿图成为 28–34vh 横幅，隐藏房源故事叠层和数据栏，不要挤压双栏。≤480px 时第三方方式改为单列。
- 保持键盘焦点、语义标签、至少 44px 触控区、减少动态效果支持和可读对比度。不引用远程字体、图片、脚本/API，不使用存储或追踪。
```

:::

## 设计取舍

- **房源叙事不抢登录任务**：图片和故事只在左侧作信任与情绪支撑，表单始终是右侧视觉主路径。
- **主视觉用真实照片**：把摄影图放进 `object-fit: cover` 的图片层，再用压暗层保证文字可读；同时保留暖色渐变兜底，避免图片失效时整块变空。

## 变体

- **更克制的品牌展示**：缩小房源统计，只保留一条房东故事。
- **只接受邮箱**：移除手机号标签并保留原分栏比例。
