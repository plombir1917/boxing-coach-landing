import tailwindcss from '@tailwindcss/vite'

// Адрес сайта и ключи задаются при сборке; для боевого сайта — в deploy/site.conf.
const siteUrl = (process.env.NUXT_PUBLIC_SITE_URL || 'https://boxing-plaxin.vercel.app').replace(/\/$/, '')
// Черновик на vercel.app закрыт от поиска: иначе он станет дублем боевого сайта.
const preview = siteUrl.includes('vercel.app')
const metrikaId = process.env.NUXT_PUBLIC_METRIKA_ID || ''
if (metrikaId && !/^\d+$/.test(metrikaId)) throw new Error('NUXT_PUBLIC_METRIKA_ID: нужен номер счётчика, только цифры')

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  devtools: { enabled: false },
  modules: ['@nuxt/fonts'],
  runtimeConfig: {
    public: {
      siteUrl,
      preview,
      metrikaId,
      yandexVerification: process.env.NUXT_PUBLIC_YANDEX_VERIFICATION || '',
      googleVerification: process.env.NUXT_PUBLIC_GOOGLE_VERIFICATION || '',
    },
  },
  experimental: { payloadExtraction: false },
  // privacy.html, а не privacy/index.html: иначе GitHub Pages уводит /privacy на /privacy/
  nitro: { prerender: { autoSubfolderIndex: false, routes: ['/privacy', '/robots.txt', '/sitemap.xml'] } },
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
      meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' }],
    },
  },
})
