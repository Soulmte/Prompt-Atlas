<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'
import PhoneSimulator from './PhoneSimulator.vue'

const props = withDefaults(
  defineProps<{
    src: string
    /** 设计稿宽度，缩略图按这个宽度渲染后再整体缩放 */
    width?: number
    height?: number
    platform?: 'web' | 'app'
  }>(),
  { width: 1024, height: 560, platform: 'web' }
)

const host = ref<HTMLElement | null>(null)
const scale = ref(0.3)
const url = computed(() => withBase(props.src))
const isApp = computed(() => props.platform === 'app')

let observer: ResizeObserver | null = null

const update = () => {
  const w = host.value?.clientWidth ?? 0
  if (w > 0 && !isApp.value) scale.value = w / props.width
}

onMounted(() => {
  update()
  observer = new ResizeObserver(update)
  if (host.value) observer.observe(host.value)
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <div ref="host" class="pa-thumb" :class="{ 'pa-thumb--phone': isApp }">
    <PhoneSimulator
      v-if="isApp"
      :src="src"
      title="App 预览"
      mode="thumbnail"
    />

    <iframe
      v-else
      :src="url"
      :style="{
        width: `${width}px`,
        height: `${height}px`,
        transform: `scale(${scale})`
      }"
      loading="lazy"
      scrolling="no"
      tabindex="-1"
      aria-hidden="true"
    />
  </div>
</template>
