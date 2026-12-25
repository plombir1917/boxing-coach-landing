// Общие теги страницы: заголовок, превью для соцсетей, canonical, иконки, коды подтверждения.
export function usePageSeo(p: { title: string; description: string; path: string; noindex?: boolean }) {
  const { siteUrl, preview, yandexVerification, googleVerification } = useRuntimeConfig().public
  const url = siteUrl + p.path
  useSeoMeta({
    title: p.title,
    description: p.description,
    robots: preview ? 'noindex, nofollow' : p.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large',
    themeColor: '#0d0c0b',
    ogType: 'website',
    ogLocale: 'ru_RU',
    ogSiteName: 'Игорь Плаксин — тренер по боксу',
    ogTitle: p.title,
    ogDescription: p.description,
    ogUrl: url,
    ogImage: `${siteUrl}/og.jpg`,
    ogImageAlt: 'Бокс в Липецке — тренер Игорь Плаксин',
    ogImageWidth: 1200,
    ogImageHeight: 630,
    twitterCard: 'summary_large_image',
  })
  useHead({
    link: [
      { rel: 'canonical', href: url },
      { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
      { rel: 'icon', type: 'image/png', sizes: '96x96', href: '/favicon-96x96.png' },
      { rel: 'icon', type: 'image/png', sizes: '120x120', href: '/favicon-120x120.png' }, // размер, который советует Яндекс
      { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      { rel: 'manifest', href: '/site.webmanifest' },
    ],
    meta: [
      // до загрузки стилей браузер рисует тёмный фон, а не белую вспышку
      { name: 'color-scheme', content: 'dark' },
      ...(yandexVerification ? [{ name: 'yandex-verification', content: yandexVerification }] : []),
      ...(googleVerification ? [{ name: 'google-site-verification', content: googleVerification }] : []),
    ],
  })
}
