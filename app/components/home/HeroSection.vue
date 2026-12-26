<script setup lang="ts">
import { siteContent } from '~/content/site'

const { chatLink, available } = useWhatsApp()
const { track } = useAnalytics()
const config = useRuntimeConfig().public
const lead = computed(() => siteContent.hero.lead.replace('Kiddies HomeLab Online Academy', String(config.siteName)))
</script>

<template>
  <section id="home" class="hero grid-pattern" aria-labelledby="hero-heading">
    <svg class="hero-doodle" style="top: 12%; left: 28%; width: 34px" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
      <path d="m20 2 4 13 14 5-14 4-4 14-5-14L2 20l13-5z" />
    </svg>
    <svg class="hero-doodle" style="bottom: 18px; left: 26%; width: 80px" viewBox="0 0 80 44" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
      <ellipse cx="40" cy="22" rx="35" ry="10" transform="rotate(-22 40 22)" />
      <circle cx="40" cy="22" r="15" />
    </svg>
    <div class="container-wide hero-grid">
    <div class="hero-copy">
      <h1 id="hero-heading">
        Every Child <span class="text-gold">Counts</span>,<br>
        Every Child Matters.
      </h1>

      <p class="hero-lead">{{ lead }}</p>
      <p class="hero-sub">{{ siteContent.hero.sub }}</p>

      <div class="hero-actions">
        <a
          class="button button-gold"
          href="#enrol"
          @click="track('enrol_cta_click'); track('scroll_to_enrol')"
        >
          Enrol Your Child
        </a>

        <a
          class="button button-light"
          :href="chatLink"
          :target="available ? '_blank' : undefined"
          :rel="available ? 'noopener noreferrer' : undefined"
          @click="track('whatsapp_click', { location: 'hero' })"
        >
          Chat on WhatsApp
        </a>
      </div>
    </div>

  <ImageSlot
    v-bind="siteContent.images.hero"
    src="/images/heroimg.jpeg"
    class="hero-photo hero-photo--rectangle"
    fit="cover"
    priority
  />
</div>
    <svg class="hero-wave" viewBox="0 0 1440 32" preserveAspectRatio="none" aria-hidden="true">
      <path fill="currentColor" d="M0 20C280 2 470 29 740 18S1180 2 1440 15V32H0Z" />
    </svg>
  </section>
</template>
