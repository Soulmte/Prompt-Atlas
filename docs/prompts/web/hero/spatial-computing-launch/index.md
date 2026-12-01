---
title: 空间计算发布 · 沉浸式 Hero
description: 深色空间计算发布首屏，聚焦双行宣言、头显主视觉、空间交互与三项能力指标。
category: web-hero
kind: [Hero, 产品发布]
tags: [Hero, 空间计算, 沉浸式, 产品发布, 头显]
stack: HTML + CSS + SVG + JavaScript
updated: 2026-12-01
outline: false
---

# 空间计算发布 · 沉浸式 Hero

以 “Beyond the screen. Pure reality.” 开场，随后用用户参考中的头显产品图作为主视觉、实时规格浮标和能力指标把空间计算产品的价值落到可见细节。该条目仅保留 Hero 与产品证据，不带风格图库导航或展示站页脚。

<PromptPreview src="/previews/web/hero/spatial-computing-launch.html" label="hero / spatial-computing-launch" :height="1100">
主标题、双 CTA、宽幅设备视觉、实时指标以及三项能力卡片都属于 Hero 叙事；窄屏下设备浮标和指标会顺序重排。
</PromptPreview>

<div class="pa-prompt-head">
  <h2>提示词</h2>
  <PromptLangSwitch />
</div>

::: promptlang en

<p class="pa-prompt-label">Concise · one paragraph</p>

```text
Build a premium spatial-computing product launch hero, not a gallery page. Use a near-black cinematic canvas, centered two-line headline “Beyond the screen. / Pure reality.”, concise product copy, a periwinkle primary CTA and quiet film button. Use the third-party headset product image from the supplied reference HTML as the hero visual, with a few restrained floating specs and a telemetry line. Keep it as the only remote visual; other graphics remain inline SVG. Below it, show three capability metrics—23M pixels, spatial audio, and under-12ms latency—then a compact natural-navigation strip. No top showcase tabs or comparison footer. Keep the page responsive and accessible; use the supplied third-party image URL only for the headset visual.
```

<p class="pa-prompt-label">Full prompt · layout, visual, and responsive rules</p>

```text
Create a polished spatial-computing product launch hero using semantic HTML, CSS, inline SVG, and minimal JavaScript. Treat the provided reference as the art direction for the hero only; do not reproduce its AuthLab gallery shell.

Canvas and hierarchy
- Full-width deep graphite canvas (#101216) with one broad, restrained atmospheric lift behind the product visual. No external background image.
- Center the hero content in a 1120px max-width column. A small system-state eyebrow sits above a two-line H1: “Beyond the screen.” then “Pure reality.” Keep the title around 64px desktop / 36px mobile, tight leading, and cool periwinkle emphasis on the second line.
- Supporting copy max-width 610px, 15px/1.7. CTA row has one filled periwinkle “Experience Vision Studio” button and one lower-weight “Watch the Film · 02:18” action. Do not give both equal emphasis.

Product visual
- Place a wide, cinematic product stage below the CTA, max-width about 1040px and 360–400px tall on desktop. Use the supplied third-party headset product image URL from the reference HTML for the premium mixed-reality device: curved dark visor, pale titanium rim, soft controlled reflections, head strap, and subtle grounding shadow. Keep the product image as a remote `<img>` with descriptive alt text and an onerror fallback; keep surrounding UI self-contained.
- Add no more than three compact telemetry callouts around the headset (HRTF soundfield, dual silicon, camera/sensor mesh); position outside the device silhouette and prevent overlap on narrow screens.
- Add a small telemetry line under the stage with FOV 110° and 9.8ms latency.

Capability proof
- Three flat, aligned metric panels: “23M Pixels / Micro-OLED Displays”, “Spatial Audio / Audio Raytracing”, “<12ms Latency / Realtime Photonics”. Each has one small icon, one short explanatory sentence, and a restrained spec footer. Avoid nested cards or invented dashboard widgets.
- Finish with a single compact natural-navigation strip describing eye, hand, and voice input. This belongs to the product hero; do not add a site-wide navbar, style selector, active-experience badge, or comparison-engine footer.

Interaction and constraints
- Primary CTA scrolls to the capability area and announces a local concept-preview message. Film action shows a local “film preview” message; do not request or load a video.
- Visible focus, semantic button labels, polite live region, and prefers-reduced-motion support. Keep hover motion subtle and nonessential.
- At 760px, reduce product-stage height, move callouts to safe corners, and use a two-column metric grid with the final metric spanning both columns. At 480px, metrics become one column, callouts stack without covering the headset, and CTAs may wrap.
- Use no external image, font, icon, CSS, JavaScript, fetch, analytics, or storage. Ensure no horizontal overflow.
```
:::

