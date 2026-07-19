import appIcon from '~/assets/brand/burnpast/app-icon-dark.svg?url'
import brandMark from '~/assets/brand/burnpast/burnpast-mark-color.svg?url'
import brandMarkLight from '~/assets/brand/burnpast/burnpast-mark-mono-light.svg?url'
import wordmarkDark from '~/assets/brand/burnpast/burnpast-wordmark-dark.svg?url'
import wordmarkLight from '~/assets/brand/burnpast/burnpast-wordmark-light.svg?url'

export const burnPastBrand = {
  appIcon,
  brandMark,
  brandMarkLight,
  wordmarkDark,
  wordmarkLight
} as const

export type BurnPastBrandAsset = keyof typeof burnPastBrand
