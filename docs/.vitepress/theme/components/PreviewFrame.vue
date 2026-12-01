<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import PhoneSimulator from './PhoneSimulator.vue'

const props = withDefaults(
  defineProps<{
    src: string
    height?: number
    label?: string
    device?: 'desktop' | 'mobile'
  }>(),
  {
    height: 560,
    label: 'preview',
    device: 'desktop'
  }
)

const url = computed(() => withBase(props.src))

/** Desktop previews use the requested height; the phone simulator owns its own aspect ratio. */
const stageStyle = computed(() =>
  props.device === 'mobile' ? undefined : { height: `${props.height}px` }
)
</script>

<template>
  <figure class="pa-preview" :class="`pa-preview--${device}`">
    <div class="pa-preview__bar">
      <span class="pa-preview__dots" aria-hidden="true"><i></i><i></i><i></i></span>
      <span class="pa-preview__label">{{ label }}</span>
      <a class="pa-preview__open" :href="url" target="_blank" rel="noopener">新窗口打开</a>
    </div>

    <PhoneSimulator
      v-if="device === 'mobile'"
      :src="src"
      :title="label"
      mode="detail"
    />
    <div v-else class="pa-preview__stage" :style="stageStyle">
      <iframe :src="url" :title="label" loading="lazy" scrolling="no" />
    </div>

    <figcaption v-if="$slots.default" class="pa-preview__caption">
      <slot />
    </figcaption>
  </figure>
</template>
