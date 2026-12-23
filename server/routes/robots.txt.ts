export default defineEventHandler((event) => {
  const url = useRuntimeConfig(event).public.siteUrl
  setHeader(event, 'content-type', 'text/plain; charset=utf-8')
  return `User-agent: *\nAllow: /\nClean-param: utm_source&utm_medium&utm_campaign&utm_content&utm_term&yclid&gclid&etext\n\nSitemap: ${url}/sitemap.xml\n`
})
