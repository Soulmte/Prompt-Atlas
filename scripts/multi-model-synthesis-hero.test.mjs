import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const slug = 'multi-model-synthesis'
const root = new URL(`../docs/prompts/web/hero/${slug}/`, import.meta.url)

test('multi-model synthesis hero is a localized Web Hero sidebar item', async () => {
  const markdown = await readFile(new URL('index.md', root), 'utf8')
  assert.ok(markdown.split(/\r?\n/).includes('title: 多模型合成引擎 · AI 产品首屏'))
  assert.ok(markdown.split(/\r?\n/).includes('category: web-hero'))
  assert.ok(markdown.includes(`<PromptPreview src="/previews/web/hero/${slug}.html"`))
  assert.match(markdown, /::: promptlang en[\s\S]*::: promptlang zh/)
})

test('synthesis preview keeps the reference product story without its gallery shell', async () => {
  const preview = await readFile(new URL('preview.html', root), 'utf8')
  for (const text of ['Synthesizing ideas into', 'speed of thought.', 'Claude 3.7 Sonnet', 'GPT-4.5 Ultra', 'Gemini 2.5 Flash', 'Microgrid Bus Matrix', 'Iris &amp; Passkey Trust Gate', 'Kernel Dispatcher', 'High-Altitude Biosphere Research Complex']) {
    assert.ok(preview.includes(text), `missing synthesis hero content: ${text}`)
  }
  assert.match(preview, /<button[^>]+data-model="claude"/)
  assert.match(preview, /id="synthesize"/)
  assert.match(preview, /aria-live="polite"/)
  assert.match(preview, /https:\/\/lh3\.googleusercontent\.com\/aida-public\//)
  assert.doesNotMatch(preview, /AuthLab|DESIGN SUITE|EXPERIENCES ACTIVE|AUTHENTICATION PARADIGM COMPARISON ENGINE/i)
  assert.doesNotMatch(preview, /<script[^>]+\bsrc\s*=|<link[^>]+\bhref\s*=|fetch\s*\(|XMLHttpRequest/i)
  assert.match(preview, /@media\s*\(max-width:\s*\d+px\)/)
})

