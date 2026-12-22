<script setup lang="ts">
const { chatLink, available } = useWhatsApp()
const { track } = useAnalytics()
</script>

<template>
  <footer class="footer">
    <div class="container-wide flex flex-wrap items-center justify-between gap-6">
      <Logo reversed />
      <p>Every Child Counts, Every Child Matters.</p>
      <p class="small-note text-lavender">Mathematics and English · Kindergarten to Middle School</p>
      <div class="flex flex-wrap gap-5">
        <a :href="chatLink" :target="available ? '_blank' : undefined" :rel="available ? 'noopener noreferrer' : undefined" @click="track('whatsapp_click', { location: 'contact' })">WhatsApp</a>
        <a href="/privacy">Privacy policy</a>
      </div>
    </div>
  </footer>
</template>
