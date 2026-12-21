import { describe, expect, it } from 'vitest'
import { breadcrumbSchema, personId, personSchema, profileUrls } from '../../shared/utils/schema'

const site = 'https://marcoslebron.com'

describe('schema.org helpers', () => {
  it('describes Marcos with a fixed @id and his real profiles', () => {
    const person = personSchema(site, 'es')
    expect(person['@id']).toBe(personId(site))
    expect(person.url).toBe(`${site}/es/about`)
    expect(person.sameAs).toEqual([...profileUrls])
    expect(person.sameAs.some(url => url.includes('linkly'))).toBe(false)
  })

  it('writes the job title in the page language', () => {
    expect(personSchema(site, 'en').jobTitle).toMatch(/AI engineer/)
    expect(personSchema(site, 'es').jobTitle).toMatch(/ingeniero de IA/)
  })

  it('numbers breadcrumbs from 1 with absolute URLs', () => {
    const crumbs = breadcrumbSchema(site, [{ name: 'Inicio', path: '/es' }, { name: 'Blog', path: '/es/blog' }])
    expect(crumbs.itemListElement.map(i => [i.position, i.item])).toEqual([[1, `${site}/es`], [2, `${site}/es/blog`]])
  })
})
