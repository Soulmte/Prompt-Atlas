/**
 * 扫描 docs/prompts 下的 Markdown，生成站点索引数据。
 * 产物：docs/.vitepress/data/prompts.json
 * 供首页卡片、分类筛选、搜索兜底与侧边栏共用。
 */
import fs from 'node:fs'
import path from 'node:path'
import process from 'node:process'
import matter from 'gray-matter'

const ROOT = process.cwd()
const DOCS_DIR = path.join(ROOT, 'docs')
const PROMPTS_DIR = path.join(DOCS_DIR, 'prompts')
const OUT_FILE = path.join(DOCS_DIR, '.vitepress', 'data', 'prompts.json')
const SEARCH_FILE = path.join(DOCS_DIR, 'public', 'search.json')

const FALLBACK = {
  icon: 'spark',
  accent: '#64748b',
  description: '',
  group: '其他'
}

/** 分区顺序：前端设计在前，其他在后。 */
const GROUP_ORDER = { Web: 1, App: 2, 设计方法: 3, 其他: 4 }

if (!fs.existsSync(PROMPTS_DIR)) {
  console.error(`[gen-data] 未找到内容目录：${PROMPTS_DIR}`)
  process.exit(1)
}

const toDateString = (value) => {
  if (!value) return ''
  const date = value instanceof Date ? value : new Date(value)
  if (Number.isNaN(date.getTime())) return String(value)
  return date.toISOString().slice(0, 10)
}

const normalizeList = (value) => {
  if (!value) return []
  if (Array.isArray(value)) return value.filter(Boolean).map(String)
  return [String(value)]
}

const normalizeVariables = (value) => {
  if (!Array.isArray(value)) return []
  return value
    .filter((item) => item && item.name)
    .map((item) => ({
      name: String(item.name),
      desc: item.desc ? String(item.desc) : '',
      example: item.example !== undefined ? String(item.example) : ''
    }))
}

const excerptOf = (content) =>
  content
    .replace(/^:::.*$/gm, '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#>*_`~|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 140)

/** 正文纯文本，供浏览器端兜底搜索使用（Pagefind 不可用时）。 */
const plainTextOf = (content) =>
  content
    .replace(/^:::.*$/gm, '')
    .replace(/```[\w-]*/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/^\s*[#>|-]+\s*/gm, ' ')
    .replace(/[*_~`]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 3000)

/** 目录名 → 分区名。web / app 是平级平台，method / other 放通用内容。 */
const GROUP_DIRS = {
  web: 'Web',
  app: 'App',
  method: '设计方法',
  other: '其他'
}

const groupDirs = fs
  .readdirSync(PROMPTS_DIR, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && GROUP_DIRS[entry.name])
  .map((entry) => entry.name)

const categories = []

for (const groupDir of groupDirs) {
  const groupPath = path.join(PROMPTS_DIR, groupDir)
  const categoryDirs = fs
    .readdirSync(groupPath, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith('.'))
    .map((entry) => entry.name)
    .sort()

  for (const categoryDir of categoryDirs) {
    const dir = path.join(groupPath, categoryDir)
    const indexPath = path.join(dir, 'index.md')
    if (!fs.existsSync(indexPath)) continue

    const meta = matter(fs.readFileSync(indexPath, 'utf8')).data

    categories.push({
      key: `${groupDir}-${categoryDir}`,
      slug: categoryDir,
      groupDir,
      dir,
      name: meta.title ? String(meta.title) : categoryDir,
      description: meta.description ? String(meta.description) : FALLBACK.description,
      icon: meta.icon ? String(meta.icon) : FALLBACK.icon,
      accent: meta.accent ? String(meta.accent) : FALLBACK.accent,
      group: meta.group ? String(meta.group) : GROUP_DIRS[groupDir],
      order: typeof meta.order === 'number' ? meta.order : 100,
      path: `/prompts/${groupDir}/${categoryDir}/index.html`
    })
  }
}

const categoryMap = new Map(categories.map((item) => [item.key, item]))

const prompts = []
const searchItems = []

