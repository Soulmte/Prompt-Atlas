# App Preview Shared Phone Simulator Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make every App preview use one shared phone simulator in listing thumbnails and detail pages, with consistent device chrome and responsive scaling while preserving each sample’s own screen design.

**Architecture:** Add `PhoneSimulator.vue` as the single owner of the App preview stage, 375 × 812 iframe viewport, phone shell, notch, clipping, and scale calculation. It accepts a presentation mode (`thumbnail` or `detail`); `PromptThumb.vue` and `PreviewFrame.vue` delegate their App/mobile branches to it, while desktop preview behavior remains unchanged. Only make local `preview.html` adjustments when visual QA identifies a concrete safe-area or content-placement defect.

**Tech Stack:** Vue 3 `<script setup>` with TypeScript, VitePress `withBase`, CSS in `components.css`, existing npm/VitePress build scripts. No new dependencies or test framework.

## Global Constraints

- All App previews, in listing thumbnails and detail pages, use the same shared simulator structure and styles.
- Shared simulator dimensions use a 375 × 812 design viewport; scale the entire iframe uniformly rather than allowing its content to reflow at the display width.
- Preserve each sample’s individualized visual design; do not apply a shared inner-page template.
- Web desktop previews, routes, search, and current preview toolbar behavior must not regress.
- Do not overwrite unrelated existing working-tree edits; inspect current diffs before editing already-modified files and preserve those changes.
- Do not introduce dependencies, external assets, or a real device runtime.

---

## File Map

- Create `docs/.vitepress/theme/phoneSimulatorLayout.mjs`: pure responsive scale calculation used by the component.
- Test: `scripts/phone-simulator-layout.test.mjs`: Node built-in tests for thumbnail/detail scale bounds.
- Create `docs/.vitepress/theme/components/PhoneSimulator.vue`: shared responsive simulator stage and phone device shell. Props: `src: string`, `title: string`, `mode: 'thumbnail' | 'detail'`.
- Modify `docs/.vitepress/theme/components/PromptThumb.vue`: delegate App thumbnails to `PhoneSimulator`; leave desktop iframe sizing and behavior intact.
- Modify `docs/.vitepress/theme/components/PreviewFrame.vue`: delegate `device="mobile"` to `PhoneSimulator`; preserve toolbar, caption, `withBase` URL for open-in-new-window, and desktop iframe path.
- Modify `docs/.vitepress/theme/components.css`: remove duplicate App device/notch CSS from thumbnail and detail implementations, add shared simulator mode/stage/device styles, and keep desktop preview styles untouched.
- Conditionally modify individual `docs/prompts/app/**/preview.html` only for specific visually verified spacing/safe-area defects; document every changed preview in the implementation summary.

## Task 1: Build the Shared Phone Simulator

**Files:**
- Create: `docs/.vitepress/theme/phoneSimulatorLayout.mjs`
- Create: `scripts/phone-simulator-layout.test.mjs`
- Create: `docs/.vitepress/theme/components/PhoneSimulator.vue`
- Modify: `docs/.vitepress/theme/components.css`

**Interfaces:**
- Consumes props `{ src: string; title: string; mode: 'thumbnail' | 'detail' }`.
- Produces a single component rendering a mode-specific stage and one shared phone shell. The iframe document viewport is always 375 × 812 CSS pixels. A `ResizeObserver` on the stage computes one uniform scale and updates a CSS custom property; iframe dimensions and scale must be owned here, not in consumers.

- [ ] **Step 1: Add the shared component with typed props and a measured scale.**

Create `PhoneSimulator.vue` with the following behavior (keep the DOM contract and class names consistent with the CSS in the next step): use `withBase(props.src)` for the iframe URL; use a `stage` ref, a scale ref initially `1`, and a `ResizeObserver` that disconnects on unmount. For `thumbnail`, the stage has a 1024:560 landscape viewport and the device width is 44% of stage width, so scale is `deviceWidth / 375`. For `detail`, choose the largest scale that fits both available stage width (maximum device outer width 300px) and the available stage height (maximum device outer height 650px), preserving the 375:812 screen ratio. Clamp scale above zero and recalculate on resize. Bind `--phone-scale` to the device and set `title`, `loading="lazy"`, `scrolling="no"`; thumbnails additionally use `tabindex="-1"` and `aria-hidden="true"`.

- [ ] **Step 2: Add mode-specific stage and shared device CSS.**

In `components.css`, add the shared stage, device and iframe styles. The shared shell must own the 375 × 812 screen viewport, a consistent dark border, rounded outer corners, notch, white screen background and overflow clipping. Both modes render the same shell markup; only stage dimensions, backdrop and alignment differ. Thumbnail mode clips the phone at the existing landscape card boundary; detail mode centers the complete device with vertical breathing room and shrinks without horizontal overflow. Remove no existing CSS yet unless it is now unused by the shared component.

- [ ] **Step 3: Run the scale helper tests.**

Run: `node --test scripts/phone-simulator-layout.test.mjs`
Expected: 4 tests pass, covering thumbnail scale, detail width/height caps, narrow widths, and invalid width input.

