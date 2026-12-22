<script setup lang="ts">
defineProps<{ error: { statusCode?: number } }>()
useSeoMeta({ title: 'Page not found | Kiddies HomeLab', robots: 'noindex, nofollow' })
</script>

<template>
  <main id="main" class="section-space">
    <div class="container-wide stack">
      <h1>Page not found</h1>
      <p>The page you are looking for is unavailable.</p>
      <div><a class="button button-navy" href="/">Return to home</a></div>
    </div>
  </main>
</template>
