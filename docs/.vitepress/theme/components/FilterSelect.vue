<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

type Option = { value: string; label: string; count?: number }

const props = withDefaults(
  defineProps<{
    modelValue: string
    label: string
    options: Option[]
    allLabel?: string
  }>(),
  { allLabel: '全部' }
)

const emit = defineEmits<{ 'update:modelValue': [value: string] }>()

const open = ref(false)
const host = ref<HTMLElement | null>(null)

const current = computed(() => props.options.find((item) => item.value === props.modelValue))
const display = computed(() => current.value?.label ?? props.allLabel)

const toggle = () => {
  open.value = !open.value
}

const pick = (value: string) => {
  emit('update:modelValue', value)
  open.value = false
}

const onDocClick = (event: MouseEvent) => {
  if (!open.value) return
  if (host.value && !host.value.contains(event.target as Node)) open.value = false
}

const onKey = (event: KeyboardEvent) => {
  if (event.key === 'Escape') open.value = false
}

onMounted(() => {
  document.addEventListener('click', onDocClick)
  document.addEventListener('keydown', onKey)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', onDocClick)
  document.removeEventListener('keydown', onKey)
})
</script>

<template>
  <div ref="host" class="pa-dd" :class="{ 'is-open': open }">
    <button
      type="button"
      class="pa-dd__trigger"
      :aria-expanded="open"
      :aria-label="`按${label}筛选`"
      @click="toggle"
    >
      <span class="pa-dd__label">{{ label }}</span>
      <span class="pa-dd__value" :class="{ 'is-empty': !modelValue }">{{ display }}</span>
      <svg class="pa-dd__caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M6 9.5l6 6 6-6" />
      </svg>
    </button>

    <Transition name="pa-dd">
      <div v-if="open" class="pa-dd__panel" role="listbox">
        <button
          type="button"
          class="pa-dd__opt"
          :class="{ 'is-active': !modelValue }"
          role="option"
          :aria-selected="!modelValue"
          @click="pick('')"
        >
          <span class="pa-dd__opt-label">{{ allLabel }}</span>
          <svg v-if="!modelValue" class="pa-dd__check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M5 12.5l4.5 4.5L19 7" />
          </svg>
        </button>

        <button
          v-for="opt in options"
          :key="opt.value"
          type="button"
          class="pa-dd__opt"
          :class="{ 'is-active': modelValue === opt.value }"
          role="option"
          :aria-selected="modelValue === opt.value"
          @click="pick(opt.value)"
        >
          <span class="pa-dd__opt-label">{{ opt.label }}</span>
          <span v-if="opt.count !== undefined" class="pa-dd__count">{{ opt.count }}</span>
          <svg v-if="modelValue === opt.value" class="pa-dd__check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M5 12.5l4.5 4.5L19 7" />
          </svg>
        </button>
      </div>
    </Transition>
  </div>
</template>
