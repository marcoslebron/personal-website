import { describe, expect, it } from 'vitest'
import {
  blogCollection, formatDate, otherLocale, pickRelated, projectsCollection, readingMinutes, slugOf, tagSlug,
} from '../../shared/utils/content'

describe('collections per language', () => {
  it('maps a locale to its collections and falls back to Spanish', () => {
    expect(blogCollection('en')).toBe('blog_en')
    expect(blogCollection('es')).toBe('blog_es')
    expect(blogCollection('fr')).toBe('blog_es')
    expect(projectsCollection('en')).toBe('projects_en')
    expect(otherLocale('es')).toBe('en')
    expect(otherLocale('en')).toBe('es')
  })
})

describe('readingMinutes', () => {
  it('counts words at about 220 a minute, rounding up', () => {
    expect(readingMinutes('word '.repeat(220))).toBe(1)
    expect(readingMinutes('word '.repeat(221))).toBe(2)
  })
  it('ignores frontmatter and code blocks and never returns 0', () => {
    expect(readingMinutes('---\ntitle: x\n---\n```ts\n' + 'code '.repeat(1000) + '\n```')).toBe(1)
    expect(readingMinutes('')).toBe(1)
    expect(readingMinutes(undefined)).toBe(1)
  })
})

describe('formatDate', () => {
  it('formats dates in each language without shifting the day', () => {
    expect(formatDate('2026-03-24', 'en')).toBe('Mar 24, 2026')
    expect(formatDate('2026-03-24', 'es')).toMatch(/^24 mar\.?( de)? 2026$/)
    expect(formatDate('2026-01-01', 'en')).toBe('Jan 1, 2026')
  })
})

describe('slugs', () => {
  it('takes the last path segment', () => {
    expect(slugOf('/es/blog/mi-post')).toBe('mi-post')
    expect(slugOf('/en/projects/cartcloser/')).toBe('cartcloser')
  })
  it('makes tags URL-safe and accent-free', () => {
    expect(tagSlug('IA aplicada')).toBe('ia-aplicada')
    expect(tagSlug('Diseño & Código')).toBe('diseno-codigo')
    expect(tagSlug('flujo-de-trabajo')).toBe('flujo-de-trabajo')
  })
})

describe('pickRelated', () => {
  const posts = [
    { path: '/es/blog/a', tags: ['ia', 'react'], date: '2026-01-01' },
    { path: '/es/blog/b', tags: ['ia'], date: '2026-03-01' },
    { path: '/es/blog/c', tags: ['ia', 'react'], date: '2026-02-01' },
    { path: '/es/blog/d', tags: [], date: '2026-04-01' },
  ]
  it('prefers shared tags, then newer posts, and never returns the current post', () => {
    const related = pickRelated(posts[0]!, posts, 3).map(p => p.path)
    expect(related).toEqual(['/es/blog/c', '/es/blog/b', '/es/blog/d'])
  })
  it('respects the limit', () => {
    expect(pickRelated(posts[0]!, posts)).toHaveLength(2)
  })
})
