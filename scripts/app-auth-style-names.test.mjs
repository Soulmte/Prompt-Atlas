import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const expected = new Map([
  ['phone-otp', '极简单色 · 手机验证码登录'],
  ['method-picker', '画报叙事 · 登录方式选择'],
  ['account-privacy', 'iOS 原生 · 设备账号安全'],
  ['identifier-first', '上下分屏 · 浮动抽屉式登录'],
  ['account-verification', '蓝紫安全 · 账号验证登录'],
  ['social-login', '品牌优先 · 第三方登录']
])

for (const [slug, title] of expected) {
  test(`${slug} uses its approved style-and-purpose name`, async () => {
    const markdown = await readFile(new URL(`../docs/prompts/app/auth/${slug}/index.md`, import.meta.url), 'utf8')
    const lines = markdown.split(/\r?\n/)
    assert.ok(lines.includes(`title: ${title}`), 'frontmatter title should use the style name')
    assert.ok(lines.includes(`# ${title}`), 'page heading should match the style name')
  })
}
