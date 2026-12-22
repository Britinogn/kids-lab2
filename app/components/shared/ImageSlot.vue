<script setup lang="ts">
defineProps<{ src: string; alt: string; caption: string; warm?: boolean; priority?: boolean }>()
</script>

<template>
  <div class="photo-slot" :class="{ 'photo-warm': warm }">
    <NuxtImg v-if="src" :src="src" :alt="alt" :loading="priority ? 'eager' : 'lazy'" :preload="priority" width="460" height="460" />
    <span v-else>{{ caption }}</span>
  </div>
</template>
