<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'
import { getPhoneScale } from '../phoneSimulatorLayout.mjs'

const props = defineProps<{
  src: string
  title: string
  mode: 'thumbnail' | 'detail'
}>()

const stage = ref<HTMLElement | null>(null)
const scale = ref(props.mode === 'thumbnail' ? 0.34 : 0.75)
const url = computed(() => withBase(props.src))

const isThumbnail = computed(() => props.mode === 'thumbnail')
const bezel = computed(() => 9 * scale.value)
const deviceStyle = computed(() => ({
  width: `${(375 + 18) * scale.value}px`,
  height: `${(812 + 18) * scale.value}px`,
  borderWidth: `${bezel.value}px`,
  borderRadius: `${40 * scale.value}px`,
  '--phone-scale': String(scale.value),
  '--phone-bezel': `${bezel.value}px`,
  '--phone-notch-top': `${6 * scale.value}px`
}))

let observer: ResizeObserver | null = null

const updateScale = () => {
  const width = stage.value?.clientWidth ?? 0
  if (width > 0) scale.value = getPhoneScale(props.mode, width)
}

onMounted(() => {
  updateScale()
  observer = new ResizeObserver(updateScale)
  if (stage.value) observer.observe(stage.value)
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <div
    ref="stage"
    class="pa-phone-simulator"
    :class="`pa-phone-simulator--${mode}`"
    :aria-label="title"
  >
    <div class="pa-phone-simulator__device" :style="deviceStyle">
      <div class="pa-phone-simulator__notch" aria-hidden="true"></div>
      <iframe
        :src="url"
        :title="title"
        width="375"
        height="812"
        loading="lazy"
        scrolling="no"
        :tabindex="isThumbnail ? -1 : undefined"
        :aria-hidden="isThumbnail ? 'true' : undefined"
      />
    </div>
  </div>
</template>
