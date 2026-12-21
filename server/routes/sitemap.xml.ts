import { queryCollection } from '@nuxt/content/server'

// Tag pages join the sitemap once they gather this many posts; before that they are thin.
const MIN_POSTS_PER_TAG = 3

interface Entry { loc: string, lastmod?: string, alternates?: Partial<Record<'es' | 'en', string>> }

export default defineEventHandler(async (event) => {
  const { siteUrl } = useRuntimeConfig(event).public
  const locales = ['es', 'en'] as const

  const posts = {
    es: await queryCollection(event, 'blog_es').where('draft', '=', false).all(),
    en: await queryCollection(event, 'blog_en').where('draft', '=', false).all(),
  }
  const projects = {
    es: await queryCollection(event, 'projects_es').all(),
    en: await queryCollection(event, 'projects_en').all(),
  }

  const lastChange = (list: { date: string, updated?: string }[]) =>
    list.map(p => p.updated ?? p.date).sort().pop()
  const latest = lastChange([...posts.es, ...posts.en])

  const urls: Entry[] = []

  for (const path of ['', '/blog', '/projects', '/services', '/about']) {
    const alternates = { es: `${siteUrl}/es${path}`, en: `${siteUrl}/en${path}` }
    for (const locale of locales) {
      const lastmod = path === '/blog' ? lastChange(posts[locale]) : path === '' ? latest : undefined
      urls.push({ loc: alternates[locale], lastmod, alternates })
    }
  }

  for (const locale of locales) {
    const other = locale === 'es' ? 'en' : 'es'

    for (const post of posts[locale]) {
      const twin = posts[other].find(p => p.translationKey === post.translationKey)
      urls.push({
        loc: `${siteUrl}${post.path}`,
        lastmod: post.updated ?? post.date,
        alternates: twin ? { [locale]: `${siteUrl}${post.path}`, [other]: `${siteUrl}${twin.path}` } : undefined,
      })
    }

    const tagCounts = new Map<string, number>()
    for (const post of posts[locale]) {
      for (const tag of post.tags ?? []) tagCounts.set(tagSlug(tag), (tagCounts.get(tagSlug(tag)) ?? 0) + 1)
    }
    for (const [slug, count] of tagCounts) {
      if (count >= MIN_POSTS_PER_TAG) urls.push({ loc: `${siteUrl}/${locale}/blog/tag/${slug}` })
    }

    for (const project of projects[locale]) {
      const twin = projects[other].find(p => p.translationKey === project.translationKey)
      urls.push({
        loc: `${siteUrl}${project.path}`,
        alternates: twin ? { [locale]: `${siteUrl}${project.path}`, [other]: `${siteUrl}${twin.path}` } : undefined,
      })
    }
  }

  const alternateLinks = (alternates: Entry['alternates']) => Object.entries(alternates ?? {})
    .map(([lang, href]) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${href}"/>`)
    .join('')

  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.map(u => `  <url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}${alternateLinks(u.alternates)}</url>`).join('\n')}
</urlset>`
})
