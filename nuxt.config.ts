import tailwindcss from '@tailwindcss/vite'

// Адрес сайта: задаётся NUXT_PUBLIC_SITE_URL, когда будет домен. На Vercel без него берётся
// основной адрес проекта (*.vercel.app).
const siteUrl = process.env.NUXT_PUBLIC_SITE_URL
  || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000')

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  devtools: { enabled: false },
  modules: ['@nuxt/fonts'],
  runtimeConfig: { public: { siteUrl } },
  nitro: { prerender: { routes: ['/robots.txt', '/sitemap.xml'] } },
  css: ['~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },
  fonts: {
    families: [
      { name: 'Unbounded', weights: [500, 600, 700], subsets: ['cyrillic', 'latin'] },
      { name: 'Manrope', weights: [400, 500, 600, 700], subsets: ['cyrillic', 'latin'] },
    ],
  },
  app: {
    head: {
      htmlAttrs: { lang: 'ru' },
      title: 'Школа бокса Игоря Плаксина — Липецк',
      meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }],
    },
  },
})
