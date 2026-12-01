import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const preview = await readFile(new URL('../docs/prompts/app/auth/account-privacy/preview.html', import.meta.url), 'utf8')
const style = preview.match(/<style>([\s\S]*?)<\/style>/)?.[1] ?? ''

test('account privacy content column and primary form blocks are centered within the 375px screen', () => {
  const contentRules = [...style.matchAll(/\.content\s*\{([^}]+)\}/g)]
  const flowRules = [...style.matchAll(/\.flow\s*\{([^}]+)\}/g)]
  const content = contentRules.at(-1)?.[1] ?? ''
  const flow = flowRules.at(-1)?.[1] ?? ''
  const centeredBlocks = style.match(/\.biometric\s*,\s*\.fields\s*,\s*\.submit\s*,\s*\.links\s*\{([^}]+)\}/)?.[1] ?? ''

  assert.match(content, /max-width:\s*375px/)
  assert.match(content, /margin-inline:\s*auto/)
  assert.match(flow, /align-items:\s*center/)
  assert.match(centeredBlocks, /width:\s*100%/)
})
