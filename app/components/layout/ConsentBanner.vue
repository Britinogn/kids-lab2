<script setup lang="ts">
const { consent, ready, choose, restore } = useConsent()
const config = useRuntimeConfig().public
const enabled = computed(() => Boolean(config.ga4Id || config.metaPixelId))
onMounted(restore)
</script>

<template>
  <aside v-if="enabled && ready && consent === 'unknown'" class="consent" aria-label="Analytics preference">
    <p class="font-bold text-navy">Analytics preference</p>
    <p class="small-note">May we use analytics to understand how visitors use this site?</p>
    <div class="mt-3 flex gap-2">
      <button class="button button-navy" type="button" @click="choose('accepted')">Accept</button>
      <button class="button button-outline" type="button" @click="choose('declined')">Decline</button>
    </div>
  </aside>
</template>
