export type SiteLocale = 'es' | 'en'

export const blogCollection = (locale: string) => (locale === 'en' ? 'blog_en' : 'blog_es') as 'blog_es' | 'blog_en'
export const projectsCollection = (locale: string) => (locale === 'en' ? 'projects_en' : 'projects_es') as 'projects_es' | 'projects_en'
export const pagesCollection = (locale: string) => (locale === 'en' ? 'pages_en' : 'pages_es') as 'pages_es' | 'pages_en'
export const otherLocale = (locale: string): SiteLocale => (locale === 'en' ? 'es' : 'en')

/** Minutes to read a markdown body, at about 220 words a minute. */
export function readingMinutes(markdown = ''): number {
  const text = markdown
    .replace(/^---[\s\S]*?---/, '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[#>*_`\-[\]()!]/g, ' ')
  const words = text.split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.ceil(words / 220))
}

/** 2026-03-24 → "24 mar 2026" / "Mar 24, 2026", without timezone drift. */
export function formatDate(date: string, locale: string): string {
  const [y, m, d] = date.split('-').map(Number)
  const value = new Date(Date.UTC(y ?? 1970, (m ?? 1) - 1, d ?? 1))
  return new Intl.DateTimeFormat(locale === 'en' ? 'en-US' : 'es-DO', {
    day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
  }).format(value)
}

/** The last segment of a content path: /es/blog/foo → foo */
export const slugOf = (path: string) => path.split('/').filter(Boolean).pop() ?? ''

/** Lowercase, accent-free tag slug: "IA aplicada" → "ia-aplicada" */
export const tagSlug = (tag: string) => tag
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

interface Tagged { path: string, tags?: string[], date?: string }

/** Posts that share the most tags with the current one, then the newest. */
export function pickRelated<T extends Tagged>(current: Tagged, posts: T[], limit = 2): T[] {
  const tags = new Set(current.tags ?? [])
  return posts
    .filter(p => p.path !== current.path)
    .map(p => ({ p, score: (p.tags ?? []).filter(t => tags.has(t)).length }))
    .sort((a, b) => b.score - a.score || (b.p.date ?? '').localeCompare(a.p.date ?? ''))
    .slice(0, limit)
    .map(({ p }) => p)
}
