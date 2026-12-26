<script setup lang="ts">
import type { AnalyticsWindow, PixelFunction } from '~/composables/useAnalytics'

const config = useRuntimeConfig().public
const gtmId = String(config.gtmId || '')
const gaId = String(config.ga4Id || '')
const pixelId = String(config.metaPixelId || '')
const tagManager = /^GTM-[A-Z0-9]+$/.test(gtmId) ? useScript('https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(gtmId), { trigger: 'manual', warmupStrategy: false }) : null
const ga = /^G-[A-Z0-9]+$/.test(gaId) ? useScript('https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(gaId), { trigger: 'manual', warmupStrategy: false }) : null
const pixel = /^\d+$/.test(pixelId) ? useScript('https://connect.facebook.net/en_US/fbevents.js', { trigger: 'manual', warmupStrategy: false }) : null

onMounted(() => {
  const win = window as unknown as AnalyticsWindow
  const dataLayer = win.dataLayer || (win.dataLayer = [])
  if (!win.gtag) win.gtag = (...args: unknown[]) => { dataLayer.push(args) }

  if (tagManager) {
    win.gtag('js', new Date())
    dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' })
    void tagManager.load()
  }
  if (ga) {
    win.gtag('js', new Date())
    win.gtag('config', gaId)
    void ga.load()
  }
  if (pixel && !win.fbq) {
    const fbq: PixelFunction = Object.assign((...args: unknown[]) => {
      if (fbq.callMethod) fbq.callMethod(...args)
      else fbq.queue.push(args)
    }, { queue: [] as unknown[][], loaded: true, version: '2.0' })
    fbq.push = fbq
    win.fbq = fbq
    win._fbq = fbq
    fbq('init', pixelId)
    fbq('track', 'PageView')
    void pixel.load()
  }
})
</script>

<template>
  <span hidden />
</template>
