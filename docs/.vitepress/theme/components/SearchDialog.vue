<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { withBase } from 'vitepress'
import data from '../../data/prompts.json'
import { searchPrompts, type SearchResult } from '../search'
import { closeSearch, openSearch, searchOpen } from '../ui'
import CategoryIcon from './CategoryIcon.vue'

const query = ref('')
const results = ref<SearchResult[]>([])
const loading = ref(false)
const cursor = ref(0)
const inputRef = ref<HTMLInputElement | null>(null)

let timer: number | undefined
let seq = 0

const hotTags = computed(() => {
  const counter = new Map<string, number>()
  for (const item of data.prompts) {
    for (const tag of item.tags) counter.set(tag, (counter.get(tag) ?? 0) + 1)
  }
  return [...counter.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([name]) => name)
})

const resolveUrl = (url: string) => {
  const path = url.startsWith('/') ? url : `/${url}`
  const base = withBase('/')
  // Pagefind 返回的 URL 可能已经带上了 base，避免重复拼接
  if (base !== '/' && path.startsWith(base)) return path
  return withBase(path)
}

/** Pagefind 只返回 URL，分类名回查本地索引。 */
const categoryOf = (item: SearchResult) => {
  if (item.categoryName) return item.categoryName
  const target = item.url.replace(/^\//, '')
  const hit = data.prompts.find((prompt) => prompt.path.replace(/^\//, '').endsWith(target))
  return hit?.categoryName ?? ''
}

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

const highlight = (text: string) => {
  const safe = escapeHtml(text)
  const terms = query.value
    .trim()
    .split(/[\s,，、;；/|]+/)
    .filter(Boolean)
    .map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))

  if (!terms.length) return safe
  return safe.replace(new RegExp(`(${terms.join('|')})`, 'gi'), '<mark>$1</mark>')
}

const runSearch = async (value: string) => {
  const current = ++seq
  if (!value.trim()) {
    results.value = []
    loading.value = false
    return
  }

  loading.value = true
  const found = await searchPrompts(value)
  if (current !== seq) return

  results.value = found
  cursor.value = 0
  loading.value = false
}

watch(query, (value) => {
  window.clearTimeout(timer)
  timer = window.setTimeout(() => runSearch(value), 140)
})

const reset = () => {
  query.value = ''
  results.value = []
  cursor.value = 0
}

watch(searchOpen, async (open) => {
  if (!open) {
    reset()
    return
  }
  await nextTick()
  inputRef.value?.focus()
})

const onKeydown = (event: KeyboardEvent) => {
  const meta = event.metaKey || event.ctrlKey
  if (meta && event.key.toLowerCase() === 'k') {
    event.preventDefault()
    searchOpen.value ? closeSearch() : openSearch()
    return
  }

  if (!searchOpen.value) return

  if (event.key === 'Escape') {
    event.preventDefault()
    closeSearch()
    return
  }

  if (event.key === 'ArrowDown') {
    event.preventDefault()
    cursor.value = Math.min(cursor.value + 1, Math.max(results.value.length - 1, 0))
    return
  }

  if (event.key === 'ArrowUp') {
    event.preventDefault()
    cursor.value = Math.max(cursor.value - 1, 0)
    return
  }

  if (event.key === 'Enter' && results.value[cursor.value]) {
    event.preventDefault()
    window.location.href = resolveUrl(results.value[cursor.value].url)
  }
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  window.clearTimeout(timer)
})
</script>

<template>
  <Teleport to="body">
    <Transition name="pa-fade">
      <div v-if="searchOpen" class="pa-search" role="dialog" aria-modal="true" aria-label="搜索提示词" @click.self="closeSearch">
        <div class="pa-search__panel">
          <div class="pa-search__field">
            <CategoryIcon name="search" :size="18" />
            <input
              ref="inputRef"
              v-model="query"
              type="text"
              placeholder="搜索场景、标题或标签，比如「代码审查」"
              autocomplete="off"
              spellcheck="false"
              aria-label="搜索关键词"
            />
            <button type="button" class="pa-search__esc" @click="closeSearch">Esc</button>
          </div>

          <div class="pa-search__body">
            <p v-if="loading" class="pa-search__state">检索中…</p>

            <template v-else-if="results.length">
              <a
                v-for="(item, index) in results"
                :key="`${item.url}-${index}`"
                class="pa-search__hit"
                :class="{ 'is-active': index === cursor }"
                :href="resolveUrl(item.url)"
                @mouseenter="cursor = index"
                @click="closeSearch"
              >
                <span class="pa-search__hit-head">
                  <span class="pa-search__hit-title" v-html="highlight(item.title)"></span>
                  <span v-if="categoryOf(item)" class="pa-search__hit-cat">
                    {{ categoryOf(item) }}
                  </span>
                </span>
                <span v-if="item.excerpt" class="pa-search__hit-ex" v-html="highlight(item.excerpt)"></span>
              </a>
              <p class="pa-search__foot">
                共 {{ results.length }} 条结果 · 用 ↑ ↓ 选择，Enter 打开
              </p>
            </template>

            <p v-else-if="query.trim()" class="pa-search__state">
              没有找到匹配的提示词，换个关键词试试。
            </p>

            <div v-else class="pa-search__suggest">
              <p>常用标签</p>
              <div class="pa-search__tags">
                <button v-for="tag in hotTags" :key="tag" type="button" @click="query = tag">{{ tag }}</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
