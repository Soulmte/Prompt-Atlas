import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
const preview = await readFile(new URL('../docs/prompts/web/hero/pacific-edge-sanctuary/preview.html', import.meta.url), 'utf8')
test('Pacific Edge hero matches the reference text wrapping and full-bleed layout', () => {
  assert.match(preview, /\.hero-copy\s*\{[^}]*width:\s*100%/)
  assert.match(preview, /\.hero h1\s*\{[^}]*max-width:\s*740px/)
  assert.match(preview, /\.section\s*\{[^}]*max-width:\s*none/)
  assert.match(preview, /\.section\s*\{[^}]*padding:\s*58px\s+clamp\(18px/)
})
test('Pacific Edge hero uses a direct photo URL while preserving reference story imagery', () => {
  assert.match(preview, /class=\"hero-image\" src=\"https:\/\/images\.unsplash\.com\/photo-/)
  assert.match(preview, /\.hero-image\.image-fallback\{display:none\}/)
  assert.equal((preview.match(/lh3\.googleusercontent\.com/g) ?? []).length, 2)
})

