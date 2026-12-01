/**
 * 清理构建产物与生成文件。
 *
 * 只删除三类内容：
 *   1. VitePress 构建产物与缓存
 *   2. 由 scripts/gen-data.mjs 生成、已在 .gitignore 中忽略的文件
 *   3. 仓库根目录的运行日志
 *
 * 不会触碰 docs/prompts 下的内容源文件。
 * 用法：npm run clean          （执行）
 *       npm run clean -- --dry （只列出待删内容）
 */
import fs from 'node:fs'
import path from 'node:path'
import process from 'node:process'

const ROOT = process.cwd()
const dry = process.argv.includes('--dry')

const TARGETS = [
  'docs/.vitepress/dist',
  'docs/.vitepress/cache',
  'docs/public/previews',
  'docs/.vitepress/data/prompts.json',
  'docs/public/search.json'
]

const LOGS = fs
  .readdirSync(ROOT, { withFileTypes: true })
  .filter((entry) => entry.isFile() && entry.name.endsWith('.log'))
  .map((entry) => entry.name)

const sizeOf = (target) => {
  const full = path.join(ROOT, target)
  if (!fs.existsSync(full)) return 0
  const stat = fs.statSync(full)
  if (stat.isFile()) return stat.size
  return fs
    .readdirSync(full, { withFileTypes: true })
    .reduce((sum, entry) => sum + sizeOf(path.join(target, entry.name)), 0)
}

const kb = (bytes) => `${(bytes / 1024).toFixed(1)} KB`

let removed = 0
let freed = 0

for (const target of [...TARGETS, ...LOGS]) {
  const full = path.join(ROOT, target)
  if (!fs.existsSync(full)) continue

  const resolved = path.resolve(full)
  if (!resolved.startsWith(ROOT + path.sep)) {
    console.warn('skip (outside repo):', target)
    continue
  }

  const size = sizeOf(target)
  if (dry) {
    console.log(`would remove  ${kb(size).padStart(10)}  ${target}`)
  } else {
    fs.rmSync(resolved, { recursive: true, force: true })
    console.log(`removed       ${kb(size).padStart(10)}  ${target}`)
  }

  removed++
  freed += size
}

const summary = dry ? 'would remove' : 'removed'
console.log(`\nclean: ${summary} ${removed} item(s), ${kb(freed)}`)
if (!dry) console.log('提示：npm run dev / npm run build 会自动重新生成这些文件。')
