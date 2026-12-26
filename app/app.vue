<script setup lang="ts">
import headingFont from '@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-standard-normal.woff2?url'
import bodyFont from '@fontsource-variable/figtree/files/figtree-latin-wght-normal.woff2?url'

useHead({
  link: [
    { rel: 'preload', as: 'font', type: 'font/woff2', crossorigin: 'anonymous', href: headingFont },
    { rel: 'preload', as: 'font', type: 'font/woff2', crossorigin: 'anonymous', href: bodyFont },
  ],
})
const { consent } = useConsent()
const config = useRuntimeConfig().public
const loadAnalytics = computed(() => consent.value === 'accepted' && Boolean(config.gtmId || config.ga4Id || config.metaPixelId))
</script>

<template>
  <div>
    <NuxtRouteAnnouncer />
    <AppHeader />
    <NuxtPage />
    <LazyAppFooter hydrate-on-visible />
    <WhatsAppFloat />
    <ConsentBanner />
    <LazyAnalyticsLoader v-if="loadAnalytics" />
  </div>
</template>
