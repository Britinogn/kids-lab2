<script setup lang="ts">
import { siteContent } from '~/content/site'

const { chatLink, available } = useWhatsApp()
const { track } = useAnalytics()
const config = useRuntimeConfig().public
</script>

<template>
  <footer class="footer">
    <div class="container-wide">
      <div class="footer-grid">
        <div class="footer-brand">
          <Logo reversed />
          <p>Every Child Counts, Every Child Matters.</p>
          <p class="small-note">Personalised online tutoring in Mathematics and English for children from Kindergarten to Middle School.</p>
        </div>
        <nav class="footer-column" aria-label="Explore">
          <h2>Explore</h2>
          <a href="/#about">About Us</a>
          <a href="/#programmes">Programmes</a>
          <a href="/#why-choose-us">Why Choose Us</a>
          <a href="/#enrol">Enrol Now</a>
        </nav>
        <nav class="footer-column" aria-label="Programmes">
          <h2>Programmes</h2>
          <a v-for="programme in siteContent.programmes" :key="programme.name" :href="'/#' + programme.name.toLowerCase().replaceAll(' ', '-')">{{ programme.name }}</a>
        </nav>
        <div class="footer-column">
          <h2>Contact</h2>
          <a v-if="available" :href="chatLink" target="_blank" rel="noopener noreferrer" @click="track('whatsapp_click', { location: 'contact' })">WhatsApp</a>
          <p v-else>WhatsApp: [WhatsApp number]</p>
          <a v-if="config.contactEmail" :href="'mailto:' + config.contactEmail">Email</a>
          <a v-if="config.instagramUrl" :href="String(config.instagramUrl)" target="_blank" rel="noopener noreferrer">Instagram</a>
          <a v-if="config.facebookUrl" :href="String(config.facebookUrl)" target="_blank" rel="noopener noreferrer">Facebook</a>
          <a v-if="config.tiktokUrl" :href="String(config.tiktokUrl)" target="_blank" rel="noopener noreferrer">TikTok</a>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2026 Kiddies HomeLab Online Academy</p>
        <a href="/privacy">Privacy policy</a>
      </div>
    </div>
  </footer>
</template>
