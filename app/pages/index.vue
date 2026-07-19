<script setup lang="ts">
const { createPaste } = usePaste()
const {
  generateKey,
  keyToFragment,
  encrypt,
  generatePasswordSalt,
  generateRevealToken,
  hashRevealToken,
  derivePasswordMaterial,
  derivePasswordProtectedKey
} = useCrypto()
const { copy, copied } = useClipboard()

const loading = ref(false)
const showProcessing = ref(false)
const createdLink = ref('')
const createdExpiresAt = ref<number | null>(null)
const error = ref('')
const toast = ref('')
let processingTimer: ReturnType<typeof setTimeout> | undefined
let toastTimer: ReturnType<typeof setTimeout> | undefined
const createRegion = useTemplateRef<HTMLElement>('createRegion')

const expiryLabel = computed(() => {
  if (!createdExpiresAt.value) return ''

  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short'
  }).format(new Date(createdExpiresAt.value))
})

const handleCreatePaste = async (data: { content: string; expiresIn: number; burnAfterReading: boolean; password?: string }) => {
  loading.value = true
  showProcessing.value = false
  error.value = ''
  processingTimer = setTimeout(() => {
    showProcessing.value = true
  }, 350)

  try {
    const key = await generateKey()
    const passwordSalt = data.password ? generatePasswordSalt() : undefined
    const passwordMaterial = data.password && passwordSalt
      ? await derivePasswordMaterial(data.password, passwordSalt)
      : undefined
    const contentKey = passwordMaterial
      ? await derivePasswordProtectedKey(key, passwordMaterial.contentKeySalt)
      : key
    const encrypted = await encrypt(data.content, contentKey)
    const passwordHash = passwordMaterial?.verifier
    const revealToken = generateRevealToken()
    const revealTokenHash = await hashRevealToken(revealToken)

    const response = await createPaste({
      encryptedContent: encrypted.encryptedContent,
      iv: encrypted.iv,
      expiresIn: data.expiresIn,
      burnAfterReading: data.burnAfterReading,
      passwordHash,
      passwordSalt,
      revealTokenHash
    })

    const fragment = await keyToFragment(key)
    createdLink.value = `${window.location.origin}/${response.id}#${fragment}.${revealToken}`
    createdExpiresAt.value = response.expiresAt
  } catch (err: any) {
    error.value = err?.data?.message || err?.message || 'Unable to create secret.'
  } finally {
    if (processingTimer) clearTimeout(processingTimer)
    loading.value = false
    showProcessing.value = false
  }
}

const showToast = (message: string) => {
  toast.value = message
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toast.value = ''
  }, 4500)
}

const copyLink = async () => {
  try {
    await copy(createdLink.value)
    showToast('Secure link copied.')
  } catch {
    showToast('Clipboard permission denied. Copy the link manually.')
  }
}

const shareLink = async () => {
  if (navigator.share) {
    await navigator.share({
      title: 'BurnPast secret',
      text: 'A secure BurnPast secret is ready.',
      url: createdLink.value
    })
  } else {
    await copyLink()
  }
}

const reset = () => {
  createdLink.value = ''
  createdExpiresAt.value = null
  error.value = ''
  toast.value = ''
  nextTick(() => createRegion.value?.focus())
}

onBeforeUnmount(() => {
  if (processingTimer) clearTimeout(processingTimer)
  if (toastTimer) clearTimeout(toastTimer)
})

useHead({
  title: 'BurnPast',
  meta: [
    { name: 'description', content: 'Encrypted one-time secret sharing.' }
  ]
})
</script>

