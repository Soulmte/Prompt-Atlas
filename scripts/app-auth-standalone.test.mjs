import assert from 'node:assert/strict'
import { readFile, readdir } from 'node:fs/promises'
import path from 'node:path'
import test from 'node:test'

const authDir = new URL('../docs/prompts/app/auth/', import.meta.url)
const entries = await readdir(authDir, { withFileTypes: true })
const previews = []
for (const entry of entries.filter((item) => item.isDirectory())) {
  const file = new URL(`${entry.name}/preview.html`, authDir)
  try {
    previews.push([path.join('app/auth', entry.name, 'preview.html'), await readFile(file, 'utf8')])
  } catch {}
}

for (const [name, html] of previews) {
  test(`${name} opts into the shared standalone simulator`, () => {
    assert.match(html, /<script\s+src="\.\.\/\.\.\/\.\.\/app-preview-simulator\.js"/)
  })
}

test('shared standalone simulator has no physical black bezel and scales to available window space', async () => {
  const js = await readFile(new URL('../docs/public/app-preview-simulator.js', import.meta.url), 'utf8')
  const css = await readFile(new URL('../docs/public/app-preview-simulator.css', import.meta.url), 'utf8')
  assert.match(js, /innerWidth/)
  assert.match(js, /innerHeight/)
  assert.match(css, /border:\s*0\s*!important/)
  assert.match(css, /scale\(var\(--pa-standalone-scale\)\)/)
})

for (const [name, html] of previews) {
  test(`${name} has no duplicated inline standalone shell`, () => {
    assert.doesNotMatch(html, /html\.standalone/)
    assert.doesNotMatch(html, /--sim-scale/)
  })
}
