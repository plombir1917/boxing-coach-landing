import tailwindcss from '@tailwindcss/vite'

// Адрес сайта. Когда будет домен — поменять здесь (или задать NUXT_PUBLIC_SITE_URL при сборке).
const siteUrl = process.env.NUXT_PUBLIC_SITE_URL || 'https://boxing-plaxin.vercel.app'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  devtools: { enabled: false },
  modules: ['@nuxt/fonts'],
  runtimeConfig: { public: { siteUrl } },
  experimental: { payloadExtraction: false },
  nitro: { prerender: { routes: ['/robots.txt', '/sitemap.xml'] } },
  css: ['~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },
  fonts: {
    families: [
      { name: 'Unbounded', weights: [500, 600, 700], subsets: ['cyrillic', 'latin'], preload: true },
      { name: 'Manrope', weights: [400, 600, 700], subsets: ['cyrillic', 'latin'] },
    ],
  },
  app: {
    head: {
      htmlAttrs: { lang: 'ru' },
      title: 'Школа бокса Игоря Плаксина — Липецк',
      meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' }],
    },
  },
})