::: promptlang zh

<p class="pa-prompt-label">简版 · 一段话</p>

```text
构建一个高端空间计算产品发布 Hero，不要做成展示图库。用近黑色电影感画布、居中的两行标题「Beyond the screen. / Pure reality.」、简洁产品文案、长春花蓝主按钮和低权重影片按钮。直接使用用户提供 HTML 中的第三方头显产品图链接作为主视觉，周围只放少量规格浮标和实时遥测行。将它作为唯一远程视觉资源，其余图形用内联 SVG。下方展示三项能力指标——2300 万像素、空间音频、低于 12ms 延迟——再加一条自然导航说明。不要顶部风格切换或比较页脚。页面需响应式、无障碍且完全自包含。
```

<p class="pa-prompt-label">完整版 · 含布局、视觉与响应式规则</p>

```text
使用语义化 HTML、CSS、内联 SVG 和极少量 JavaScript，制作一段精致的空间计算产品发布 Hero。将给定参考视为 Hero 的视觉方向，不要复制 AuthLab 风格图库外壳。

画布与层级
- 全宽深石墨画布 #101216，在产品视觉后方使用一层宽幅、克制的空间氛围提亮。不要远程背景图。
- Hero 内容最大宽度 1120px 并居中。顶部放小型系统状态眉题；H1 固定两行：「Beyond the screen.」和「Pure reality.」。桌面字号约 64px、手机约 36px，行距紧凑，第二行用冷调长春花蓝强调。
- 说明文字最大宽 610px，15px/1.7。CTA 行包含一个实心长春花蓝「Experience Vision Studio」和一个低权重「Watch the Film · 02:18」，主次权重明确。

产品视觉
- CTA 下放宽幅电影感产品舞台，最大宽约 1040px，桌面高 360–400px。直接使用参考 HTML 提供的第三方头显产品图链接展示高端混合现实头显，配合弧形深色镜片、浅钛色外观、柔和反射和落地阴影。图片使用描述性 alt，并提供加载失败时的降级提示；周围 UI 保持自包含。
- 头显周围最多放三条紧凑遥测标注（HRTF 声场、双芯片、摄像头/传感器网格）；不得遮住设备轮廓，窄屏时不得互相重叠。
- 舞台下方增加小型实时数据行，展示 FOV 110° 与 9.8ms 延迟。

能力证明
- 三块平直对齐的能力面板：「23M Pixels / Micro-OLED Displays」「Spatial Audio / Audio Raytracing」「<12ms Latency / Realtime Photonics」。每块只含一个小图标、一句短说明和克制的规格脚注；不要嵌套卡片或虚构仪表盘。
- 最后以一条紧凑的自然导航条说明眼动、手势、语音输入。这仍属于产品 Hero；不要添加全站导航、风格切换器、活跃体验徽标或比较引擎页脚。

交互与约束
- 主 CTA 滚动到能力区并显示本地概念预览提示。影片按钮只显示本地「影片预览」提示，不请求或加载视频。
- 提供可见焦点、语义按钮名称、polite live region 和 prefers-reduced-motion；悬停动效轻微且非必要。
- 760px 以下缩小舞台高度，将浮标移动到安全角落；指标变为两列，最后一项跨两列。480px 以下指标改为单列，浮标顺序堆叠且不覆盖头显，按钮允许换行。
- 不加载外部字体、图标库、CSS 或 JavaScript，不使用 fetch、分析或存储。头显使用参考 HTML 的第三方图片链接；该图片失败时显示降级提示。确保没有横向溢出。
```
:::

## 设计取舍

- **让设备而非 UI 面板成为主视觉**：发布页的说服力来自产品外观和空间感，规格浮标只做解释，不抢标题与 CTA。
- **让指标紧跟体验**：像素、音频和延迟回答“它好在哪里”，自然导航条补充交互方式，形成从愿景到能力的闭环。
- **侧栏名称沿用风格 + 类型**：生成器从 frontmatter 的 title 生成侧栏链接，因此无需另写侧栏规则。

## 变体

- **更简洁的发布页**：隐藏三项指标，仅保留头显舞台和一条自然导航说明。
- **开发者版本**：保留主视觉，将能力面板换成空间 SDK、眼动事件和手势 API 指标。
