import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const slug = 'pacific-edge-sanctuary'
const title = 'Pacific Edge Sanctuary · Luxury Retreat Hero'
const root = new URL(`../docs/prompts/web/hero/${slug}/`, import.meta.url)

test('Pacific Edge Sanctuary is added as a localized Web Hero sidebar item', async () => {
  const markdown = await readFile(new URL('index.md', root), 'utf8')
  assert.ok(markdown.split(/\r?\n/).includes(`title: ${title}`))
  assert.ok(markdown.split(/\r?\n/).includes('category: web-hero'))
  assert.ok(markdown.includes(`<PromptPreview src="/previews/web/hero/${slug}.html"`))
  assert.match(markdown, /::: promptlang en[\s\S]*::: promptlang zh/)
  assert.match(markdown, /Haida Gwaii|海达瓜伊/)
})

test('retreat hero uses third-party stay images and has a local reservation demo', async () => {
  const preview = await readFile(new URL('preview.html', root), 'utf8')
  for (const term of ['Sanctuaries of', 'Stillness', 'Reserve Journey', 'Haida Gwaii', 'Temporal Season', 'Cantilevered Ocean Deck', 'Wild Harvest', 'Basalt Mineral Pools', 'Chartered Fjords', 'Radical Seclusion']) {
    assert.ok(preview.includes(term), `missing resort experience content: ${term}`)
  }
  assert.equal((preview.match(/<img\b/g) ?? []).length, 3)
  assert.match(preview, /images\.unsplash\.com\/photo-/)
  assert.match(preview, /data:image\/svg\+xml|image-fallback/)
  assert.doesNotMatch(preview, /AuthLab|DESIGN SUITE|EXPERIENCES ACTIVE|AUTHENTICATION PARADIGM COMPARISON ENGINE/i)
  assert.doesNotMatch(preview, /fetch\s*\(|XMLHttpRequest|<script[^>]+\bsrc\s*=|<link[^>]+\bhref\s*=/i)
  assert.match(preview, /@media\s*\(max-width:\s*\d+px\)/)
})

