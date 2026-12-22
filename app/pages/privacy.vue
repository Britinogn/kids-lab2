<script setup lang="ts">
import { siteContent } from '~/content/site'

useSeoMeta({ title: 'Privacy policy | Kiddies HomeLab', description: 'Privacy policy for Kiddies HomeLab Online Academy.' })
const config = useRuntimeConfig().public
useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Privacy policy',
      ...(config.siteUrl ? { url: String(config.siteUrl).replace(/\/$/, '') + '/privacy' } : {}),
    }).replace(/</g, '\\u003c'),
  }],
})
</script>

<template>
  <main id="main" class="section-space">
    <div class="container-wide stack">
      <h1>Privacy policy</h1>
      <p>{{ siteContent.privacy }}</p>
      <div><a class="button button-outline" href="/">Return to home</a></div>
    </div>
  </main>
</template>