for (const category of categories) {
  const dir = category.dir
  // 每个样例是一个子目录：index.md + 可选的 preview.html
  const slugs = fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith('.'))
    .map((entry) => entry.name)
    .sort()

  for (const slug of slugs) {
    const entryDir = path.join(dir, slug)
    const filePath = path.join(entryDir, 'index.md')
    if (!fs.existsSync(filePath)) continue

    // 预览 HTML 必须进 public 才能在构建产物里被 iframe 访问
    let previewUrl = ''
    const previewSrc = path.join(entryDir, 'preview.html')
    if (fs.existsSync(previewSrc)) {
      const targetDir = path.join(DOCS_DIR, 'public', 'previews', category.groupDir, category.slug)
      fs.mkdirSync(targetDir, { recursive: true })
      fs.copyFileSync(previewSrc, path.join(targetDir, `${slug}.html`))
      previewUrl = `/previews/${category.groupDir}/${category.slug}/${slug}.html`
    }

    const raw = fs.readFileSync(filePath, 'utf8')
    const { data, content } = matter(raw)
    const title = data.title ? String(data.title) : slug
    const previewMatch = /<PromptPreview[^>]*\ssrc="([^"]+)"/.exec(content)
    const entryPath = `/prompts/${category.groupDir}/${category.slug}/${slug}/index.html`

    prompts.push({
      title,
      description: data.description ? String(data.description) : excerptOf(content),
      category: category.key,
      categoryName: category.name,
      categoryIcon: category.icon,
      accent: category.accent,
      tags: normalizeList(data.tags),
      kind: normalizeList(data.kind),
      models: normalizeList(data.models),
      variables: normalizeVariables(data.variables),
      difficulty: data.difficulty ? String(data.difficulty) : '',
      stack: data.stack ? String(data.stack) : '',
      platform: data.platform === 'app' ? 'app' : 'web',
      preview: previewUrl || (previewMatch ? previewMatch[1] : ''),
      hasPreview: Boolean(previewUrl || previewMatch),
      featured: data.featured === true,
      updated: toDateString(data.updated),
      path: entryPath,
      file: path.relative(ROOT, filePath).replace(/\\/g, '/'),
      excerpt: excerptOf(content)
    })

    searchItems.push({
      title,
      path: entryPath,
      category: category.key,
      categoryName: category.name,
      tags: normalizeList(data.tags),
      excerpt: plainTextOf(content)
    })
  }
}

categories.sort((a, b) => {
  const ga = GROUP_ORDER[a.group] ?? 99
  const gb = GROUP_ORDER[b.group] ?? 99
  if (ga !== gb) return ga - gb
  return a.order - b.order || a.name.localeCompare(b.name, 'zh-Hans-CN')
})

for (const category of categories) {
  category.count = prompts.filter((item) => item.category === category.key).length
}

prompts.sort((a, b) => {
  // 有真实预览的排前面，纯文本（方法论）排后面
  if (a.hasPreview !== b.hasPreview) return a.hasPreview ? -1 : 1
  if (a.featured !== b.featured) return a.featured ? -1 : 1
  if (a.updated !== b.updated) return a.updated < b.updated ? 1 : -1
  return a.title.localeCompare(b.title, 'zh-Hans-CN')
})

const payload = {
  generatedAt: new Date().toISOString(),
  counts: {
    prompts: prompts.length,
    categories: categories.length,
    tags: new Set(prompts.flatMap((item) => item.tags)).size
  },
  groups: [...new Set(categories.map((item) => item.group))].sort(
    (a, b) => (GROUP_ORDER[a] ?? 99) - (GROUP_ORDER[b] ?? 99)
  ),
  categories: categories.map(({ dir, ...rest }) => rest),
  prompts
}

fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true })
fs.writeFileSync(OUT_FILE, `${JSON.stringify(payload, null, 2)}\n`, 'utf8')

fs.mkdirSync(path.dirname(SEARCH_FILE), { recursive: true })
fs.writeFileSync(
  SEARCH_FILE,
  `${JSON.stringify({ generatedAt: payload.generatedAt, items: searchItems })}\n`,
  'utf8'
)

console.log(
  `[gen-data] ${payload.counts.prompts} 条提示词 / ${payload.counts.categories} 个分类 / ${payload.counts.tags} 个标签 -> ${path.relative(ROOT, OUT_FILE)}`
)

// 分类目录里出现未知 key 时给出提示，避免数据文件遗漏
for (const item of prompts) {
  if (!categoryMap.has(item.category)) {
    console.warn(`[gen-data] 未知分类：${item.category}（${item.file}）`)
  }
}
