<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import data from '../../data/prompts.json'
import PromptCard from './PromptCard.vue'
import CategoryIcon from './CategoryIcon.vue'

const webCategories = computed(() =>
  data.categories.filter((item: any) => item.group === 'Web')
)
const appCategories = computed(() =>
  data.categories.filter((item: any) => item.group === 'App')
)
const methodCategories = computed(() =>
  data.categories.filter((item: any) => item.group === '设计方法')
)
const otherCategories = computed(() =>
  data.categories.filter((item: any) => item.group === '其他')
)

const featured = computed(() => {
  const blocks = data.prompts.filter((item: any) => item.hasPreview)
  const picked = blocks.filter((item: any) => item.featured).slice(0, 3)
  if (picked.length >= 3) return picked
  const rest = blocks.filter((item: any) => !picked.includes(item))
  return [...picked, ...rest].slice(0, 3)
})

const webCount = computed(() => data.prompts.filter((item: any) => item.platform === 'web').length)
const appCount = computed(() => data.prompts.filter((item: any) => item.platform === 'app').length)
</script>

<template>
  <div class="pa-home">
    <section class="pa-hero">
      <div class="pa-hero__grid" aria-hidden="true"></div>
      <div class="pa-hero__inner">
        <p class="pa-hero__meta">
          <span class="pa-hero__tag">prompt-atlas</span>
          <span class="pa-hero__dim">v1</span>
          <span class="pa-hero__sep">/</span>
          <span class="pa-hero__dim">web + app</span>
        </p>

        <h1 class="pa-hero__title">
          界面提示词，<br />
          <span class="pa-hero__mark">粘上就能跑</span>。
        </h1>

        <p class="pa-hero__lead">
          Web 和 App 分开写。一条 prompt 一块界面，预览是真的 iframe——你能点、能滚、能开新窗口。
        </p>

        <div class="pa-hero__actions">
          <a class="pa-btn pa-btn--primary" :href="withBase('/prompts/index.html')">
            浏览全部
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h13" /><path d="M13 7l5 5-5 5" /></svg>
          </a>
          <a class="pa-btn" :href="withBase('/guide/index.html')">怎么用</a>
        </div>

        <p class="pa-hero__stats">
          <span><b>{{ webCount }}</b> web</span>
          <span class="pa-hero__sep">·</span>
          <span><b>{{ appCount }}</b> app</span>
          <span class="pa-hero__sep">·</span>
          <span><b>{{ data.counts.categories }}</b> categories</span>
        </p>
      </div>
    </section>

    <section class="pa-section">
      <header class="pa-section__head">
        <h2>Web 界面</h2>
        <span class="pa-section__note">{{ webCategories.length }} 个区块</span>
      </header>

      <div class="pa-cats">
        <a
          v-for="category in webCategories"
          :key="category.key"
          class="pa-cat pa-cat--compact"
          :href="withBase(category.path)"
          :style="{ '--card-accent': category.accent }"
        >
          <span class="pa-cat__icon"><CategoryIcon :name="category.icon" :size="16" /></span>
          <span class="pa-cat__name">{{ category.name }}</span>
          <span class="pa-cat__count">{{ category.count }}</span>
        </a>
      </div>
    </section>

    <section v-if="appCategories.length" class="pa-section">
      <header class="pa-section__head">
        <h2>App 屏幕</h2>
        <span class="pa-section__note">{{ appCategories.length }} 个区块</span>
      </header>

      <div class="pa-cats">
        <a
          v-for="category in appCategories"
          :key="category.key"
          class="pa-cat pa-cat--compact"
          :href="withBase(category.path)"
          :style="{ '--card-accent': category.accent }"
        >
          <span class="pa-cat__icon"><CategoryIcon :name="category.icon" :size="16" /></span>
          <span class="pa-cat__name">{{ category.name }}</span>
          <span class="pa-cat__count">{{ category.count }}</span>
        </a>
      </div>
    </section>

    <section class="pa-section">
      <header class="pa-section__head">
        <h2>精选</h2>
        <a :href="withBase('/tags/index.html')">按标签浏览</a>
      </header>

      <div class="pa-grid pa-grid--featured">
        <PromptCard v-for="item in featured" :key="item.path" :item="item" />
      </div>
    </section>

    <section class="pa-section">
      <header class="pa-section__head">
        <h2>设计方法</h2>
        <span class="pa-section__note">先想清楚，再写代码</span>
      </header>

      <div class="pa-cats">
        <a
          v-for="category in methodCategories"
          :key="category.key"
          class="pa-cat pa-cat--compact"
          :href="withBase(category.path)"
          :style="{ '--card-accent': category.accent }"
        >
          <span class="pa-cat__icon"><CategoryIcon :name="category.icon" :size="16" /></span>
          <span class="pa-cat__name">{{ category.name }}</span>
          <span class="pa-cat__count">{{ category.count }}</span>
        </a>
      </div>

      <div v-if="otherCategories.length" class="pa-others">
        <span class="pa-others__label">其他</span>
        <a v-for="category in otherCategories" :key="category.key" :href="withBase(category.path)">
          {{ category.name }}
        </a>
      </div>
    </section>

    <section class="pa-section pa-invite">
      <div class="pa-invite__body">
        <h2>缺一个区块？提交一条。</h2>
        <p>
          每条提示词是一个 Markdown 文件加一个独立预览页。投稿走 GitHub Issue 表单，
          审核合入后自动构建上线，不需要服务器，也不需要账号系统。
        </p>
        <div class="pa-invite__actions">
          <a class="pa-btn pa-btn--primary" :href="withBase('/guide/submit.html')">看投稿模板</a>
          <a class="pa-btn" :href="withBase('/guide/index.html')">怎么加一条</a>
        </div>
      </div>
      <pre class="pa-invite__code" aria-hidden="true"><code>docs/prompts/app-feed/
  mobile-feed/
    index.md
    preview.html</code></pre>
    </section>
  </div>
</template>
