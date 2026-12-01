import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import vm from 'node:vm'

const html = await readFile(new URL('../docs/prompts/app/auth/account-verification/preview.html', import.meta.url), 'utf8')

test('account verification preview has a well-formed document shell', () => {
  assert.match(html, /<head>[\s\S]*<title>[^<]+<\/title>[\s\S]*<style>[\s\S]*<\/style>[\s\S]*<\/head>/)
  assert.equal((html.match(/<body>/g) ?? []).length, 1)
  assert.equal((html.match(/<\/body>/g) ?? []).length, 1)
  assert.equal((html.match(/<\/html>/g) ?? []).length, 1)
  assert.doesNotMatch(html, /<\/title>\s*preview<\/title>|<\/h1>\s*<\/h1>|<span[^>]*>\s*<\/span>a href=/)
})

test('account verification preview includes every reference-flow section and valid interactions', () => {
  for (const section of ['account-card', 'mode', 'form-card', 'phone-field', 'code-row', 'password-field', 'terms', 'actions', 'security']) {
    assert.ok(html.includes(`class="${section}"`), `missing ${section} section`)
  }
  // 手机号与验证码共用一张表单卡，且历史遗留的重复安全页脚已移除
  assert.ok(html.indexOf('class="form-card"') > html.indexOf('class="mode"'), 'form card should follow the mode switch')
  assert.equal((html.match(/账号信息仅用于登录验证/g) ?? []).length, 1, 'security claim should appear once')
  assert.doesNotMatch(html, /class="footnote"/, 'duplicate security footnote should be removed')
  const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)]
    .map((match) => match[1])
    .filter((script) => script.trim())
  assert.ok(scripts.length > 0, 'preview interactions should be implemented inline')
  for (const [index, script] of scripts.entries()) assert.doesNotThrow(() => new vm.Script(script), `inline script ${index + 1} must parse`)
  assert.match(html, /example\.test/)
  assert.doesNotMatch(html, /google\.com|Google logo|Google 账号/i)
})


test('account identity mark, title, and supporting copy share one horizontal header row', () => {
  const identityRow = html.match(/<div class="identity-row">([\s\S]*?)<\/div>\s*<button class="account-card"/)
  assert.ok(identityRow, 'identity header should be a single row before the account card')
  assert.match(identityRow[1], /class="provider-mark"[\s\S]*<h1>登录你的账号<\/h1>[\s\S]*class="intro"/)
  assert.match(html, /\.identity-row\s*\{[^}]*display:\s*flex/s)
})
