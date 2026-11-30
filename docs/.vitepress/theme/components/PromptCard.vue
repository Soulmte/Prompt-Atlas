<script setup lang="ts">
import { withBase } from 'vitepress'
import CategoryIcon from './CategoryIcon.vue'
import PromptThumb from './PromptThumb.vue'

defineProps<{ item: any }>()

const KIND_CLASS: Record<string, string> = {
  登录: 'login',
  注册: 'register',
  动态: 'motion',
  验证码: 'code',
  SSO: 'sso',
  第三方: 'third'
}

const kindClass = (kind: string) => KIND_CLASS[kind] ?? ''
</script>

<template>
  <a class="pa-card" :href="withBase(item.path)" :style="{ '--card-accent': item.accent }">
    <div class="pa-card__media">
      <PromptThumb
        v-if="item.hasPreview"
        :src="item.preview"
        :platform="item.platform"
      />

      <div v-else class="pa-doc">
        <span class="pa-doc__tag">
          {{ item.platform === 'app' ? 'APP' : 'MD' }}
        </span>
        <p class="pa-doc__text">{{ item.excerpt }}</p>
      </div>

      <div class="pa-card__curtain">
        <p class="pa-card__curtain-desc">{{ item.description }}</p>
        <p class="pa-card__curtain-meta">
          <span>{{ item.stack || item.difficulty || 'method' }}</span>
          <span v-for="tag in item.tags.slice(0, 3)" :key="tag" class="pa-card__curtain-tag">
            #{{ tag }}
          </span>
        </p>
        <span class="pa-card__curtain-cta">打开 →</span>
      </div>
    </div>

    <div class="pa-card__bar">
      <span class="pa-card__bar-cat">
        <CategoryIcon :name="item.categoryIcon || item.category" :size="12" />
        {{ item.categoryName }}
      </span>
      <span class="pa-card__bar-title">{{ item.title }}</span>
      <span v-if="item.kind && item.kind.length" class="pa-card__kinds">
        <span
          v-for="kind in item.kind"
          :key="kind"
          class="pa-card__kind"
          :class="kindClass(kind)"
        >
          {{ kind }}
        </span>
      </span>
    </div>
  </a>
</template>
