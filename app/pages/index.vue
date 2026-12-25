<script setup lang="ts">
const config = useRuntimeConfig().public
const { chatLink, available } = useWhatsApp()
const { track } = useAnalytics()
const selected = useState<string>('selected-programme', () => '')

useSeoMeta({
  title: 'Online Maths and English Tutoring | ' + config.siteName,
  description: 'Personalised online Mathematics and English tutoring for children from Kindergarten to Middle School. Explore programmes and enquire with Kiddies HomeLab.',
  ogTitle: 'Online Maths and English Tutoring | ' + config.siteName,
  ogDescription: 'Personalised online tutoring in Mathematics and English from Kindergarten to Middle School.',
  ogType: 'website',
  ogImage: '/og-image.png',
  twitterCard: 'summary_large_image',
})

function onHomeClick(event: MouseEvent) {
  const target = event.target instanceof Element ? event.target.closest<HTMLElement>('a[data-programme], a[data-action], a[data-whatsapp]') : null
  if (!target) return
  if (target.dataset.programme) {
    selected.value = target.dataset.programme
    track('programme_enquiry_click', { programme: target.dataset.programme })
    track('scroll_to_enrol')
  }
  if (target.dataset.action === 'enrol') track('enrol_cta_click')
  if (target.dataset.whatsapp) track('whatsapp_click', { location: target.dataset.whatsapp })
}

const contacts = computed(() => [
  ...(available.value ? [{ title: 'WhatsApp', value: String(config.whatsappNumber), href: chatLink.value, action: 'Start a chat', external: true }] : []),
  ...(config.contactEmail ? [{ title: 'Email', value: String(config.contactEmail), href: 'mailto:' + config.contactEmail, action: 'Send an email', external: false }] : []),
  ...(config.instagramUrl ? [{ title: 'Instagram', value: 'Instagram', href: String(config.instagramUrl), action: 'Follow us', external: true }] : []),
  ...(config.facebookUrl ? [{ title: 'Facebook', value: 'Facebook', href: String(config.facebookUrl), action: 'Follow us', external: true }] : []),
  ...(config.tiktokUrl ? [{ title: 'TikTok', value: 'TikTok', href: String(config.tiktokUrl), action: 'Follow us', external: true }] : []),
])

const siteUrl = String(config.siteUrl || '').replace(/\/$/, '')
useHead({
  link: computed(() => siteUrl ? [{ rel: 'canonical', href: siteUrl + '/' }] : []),
  meta: computed(() => config.searchConsoleVerification ? [{ name: 'google-site-verification', content: String(config.searchConsoleVerification) }] : []),
  script: computed(() => [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'EducationalOrganization', name: config.siteName, description: 'Online Mathematics and English tutoring for children.', ...(siteUrl ? { url: siteUrl, logo: siteUrl + '/favicon.svg' } : {}), ...((config.instagramUrl || config.facebookUrl || config.tiktokUrl) ? { sameAs: [config.instagramUrl, config.facebookUrl, config.tiktokUrl].filter(Boolean) } : {}), ...(config.contactEmail ? { contactPoint: { '@type': 'ContactPoint', email: config.contactEmail } } : {}) },
        { '@type': 'WebSite', name: config.siteName, ...(siteUrl ? { url: siteUrl + '/' } : {}) },
        { '@type': 'WebPage', name: 'Online Maths and English Tutoring', ...(siteUrl ? { url: siteUrl + '/' } : {}) },
      ],
    }).replace(/</g, '\\u003c'),
  }]),
})
</script>

<template>
  <main id="main" @click="onHomeClick">
    <HeroSection />
    <LevelsStrip />

    <LazyHomeInformation hydrate-never />

    <section id="enrol" class="section-space enrol-section" aria-labelledby="enrol-heading">
      <div class="container-wide split">
        <div class="stack"><h2 id="enrol-heading">Tell us about your child.</h2><p>Send an enquiry and we will reply on WhatsApp or by email.</p><p class="small-note">[Confirm reply time and enrolment steps]</p></div>
        <LazyEnrolmentForm hydrate-on-visible />
      </div>
    </section>

    <section class="section-space" aria-labelledby="contact-heading">
      <div class="container-wide">
        <h2 id="contact-heading" class="section-heading">Talk to us</h2>
        <div v-if="contacts.length" class="three-grid">
          <article v-for="contact in contacts" :key="contact.title" class="card stack">
            <h3>{{ contact.title }}</h3><p class="small-note">{{ contact.value }}</p>
            <a class="button button-outline" :href="contact.href" :target="contact.external ? '_blank' : undefined" :rel="contact.external ? 'noopener noreferrer' : undefined" @click="contact.title === 'WhatsApp' && track('whatsapp_click', { location: 'contact' })">{{ contact.action }}</a>
          </article>
        </div>
        <p v-else class="small-note">[Contact details to be confirmed]</p>
      </div>
    </section>
  </main>
</template>
