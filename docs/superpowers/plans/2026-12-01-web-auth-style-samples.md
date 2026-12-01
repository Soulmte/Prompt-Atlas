# Web Authentication Style Samples Implementation Plan

> **For agentic workers:** Execute inline in this session as explicitly requested. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add four standalone Web login examples matching the approved Apple iOS, Google Material You, Airbnb split, and Notion / Arc workspace directions.

**Architecture:** Follow the existing content-first pattern: each example consists of one frontmatter-driven Markdown detail page and one self-contained `preview.html`. The existing generator handles indexing, preview copying, category counts, search, and sidebar entries. No app-wide component or dependency changes are required.

**Tech Stack:** VitePress Markdown, inline HTML/CSS/JavaScript, Node built-in test runner, existing `scripts/gen-data.mjs` and `npm run build`.

## Global Constraints

- Add exactly four entries under `docs/prompts/web/auth/`; keep existing nine Web auth examples unchanged.
- Use titles `Apple iOS 鍘熺敓 路 Apple ID 鐧诲綍`, `Google Material You 路 Google 璐﹀彿鐧诲綍`, `Airbnb 鍒嗗睆 路 鎵嬫満鍙风櫥褰昤, and `Notion / Arc 宸ヤ綔鍖?路 鏋佺畝鐧诲綍`.
- Each preview is self-contained and makes no external network requests.
- Preview interactions remain local; never collect, persist, or transmit credentials.
- Every Markdown page contains English and Chinese concise and detailed prompts aligned with preview dimensions and states.
- Remove the reference gallery shell from the new previews: no Auth Lab top menu, experience switcher, active-experiences pill, or comparison-engine footer.
- Do not alter unrelated dirty files.

---

## File Map

- Create `docs/prompts/web/auth/apple-ios-signin/index.md` and `preview.html`.
- Create `docs/prompts/web/auth/google-material-signin/index.md` and `preview.html`.
- Create `docs/prompts/web/auth/airbnb-split-signin/index.md` and `preview.html`.
- Create `docs/prompts/web/auth/notion-arc-workspace/index.md` and `preview.html`.
- Create `scripts/web-auth-style-samples.test.mjs` to assert route metadata, prompt languages, local-only assets, and no gallery shell.
- Do not manually edit generated `docs/public/previews/`, `docs/.vitepress/data/prompts.json`, or `docs/public/search.json`; `npm run gen` / build creates them.

## Task 1: Add Regression Coverage

- [x] Write tests that require the 4 named directories, both files per entry, exact frontmatter title/category/platform, localized prompt blocks, and independent-preview URLs.
- [x] Assert previews contain no external `src`/`href` assets, no fetch/XHR, and none of the removed Auth Lab/gallery shell labels.
- [x] Run `node --test scripts/web-auth-style-samples.test.mjs` and confirm it fails because the four entries are not yet present.

## Task 2: Implement Four Standalone Previews

- [x] Build the Apple iOS page as a dark, centered Apple ID/Passkey flow with remember, recovery, privacy, focus, and local feedback states. Keep only login-related supporting links; omit gallery chrome.
- [x] Build Google Material You as an asymmetric but balanced desktop sign-in composition: identity/safety panel plus credential/passkey panel; collapse to one column on narrow viewports; keep language/legal controls relevant to the login page only.
- [x] Build Airbnb as a split stay-story and phone-login page. Use inline SVG for a warm architectural stay scene; include fictional listing/host/price data, phone/email switch, SMS disclosure, social options, responsive single-column behavior, and local feedback only.
- [x] Build Notion / Arc as a sparse graphite workspace entry: centered mark and heading, Google/Apple choices, email action, expandable SSO, passkey panel, footer links, no gallery chrome.
- [x] Ensure every preview uses 100% viewport width, meaningful responsive rules, visible focus, reduced-motion support, accessible labels, and self-contained SVG icons.
- [x] Write bilingual Markdown for each style. State target viewport dimensions and primary states/spacing; keep instructions specific enough to reproduce the preview.
- [x] Run the targeted test and confirm it passes.

## Task 3: Validate Build and Generated Index

- [x] Run `npm run build`; expected exit code 0 and Pagefind completion.
- [x] Inspect generated detail pages and `docs/.vitepress/data/prompts.json`; confirm exactly four additional Web auth prompts and correct preview URLs.
- [x] Run targeted tests and `git diff --check`.
- [x] Review `git status --short`; confirm unrelated App/style changes are still present and unmodified by this task.

