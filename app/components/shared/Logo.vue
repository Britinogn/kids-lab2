<script setup lang="ts">
defineProps<{ reversed?: boolean }>()
const config = useRuntimeConfig().public
const brand = computed(() => String(config.siteName).replace(/ Online Academy$/, ''))
</script>

<template>
  <a class="logo" href="/#home" :class="{ 'logo-reversed': reversed }" :aria-label="config.siteName + ' home'">
    <svg width="44" height="44" viewBox="0 0 64 64" aria-hidden="true">
      <path d="M32 3 62 27h-6v34H8V27H2Z" fill="#FFC524" />
      <path d="M14 31c7-2 13-1 17 3v20c-4-4-10-5-17-3Zm36 0c-7-2-13-1-17 3v20c4-4 10-5 17-3Z" fill="#161245" />
    </svg>
    <span><strong>{{ brand }}</strong><small>Online Academy</small></span>
  </a>
</template>
