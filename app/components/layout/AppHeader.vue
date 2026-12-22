<script setup lang="ts">
import { siteContent } from '~/content/site'

const open = ref(false)
const toggle = ref<HTMLButtonElement | null>(null)
const menu = ref<HTMLElement | null>(null)
const { chatLink } = useWhatsApp()
const { track } = useAnalytics()

async function setOpen(value: boolean) {
  open.value = value
  await nextTick()
  if (value) menu.value?.querySelector<HTMLElement>('a, button')?.focus()
  else toggle.value?.focus()
}

function onKey(event: KeyboardEvent) {
  if (!open.value) return
  if (event.key === 'Escape') {
    event.preventDefault()
    void setOpen(false)
  }
  if (event.key !== 'Tab') return
  const items = menu.value?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
  if (!items?.length) return
  const first = items[0]
  const last = items[items.length - 1]
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last?.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first?.focus()
  }
}

function closeForNavigation() {
  open.value = false
}

watch(open, value => {
  if (import.meta.client) document.body.style.overflow = value ? 'hidden' : ''
})
onMounted(() => document.addEventListener('keydown', onKey))
onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKey)
  document.body.style.overflow = ''
})
</script>

<template>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="container-wide header-inner">
      <Logo />
      <nav class="desktop-nav" aria-label="Main navigation">
        <a v-for="item in siteContent.nav" :key="item.href" :href="item.href">{{ item.label }}</a>
        <a class="button button-gold" href="/#enrol" @click="track('enrol_cta_click')">Enrol Now</a>
      </nav>
      <button ref="toggle" class="menu-toggle" type="button" :aria-expanded="open" aria-controls="mobile-menu" :aria-label="open ? 'Close menu' : 'Open menu'" @click="setOpen(!open)">
        <IconSet :name="open ? 'close' : 'menu'" />
      </button>
    </div>
    <nav v-if="open" id="mobile-menu" ref="menu" class="mobile-nav" aria-label="Mobile navigation">
      <button type="button" class="button button-outline" @click="setOpen(false)">Close menu</button>
      <a v-for="item in siteContent.nav" :key="item.href" :href="item.href" @click="closeForNavigation">{{ item.label }}</a>
      <div class="stack mt-auto">
        <a class="button button-gold" href="/#enrol" @click="closeForNavigation(); track('enrol_cta_click')">Enrol Now</a>
        <a class="button button-outline" :href="chatLink" target="_blank" rel="noopener noreferrer" @click="closeForNavigation(); track('whatsapp_click', { location: 'contact' })">Chat on WhatsApp</a>
      </div>
    </nav>
  </header>
</template>
