---
title: 多模型合成引擎 · AI 产品首屏
description: 用多模型编排器、生产遥测和微电网研究案例展示 AI 合成平台。
category: web-hero
kind: [Hero, AI 产品发布]
tags: [Hero, AI, 多模型, 产品发布, 合成引擎]
stack: HTML + CSS + SVG + JavaScript
updated: 2026-12-01
outline: false
---

# 多模型合成引擎 · AI 产品首屏

以「Synthesizing ideas into reality at the speed of thought.」为中心宣言，接续一个可切换模型的合成控制台、三列工程遥测，以及高海拔生物圈研究设施案例。此条目只呈现产品体验，不保留参考 HTML 里的 AuthLab 展示导航和比较页脚。

<PromptPreview src="/previews/web/hero/multi-model-synthesis.html" label="hero / multi-model-synthesis" :height="1250">
模型选择和合成按钮可本地交互；桌面三列遥测在窄屏下改为纵向阅读，设施照片仍保留原始第三方来源。
</PromptPreview>

<div class="pa-prompt-head">
  <h2>提示词</h2>
  <PromptLangSwitch />
</div>

::: promptlang en

<p class="pa-prompt-label">Concise · one paragraph</p>

```text
Design a dark, high-clarity AI product launch hero for a multi-model synthesis platform. Center the statement “Synthesizing ideas into reality at the speed of thought.” above a compact model-switching prompt composer, then show a three-column production telemetry row for microgrid topology, passkey trust, and a realtime kernel. Finish with a wide research-complex feature band using the supplied architectural photo. Use graphite surfaces, precise periwinkle and cyan accents, readable system typography, inline SVG diagrams, and restrained mono labels. Remove the AuthLab comparison navigation and footer. Model switching and synthesis are local concept interactions only; do not call AI services or transmit prompt text. Make the layout responsive and keyboard accessible.
```

<p class="pa-prompt-label">Full prompt · layout, visual, and responsive rules</p>

```text
Build a standalone AI product launch page for a multi-model synthesis engine with semantic HTML, self-contained CSS, inline SVG, and minimal local JavaScript. Treat the reference screenshot and pasted HTML as design/content references only. Do not reproduce the AuthLab comparison shell, top product selector, profile avatar, or comparison footer.

Visual direction
- A near-black graphite canvas (#101216), warm-white text, soft charcoal panels, periwinkle primary action, cyan telemetry, and a small muted rose signal. Keep contrast deliberate; no generic purple glow, no gradient text, and no external font or icon dependencies.
- Center the first-screen content on a fluid 1240px canvas with 24px desktop gutters. Maintain a calm vertical sequence and align lower content to the same outer grid.
- Use a small monospace system-status pill, then a centered headline with this exact copy: “Synthesizing ideas into reality at the speed of thought.” Use two deliberate lines on desktop; emphasize “reality” with solid cyan, not gradient text. Supporting copy: “Harness simultaneous frontier intelligence models. Transform ambiguous prompts into production architecture, spatial mockups, and executable algorithms.”

Synthesis composer
- A single wide composer (max-width about 860px) follows the intro. Its top row has three exclusive model buttons: “Claude 3.7 Sonnet”, “GPT-4.5 Ultra”, and “Gemini 2.5 Flash”, with Claude selected initially; a quiet “4096 CONTEXT” indicator sits opposite.
- Show an “INTENT PAYLOAD” label and the initial research-pavilion prompt in an inset dark text area. Switching models updates the intent text and selected state in place.
- Beneath it, show latency, token count, and security-protocol metadata, with one periwinkle “Synthesize Canvas” primary action. Its local demo state may briefly read “Compiling topology…” then “Synthesis complete”; clearly treat this as a visual simulation, never claim actual AI work.

Production dispatch
- A section heading “Telemetry & Production Dispatch” precedes three equal desktop columns with generous gap and consistent baselines.
- Card 01 “Microgrid Bus Matrix”: concise description, custom inline SVG dual-wave topology with two nodes, and “99.98% HARMONIC EFFICIENCY”.
- Card 02 “Iris & Passkey Trust Gate”: concise FIDO2/WebAuthn copy, a key-attestation visual, and “100% ZERO-KNOWLEDGE”.
- Card 03 “Kernel Dispatcher”: concise deterministic-runtime copy and a small syntax-highlighted Rust snippet. Keep all details legible; use monospace only for technical labels/code.
- Cards use restrained surfaces and one meaningful visualization area each. Avoid excessive nested containers, decorative glows, and fake controls.

Research target
- End with a broad rounded graphite feature band. On desktop, set the research-complex title and summary on the left and a landscape image on the right. Use the supplied third-party architectural image with descriptive alt text and a stable background fallback; include a compact location/elevation caption over its lower edge.
- Mark host, coordinates, security metrics, latency, token counts, and service claims as illustrative concept data in nearby explanatory copy.

Responsive and behavior
- At 900px, preserve the headline hierarchy, let composer metadata wrap, and switch telemetry to two columns with the final card spanning both.
- At 620px, use one-column telemetry and research layout, 20px page gutters, smaller headline, wrapping model selector, and full-width synthesis button when necessary. Do not hide key copy or create horizontal scrolling.
- Use native buttons with visible focus, aria-pressed for model selection, an aria-live status for local synthesis feedback, descriptive image alt, and prefers-reduced-motion handling.
- No external scripts, stylesheets, font/icon services, APIs, analytics, prompt submission, or storage. Only the supplied target photo may load remotely.
```
:::

