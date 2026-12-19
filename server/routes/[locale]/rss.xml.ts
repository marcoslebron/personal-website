import { queryCollection } from '@nuxt/content/server'

const escape = (s = '') => s
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&apos;')

const copy = {
  es: { title: 'Marcos Lebrón · Blog', description: 'Arquitectura, IA aplicada y el oficio de llevar software a producción.', language: 'es' },
  en: { title: 'Marcos Lebrón · Blog', description: 'Architecture, applied AI and the craft of shipping software to production.', language: 'en' },
} as const

export default defineEventHandler(async (event) => {
  const locale = getRouterParam(event, 'locale')
  if (locale !== 'es' && locale !== 'en') {
    throw createError({ statusCode: 404 })
  }
  const { siteUrl } = useRuntimeConfig(event).public
  const posts = await queryCollection(event, locale === 'en' ? 'blog_en' : 'blog_es')
    .where('draft', '=', false)
    .order('date', 'DESC')
    .all()

  const items = posts.map(p => `
    <item>
      <title>${escape(p.title)}</title>
      <link>${siteUrl}${p.path}</link>
      <guid isPermaLink="true">${siteUrl}${p.path}</guid>
      <description>${escape(p.description)}</description>
      <pubDate>${new Date(`${p.date}T12:00:00Z`).toUTCString()}</pubDate>
      ${(p.tags ?? []).map(tag => `<category>${escape(tag)}</category>`).join('')}
    </item>`).join('')

  const meta = copy[locale]
  setHeader(event, 'content-type', 'application/rss+xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${meta.title}</title>
    <link>${siteUrl}/${locale}/blog</link>
    <description>${meta.description}</description>
    <language>${meta.language}</language>
    <atom:link href="${siteUrl}/${locale}/rss.xml" rel="self" type="application/rss+xml" />${items}
  </channel>
</rss>`
})
