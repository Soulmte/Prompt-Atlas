import { withBase } from 'vitepress'

export type SearchHit = {
  title: string
  path: string
  category: string
  categoryName: string
  tags: string[]
  excerpt: string
}

export type SearchResult = {
  title: string
  url: string
  category: string
  categoryName: string
  excerpt: string
  engine: 'pagefind' | 'index'
}

type PagefindModule = {
  options: (opts: Record<string, unknown>) => Promise<void>
  search: (query: string) => Promise<{
    results: Array<{ data: () => Promise<any> }>
  }>
}

let pagefindModule: PagefindModule | null = null
let pagefindLoading: Promise<PagefindModule | null> | null = null
let indexCache: SearchHit[] | null = null
let indexLoading: Promise<SearchHit[]> | null = null

const basePrefix = (base: string) => (base.endsWith('/') ? base : `${base}/`)

async function loadPagefind(): Promise<PagefindModule | null> {
  if (pagefindLoading) return pagefindLoading

  pagefindLoading = (async () => {
    if (typeof window === 'undefined') return null
    try {
      const base = basePrefix(withBase('/'))
      const mod = (await import(/* @vite-ignore */ `${base}pagefind/pagefind.js`)) as PagefindModule
      await mod.options({ baseUrl: base })
      pagefindModule = mod
      return mod
    } catch {
      return null
    }
  })()

  return pagefindLoading
}

async function loadIndex(): Promise<SearchHit[]> {
  if (indexCache) return indexCache
  if (indexLoading) return indexLoading

  indexLoading = (async () => {
    try {
      const response = await fetch(`${basePrefix(withBase('/'))}search.json`)
      if (!response.ok) return []
      const payload = (await response.json()) as { items?: SearchHit[] }
      indexCache = payload.items ?? []
      return indexCache
    } catch {
      return []
    }
  })()

  return indexLoading
}

const termsOf = (query: string) =>
  query
    .toLowerCase()
    .split(/[\s,，、;；/|]+/)
    .map((term) => term.trim())
    .filter(Boolean)

const scoreHit = (hit: SearchHit, terms: string[]) => {
  const title = hit.title.toLowerCase()
  const tags = hit.tags.join(' ').toLowerCase()
  const body = `${hit.excerpt} ${hit.categoryName}`.toLowerCase()

  let score = 0
  for (const term of terms) {
    if (title.includes(term)) score += 8
    if (tags.includes(term)) score += 5
    if (body.includes(term)) score += 3
    if (hit.category.toLowerCase().includes(term)) score += 2
  }

  // 完整短语命中额外加权
  const phrase = terms.join(' ')
  if (phrase && title.includes(phrase)) score += 10

  return score
}

const excerptAround = (hit: SearchHit, terms: string[], length = 96) => {
  const text = hit.excerpt
  const lower = text.toLowerCase()
  const hitIndex = Math.min(...terms.map((term) => lower.indexOf(term)).filter((i) => i >= 0))

  if (!Number.isFinite(hitIndex)) return text.slice(0, length)

  const start = Math.max(0, hitIndex - 24)
  return `${start > 0 ? '…' : ''}${text.slice(start, start + length)}`
}

const searchIndex = (items: SearchHit[], query: string): SearchResult[] => {
  const terms = termsOf(query)
  if (!terms.length) return []

  return items
    .map((item) => ({ item, score: scoreHit(item, terms) }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 12)
    .map(({ item }) => ({
      title: item.title,
      url: item.path,
      category: item.category,
      categoryName: item.categoryName,
      excerpt: excerptAround(item, terms),
      engine: 'index' as const
    }))
}

const searchPagefind = async (
  pagefind: PagefindModule,
  query: string
): Promise<SearchResult[]> => {
  const response = await pagefind.search(query)
  const picked = response.results.slice(0, 12)
  const data = await Promise.all(picked.map((result) => result.data()))

  return data.map((page: any) => ({
    // <title> 会带上站名后缀，展示时去掉
    title: String(page.meta?.title ?? '未命名').split(' | ')[0].trim(),
    url: page.url,
    category: page.meta?.category ?? '',
    categoryName: page.filters?.category?.[0] ?? page.meta?.categoryName ?? '',
    excerpt: String(page.excerpt ?? '').replace(/<[^>]+>/g, ''),
    engine: 'pagefind' as const
  }))
}

export async function searchPrompts(query: string): Promise<SearchResult[]> {
  const trimmed = query.trim()
  if (!trimmed) return []

  const pagefind = pagefindModule ?? (await loadPagefind())
  if (pagefind) {
    try {
      const results = await searchPagefind(pagefind, trimmed)
      if (results.length) return results
    } catch {
      /* 索引异常时回退到本地索引 */
    }
  }

  const items = await loadIndex()
  return searchIndex(items, trimmed)
}
