---
title: 玻璃拟态登录
description: 深色底 + 双光斑，中间一块毛玻璃卡片。
category: web-auth
kind: [登录]
tags: [登录, 玻璃拟态, 深色]
stack: Tailwind CSS + React
updated: 2026-11-30
outline: false
---

# 玻璃拟态登录

全屏暗色，两个大范围光斑从角落渗出来，中间一块真正会模糊背景的玻璃卡片。

<PromptPreview src="/previews/web/auth/glass.html" label="auth / glass" :height="560">
光斑是两层大半径的径向渐变，玻璃卡用 26px 模糊加 140% 饱和度。按钮反白，是页面上唯一的实心色块。
</PromptPreview>

<div class="pa-prompt-head">
  <h2>提示词</h2>
  <PromptLangSwitch />
</div>

::: promptlang en

<p class="pa-prompt-label">简版 · 一段话</p>

```text
Build a glassmorphic sign-in page with Tailwind CSS. Near-black background with two large blurred glows (amber top-left, teal bottom-right) over a faint grid. A 396px card with rgba(255,255,255,.07) background, 1px white-14% border, backdrop-filter blur(26px) saturate(140%) and an inset top highlight. Inside: white heading, semi-transparent inputs, a solid off-white primary button and an "使用 Apple 继续" outline button. Fall back to a solid dark card when backdrop-filter is unsupported.
```

<p class="pa-prompt-label">完整版 · 含尺寸、状态与禁止项</p>

```text
Build a glassmorphic sign-in page with Tailwind CSS and React (TypeScript).

Backdrop
- Base #0b0a09. Two blurred light sources, absolutely positioned and non-interactive:
  - Top-left: 520px circle, radial-gradient from rgba(217,119,6,.55) to transparent at 68%, offset -120px / -160px, blur 70px.
  - Bottom-right: 560px circle, radial-gradient from rgba(13,148,136,.45) to transparent at 68%, offset -140px / -220px, blur 70px.
- A 32px grid overlay in white at 3% opacity, so the flat areas are not empty.
- Do not use purple-to-pink gradients. Amber plus deep teal only.

Glass card
- 396px wide (max calc(100% - 40px)), padding 30px, radius 20px.
- background rgba(255,255,255,.07); border 1px rgba(255,255,255,.14).
- backdrop-filter: blur(26px) saturate(140%); also include -webkit- prefix.
- Shadow 0 40px 90px -50px rgba(0,0,0,.9) plus inset 0 1px 0 rgba(255,255,255,.12) for the top highlight edge.

Content
- Brand row: 24px rounded tile in #f4f1ec + 12.5px white name.
- H1 22px weight 650. Subline 12.5px at 62% white.
- Fields: label 11.5px at 72% white; input 40px with background rgba(255,255,255,.06) and border rgba(255,255,255,.14). Focus raises the border to 45% white and the background to 10%.
- Placeholder at 38% white — dimmer than the label, otherwise it reads as a value.
- Primary button: solid #f4f1ec with #14110e text. It must be the only fully opaque element on the card.
- Divider with a 1px line at 12% white and the word "或" at 38%.
- Secondary button: transparent with 1px border at 16% white, Apple mark in white.

Accessibility
- Contrast: labels at 72% white on the glass measure above 4.5 : 1; the subline at 62% is the floor — do not go lower.
- Focus ring must be visible against the blur: 2px solid rgba(255,255,255,.85) with a 2px offset.
- If backdrop-filter is unsupported (@supports not), fall back to a solid #1a1918 background for the card so text stays readable.

Technical requirements
- backdrop-filter is expensive: only one glass element per page. Do not apply it to buttons or inputs.
- Animate nothing here; the page is static. The glows must not pulse.
- The glows use filter: blur — cap their count at two, more will drop frames on integrated GPUs.
```
:::

::: promptlang zh

<p class="pa-prompt-label">简版 · 一段话</p>

```text
用 Tailwind CSS 构建玻璃拟态登录页。近黑底上叠两个大范围模糊光斑（左上琥珀、右下深青）加一层淡网格。396px 卡片：rgba(255,255,255,.07) 背景、1px 白 14% 边框、backdrop-filter blur(26px) saturate(140%) 加内阴影高光。内部白字标题、半透明输入框、实色米白主按钮和「使用 Apple 继续」描边按钮。不支持 backdrop-filter 时回退成实色深卡。
```

