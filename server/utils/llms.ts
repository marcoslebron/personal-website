import type { H3Event } from 'h3'
import { queryCollection } from '@nuxt/content/server'

// llms.txt (https://llmstxt.org): a plain-markdown map of the site for AI assistants.
// The full variant adds every post and the about page as markdown.

const intro = {
  es: {
    heading: 'En español',
    blog: 'Blog',
    projects: 'Proyectos',
    pages: 'Páginas',
    about: 'Quién es Marcos, experiencia y formación',
    services: 'CreativeXdev: IA aplicada, automatización, software a medida y consultoría',
  },
  en: {
    heading: 'In English',
    blog: 'Blog',
    projects: 'Projects',
    pages: 'Pages',
    about: 'Who Marcos is, experience and education',
    services: 'CreativeXdev: applied AI, automation, custom software and consulting',
  },
} as const

const stripFrontmatter = (md = '') => md.replace(/^---[\s\S]*?---\s*/, '').trim()

export async function buildLlmsTxt(event: H3Event, full: boolean) {
  const { siteUrl } = useRuntimeConfig(event).public
  const en = personCopy('en')
  const lines: string[] = [
    '# Marcos Lebrón',
    '',
    `> ${en.description} He writes in Spanish and English about software architecture, applied AI and shipping software to production, and runs CreativeXdev, an AI and software studio.`,
    '',
    `Profiles: ${profileUrls.join(', ')}. RSS: ${siteUrl}/es/rss.xml, ${siteUrl}/en/rss.xml.`,
  ]

  for (const locale of ['en', 'es'] as const) {
    const c = intro[locale]
    const posts = await queryCollection(event, locale === 'en' ? 'blog_en' : 'blog_es')
      .where('draft', '=', false).order('date', 'DESC').all()
    const projects = await queryCollection(event, locale === 'en' ? 'projects_en' : 'projects_es')
      .order('order', 'ASC').all()

    lines.push('', `## ${c.heading}`, '', `### ${c.pages}`, '',
      `- [${locale === 'en' ? 'About' : 'Sobre mí'}](${siteUrl}/${locale}/about): ${c.about}`,
      `- [${locale === 'en' ? 'Services' : 'Servicios'}](${siteUrl}/${locale}/services): ${c.services}`,
      '', `### ${c.blog}`, '')
    for (const p of posts) lines.push(`- [${p.title}](${siteUrl}${p.path}) (${p.updated ?? p.date}): ${p.summary ?? p.description}`)
    lines.push('', `### ${c.projects}`, '')
    for (const p of projects) lines.push(`- [${p.title}](${siteUrl}${p.path}): ${p.description}`)

    if (full) {
      const about = await queryCollection(event, locale === 'en' ? 'pages_en' : 'pages_es').path(`/${locale}/about`).first()
      if (about) lines.push('', '---', '', `# ${about.title}`, '', `Source: ${siteUrl}/${locale}/about`, '', stripFrontmatter(about.rawbody))
      for (const p of posts) {
        lines.push('', '---', '', `# ${p.title}`, '', `Source: ${siteUrl}${p.path} · ${p.updated ?? p.date}`, '', stripFrontmatter(p.rawbody))
      }
    }
  }

  setHeader(event, 'content-type', 'text/plain; charset=utf-8')
  return `${lines.join('\n')}\n`
}
