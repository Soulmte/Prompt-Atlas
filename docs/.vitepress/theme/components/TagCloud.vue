<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'
import data from '../../data/prompts.json'
import PromptCard from './PromptCard.vue'

const activeTag = ref('')

onMounted(() => {
  const tag = new URLSearchParams(window.location.search).get('tag')
  if (tag) activeTag.value = tag
})

const tags = computed(() => {
  const counter = new Map<string, number>()
  for (const item of data.prompts) {
    for (const tag of item.tags) counter.set(tag, (counter.get(tag) ?? 0) + 1)
  }
  return [...counter.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'zh-Hans-CN'))
    .map(([name, count]) => ({ name, count }))
})

const results = computed(() =>
  activeTag.value ? data.prompts.filter((item) => item.tags.includes(activeTag.value)) : []
)
</script>

<template>
  <section class="pa-tagcloud">
    <div class="pa-tagcloud__list">
      <button
        v-for="tag in tags"
        :key="tag.name"
        type="button"
        class="pa-tagcloud__item"
        :class="{ 'is-active': activeTag === tag.name }"
        @click="activeTag = activeTag === tag.name ? '' : tag.name"
      >
        <span class="pa-tagcloud__name">{{ tag.name }}</span>
        <span class="pa-tagcloud__count">{{ tag.count }}</span>
      </button>
    </div>

    <template v-if="activeTag">
      <div class="pa-library__meta">
        <span>标签「{{ activeTag }}」下共 {{ results.length }} 条</span>
        <button type="button" class="pa-linkbtn" @click="activeTag = ''">收起</button>
      </div>
      <div class="pa-grid">
        <PromptCard v-for="item in results" :key="item.path" :item="item" />
      </div>
    </template>

    <p v-else class="pa-tagcloud__hint">
      点一个标签查看对应提示词，或者
      <a :href="withBase('/prompts/index.html')">直接浏览全部</a>。
    </p>
  </section>
</template>
