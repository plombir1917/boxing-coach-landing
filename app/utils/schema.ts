import { site } from '~/data/site'

// Разметка schema.org для Яндекса и Google. Только то, что есть на странице: без цен, часов и отзывов.
export function schemaGraph(p: { siteUrl: string; title: string; description: string; mapUrl: string }) {
  const url = p.siteUrl + '/'
  const gym = { '@id': url + '#gym' }
  const coach = { '@id': url + '#coach' }
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': url + '#website', url, name: 'Игорь Плаксин — тренер по боксу', inLanguage: 'ru-RU', publisher: coach },
      { '@type': 'WebPage', '@id': url + '#page', url, name: p.title, description: p.description, inLanguage: 'ru-RU', isPartOf: { '@id': url + '#website' }, about: gym },
      { '@type': 'Person', ...coach, name: site.coach, jobTitle: 'Тренер по боксу', url, image: `${p.siteUrl}/img/trainer.jpg`, telephone: site.phoneHref.slice(4), sameAs: [site.telegram, site.vk], worksFor: gym },
      {
        '@type': 'SportsActivityLocation',
        ...gym,
        name: 'Тренировки по боксу — Игорь Плаксин',
        description: p.description,
        url,
        image: [`${p.siteUrl}/og.jpg`, ...site.formats.map(f => p.siteUrl + f.img)],
        telephone: site.phoneHref.slice(4),
        address: { '@type': 'PostalAddress', addressCountry: 'RU', addressRegion: 'Липецкая область', addressLocality: site.city, streetAddress: site.street },
        geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lon },
        hasMap: p.mapUrl,
        areaServed: { '@type': 'City', name: site.city },
        sameAs: [site.telegram, site.vk],
        employee: coach,
        makesOffer: site.formats.map(f => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: f.title, serviceType: 'Бокс', description: f.text, provider: coach, areaServed: site.city } })),
      },
      { '@type': 'FAQPage', '@id': url + '#faq', mainEntity: site.faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    ],
  }
}
