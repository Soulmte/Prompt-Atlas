import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const examples = [
  ['apple-ios-signin', 'Apple iOS 原生 · Apple ID 登录'],
  ['google-material-signin', 'Google Material You · Google 账号登录'],
  ['airbnb-split-signin', 'Airbnb 分屏 · 手机号登录'],
  ['notion-arc-workspace', 'Notion / Arc 工作区 · 极简登录']
]

for (const [slug, title] of examples) {
  test(`${slug} includes localized prompt and standalone preview`, async () => {
    const root = new URL(`../docs/prompts/web/auth/${slug}/`, import.meta.url)
    const markdown = await readFile(new URL('index.md', root), 'utf8')
    const preview = await readFile(new URL('preview.html', root), 'utf8')
    const lines = markdown.split(/\r?\n/)
    assert.ok(lines.includes(`title: ${title}`))
    assert.ok(lines.includes('category: web-auth'))
    assert.ok(markdown.includes(`src="/previews/web/auth/${slug}.html"`))
    assert.match(markdown, /::: promptlang en[\s\S]*::: promptlang zh/)
    assert.match(markdown, /```text[\s\S]*```/)
    assert.match(preview, /<!doctype html>/i)
    assert.match(preview, /<meta name="viewport"/i)
    assert.doesNotMatch(preview, /Auth Lab|DESIGN SUITE|EXPERIENCES ACTIVE|AUTHENTICATION PARADIGM COMPARISON ENGINE/i)
    // 默认禁止一切外部资源；airbnb-split-signin 的主视觉是一张远程照片，
    // 只对该样例放行一条 Google 托管图片地址，其余外链仍然禁止。
    const withoutAllowedPhoto =
      slug === 'airbnb-split-signin'
        ? preview.replace(/<img[^>]+src="https:\/\/lh3\.googleusercontent\.com\/[^"]*"/g, '<img src="local">')
        : preview
    assert.doesNotMatch(
      withoutAllowedPhoto,
      /<script[^>]+src\s*=|<link[^>]+href\s*=|fetch\s*\(|XMLHttpRequest|https?:\/\//i
    )
  })
}

test('airbnb-split-signin uses a photographic hero with object-fit cover and a fallback', async () => {
  const preview = await readFile(
    new URL('../docs/prompts/web/auth/airbnb-split-signin/preview.html', import.meta.url),
    'utf8'
  )
  assert.match(preview, /<img class="scene-photo"/)
  assert.match(preview, /\.scene-photo\{[^}]*object-fit:cover/)
  assert.match(preview, /onerror="this\.remove\(\)"/)
  assert.doesNotMatch(preview, /<svg class="scene"/)
})
