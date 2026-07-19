<script setup lang="ts">
import type { BurnPastBrandAsset } from '~/utils/burnPastBrand'
import { burnPastBrand } from '~/utils/burnPastBrand'

const props = withDefaults(defineProps<{
  asset: BurnPastBrandAsset
  width: number
  height: number
  label?: string
  decorative?: boolean
}>(), {
  label: 'BurnPast',
  decorative: false
})
</script>

<template>
  <img
    class="bp-logo"
    :src="burnPastBrand[asset]"
    :width="width"
    :height="height"
    :style="{ width: `${width}px`, height: `${height}px` }"
    :alt="decorative ? '' : props.label"
    :aria-hidden="decorative ? 'true' : undefined"
  >
</template>
