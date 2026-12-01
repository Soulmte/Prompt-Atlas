import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const css = await readFile(new URL('../docs/.vitepress/theme/components.css', import.meta.url), 'utf8')
const page = await readFile(new URL('../docs/.vitepress/dist/prompts/app/auth/account-verification/index.html', import.meta.url), 'utf8')

test('prompt detail layout centers the preview in the full area beside the left sidebar', () => {
  assert.match(css, /@media\s*\(min-width:\s*1280px\)[\s\S]*?\.VPDoc:has\(\.pa-preview\)\s+\.container\s*\{[^}]*display:\s*block/s)
  assert.match(css, /\.VPDoc:has\(\.pa-preview\)\s+\.content-container\s*\{[^}]*margin-inline:\s*auto/s)
})

test('account auth sidebar contains all six prompt links', () => {
  const sidebar = page.slice(page.indexOf('<aside class="VPSidebar"'), page.indexOf('</aside>', page.indexOf('<aside class="VPSidebar"')))
  const links = [
    '/prompts/app/auth/phone-otp/index.html',
    '/prompts/app/auth/method-picker/index.html',
    '/prompts/app/auth/account-privacy/index.html',
    '/prompts/app/auth/identifier-first/index.html',
    '/prompts/app/auth/account-verification/index.html',
    '/prompts/app/auth/social-login/index.html'
  ]
  for (const link of links) assert.ok(sidebar.includes(`href="${link}"`), `sidebar is missing ${link}`)
})