<template>
  <div class="home-page">
    <section class="hero-manifest" aria-labelledby="home-title">
      <p class="eyebrow">BurnPast</p>
      <h1 id="home-title">Share secrets.<br><em>Not trust.</em></h1>
      <p class="hero-lead">Client-side encrypted. Burn after reading. Beautifully simple.</p>

      <div class="hero-actions">
        <a href="#create" class="primary-action hero-cta">
          <BurnPastIcon name="lock" :size="20" />
          <span>Create a secret</span>
        </a>
        <a href="https://github.com/thelabofferdi/BurnPast" target="_blank" rel="noreferrer" class="secondary-action">
          <UIcon name="i-lucide-github" class="size-4" />
          <span>View on GitHub</span>
        </a>
      </div>

      <div id="features" class="proof-grid" aria-label="Security guarantees">
        <article>
          <span><BurnPastIcon name="shield" :size="24" /></span>
          <strong>End-to-end encryption</strong>
          <small>Your data is encrypted in your browser.</small>
        </article>
        <article>
          <span><BurnPastIcon name="burn" :size="24" /></span>
          <strong>Burn after reading</strong>
          <small>Secrets disappear after they are read.</small>
        </article>
        <article>
          <span><BurnPastIcon name="expired" :size="24" /></span>
          <strong>No tracks. No logs.</strong>
          <small>We do not store what you share.</small>
        </article>
        <article>
          <span><BurnPastIcon name="key" :size="24" /></span>
          <strong>You own the key</strong>
          <small>Only the URL fragment can unlock it.</small>
        </article>
      </div>

      <aside id="security" class="security-note">
        <span><BurnPastIcon name="shield" :size="24" /></span>
        <div>
          <strong>Security is our priority</strong>
          <small>BurnPast is open source and auditable. Your trust is earned, not assumed.</small>
        </div>
      </aside>
    </section>

    <section id="create" ref="createRegion" class="product-panel" tabindex="-1" aria-labelledby="create-title">
      <div v-if="error" class="alert error-alert" role="alert">
        <BurnPastIcon name="warning" :size="20" />
        <span>{{ error }}</span>
      </div>

      <Transition name="fade" mode="out-in">
        <section v-if="loading && !createdLink && showProcessing" key="encrypting" class="processing-panel" aria-live="polite">
          <div class="processing-mark">
            <BurnPastIcon name="lock" :size="32" />
          </div>
          <p class="eyebrow">Encrypting...</p>
          <h2>Your secret is being encrypted locally.</h2>
          <ol class="process-list">
            <li><BurnPastIcon name="success" :size="20" /> Encrypting</li>
            <li><BurnPastIcon name="success" :size="20" /> Generating key</li>
            <li><BurnPastIcon name="upload" :size="20" /> Uploading</li>
            <li><BurnPastIcon name="shield" :size="20" /> Almost done</li>
          </ol>
          <div class="processing-note">
            <BurnPastIcon name="shield" :size="24" />
            <span>Everything stays on your device until it's uploaded.</span>
          </div>
        </section>

        <section v-else-if="createdLink" key="created" class="result-panel" aria-live="polite">
          <div class="result-header">
            <div class="success-mark">
              <BurnPastIcon name="success" :size="32" />
            </div>
            <div>
              <p class="eyebrow">Secret Ready</p>
              <h2>Your secure link is ready to share.</h2>
              <p v-if="expiryLabel">Expires {{ expiryLabel }}</p>
            </div>
          </div>

          <div class="link-box">
            <input :value="createdLink" readonly class="link-input" aria-label="Secure link" />
            <button type="button" class="icon-button copy-action" :aria-label="copied ? 'Copied' : 'Copy link'" @click="copyLink">
              <BurnPastIcon :name="copied ? 'success' : 'copy'" :size="20" />
            </button>
          </div>

          <div class="secure-info-card">
            <BurnPastIcon name="link" :size="20" />
            <div>
              <strong>The key is in the link.</strong>
              <span>Anyone with the link can decrypt.</span>
            </div>
          </div>

          <div class="action-dock" aria-label="Secret actions">
            <button type="button" @click="copyLink">
              <span><BurnPastIcon :name="copied ? 'success' : 'copy'" :size="24" /></span>
              <small>Copy Link</small>
            </button>
            <button type="button" disabled>
              <span><BurnPastIcon name="qr-code" :size="24" /></span>
              <small>QR Code</small>
            </button>
            <button type="button" @click="shareLink">
              <span><BurnPastIcon name="share" :size="24" /></span>
              <small>Share</small>
            </button>
            <button type="button" @click="reset">
              <span><BurnPastIcon name="secret" :size="24" /></span>
              <small>New Secret</small>
            </button>
          </div>

          <div class="result-actions">
            <button type="button" class="primary-action" @click="copyLink">
              <BurnPastIcon :name="copied ? 'success' : 'copy'" :size="20" />
              <span>{{ copied ? 'Secure link copied.' : 'Copy Link' }}</span>
            </button>
            <button type="button" class="secondary-action" @click="reset">
              <BurnPastIcon name="secret" :size="20" />
              <span>Create Another</span>
            </button>
          </div>
        </section>

        <PasteForm v-else key="form" :loading="loading" @create="handleCreatePaste" />
      </Transition>
    </section>

    <Transition name="toast">
      <div v-if="toast" class="toast" role="status" aria-live="polite">
        <BurnPastIcon :name="toast === 'Secure link copied.' ? 'success' : 'warning'" :size="20" />
        <span>{{ toast }}</span>
      </div>
    </Transition>
  </div>
</template>
