import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const slug = 'linear-precision-infrastructure'
const title = 'Linear Precision · 高性能基础设施 Hero'
const root = new URL(`../docs/prompts/web/hero/${slug}/`, import.meta.url)

test('Linear Precision hero is added to Web Hero and supplies localized prompts', async () => {
  const markdown = await readFile(new URL('index.md', root), 'utf8')
  assert.ok(markdown.split(/\r?\n/).includes(`title: ${title}`))
  assert.ok(markdown.split(/\r?\n/).includes('category: web-hero'))
  assert.ok(markdown.includes(`<PromptPreview src="/previews/web/hero/${slug}.html"`))
  assert.match(markdown, /::: promptlang en[\s\S]*::: promptlang zh/)
  assert.match(markdown, /npm i @linear\/precision-core/)
})

test('Linear Precision preview contains the terminal launch narrative and local copy behavior', async () => {
  const preview = await readFile(new URL('preview.html', root), 'utf8')
  for (const text of ['Engineered for', 'absolute precision.', 'Start Building Free', 'npm i @linear/precision-core', 'precision-edge-daemon', 'WEBAUTHN V3 ACTIVE', '99.999%', '14ms', '4.2M+', '0 CVEs', 'CHRONO_LABS', 'SYSTEMA.IO', 'VECTOR_EDGE']) {
    assert.ok(preview.includes(text), `missing Linear launch content: ${text}`)
  }
  assert.match(preview, /id="copy-command"/)
  assert.match(preview, /navigator\.clipboard/)
  assert.doesNotMatch(preview, /AUTHENTICATION PARADIGM COMPARISON ENGINE|EXPERIENCES ACTIVE|AuthLab|DESIGN SUITE/i)
  assert.doesNotMatch(preview, /https?:\/\/|<script[^>]+\bsrc\s*=|<link[^>]+\bhref\s*=|XMLHttpRequest/i)
  assert.match(preview, /@media\s*\(max-width:\s*\d+px\)/)
})
