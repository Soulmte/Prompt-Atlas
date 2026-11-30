<script setup lang="ts">
import { onMounted, ref } from 'vue'

type Lang = 'en' | 'zh'

const lang = ref<Lang>('en')

const apply = (value: Lang) => {
  document.documentElement.dataset.promptLang = value
  try {
    localStorage.setItem('pa-prompt-lang', value)
  } catch {
    /* 隐私模式下写入会失败，忽略 */
  }
}

const set = (value: Lang) => {
  lang.value = value
  apply(value)
}

onMounted(() => {
  let saved: string | null = null
  try {
    saved = localStorage.getItem('pa-prompt-lang')
  } catch {
    saved = null
  }
  if (saved === 'zh' || saved === 'en') {
    lang.value = saved
  }
  apply(lang.value)
})
</script>

<template>
  <div class="pa-langswitch" role="group" aria-label="提示词语言">
    <button type="button" :class="{ 'is-active': lang === 'en' }" @click="set('en')">
      English
    </button>
    <button type="button" :class="{ 'is-active': lang === 'zh' }" @click="set('zh')">
      中文
    </button>
  </div>
</template>
