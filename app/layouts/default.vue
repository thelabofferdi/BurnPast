<script setup lang="ts">
const { mode, resolvedTheme, toggleTheme, useSystemTheme, initializeTheme, stopTheme } = useTheme()

const themeIcon = computed(() => resolvedTheme.value === 'dark' ? 'i-lucide-moon' : 'i-lucide-sun')
const themeLabel = computed(() => {
  const source = mode.value === 'system' ? 'device' : 'manual'
  return `Theme: ${resolvedTheme.value} (${source}). Click to switch, double click for automatic.`
})

useHead({
  meta: [
    {
      key: 'theme-color',
      name: 'theme-color',
      content: computed(() => resolvedTheme.value === 'dark' ? '#121317' : '#FAFAF9')
    }
  ]
})

onMounted(() => {
  initializeTheme()
})

onBeforeUnmount(() => {
  stopTheme()
})
</script>

<template>
  <div class="app-shell">
    <header class="app-header">
      <NuxtLink to="/" class="brand-link" aria-label="BurnPast home">
        <BurnPastLogo asset="wordmarkLight" :width="180" :height="48" class="brand-wordmark brand-wordmark-light" />
        <BurnPastLogo asset="wordmarkDark" :width="180" :height="48" class="brand-wordmark brand-wordmark-dark" />
        <BurnPastLogo asset="brandMark" :width="44" :height="44" class="brand-mark brand-mark-light" />
        <BurnPastLogo asset="brandMarkLight" :width="44" :height="44" class="brand-mark brand-mark-dark" />
      </NuxtLink>

      <nav class="header-nav" aria-label="Primary navigation">
        <a href="#features">Features</a>
        <a href="#security">Security</a>
        <a href="https://github.com/thelabofferdi/BurnPast#readme" target="_blank" rel="noreferrer">Docs</a>
        <a href="https://github.com/thelabofferdi/BurnPast" target="_blank" rel="noreferrer">GitHub</a>
      </nav>

      <div class="header-actions">
        <button
          type="button"
          class="theme-button"
          :aria-label="themeLabel"
          :title="themeLabel"
          @click="toggleTheme"
          @dblclick="useSystemTheme"
        >
          <UIcon :name="themeIcon" class="size-5" />
        </button>
        <a href="#create" class="open-app-button">Open App</a>
      </div>
    </header>

    <main class="app-main">
      <slot />
    </main>

    <footer class="app-footer">
      <span>© 2026 BurnPast</span>
      <span>Open source. Private by design. Built for everyone.</span>
      <span class="footer-links">
        <a href="#privacy">Privacy</a>
        <a href="#terms">Terms</a>
        <a href="#security">Security</a>
        <a href="https://github.com/thelabofferdi/BurnPast/issues" target="_blank" rel="noreferrer">Contact</a>
      </span>
    </footer>
  </div>
</template>
