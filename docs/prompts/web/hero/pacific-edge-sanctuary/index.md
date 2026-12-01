---
title: Pacific Edge Sanctuary · Luxury Retreat Hero
description: 海岸悬崖别墅的沉浸式发布首屏，结合季节入住信息、预订 CTA、建筑叙事与度假权益。
category: web-hero
kind: [Hero, Hospitality]
tags: [Hero, Luxury, Retreat, Coastline, Booking]
stack: HTML + CSS + JavaScript
updated: 2026-12-01
outline: false
---

# Pacific Edge Sanctuary · Luxury Retreat Hero

以薄暮海岸别墅主图营造静谧感，虚构房源设定在 Haida Gwaii，标题强调「Stillness」，预订 CTA 与地点、季节、入住规模同行呈现。下方延展建筑工程与服务体验，房源、奖项和运营信息均为概念示例。

<PromptPreview src="/previews/web/hero/pacific-edge-sanctuary.html" label="hero / pacific-edge-sanctuary" :height="1420">
沉浸式海岸主图承载主标题和预订栏；下一屏接建筑细节、私厨体验与三项入住权益。窄屏时信息条和内容卡片改为纵向排列。
</PromptPreview>

<div class="pa-prompt-head"><h2>提示词</h2><PromptLangSwitch /></div>

::: promptlang en

<p class="pa-prompt-label">Concise · one paragraph</p>

```text
Create a cinematic luxury coastal retreat hero, not a gallery page. Use a full-bleed twilight-cliff villa photograph with deep readable overlays, a quiet award/location line, the headline “Sanctuaries of Stillness & Wild Majesty,” and one prominent Reserve Journey action. Anchor the hero with a translucent stay bar for location, season, residency tier, and reservation. Continue into an architectural story, two image-led experience panels, and three concise amenities. Use the direct hero photography and the reference terrace/dining image URLs, with descriptive alt text and fallback styling. All property, awards, and service data are illustrative; reservation only shows a local preview message.
```

<p class="pa-prompt-label">Full prompt · art direction, information, and responsive behavior</p>

```text
Build a standalone high-end coastal hospitality launch page using semantic HTML, CSS, JavaScript, and three third-party image links. Treat the reference as a property story/booking hero, not as a comparison gallery. Do not include AuthLab navigation, experience tabs, avatar controls, or comparison footer.

Immersive hero
- A full-bleed image section approximately 730–920px tall on desktop. Use a misty Pacific-cliff villa photograph as a cover image with a dark top-to-bottom readability gradient; preserve warm lit windows and moody coastline.
- Top-left: small restrained “Prix Versailles 2024 · Concept Stay” badge. Top-right: discreet ocean/weather/latitude telemetry on wide screens only.
- Lower-left copy: tiny “Estate Sanctuary No. 07 · The Pacific Edge” eyebrow; large 64–78px heading “Sanctuaries of Stillness & Wild Majesty.” with “Stillness” italic and warm pearl tint; concise architectural/landscape description.
- At the hero bottom, overlay a translucent booking-information bar with three grouped fields—sanctuary location, temporal season, residency tier—and a single coral-gradient “Reserve Journey” button. This is one shared bar, not separate form cards.
- Follow with a compact trust row for geothermal energy, private firepit, chef service, and a fictional verification mark.

Story below the fold
- Section heading “Suspended Above the Roar of the Waves.” paired with a short engineering/architecture paragraph.
- Two editorial image panels using terrace and private-chef images: wide cantilevered ocean deck and narrower wild-harvest dining experience. Add dark overlays and brief descriptions.
- Three aligned amenity panels: basalt mineral pools, chartered fjords, radical seclusion. Each has one small inline SVG icon and one concise detail.
- Main palette: charcoal/obsidian surfaces, warm ivory text, muted rose/coral CTA, quiet cyan telemetry. Preserve image contrast; avoid decorative neon gradients unrelated to hospitality.

Responsive and interaction
- At <=850px, hide right-side weather telemetry, reduce the booking bar to two visible fields plus CTA, and stack the story heading/copy.
- At <=560px, preserve a 760px hero scroll canvas only if necessary; prefer the image-first composition, reduce title size, show the primary location and CTA, stack booking info and image cards, and keep all content readable without horizontal scrolling.
- Reservation, weather/status badges, and support controls produce local concept-preview feedback only. Never collect dates, names, payment details, or submit a real reservation.
- Every image has descriptive alt text and an onerror fallback surface. Use loading="lazy" below the hero. Add visible keyboard focus, polite live region, and prefers-reduced-motion.
- All host names, ratings, awards, locations, prices, service claims, and availability are illustrative concept data; label them as such where users may interpret them as real.
- No external fonts, scripts, CSS, APIs, analytics, or credential/storage behavior. The direct photo URLs are the only remote assets.
```
:::

