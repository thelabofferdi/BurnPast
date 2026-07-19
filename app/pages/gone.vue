<script setup lang="ts">
useHead({
  title: 'Secret unavailable - BurnPast',
  meta: [
    { name: 'robots', content: 'noindex, nofollow' }
  ]
})
</script>

<template>
  <div class="reader-page">
    <section class="state-panel error-state">
      <div class="gone-mark">
        <BurnPastIcon name="expired" :size="44" />
      </div>
      <h1>This secret is gone.</h1>
      <p>It was either viewed or expired.</p>
      <NuxtLink to="/" class="gone-action">
        <BurnPastIcon name="secret" :size="20" />
        <span>Create a Secret</span>
      </NuxtLink>
      <a href="https://github.com/thelabofferdi/BurnPast#readme" target="_blank" rel="noreferrer" class="learn-link">Learn more</a>
    </section>
  </div>
</template>
