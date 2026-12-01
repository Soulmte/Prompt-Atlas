import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const startScript = await readFile(new URL('../start-dev.cmd', import.meta.url), 'utf8')

test('the Windows dev launcher regenerates prompt data before starting VitePress', () => {
  const generate = startScript.indexOf('npm run gen')
  const server = startScript.indexOf('vitepress dev docs')
  assert.ok(generate >= 0, 'dev launcher should run the prompt data generator')
  assert.ok(server > generate, 'prompt data must be generated before VitePress loads sidebar config')
})
