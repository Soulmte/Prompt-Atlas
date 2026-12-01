import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const slug = 'spatial-computing-launch'
const title = '空间计算发布 · 沉浸式 Hero'
const root = new URL(`../docs/prompts/web/hero/${slug}/`, import.meta.url)

test('spatial-computing launch hero is a first-class Hero item and sidebar source', async () => {
  const markdown = await readFile(new URL('index.md', root), 'utf8')
  assert.ok(markdown.split(/\r?\n/).includes(`title: ${title}`))
  assert.ok(markdown.split(/\r?\n/).includes('category: web-hero'))
  assert.ok(markdown.includes(`<PromptPreview src="/previews/web/hero/${slug}.html"`))
  assert.match(markdown, /::: promptlang en[\s\S]*::: promptlang zh/)
  assert.match(markdown, /## why this works|## 设计取舍/i)
  assert.match(markdown, /third-party headset product image|第三方头显产品图/i)
})

test('hero preview retains the supplied external device image but removes the comparison shell', async () => {
  const preview = await readFile(new URL('preview.html', root), 'utf8')
  for (const text of ['Beyond the screen.', 'Pure reality.', 'Experience Vision Studio', 'Watch the Film', 'Natural Navigation']) {
    assert.ok(preview.includes(text), `missing launch hero content: ${text}`)
  }
  assert.match(preview, /<img[^>]+class="headset"[^>]+src="https:\/\/lh3\.googleusercontent\.com\//i)
  assert.doesNotMatch(preview, /AuthLab|DESIGN SUITE|EXPERIENCES ACTIVE|AUTHENTICATION PARADIGM COMPARISON ENGINE/i)
  assert.doesNotMatch(preview, /<script[^>]+\bsrc\s*=|<link[^>]+\bhref\s*=|fetch\s*\(|XMLHttpRequest/i)
  assert.match(preview, /@media\s*\(max-width:\s*\d+px\)/)
})
