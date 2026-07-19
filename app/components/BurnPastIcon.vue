<script setup lang="ts">
import type { BurnPastIconName } from '~/utils/burnPastIcons'
import { burnPastIcons } from '~/utils/burnPastIcons'

const props = withDefaults(defineProps<{
  name: BurnPastIconName
  size?: 16 | 20 | 24 | 32 | 40 | 44
  decorative?: boolean
  label?: string
}>(), {
  size: 24,
  decorative: true,
  label: undefined
})

if (!props.decorative && !props.label) {
  throw new Error('A non-decorative BurnPast icon requires a label.')
}
</script>

<template>
  <img
    class="bp-icon"
    :src="burnPastIcons[name]"
    :width="size"
    :height="size"
    :style="{ width: `${size}px`, height: `${size}px` }"
    :alt="decorative ? '' : label"
    :aria-hidden="decorative ? 'true' : undefined"
  >
</template>
