<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'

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
const device = ref<HTMLElement | null>(null)
const scale = ref(0.3)
const appScale = ref(0.4)
const url = computed(() => withBase(props.src))
const isApp = computed(() => props.platform === 'app')

// App 预览按 375 × 812 渲染，再整体缩放进手机壳
const APP_WIDTH = 375
const APP_HEIGHT = 812

let observer: ResizeObserver | null = null

const update = () => {
  const w = host.value?.clientWidth ?? 0
  if (w > 0) scale.value = w / props.width

  const dw = device.value?.clientWidth ?? 0
  if (dw > 0) appScale.value = dw / APP_WIDTH
}

onMounted(() => {
  update()
  observer = new ResizeObserver(update)
  if (host.value) observer.observe(host.value)
  if (device.value) observer.observe(device.value)
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <div ref="host" class="pa-thumb" :class="{ 'pa-thumb--phone': isApp }">
    <div v-if="isApp" ref="device" class="pa-thumb__device">
      <div class="pa-thumb__notch" aria-hidden="true"></div>
      <iframe
        :src="url"
        :style="{
          width: `${APP_WIDTH}px`,
          height: `${APP_HEIGHT}px`,
          transform: `scale(${appScale})`
        }"
        title="App 预览"
        loading="lazy"
        scrolling="no"
        tabindex="-1"
        aria-hidden="true"
      />
    </div>

    <template v-else>
      <iframe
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
    </template>
  </div>
</template>