<p class="pa-prompt-label">完整版 · 含尺寸、状态与禁止项</p>

```text
用 Tailwind CSS 和 React（TypeScript）构建一个玻璃拟态登录页。

背景
- 底色 #0b0a09。两个模糊光源，绝对定位且不接收交互：
  - 左上：520px 圆形，径向渐变从 rgba(217,119,6,.55) 到 68% 处透明，偏移 -120px / -160px，模糊 70px。
  - 右下：560px 圆形，径向渐变从 rgba(13,148,136,.45) 到 68% 处透明，偏移 -140px / -220px，模糊 70px。
- 一层 32px、3% 白色透明度的网格覆盖，避免大面积空白。
- 不要用紫到粉的渐变，只用琥珀加深青。

玻璃卡
- 宽 396px（最大 calc(100% - 40px)），内边距 30px，圆角 20px。
- 背景 rgba(255,255,255,.07)；边框 1px rgba(255,255,255,.14)。
- backdrop-filter: blur(26px) saturate(140%)，同时写 -webkit- 前缀。
- 阴影 0 40px 90px -50px rgba(0,0,0,.9)，再加内阴影 0 1px 0 rgba(255,255,255,.12) 做顶部高光边。

内容
- 品牌行：24px 圆角方块（#f4f1ec）+ 12.5px 白色名称。
- H1 22px 字重 650。副标题 12.5px、62% 白。
- 字段：label 11.5px、72% 白；输入框 40px，背景 rgba(255,255,255,.06)，边框 rgba(255,255,255,.14)。聚焦时边框提到 45% 白，背景提到 10%。
- 占位符 38% 白——必须比 label 更暗，否则会被读成已填的值。
- 主按钮：实色 #f4f1ec 配 #14110e 文字。它必须是卡片上唯一完全不透明的元素。
- 分隔线：1px、12% 白，中间「或」38% 白。
- 次按钮：透明底 + 1px、16% 白边框，Apple 标记用白色。

无障碍
- 对比度：72% 白的 label 在玻璃上达到 4.5 : 1 以上；62% 的副标题是下限，不能再低。
- 焦点环必须在模糊背景上可见：2px 实线 rgba(255,255,255,.85)，偏移 2px。
- 如果浏览器不支持 backdrop-filter（@supports not），卡片回退成实色 #1a1918 背景，保证文字可读。

技术要求
- backdrop-filter 很贵：一个页面只放一个玻璃元素，不要用在按钮或输入框上。
- 这里不要做任何动画；页面是静态的，光斑不能呼吸。
- 光斑用的是 filter: blur，数量最多两个，再多在集显上会掉帧。
```
:::

## 为什么这样写

**光源限定两个、颜色限定琥珀和深青。** 玻璃拟态最常见的翻车是三四个光斑叠在一起，加上紫粉渐变，一眼就是 AI 生成的图。两个低透明度、大半径的光源足够撑起氛围。

**玻璃只用在卡片上。** `backdrop-filter` 会为每个元素单独采样背景，给输入框和按钮也加上，滚动时会明显掉帧。

**占位符必须比 label 暗。** 玻璃上本来对比度就低，占位符和 label 一样亮时，用户分不清"这里已经填了"还是"这里是提示"。

**要写 fallback。** 不支持 `backdrop-filter` 的浏览器会把背景吃掉，如果不给实色兜底，白字直接落在深色光斑上，局部会糊成一片。

**明确不能做呼吸动画。** 光斑缓慢脉动看起来"高级"，但会让整页每隔几秒重绘一次全屏模糊层，笔记本风扇会响。

## 变体

- **浅色玻璃**：背景换米白，玻璃卡改成白色 45% + 深色文字，适合白天场景。
- **光斑跟随鼠标**：光源中心绑定指针位置，只在桌面端启用，必须加 `prefers-reduced-motion` 判断。
- **配产品截图**：把玻璃卡换成半透明的侧边面板，右侧露出被模糊的产品界面。
