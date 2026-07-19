<script setup lang="ts">
useHead({
  script: [
    {
      innerHTML: `(function(){try{var m=localStorage.getItem('burnpast-theme-mode');var d=m==='dark'||(!m&&matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.dataset.theme=d?'dark':'light';document.documentElement.style.colorScheme=d?'dark':'light'}catch(e){}})()`
    }
  ]
})

useHead({
  link: [
    { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
    { rel: 'apple-touch-icon', href: '/logo.png' },
    { rel: 'manifest', href: '/manifest.webmanifest' }
  ],
  meta: [
    { key: 'theme-color', name: 'theme-color', content: '#FAFAF9' },
    { name: 'apple-mobile-web-app-capable', content: 'yes' },
    { name: 'apple-mobile-web-app-title', content: 'BurnPast' }
  ]
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<style>
@import './assets/css/main.css';
</style>
