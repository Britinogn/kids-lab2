// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: false },
  modules: ['@nuxt/image', '@nuxt/fonts', '@nuxtjs/seo', '@nuxt/scripts', '@nuxt/eslint'],
  css: ['~/assets/css/main.css'],
  components: [{ path: '~/components', pathPrefix: false }],
  typescript: { strict: true },
  app: {
    head: {
      titleTemplate: '%s',
      htmlAttrs: { lang: 'en' },
      meta: [{ name: 'theme-color', content: '#161245' }],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'manifest', href: '/site.webmanifest' },
      ],
    },
  },
  runtimeConfig: {
    public: {
      siteUrl: '',
      siteName: 'Kiddies HomeLab Online Academy',
      whatsappNumber: '',
      contactEmail: 'brightonwuemeri@gmail.com',
      instagramUrl: 'https://www.instagram.com/tinognctemz?bqrl=MXNhOWwxeDRvYWM4Mw==',
      facebookUrl: '',
      tiktokUrl: '',
      developerInstagramUrl: '',
      developerEmail: '',
      developerLinkedinUrl: '',
      developerTwitterUrl: '',
      ga4Id: '',
      metaPixelId: '',
      showFees: false,
      searchConsoleVerification: '',
    },
  },
  site: {
    name: 'Kiddies HomeLab Online Academy',
    url: process.env.NUXT_PUBLIC_SITE_URL || 'https://example.invalid',
    indexable: true,
    trailingSlash: false,
    defaultLocale: 'en',
  },
  ogImage: { enabled: false },
  schemaOrg: { enabled: false },
  fonts: {
    providers: {
      google: false,
      googleicons: false,
      bunny: false,
      fontshare: false,
      fontsource: false,
      npm: false,
      adobe: false,
    },
  },
  nitro: { prerender: { routes: ['/', '/privacy', '/404.html'] } },
  routeRules: { '/**': { prerender: true } },
  vite: {
    plugins: [
      tailwindcss(),
    ],
  },
});
