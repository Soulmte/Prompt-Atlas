import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const css = await readFile(new URL('../docs/.vitepress/theme/components.css', import.meta.url), 'utf8')

test('shared phone iframe starts at the screen padding edge inside the device bezel', () => {
  const iframeRule = css.match(/\.pa-phone-simulator__device iframe\s*\{([^}]+)\}/)?.[1]
  assert.ok(iframeRule, 'shared phone iframe rule must exist')
  assert.match(iframeRule, /top:\s*0;/)
  assert.match(iframeRule, /left:\s*0;/)
  assert.doesNotMatch(iframeRule, /phone-bezel/)
})
