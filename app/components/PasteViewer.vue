<script setup lang="ts">
import type { PasteMetadata } from '~/types/paste'

const props = defineProps<{
  metadata: PasteMetadata
  encryptionKey: string
  revealToken?: string
}>()

const emit = defineEmits<{
  cancel: []
}>()

const { revealPaste } = usePaste()
const { decrypt, fragmentToKey, derivePasswordMaterial, derivePasswordProtectedKey } = useCrypto()

const revealed = ref(false)
const loading = ref(false)
const error = ref('')
const password = ref('')
const showPassword = ref(false)
const decryptedContent = ref('')
const now = ref(Date.now())
let countdownTimer: ReturnType<typeof setInterval> | undefined

const remainingMs = computed(() => Math.max(0, props.metadata.expiresAt - now.value))
const remainingMinutes = computed(() => Math.max(0, Math.floor(remainingMs.value / 60000)))
const remainingSeconds = computed(() => Math.max(0, Math.floor((remainingMs.value % 60000) / 1000)))
const remainingLabel = computed(() => `${String(remainingMinutes.value).padStart(2, '0')}:${String(remainingSeconds.value).padStart(2, '0')}`)

const createdLabel = computed(() => new Intl.DateTimeFormat(undefined, {
  dateStyle: 'medium',
  timeStyle: 'short'
}).format(new Date(props.metadata.createdAt)))

const expiresLabel = computed(() => new Intl.DateTimeFormat(undefined, {
  dateStyle: 'medium',
  timeStyle: 'short'
}).format(new Date(props.metadata.expiresAt)))

const sizeLabel = computed(() => `${props.metadata.size.toLocaleString()} bytes`)
const burnLabel = computed(() => props.metadata.burnAfterReading ? 'Yes' : 'No')
const passwordLabel = computed(() => props.metadata.passwordProtected ? 'Yes' : 'No')

onMounted(() => {
  countdownTimer = setInterval(() => {
    now.value = Date.now()
  }, 1000)
})

onBeforeUnmount(() => {
  if (countdownTimer) clearInterval(countdownTimer)
})

