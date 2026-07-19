import logo from '~/assets/icons/burnpast/01-logo.svg?url'
import flame from '~/assets/icons/burnpast/02-flame.svg?url'
import lock from '~/assets/icons/burnpast/03-lock.svg?url'
import key from '~/assets/icons/burnpast/04-key.svg?url'
import shield from '~/assets/icons/burnpast/05-shield.svg?url'
import burn from '~/assets/icons/burnpast/06-burn.svg?url'
import reveal from '~/assets/icons/burnpast/07-reveal.svg?url'
import secret from '~/assets/icons/burnpast/08-secret.svg?url'
import expired from '~/assets/icons/burnpast/09-expired.svg?url'
import link from '~/assets/icons/burnpast/10-link.svg?url'
import copy from '~/assets/icons/burnpast/11-copy.svg?url'
import share from '~/assets/icons/burnpast/12-share.svg?url'
import qrCode from '~/assets/icons/burnpast/13-qr-code.svg?url'
import download from '~/assets/icons/burnpast/14-download.svg?url'
import upload from '~/assets/icons/burnpast/15-upload.svg?url'
import eye from '~/assets/icons/burnpast/16-eye.svg?url'
import eyeOff from '~/assets/icons/burnpast/17-eye-off.svg?url'
import success from '~/assets/icons/burnpast/18-success.svg?url'
import warning from '~/assets/icons/burnpast/19-warning.svg?url'
import close from '~/assets/icons/burnpast/20-close.svg?url'

export const burnPastIcons = {
  logo,
  flame,
  lock,
  key,
  shield,
  burn,
  reveal,
  secret,
  expired,
  link,
  copy,
  share,
  'qr-code': qrCode,
  download,
  upload,
  eye,
  'eye-off': eyeOff,
  success,
  warning,
  close
} as const

export type BurnPastIconName = keyof typeof burnPastIcons
