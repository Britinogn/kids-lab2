<script setup lang="ts">
withDefaults(defineProps<{
  src: string
  alt: string
  caption: string
  warm?: boolean
  priority?: boolean
  fit?: 'contain' | 'cover'
  objectPosition?: string
}>(), {
  fit: 'contain',
  objectPosition: 'center',
})
</script>

<template>
  <div class="photo-slot" :class="[fit === 'cover' ? 'photo-slot--cover' : 'photo-slot--contain', { 'photo-warm': warm }]">
    <NuxtImg
      v-if="src"
      :src="src"
      :alt="alt"
      :loading="priority ? 'eager' : 'lazy'"
      :preload="priority"
      :sizes="priority ? '(max-width: 767px) 82vw, (max-width: 1024px) 50vw, 460px' : '(max-width: 767px) 100vw, (max-width: 1024px) 50vw, 600px'"
      :style="{ objectPosition }"
    />
    <span v-else>{{ caption }}</span>
  </div>
</template>