::: promptlang zh

<p class="pa-prompt-label">简版 · 一段话</p>

```text
设计一个电影感的豪华海岸度假 Hero，不做展示图库。用薄暮悬崖别墅全幅照片、保证文字可读的暗色渐变、克制的奖项/地点标识和标题「Sanctuaries of Stillness & Wild Majesty」，突出一个 Reserve Journey 预订入口。Hero 底部用半透明信息条承载地点、季节、入住等级和预订按钮；下方延展建筑故事、两张体验图片和三项度假权益。使用参考中提供的第三方别墅、露台、私厨图片链接，添加描述性 alt 与加载失败降级。房源、奖项与服务数据均为概念示例，预订操作只显示本地提示。
```

<p class="pa-prompt-label">完整版 · 含美术方向、信息与响应式规则</p>

```text
使用语义化 HTML、CSS、JavaScript 和精选的三条第三方图片链接，构建独立的高端海岸度假发布页。把参考视为房源故事与预订 Hero，不是风格比较图库；不得包含 AuthLab 导航、体验切换标签、头像控件或比较页脚。

沉浸式 Hero
- 桌面全幅图片区域高约 730–920px。使用参考中的太平洋悬崖薄雾别墅图作为 cover，叠加顶部到底部的暗色可读渐变；保留暖色窗光与海岸氛围。
- 左上放小型克制的「Prix Versailles 2024 · Concept Stay」标识。宽屏右上放低干扰的海况、天气与纬度遥测。
- 左下文案：小型「Estate Sanctuary No. 07 · The Pacific Edge」眉题；64–78px 主标题「Sanctuaries of Stillness & Wild Majesty.」，其中 Stillness 使用斜体暖珍珠色；下方一句建筑与自然描述。
- Hero 底部叠加半透明预订信息条，包含地点、季节、入住等级三个分组及唯一主操作珊瑚渐变「Reserve Journey」。使用一条共享信息栏，不要拆成多个表单卡片。
- 之后接一条紧凑信任信息：地热能源、私人火炉、主厨服务和虚构认证标识。

首屏下方故事
- 标题「Suspended Above the Roar of the Waves.」与简短的结构/建筑说明并列。
- 使用参考提供的露台与私厨图片构成两张编辑式图片面板：宽幅悬挑海景露台和较窄的野采餐饮体验。配暗色渐变及短说明。
- 三项对齐的入住权益：玄武岩矿物池、峡湾包船、极致隐居。每项只放一个小型内联 SVG 图标和简短细节。
- 主色为木炭/黑曜石表面、暖象牙文字、克制玫瑰/珊瑚按钮和少量青色遥测；保证照片对比度，不用与酒店体验无关的霓虹装饰。

响应式与交互
- ≤850px 时隐藏右上天气遥测，预订信息栏精简为两个可见字段加 CTA，故事标题与说明改为上下排列。
- ≤560px 时尽量保留图片优先布局，缩小标题，突出地点和主预订入口；预订信息、故事图片卡纵向堆叠，确保可读且无横向滚动。
- 预订、天气状态和支持入口只显示本地概念提示。不要收集日期、姓名、支付资料，也不提交真实预订。
- 每张图添加描述性 alt 和加载失败降级；Hero 以下图片使用 loading="lazy"。提供可见键盘焦点、polite live region 和 prefers-reduced-motion。
- 房东姓名、评分、奖项、地点、价格、服务承诺和房态均为概念示例；在容易被误认为真实的位置标明。
- 不使用外部字体、脚本、CSS、API、分析、凭据或存储逻辑。第三方图片 URL 是唯一远程资源。
```
:::

## 设计取舍

- **先让场景建立情绪，再让信息支持决策**：全幅海岸别墅负责主视觉，地点/季节/入住等级紧邻预订操作，减少用户在图像和行动之间来回寻找。
- **故事延展但不变成整页营销站**：首屏下方只补充建筑、餐饮和三项设施，保持这是一条可复用的 Hero 样例。
- **示例资料明确标注**：奖项、地名、评分、服务与价格为虚构概念内容，避免被误读为真实房源。

## 变体

- **日间版本**：替换为明亮海岸图片，保持文字遮罩和信息层级。
- **仅住宿预订**：隐藏生态信任条与三个权益卡，预订信息条保留。
