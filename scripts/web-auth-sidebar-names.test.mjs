import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const titles = new Map([
  ['card-split', '分区卡片 · 双栏登录'],
  ['centered-signup', '居中注册卡片 · 双 OAuth'],
  ['flip-auth', '交替面板 · 登录注册切换'],
  ['glass', '暗色玻璃 · 登录卡片'],
  ['minimal', '极简留白 · 无卡登录'],
  ['otp-signin', '邮箱验证码 · 六位 OTP 登录'],
  ['split-signin', '品牌分屏 · 邮箱登录'],
  ['sso-signin', '企业域名识别 · SSO 登录'],
  ['stepped', '渐进式流程 · 两步登录'],
  ['apple-ios-signin', 'Apple iOS 原生 · Apple ID 登录'],
  ['google-material-signin', 'Google Material You · Google 账号登录'],
  ['airbnb-split-signin', 'Airbnb 分屏 · 手机号登录'],
  ['notion-arc-workspace', 'Notion / Arc 工作区 · 极简登录']
])

for (const [slug, title] of titles) {
  test(`web auth sidebar label for ${slug} is style-specific`, async () => {
    const markdown = await readFile(new URL(`../docs/prompts/web/auth/${slug}/index.md`, import.meta.url), 'utf8')
    assert.ok(markdown.split(/\r?\n/).includes(`title: ${title}`))
    assert.ok(markdown.split(/\r?\n/).includes(`# ${title}`))
  })
}
