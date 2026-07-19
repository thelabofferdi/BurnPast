<script setup lang="ts">
const props = defineProps<{
  loading?: boolean
}>()

const emit = defineEmits<{
  create: [data: { content: string; expiresIn: number; burnAfterReading: boolean; password?: string }]
}>()

const expirationOptions = [
  { label: '5m', value: 300 },
  { label: '1h', value: 3600 },
  { label: '1d', value: 86400 },
  { label: '7d', value: 604800 },
  { label: '30d', value: 2592000 }
]

const content = ref('')
const expiresIn = ref(3600)
const burnAfterReading = ref(true)
const password = ref('')
const showPassword = ref(false)

const contentBytes = computed(() => new TextEncoder().encode(content.value).length)
const maxBytes = 65536
const canSubmit = computed(() => content.value.trim().length > 0 && contentBytes.value <= maxBytes && !props.loading)
const byteLimitLabel = computed(() => `${contentBytes.value.toLocaleString()} / 64 KB`)

const focusExpiryButton = (index: number, currentTarget: EventTarget | null) => {
  const group = currentTarget instanceof HTMLElement
    ? currentTarget.closest<HTMLElement>('.segmented-control')
    : null
  const buttons = group?.querySelectorAll<HTMLButtonElement>('.segment-button')

  buttons?.[index]?.focus()
}

const selectExpiry = (index: number, currentTarget: EventTarget | null) => {
  const option = expirationOptions[index]
  if (!option) return

  expiresIn.value = option.value
  nextTick(() => focusExpiryButton(index, currentTarget))
}

const handleExpiryKey = (event: KeyboardEvent, index: number) => {
  const lastIndex = expirationOptions.length - 1
  const nextIndex = event.key === 'ArrowRight' || event.key === 'ArrowDown'
    ? index === lastIndex ? 0 : index + 1
    : event.key === 'ArrowLeft' || event.key === 'ArrowUp'
      ? index === 0 ? lastIndex : index - 1
      : null

  if (nextIndex === null) return

  event.preventDefault()
  selectExpiry(nextIndex, event.currentTarget)
}

const handleSubmit = () => {
  if (!canSubmit.value) return

  emit('create', {
    content: content.value,
    expiresIn: expiresIn.value,
    burnAfterReading: burnAfterReading.value,
    password: password.value.trim() || undefined
  })
}
</script>

<template>
  <form class="secret-shell" @submit.prevent="handleSubmit">
    <div class="panel-title">
      <span class="panel-icon"><BurnPastIcon name="secret" :size="24" /></span>
      <div>
        <h2 id="create-title">Create a secret</h2>
        <p>Everything is encrypted locally before upload.</p>
      </div>
    </div>

    <div class="panel-grid">
      <div class="form-column">
        <label class="control-label" for="secret-content">Your secret</label>
        <div class="editor-frame" :class="contentBytes > maxBytes ? 'has-error' : ''">
          <textarea
            id="secret-content"
            v-model="content"
            class="secret-input"
            placeholder="Paste your secret here..."
            spellcheck="false"
            autocomplete="off"
            autocapitalize="off"
            maxlength="65536"
            :aria-describedby="contentBytes > maxBytes ? 'secret-error' : 'secret-hint'"
          />
          <span id="secret-hint" class="editor-hint">Only you own the key.</span>
          <span class="editor-count" :class="contentBytes > maxBytes ? 'is-danger' : ''">{{ byteLimitLabel }}</span>
        </div>
        <p v-if="contentBytes > maxBytes" id="secret-error" class="field-error">This secret is over the size limit.</p>

        <fieldset class="control-panel">
          <legend class="control-label">Expires after</legend>
          <div class="segmented-control" role="radiogroup" aria-label="Expiration">
            <button
              v-for="(option, index) in expirationOptions"
              :key="option.value"
              type="button"
              class="segment-button"
              :class="expiresIn === option.value ? 'is-active' : ''"
              role="radio"
              :aria-checked="expiresIn === option.value"
              :tabindex="expiresIn === option.value ? 0 : -1"
              @click="selectExpiry(index, $event.currentTarget)"
              @keydown="handleExpiryKey($event, index)"
            >
              {{ option.label }}
            </button>
          </div>
          <small>The secret will be permanently deleted after it expires.</small>
        </fieldset>

        <label class="toggle-row">
          <span>
            <strong>Burn after reading</strong>
            <small>Delete the secret immediately after it's viewed.</small>
          </span>
          <input v-model="burnAfterReading" type="checkbox" class="toggle-input" />
        </label>

        <section class="control-panel password-panel">
          <label class="control-label" for="password">
            Password <span>(optional)</span>
          </label>
          <div class="password-field">
            <BurnPastIcon name="lock" :size="20" class="field-icon" />
            <input
              id="password"
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              class="text-field"
              placeholder="Add another layer of protection"
              autocomplete="new-password"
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
        </section>

        <button type="submit" class="primary-action submit-action" :disabled="!canSubmit">
          <UIcon v-if="loading" name="i-lucide-loader-2" class="size-5 animate-spin" />
          <BurnPastIcon v-else name="lock" :size="20" />
          <span>{{ loading ? 'Creating' : 'Create Secure Link' }}</span>
        </button>

        <p class="trust-line"><BurnPastIcon name="key" :size="16" /> Your key is never stored on our servers.</p>
      </div>

      <aside class="status-rail" aria-label="How BurnPast protects a secret">
        <article class="status-block">
          <span class="status-icon encrypted"><BurnPastIcon name="key" :size="24" /></span>
          <div>
            <strong>Key</strong>
            <p>A unique decryption key is generated in your browser. It never leaves your device.</p>
          </div>
        </article>
        <article class="status-block">
          <span class="status-icon private"><BurnPastIcon name="shield" :size="24" /></span>
          <div>
            <strong>Payload</strong>
            <p>Your secret is encrypted with AES-256-GCM before being uploaded.</p>
          </div>
        </article>
        <article class="status-block">
          <span class="status-icon burn"><BurnPastIcon name="reveal" :size="24" /></span>
          <div>
            <strong>Reveal</strong>
            <p>The secret can only be decrypted with your key. After reading, it's gone.</p>
          </div>
        </article>
        <a
          class="how-card"
          href="https://github.com/thelabofferdi/BurnPast#cli"
          target="_blank"
          rel="noreferrer"
          aria-label="Open BurnPast CLI documentation on GitHub"
        >
          <UIcon name="i-lucide-terminal" class="size-4" />
          <span>
            <small>Terminal workflow</small>
            <strong>npm install -g burnpast</strong>
          </span>
          <em>CLI docs</em>
        </a>
      </aside>
    </div>
  </form>
</template>
