<script setup lang="ts">
const config = useRuntimeConfig().public
const { chatLink, available } = useWhatsApp()
const { track } = useAnalytics()
const selected = useState<string>('selected-programme', () => '')

useSeoMeta({
  title: 'Online Maths and English Tutoring for Children | ' + config.siteName,
  description: 'Personalised online tutoring for children in Mathematics and English, from Kindergarten to Middle School. Explore our Maths programmes and enquire with Kiddies HomeLab.',
  ogTitle: 'Online Maths and English Tutoring for Children | ' + config.siteName,
  ogDescription: 'Personalised online Maths and English tutoring for children from Kindergarten to Middle School.',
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
const enrolContacts = computed(() => [
  {
    title: 'WhatsApp',
    value: available.value ? String(config.whatsappNumber) : '[WhatsApp number]',
    href: available.value ? chatLink.value : '',
    kind: 'whatsapp',
  },
  ...(config.contactEmail ? [{
    title: 'Email',
    value: String(config.contactEmail),
    href: 'mailto:' + config.contactEmail,
    kind: 'email',
  }] : []),
  ...(config.instagramUrl ? [{
    title: 'Instagram',
    value: 'Visit Instagram',
    href: String(config.instagramUrl),
    kind: 'instagram',
  }] : []),
  ...(config.facebookUrl ? [{
    title: 'Facebook',
    value: 'Visit Facebook',
    href: String(config.facebookUrl),
    kind: 'facebook',
  }] : []),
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
        { '@type': 'EducationalOrganization', name: config.siteName, description: 'Personalised online Maths and English tutoring for children from Kindergarten to Middle School.', ...(siteUrl ? { url: siteUrl, logo: siteUrl + '/favicon.svg' } : {}), ...((config.instagramUrl || config.facebookUrl || config.tiktokUrl) ? { sameAs: [config.instagramUrl, config.facebookUrl, config.tiktokUrl].filter(Boolean) } : {}), ...(config.contactEmail ? { contactPoint: { '@type': 'ContactPoint', email: config.contactEmail } } : {}) },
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
      <div class="container-wide enrol-layout">
        <div class="enrol-intro">
          <p class="eyebrow">Enrol now</p>
          <h2 id="enrol-heading" class="enrol-title">Enrol your child</h2>
          <p class="enrol-lead">Tell us a little about your child and the programme you are interested in. We will reply to you directly.</p>
          <div class="enrol-contact-list">
            <a
              v-for="contact in enrolContacts"
              :key="contact.title"
              class="enrol-contact"
              :class="'enrol-contact--' + contact.kind"
              :href="contact.href || undefined"
              :target="contact.href && contact.kind !== 'email' ? '_blank' : undefined"
              :rel="contact.href && contact.kind !== 'email' ? 'noopener noreferrer' : undefined"
              @click="contact.kind === 'whatsapp' && available && track('whatsapp_click', { location: 'contact' })"
            >
              <span class="enrol-contact-icon" aria-hidden="true">
                <IconSet v-if="contact.kind === 'whatsapp'" name="chat" />
                <IconSet v-else-if="contact.kind === 'email'" name="mail" />
                <span v-else>{{ contact.kind === 'instagram' ? 'IG' : 'f' }}</span>
              </span>
              <span class="enrol-contact-copy">
                <strong>{{ contact.title }}</strong>
                <small>{{ contact.value }}</small>
              </span>
            </a>
          </div>
          <div class="enrol-contact enrol-next">
            <span class="enrol-contact-icon" aria-hidden="true"><IconSet name="book" /></span>
            <span class="enrol-contact-copy">
              <strong>How enrolment works</strong>
              <small>Message us to discuss your child, agree on a programme, schedule and fees, then begin lessons.</small>
            </span>
          </div>
        </div>
        <LazyEnrolmentForm hydrate-on-visible />
      </div>
    </section>

    <section class="section-space" aria-labelledby="contact-heading">
      <div class="container-wide">
        <p class="eyebrow contact-eyebrow">Contact</p>
        <h2 id="contact-heading" class="contact-heading">Get in touch</h2>
        <div v-if="contacts.length" class="contact-grid">
          <a
            v-for="contact in contacts"
            :key="contact.title"
            class="contact-card"
            :href="contact.href"
            :target="contact.external ? '_blank' : undefined"
            :rel="contact.external ? 'noopener noreferrer' : undefined"
            @click="contact.title === 'WhatsApp' && track('whatsapp_click', { location: 'contact' })"
          >
            <span class="contact-card-icon" :class="'contact-card-icon--' + contact.title.toLowerCase()" aria-hidden="true">
              <IconSet v-if="contact.title === 'WhatsApp'" name="chat" />
              <IconSet v-else-if="contact.title === 'Email'" name="mail" />
              <span v-else>{{ contact.title === 'Instagram' ? 'IG' : contact.title === 'Facebook' ? 'f' : 'TT' }}</span>
            </span>
            <span class="contact-card-copy">
              <strong>{{ contact.title }}</strong>
              <small>{{ contact.title === 'WhatsApp' ? contact.value : contact.title === 'Email' ? contact.value : 'Visit ' + contact.title }}</small>
            </span>
          </a>
        </div>
        <p v-else class="small-note">[Contact details to be confirmed]</p>
      </div>
    </section>
  </main>
</template>