- [ ] **Step 4: Run the project build as the component compile check.**

Run: `npm run build`
Expected: exit code 0; VitePress emits the static site and Pagefind index. This catches Vue template, TypeScript, and CSS integration errors before consumer migration.

## Task 2: Route Both App Preview Surfaces Through the Shared Component

**Files:**
- Modify: `docs/.vitepress/theme/components/PromptThumb.vue`
- Modify: `docs/.vitepress/theme/components/PreviewFrame.vue`
- Modify: `docs/.vitepress/theme/components.css`

**Interfaces:**
- `PromptThumb` uses `<PhoneSimulator :src="src" :title="'App 预览'" mode="thumbnail" />` only when `platform === 'app'`.
- `PreviewFrame` uses `<PhoneSimulator :src="src" :title="label" mode="detail" />` only when `device === 'mobile'`.
- Desktop branches retain existing props and iframe behavior.

- [ ] **Step 1: Inspect and preserve pre-existing edits before changing consumer files.**

Run: `git diff -- docs/.vitepress/theme/components/PromptThumb.vue docs/.vitepress/theme/components/PreviewFrame.vue docs/.vitepress/theme/components.css`
Expected: review all existing modifications and retain their intent; do not reset or replace whole files.

- [ ] **Step 2: Replace the App-specific duplicate markup in `PromptThumb.vue`.**

Import `PhoneSimulator`. Keep the existing `platform` prop and desktop `ResizeObserver`/scale path. For `platform === 'app'`, render the shared component instead of the local `.pa-thumb__device`, `.pa-thumb__notch` and iframe, and do not run App-specific scale measurement in `PromptThumb` anymore.

- [ ] **Step 3: Replace the detail-page phone markup in `PreviewFrame.vue`.**

Import `PhoneSimulator`. Keep the toolbar, `withBase` URL used by “新窗口打开”, caption, and desktop `stageStyle`. For `device === 'mobile'`, render `PhoneSimulator` in `detail` mode instead of maintaining `.pa-phone` and `.pa-phone__notch` markup in this file.

- [ ] **Step 4: Remove superseded duplicate device CSS.**

Delete only CSS selectors that exclusively style the old `.pa-thumb__device`, `.pa-thumb__notch`, `.pa-phone`, `.pa-phone iframe` or `.pa-phone__notch` structures after confirming no remaining template references them. Keep `.pa-thumb--phone` behavior only if still needed by a consumer, and keep `.pa-preview--mobile` stage and toolbar behavior if the shared component relies on those wrappers.

- [ ] **Step 5: Build and inspect all generated App preview references.**

Run: `npm run build`
Expected: exit code 0. Then verify generated prompt pages include both listing and detail variants without Vue hydration/runtime errors.

## Task 3: Tune Sample Layouts and Verify Responsive Visuals

**Files:**
- Potentially modify: specific `docs/prompts/app/**/preview.html` files only when an identified defect warrants a small patch.
- Verify: one App thumbnail, at least one App detail page, and one Web detail page.

**Interfaces:**
- No changes to the shared component API.
- Keep preview URLs and prompt content unchanged.

- [ ] **Step 1: Run the site locally.**

Run: `npm run dev`
Expected: VitePress serves at `http://localhost:5173` after `npm run gen` completes.

- [ ] **Step 2: Inspect App thumbnail and detail rendering at desktop width.**

Use an App category/listing route and an App detail route (for example, the phone OTP login). Confirm identical shell geometry, notch location, screen clipping, and full-content scale; confirm the detail preview centers and the listing thumbnail clips consistently within its landscape card. Check status/content placement does not collide with the notch or safe-area edges.

- [ ] **Step 3: Inspect narrow viewport behavior.**

Resize to 375 CSS px wide. Confirm the detail simulator remains centered, scales proportionally, does not overflow horizontally, and keeps its full screen visible. Confirm the card thumbnail keeps its landscape aspect ratio and clipped-phone composition.

- [ ] **Step 4: Patch only concrete inner-preview defects.**

If inspection reveals a sample-specific defect, change only the affected `preview.html` padding, safe-area offset, or content placement. Do not normalize typography, background, color, or component styling across examples. Re-run the visual checks for every changed sample.

- [ ] **Step 5: Check Web regression and production build.**

Open a Web preview such as `/prompts/web/auth/split-signin/` and verify it remains a desktop iframe with existing toolbar behavior. Run: `npm run build`. Expected: exit code 0 and Pagefind completes.

## Self-Review Against the Design

- Shared simulator used by list thumbnails and detail pages: Tasks 1–2.
- Matching device ratio, shell, notch, clipping, screen alignment: Task 1 and Task 3 visual checks.
- Responsive detail sizing and thumbnail scaling: Task 1 and Task 3.
- Keep per-sample individuality and only patch verified small layout defects: Task 3.
- Preserve Web preview, open-in-new-window link, and production build: Tasks 2–3.
- No new dependencies or external resources: Global Constraints.
