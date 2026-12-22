<script setup lang="ts">
const { chatLink, available } = useWhatsApp()
const { track } = useAnalytics()
const formVisible = ref(false)
let observer: IntersectionObserver | undefined

onMounted(() => {
  const section = document.getElementById('enrol')
  if (!section || !('IntersectionObserver' in window)) return
  observer = new IntersectionObserver(([entry]) => {
    formVisible.value = entry?.isIntersecting ?? false
  })
  observer.observe(section)
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <a v-show="!formVisible" class="wa-float" :href="chatLink" :target="available ? '_blank' : undefined" :rel="available ? 'noopener noreferrer' : undefined" aria-label="WhatsApp us" @click="track('whatsapp_click', { location: 'float' })">
    <IconSet name="chat" /><span>WhatsApp us</span>
  </a>
</template>
