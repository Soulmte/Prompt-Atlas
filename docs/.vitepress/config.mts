import fs from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitepress'
import { promptBlocks } from './plugins/promptBlocks'

type Category = {
  key: string
  name: string
  description: string
  icon: string
  accent: string
  path: string
  count: number
}

type PromptItem = {
  title: string
  category: string
  path: string
}

type IndexData = {
  counts: { prompts: number; categories: number; tags: number }
  categories: Category[]
  prompts: PromptItem[]
}

const EMPTY: IndexData = {
  counts: { prompts: 0, categories: 0, tags: 0 },
  categories: [],
  prompts: []
}

const readIndex = (): IndexData => {
  try {
    const file = fileURLToPath(new URL('./data/prompts.json', import.meta.url))
    return JSON.parse(fs.readFileSync(file, 'utf8')) as IndexData
  } catch {
    console.warn('[config] 缺少 docs/.vitepress/data/prompts.json，请先运行 npm run gen')
    return EMPTY
  }
}

const index = readIndex()

const repository = process.env.GITHUB_REPOSITORY ?? ''
const [owner, repo] = repository.split('/')
const repoPage = repo && !repo.endsWith('.github.io')
const base = process.env.DOCS_BASE ?? (repoPage ? `/${repo}/` : '/')
const repoUrl = owner && repo ? `https://github.com/${owner}/${repo}` : 'https://github.com'

/**
 * 侧边栏：进入某个分类（或其下任意条目）时，只展示这一个分类的条目。
 * 这样详情页左侧就是「同类目」的上下文，而不是十几个分类全部展开。
 */
const promptSidebar = (categoryKey?: string) => {
  const base = [
    {
      text: '浏览',
      items: [{ text: '全部提示词', link: '/prompts/index.html' }]
    }
  ]

  if (categoryKey) {
    const category = index.categories.find((item) => item.key === categoryKey)
    if (!category) return base

    // 样例按“风格 · 用途”命名，侧边栏需要能一眼区分“总览行”和“具体样例行”：
    // 总览行链接追加 #all，配合 CSS 用更轻的字号与箭头区分，并在其下加一条分隔线。
    const samples = index.prompts.filter((prompt) => prompt.category === categoryKey)

    return [
      ...base,
      {
        text: `${category.name} · ${samples.length}`,
        items: [
          { text: `全部 ${category.name}`, link: `${category.path}#all` },
          ...samples.map((prompt) => ({ text: prompt.title, link: prompt.path }))
        ]
      }
    ]
  }

  return [
    ...base,
    ...(index.groups ?? ['其他']).map((group) => ({
      text: group,
      items: index.categories
        .filter((item) => item.group === group)
        .map((item) => ({ text: `${item.name} · ${item.count ?? 0}`, link: item.path }))
    }))
  ]
}

const sidebar = {
  '/prompts/': promptSidebar(),
  '/tags/': promptSidebar(),
  ...Object.fromEntries(
    index.categories.map((category) => [
      category.path.replace(/index\.html$/, ''),
      promptSidebar(category.key)
    ])
  ),
  '/guide/': [
    {
      text: '使用指南',
      items: [
        { text: '怎么用这个站', link: '/guide/index.html' },
        { text: '投稿提示词', link: '/guide/submit.html' }
      ]
    }
  ]
}

export default defineConfig({
  lang: 'zh-CN',
  title: 'Prompt Atlas',
  description: '可直接粘进 AI 编码工具的界面提示词：真实渲染预览、按区块分类、Tailwind CSS + React。',
  base,
  cleanUrls: false,
  lastUpdated: true,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}favicon.svg` }],
    ['meta', { name: 'theme-color', content: '#f7f5f1' }]
  ],
  markdown: {
    config: (md) => {
      promptBlocks(md)
    }
  },
  transformHtml(code) {
    // 让 Pagefind 只索引正文，跳过导航与页脚
    return code.replace('class="vp-doc', 'data-pagefind-body class="vp-doc')
  },
  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'Prompt Atlas',
    nav: [
      { text: '提示词', link: '/prompts/index.html' },
      {
        text: 'Web',
        items: index.categories
          .filter((category) => category.group === 'Web')
          .map((category) => ({ text: category.name, link: category.path }))
      },
      {
        text: 'App',
        items: index.categories
          .filter((category) => category.group === 'App')
          .map((category) => ({ text: category.name, link: category.path }))
      },
      {
        text: '分类',
        items: index.categories
          .filter((category) => !['Web', 'App'].includes(category.group))
          .map((category) => ({ text: category.name, link: category.path }))
      },
      { text: '标签', link: '/tags/index.html' },
      { text: '使用指南', link: '/guide/index.html' }
    ],
    sidebar,
    outline: { level: [2, 3], label: '本页目录' },
    socialLinks: [{ icon: 'github', link: repoUrl }],
    editLink: owner && repo
      ? { pattern: `${repoUrl}/edit/main/docs/:path`, text: '在 GitHub 上编辑此页' }
      : undefined,
    docFooter: { prev: '上一条', next: '下一条' },
    lastUpdated: {
      text: '更新于',
      formatOptions: { dateStyle: 'medium' }
    },
    footer: {
      message: '内容以 Markdown 维护，构建为纯静态站点，托管于 GitHub Pages。',
      copyright: 'Prompt Atlas'
    },
    outlineTitle: '本页目录',
    darkModeSwitchLabel: '主题',
    sidebarMenuLabel: '目录',
    returnToTopLabel: '回到顶部'
  }
})
