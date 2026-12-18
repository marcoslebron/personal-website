import { queryCollection } from '@nuxt/content/server'

export default defineEventHandler(async (event) => {
  const { siteUrl } = useRuntimeConfig(event).public
  const urls: { loc: string, lastmod?: string }[] = []

  for (const locale of ['es', 'en'] as const) {
    for (const path of ['', '/blog', '/projects', '/services', '/about']) {
      urls.push({ loc: `${siteUrl}/${locale}${path}` })
    }
    const posts = await queryCollection(event, locale === 'en' ? 'blog_en' : 'blog_es').where('draft', '=', false).all()
    for (const post of posts) {
      urls.push({ loc: `${siteUrl}${post.path}`, lastmod: post.date })
      for (const tag of post.tags ?? []) {
        const loc = `${siteUrl}/${locale}/blog/tag/${tagSlug(tag)}`
        if (!urls.some(u => u.loc === loc)) urls.push({ loc })
      }
    }
    const projects = await queryCollection(event, locale === 'en' ? 'projects_en' : 'projects_es').all()
    for (const project of projects) urls.push({ loc: `${siteUrl}${project.path}` })
  }

  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`).join('\n')}
</urlset>`
})