const downloadSecret = () => {
  const blob = new Blob([decryptedContent.value], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = 'burnpast-secret.txt'
  anchor.click()
  URL.revokeObjectURL(url)
}

const revealSecret = async () => {
  if (props.metadata.passwordProtected && !password.value) {
    error.value = 'Password required.'
    return
  }

  loading.value = true
  error.value = ''

  try {
    const passwordMaterial = props.metadata.passwordProtected && props.metadata.passwordSalt
      ? await derivePasswordMaterial(password.value, props.metadata.passwordSalt)
      : undefined
    const passwordHash = passwordMaterial?.verifier
    const linkKey = await fragmentToKey(props.encryptionKey)
    const contentKey = passwordMaterial
      ? await derivePasswordProtectedKey(linkKey, passwordMaterial.contentKeySalt)
      : linkKey

    const response = await revealPaste(props.metadata.id, {
      passwordHash,
      revealToken: props.revealToken
    })

    decryptedContent.value = await decrypt(response.encryptedContent, response.iv, contentKey)
    revealed.value = true
  } catch (err: any) {
    const status = err?.statusCode || err?.response?.status

    if (status === 403) {
      error.value = 'Invalid password.'
    } else if (status === 410) {
      error.value = 'This secret has already burned or expired.'
    } else {
      error.value = 'Unable to reveal this secret.'
    }
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <section class="viewer-shell">
    <div v-if="!revealed" class="viewer-panel dark-panel">
      <div class="viewer-topbar">
        <button type="button" class="dark-icon-button" aria-label="Back" @click="emit('cancel')">
          <BurnPastIcon name="close" :size="24" />
        </button>
        <span class="dark-icon-button dark-icon-surface" aria-hidden="true">
          <BurnPastIcon name="shield" :size="24" />
        </span>
      </div>

      <div class="viewer-lock">
        <div class="viewer-mark">
          <BurnPastIcon name="flame" :size="40" />
        </div>
        <p>This secret will self-destruct after it's read.</p>
      </div>

      <div class="reveal-countdown" aria-label="Time remaining before expiry">
        <span>{{ remainingLabel }}</span>
        <small>minutes remaining</small>
      </div>

      <dl class="secret-details-card">
        <dt><UIcon name="i-lucide-calendar" class="size-4" /> Created</dt>
        <dd>{{ createdLabel }}</dd>
        <dt><UIcon name="i-lucide-clock" class="size-4" /> Expires in</dt>
        <dd>{{ remainingLabel }}</dd>
        <dt><span class="detail-icon"><BurnPastIcon name="burn" :size="20" /></span> Burn after reading</dt>
        <dd>{{ burnLabel }}</dd>
        <dt><span class="detail-icon"><BurnPastIcon name="lock" :size="20" /></span> Password protected</dt>
        <dd>{{ passwordLabel }}</dd>
        <dt><span class="detail-icon"><BurnPastIcon name="shield" :size="20" /></span> Payload</dt>
        <dd>{{ sizeLabel }}</dd>
        <dt><span class="detail-icon"><BurnPastIcon name="expired" :size="20" /></span> Expires</dt>
        <dd>{{ expiresLabel }}</dd>
      </dl>

      <div v-if="metadata.passwordProtected" class="password-field reveal-password">
        <BurnPastIcon name="lock" :size="20" class="field-icon dark-field-icon" />
        <input
          v-model="password"
          :type="showPassword ? 'text' : 'password'"
          class="text-field"
          placeholder="Password"
          autocomplete="current-password"
          @keyup.enter="revealSecret"
        />
        <button
          type="button"
          class="icon-button"
          :aria-label="showPassword ? 'Hide password' : 'Show password'"
          @click="showPassword = !showPassword"
        >
          <BurnPastIcon :name="showPassword ? 'eye-off' : 'eye'" :size="20" />
        </button>
      </div>

      <div v-if="error" class="alert error-alert" role="alert">
        <BurnPastIcon name="warning" :size="20" />
        <span>{{ error }}</span>
      </div>

      <div class="viewer-actions">
        <button type="button" class="secondary-action" @click="emit('cancel')">
          <BurnPastIcon name="close" :size="20" />
          <span>Cancel</span>
        </button>
        <button type="button" class="primary-action" :disabled="loading" @click="revealSecret">
          <UIcon v-if="loading" name="i-lucide-loader-2" class="size-5 animate-spin" />
          <BurnPastIcon v-else name="reveal" :size="24" />
          <span>{{ loading ? 'Revealing' : 'Reveal Secret' }}</span>
        </button>
      </div>
    </div>

    <div v-else class="revealed-panel dark-panel">
      <div class="viewer-topbar">
        <button type="button" class="dark-icon-button" aria-label="Back" @click="emit('cancel')">
          <BurnPastIcon name="close" :size="24" />
        </button>
        <span class="dark-icon-button dark-icon-surface" aria-hidden="true">
          <BurnPastIcon name="shield" :size="24" />
        </span>
      </div>

      <div class="revealed-header">
        <div>
          <div class="viewer-mark revealed-flame">
            <BurnPastIcon name="success" :size="40" />
          </div>
          <h1>Secret Revealed</h1>
          <p>{{ metadata.burnAfterReading ? 'This secret will be deleted automatically.' : 'Protect this content after copying it.' }}</p>
        </div>
      </div>

      <pre class="secret-output">{{ decryptedContent }}</pre>

      <div class="revealed-actions">
        <CopyButton :text="decryptedContent" />
        <button type="button" class="secondary-action" @click="downloadSecret">
          <BurnPastIcon name="download" :size="20" />
          <span>Download</span>
        </button>
      </div>

      <button type="button" class="danger-action" disabled>
        <BurnPastIcon name="burn" :size="20" />
        <span>Delete Now</span>
      </button>
    </div>
  </section>
</template>
