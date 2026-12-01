import assert from 'node:assert/strict'
import { readFile, readdir } from 'node:fs/promises'
import path from 'node:path'
import test from 'node:test'

/**
 * 提示词容器里一旦少了空行，Markdown 会把 ```text 当成普通文字渲染出来。
 * 这里直接检查构建产物，确保每个提示词页面都真的渲染成了代码块。
 */
const distRoot = new URL('../docs/.vitepress/dist/prompts/', import.meta.url)

const walk = async (dir) => {
  const entries = await readdir(dir, { withFileTypes: true })
  const files = []
  for (const entry of entries) {
    const target = new URL(`${entry.name}${entry.isDirectory() ? '/' : ''}`, dir)
    if (entry.isDirectory()) files.push(...(await walk(target)))
    else files.push(target)
  }
  return files
}

const pages = (await walk(distRoot)).filter((file) => file.pathname.endsWith('/index.html'))

test('every prompt page renders its code fences instead of leaking literal backticks', async () => {
  const broken = []

  for (const page of pages) {
    const html = await readFile(page, 'utf8')
    if (!html.includes('pa-prompt-label')) continue

    const literals = html.split('```').length - 1
    const preBlocks = html.split('<pre').length - 1
    if (literals > 0 || preBlocks < 2) {
      broken.push(`${path.basename(path.dirname(page.pathname))}: fences=${literals} pre=${preBlocks}`)
    }
  }

  assert.deepEqual(broken, [], `prompt pages with unrendered fences: ${broken.join(', ')}`)
})

test('every prompt page labels both language variants', async () => {
  for (const page of pages) {
    const html = await readFile(page, 'utf8')
    if (!html.includes('pa-prompt-label')) continue
    assert.equal(
      (html.match(/class="pa-prompt-label"/g) ?? []).length >= 2,
      true,
      `expected at least two prompt labels in ${page.pathname}`
    )
  }
})
