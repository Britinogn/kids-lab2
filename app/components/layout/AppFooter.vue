<script setup lang="ts">
const { chatLink, available } = useWhatsApp()
const { track } = useAnalytics()
const config = useRuntimeConfig().public

const socialLinks = computed(() => [
  ...(config.contactEmail ? [{ label: 'Email', href: 'mailto:' + config.contactEmail, icon: 'mail' as const }] : []),
  ...(config.facebookUrl ? [{ label: 'Facebook', href: String(config.facebookUrl), icon: 'facebook' as const }] : []),
  ...(config.instagramUrl ? [{ label: 'Instagram', href: String(config.instagramUrl), icon: 'instagram' as const }] : []),
  ...(config.tiktokUrl ? [{ label: 'TikTok', href: String(config.tiktokUrl), icon: 'tiktok' as const }] : []),
  ...(available.value ? [{ label: 'WhatsApp', href: chatLink.value, icon: 'chat' as const }] : []),
])
const developerLinks = computed(() => [
  { label: 'Instagram', href: String(config.developerInstagramUrl || ''), icon: 'instagram' as const },
  { label: 'Email', href: String(config.developerEmail || ''), icon: 'mail' as const },
  { label: 'LinkedIn', href: String(config.developerLinkedinUrl || ''), icon: 'linkedin' as const },
  { label: 'Twitter', href: String(config.developerTwitterUrl || ''), icon: 'twitter' as const },
])

function backToTop() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
}
</script>

<template>
  <footer class="footer">
    <div class="container-wide">
      <div class="footer-grid">
        <div class="footer-brand">
          <Logo reversed />
          <p class="footer-tagline">Every Child Counts, Every Child Matters.</p>
          <p class="small-note">Personalised online tutoring in Mathematics and English for children from Kindergarten to Middle School.</p>
        </div>

        <nav class="footer-column" aria-label="Quick links">
          <h2>Quick links</h2>
          <a href="/#home">Home</a>
          <a href="/#about">About Us</a>
          <a href="/#programmes">Programmes</a>
          <a href="/#why-choose-us">Why Choose Us</a>
          <a href="/#testimonials">From Parents</a>
          <a href="/#enrol">Enrol Now</a>
        </nav>

        <div class="footer-column footer-contact">
          <h2>Get in touch</h2>
          <a v-if="available" :href="chatLink" target="_blank" rel="noopener noreferrer" @click="track('whatsapp_click', { location: 'contact' })">
            <IconSet name="chat" /><span>{{ config.whatsappNumber }}</span>
          </a>
          <p v-else><IconSet name="chat" /><span>WhatsApp: [WhatsApp number]</span></p>
          <a v-if="config.contactEmail" :href="'mailto:' + config.contactEmail">
            <IconSet name="mail" /><span>{{ config.contactEmail }}</span>
          </a>
          <div v-if="socialLinks.length" class="footer-social-links footer-contact-icons">
            <a
              v-for="social in socialLinks"
              :key="social.label"
              :href="social.href"
              :target="social.label === 'Email' ? undefined : '_blank'"
              :rel="social.label === 'Email' ? undefined : 'noopener noreferrer'"
              :aria-label="social.label"
              :title="social.label"
              @click="social.label === 'WhatsApp' && track('whatsapp_click', { location: 'contact' })"
            >
              <IconSet :name="social.icon" />
            </a>
          </div>
        </div>

        <aside class="footer-social-panel" aria-label="Website developer">
          <h2>Developed and Maintained By</h2>
          <p class="footer-developer-name">Tino Ctemz</p>
          <div class="footer-social-links">
            <template v-for="social in developerLinks" :key="social.label">
              <a
                v-if="social.href"
                :href="social.href"
                :target="social.label === 'Email' ? undefined : '_blank'"
                :rel="social.label === 'Email' ? undefined : 'noopener noreferrer'"
                :aria-label="social.label"
                :title="social.label"
              >
                <IconSet :name="social.icon" />
              </a>
              <span v-else class="footer-social-link-unconfigured" role="img" :aria-label="social.label + ' link not configured'" :title="social.label">
                <IconSet :name="social.icon" />
              </span>
            </template>
          </div>
        </aside>
      </div>

      <div class="footer-bottom">
        <p>© 2026 Kiddies HomeLab Online Academy</p>
        <div class="footer-bottom-actions">
          <a href="/privacy">Privacy policy</a>
          <button class="back-to-top" type="button" @click="backToTop">
            <IconSet name="arrow-up" />
            <span>Back to top</span>
          </button>
        </div>
      </div>
    </div>
  </footer>
</template>
