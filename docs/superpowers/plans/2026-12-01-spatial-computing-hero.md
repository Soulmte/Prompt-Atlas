# Spatial Computing Hero Implementation Plan

> **For agentic workers:** Execute inline in this session as requested. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a second Web Hero sample based on the provided spatial-computing launch reference and have its descriptive name appear in the Hero sidebar.

**Architecture:** Add one standard Markdown entry plus one self-contained preview HTML in `docs/prompts/web/hero/spatial-computing-launch/`. Existing `gen-data.mjs` derives sidebar entries from the item frontmatter title, so no sidebar-specific code change is needed. Use inline SVG for the headset visual and local demo interactions.

**Tech Stack:** VitePress Markdown, inline SVG, CSS, JavaScript, Node built-in test runner, existing generator/build.

## Global Constraints

- Preserve existing Hero category and `product-hero` item.
- New sidebar/item title: `空间计算发布 · 沉浸式 Hero`.
- Keep Hero content only; remove AuthLab showcase navigation/status/footer shell.
- Do not reuse remote assets or load remote scripts/fonts; no network requests.
- Keep CTA actions local, accessible, and responsive.
- Do not alter unrelated dirty files.

---

## File Map

- Create `docs/prompts/web/hero/spatial-computing-launch/index.md` with metadata, preview embed, and EN/ZH short/full prompts.
- Create `docs/prompts/web/hero/spatial-computing-launch/preview.html` with the complete hero, inline headset artwork, metrics, responsive CSS, and local CTA feedback.
- Create `scripts/spatial-computing-hero.test.mjs` covering metadata, shell removal, inline visual, prompts, and no external dependencies.
- Generated files are handled only by `npm run gen` / `npm run build`.

## Task 1: Regression Test

- [ ] Confirm missing content currently fails: `node --test scripts/spatial-computing-hero.test.mjs`.
- [ ] Test exact frontmatter title/category and the independently embedded `/previews/web/hero/spatial-computing-launch.html` URL.
- [ ] Test all screenshot-derived hero content, inline device SVG, metrics, and responsive breakpoint.
- [ ] Test the old showcase shell labels and remote asset/network APIs are absent.

## Task 2: Implement the Hero Sample

- [ ] Build the dark spatial-product hero with system-state eyebrow, two-line heading, concise description, primary/secondary CTA, original inline SVG headset stage, sparse side callouts, telemetry footer, three capability metrics, and natural-navigation strip.
- [ ] Remove AuthLab showcase header, style tabs, active experience badge, profile control, and comparison footer.
- [ ] Make main action scroll to product capability details and secondary action announce a local film-preview state.
- [ ] Add keyboard focus, accessible labels/live region, reduced motion, and mobile composition that stacks labels and metrics without overflow.
- [ ] Write EN/ZH concise and detailed prompts that describe real dimensions, hierarchy, values, responsive rules, and prohibited gallery chrome.
- [ ] Run `node --test scripts/spatial-computing-hero.test.mjs`.

## Task 3: Build and Sidebar Verification

- [ ] Run `npm run build`.
- [ ] Confirm the Hero category index has two entries and the new title/link is in generated sidebar data.
- [ ] Confirm preview copied to `docs/public/previews/web/hero/spatial-computing-launch.html` and detail page exists in `docs/.vitepress/dist`.
- [ ] Run all `scripts/*.test.mjs` and `git diff --check`.
