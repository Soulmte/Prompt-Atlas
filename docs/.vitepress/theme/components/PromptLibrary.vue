<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import data from '../../data/prompts.json'
import PromptCard from './PromptCard.vue'
import CategoryIcon from './CategoryIcon.vue'
import FilterSelect from './FilterSelect.vue'

const props = defineProps<{ category?: string }>()

const activeCategory = ref(props.category ?? '')
const activeTag = ref('')
const query = ref('')

onMounted(() => {
  const params = new URLSearchParams(window.location.search)
  const tag = params.get('tag')
  if (tag) activeTag.value = tag
  const q = params.get('q')
  if (q) query.value = q
})

const pool = computed(() =>
  activeCategory.value
    ? data.prompts.filter((item: any) => item.category === activeCategory.value)
    : data.prompts
)

const allTags = computed(() => {
  const counter = new Map<string, number>()
  for (const item of pool.value as any[]) {
    for (const tag of item.tags) counter.set(tag, (counter.get(tag) ?? 0) + 1)
  }
  return [...counter.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'zh-Hans-CN'))
    .map(([name, count]) => ({ name, count }))
})

const results = computed(() => {
  const keyword = query.value.trim().toLowerCase()
  return (pool.value as any[]).filter((item) => {
    if (activeTag.value && !item.tags.includes(activeTag.value)) return false
    if (!keyword) return true
    const haystack = `${item.title} ${item.description} ${item.tags.join(' ')} ${item.categoryName}`
    return haystack.toLowerCase().includes(keyword)
  })
})

const hasFilter = computed(
  () => Boolean(activeTag.value || query.value || (!props.category && activeCategory.value))
)

const categoryOptions = computed(() =>
  (data.categories as any[]).map((item) => ({
    value: item.key,
    label: item.name,
    count: item.count
  }))
)

const tagOptions = computed(() =>
  allTags.value.map((tag) => ({ value: tag.name, label: tag.name, count: tag.count }))
)

const reset = () => {
  activeTag.value = ''
  query.value = ''
  if (!props.category) activeCategory.value = ''
}
</script>

<template>
  <section class="pa-library">
    <div class="pa-filters">
      <div class="pa-input">
        <CategoryIcon name="search" :size="15" />
        <input v-model="query" type="search" placeholder="搜索标题、描述或标签" aria-label="搜索提示词" />
      </div>

      <FilterSelect
        v-if="!category"
        v-model="activeCategory"
        label="分类"
        all-label="全部分类"
        :options="categoryOptions"
      />

      <FilterSelect v-model="activeTag" label="标签" all-label="全部标签" :options="tagOptions" />

      <span class="pa-count">{{ results.length }} / {{ pool.length }}</span>

      <button v-if="hasFilter" type="button" class="pa-linkbtn" @click="reset">清除筛选</button>
    </div>

    <div v-if="results.length" class="pa-grid">
      <PromptCard v-for="item in results" :key="item.path" :item="item" />
    </div>
    <div v-else class="pa-empty">
      <p>这个条件下还没有提示词。</p>
      <button type="button" class="pa-linkbtn" @click="reset">清除筛选</button>
    </div>
  </section>
</template>
