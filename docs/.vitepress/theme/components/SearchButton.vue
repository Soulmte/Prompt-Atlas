<script setup lang="ts">
import { computed } from 'vue'
import { openSearch, searchOpen } from '../ui'
import CategoryIcon from './CategoryIcon.vue'

const isMac = computed(() => {
  if (typeof navigator === 'undefined') return false
  return /Mac|iPhone|iPad/.test(navigator.platform)
})
</script>

<template>
  <button
    type="button"
    class="pa-search-trigger"
    :class="{ 'is-open': searchOpen }"
    aria-label="搜索提示词"
    @click="openSearch"
  >
    <CategoryIcon name="search" :size="16" />
    <span class="pa-search-trigger__text">搜索</span>
    <kbd class="pa-search-trigger__kbd">{{ isMac ? '⌘' : 'Ctrl' }} K</kbd>
  </button>
</template>