::: promptlang zh

<p class="pa-prompt-label">简版 · 一段话</p>

```text
设计一个多模型 AI 合成平台的深色产品首屏。以居中两行标题「Synthesizing ideas into reality at the speed of thought.」开场，标题强调词用纯青色；标题下放置包含 Claude、GPT、Gemini 切换、意图输入预览、延迟/Token/安全协议状态和一个紫蓝色主操作的合成控制台。随后展示微电网拓扑、Passkey 信任门、实时内核调度三列生产遥测，末尾用宽幅研究设施图片与说明收束。保留石墨黑、柔白、青色和克制紫蓝的技术产品语言，去掉 AuthLab 导航和比较页脚。交互仅为本地演示，不调用模型服务、不发送提示词；采用内联 SVG，保证键盘可达、响应式与无横向滚动。
```

<p class="pa-prompt-label">完整版 · 含布局、视觉和响应式规则</p>

```text
使用语义化 HTML、自包含 CSS、内联 SVG 和少量本地 JavaScript，构建一个多模型合成引擎的独立产品发布页。把参考截图和粘贴的 HTML 视为视觉与文案资料，不复制 AuthLab 对比展示壳、顶部产品选择栏、头像或比较页脚。

视觉方向
- 近黑石墨画布（#101216）、柔白正文、炭灰内容面、紫蓝主按钮、青色遥测与少量柔玫瑰信号。保持克制和可读；不用通用紫色光晕、渐变文字、外部字体或图标库。
- 内容在最大宽度约 1240px 的流式画布中居中，桌面边距约 24px。首屏内容垂直节奏清楚，下方模块沿用同一左右网格。
- 顶部小型等宽系统状态胶囊，随后为居中标题：「Synthesizing ideas into reality at the speed of thought.」桌面明确两行；仅将 reality 用纯青色强调。副标题为：「Harness simultaneous frontier intelligence models. Transform ambiguous prompts into production architecture, spatial mockups, and executable algorithms.」

合成控制台
- 一个最大宽度约 860px 的整体控制台位于介绍区下方。顶栏有三个互斥模型按钮：「Claude 3.7 Sonnet」「GPT-4.5 Ultra」「Gemini 2.5 Flash」，初始选中 Claude；右侧放低强调的「4096 CONTEXT」。
- 内容区显示「INTENT PAYLOAD」和研究设施的初始任务提示词。切换模型时，同步更新提示词和选中态。
- 底部展示延迟、Token 数和安全协议元数据，并提供唯一的紫蓝主操作「Synthesize Canvas」。本地演示可短暂显示「Compiling topology…」再显示「Synthesis complete」，必须明确这是界面演示，不得暗示真的调用了 AI。

生产遥测
- 标题「Telemetry & Production Dispatch」下方是三列等宽内容，卡片间距充足、顶部对齐。
- 01「Microgrid Bus Matrix」：简短描述、双波形拓扑内联 SVG（含两个节点）及「99.98% HARMONIC EFFICIENCY」。
- 02「Iris & Passkey Trust Gate」：简述 FIDO2/WebAuthn、密钥验证视觉和「100% ZERO-KNOWLEDGE」。
- 03「Kernel Dispatcher」：简述确定性运行时并展示小型语法着色 Rust 代码。技术标签和代码才使用等宽字体。
- 表面简洁，每张卡片只保留一个有意义的可视化区域；避免多层嵌套容器、装饰性光晕和伪造控件。

研究目标
- 页面底部是一条宽幅圆角石墨色展示带。桌面左侧为设施标题和介绍，右侧为横向图片。使用参考提供的第三方建筑图片，添加描述性 alt 和稳定的背景降级，并在图片底部叠加简短地点/海拔说明。
- 主机名、坐标、安全指标、延迟、Token 数和服务声明均为概念数据，在相邻文案中说明。

响应式与交互
- ≤900px 时保持标题层级，允许控制台元数据换行，遥测卡片改为两列，最后一张跨满整行。
- ≤620px 时遥测和研究展示改为单列，页面边距 20px，缩小标题，模型按钮可换行，必要时合成按钮占满宽度；不隐藏关键信息、不产生横向滚动。
- 使用原生按钮、清晰键盘焦点、模型选择 aria-pressed、本地合成状态 aria-live、描述性图片 alt 和 prefers-reduced-motion。
- 不加载外部脚本、样式表、字体/图标服务，不调用 API，不发送提示词，不使用分析或存储。只有参考目标建筑图片可以远程加载。
```
:::

## 设计取舍

- **先说产品价值，再给过程证据**：两行主张建立速度与能力的预期，交互控制台立即展示多模型输入，减少抽象 AI 文案的空泛感。
- **把系统能力做成有语义的遥测**：微电网、身份安全、内核调度各有独立图形，不堆砌同一种指标卡。
- **将真实感限制在概念边界内**：模型执行与所有性能数据均为静态演示，按钮只展示本地状态，不发送用户输入。
- **图片只用于落地场景**：研究设施照片作为案例展示，系统拓扑与代码使用可访问的本地 SVG/文本实现。

## 变体

- **开发者工具版**：将研究设施案例替换成可复制的部署命令，但只保留一个高优先级 CTA。
- **研究机构版**：加宽底部设施影像、缩短代码片段，并优先展示能源调度的可视化。
EOF
@'
