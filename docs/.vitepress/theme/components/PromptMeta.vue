<script setup lang="ts">
import { computed } from 'vue'
import { withBase, useData } from 'vitepress'
import data from '../../data/prompts.json'
import CategoryIcon from './CategoryIcon.vue'

const { frontmatter } = useData()

const categoryKey = computed(() => String(frontmatter.value.category ?? ''))
const category = computed(() => data.categories.find((item) => item.key === categoryKey.value))

const tags = computed(() => {
  const value = frontmatter.value.tags
  return Array.isArray(value) ? value.map(String) : []
})

const models = computed(() => {
  const value = frontmatter.value.models
  return Array.isArray(value) ? value.map(String) : []
})

const variables = computed(() => {
  const value = frontmatter.value.variables
  return Array.isArray(value) ? value : []
})

const difficulty = computed(() => (frontmatter.value.difficulty ? String(frontmatter.value.difficulty) : ''))

const updated = computed(() => {
  const value = frontmatter.value.updated
  if (!value) return ''
  if (value instanceof Date) return value.toISOString().slice(0, 10)
  return String(value).slice(0, 10)
})

const description = computed(() => String(frontmatter.value.description ?? ''))
</script>

<template>
  <section class="pa-meta">
    <div class="pa-meta__row">
      <a
        v-if="category"
        class="pa-meta__cat"
        :href="withBase(category.path)"
        :style="{ '--card-accent': category.accent }"
      >
        <CategoryIcon :name="category.icon" :size="14" />
        {{ category.name }}
      </a>
      <span v-if="difficulty" class="pa-meta__pill">{{ difficulty }}</span>
      <span v-if="updated" class="pa-meta__pill">更新于 {{ updated }}</span>
    </div>

    <p v-if="description" class="pa-meta__desc">{{ description }}</p>

    <div v-if="tags.length" class="pa-meta__tags">
      <a v-for="tag in tags" :key="tag" class="pa-meta__tag" :href="withBase(`/tags/index.html?tag=${tag}`)">
        {{ tag }}
      </a>
    </div>

    <div v-if="models.length" class="pa-meta__line">
      <span class="pa-meta__label">适用模型</span>
      <span>{{ models.join(' · ') }}</span>
    </div>

    <div v-if="variables.length" class="pa-meta__vars">
      <div class="pa-meta__label">变量</div>
      <ul>
        <li v-for="item in variables" :key="item.name">
          <code>{{ item.name }}</code>
          <span class="pa-meta__var-desc">{{ item.desc }}</span>
          <span v-if="item.example" class="pa-meta__var-ex">例：{{ item.example }}</span>
        </li>
      </ul>
    </div>

    <div class="pa-meta__actions">
      <button class="pa-btn pa-btn--primary" type="button" data-pa-copy="prompt-set">
        复制完整提示词
      </button>
      <span class="pa-meta__tip">复制的是原文，<code v-text="'{{变量}}'"></code> 会原样保留</span>
    </div>
  </section>
</template>
