// Guards the content folder: every post and project needs its fields,
// and every translationKey should exist in both languages.
import { readdirSync, readFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import matter from 'gray-matter'

const root = join(__dirname, '../../content')
const read = (locale: string, section: string) => {
  const dir = join(root, locale, section)
  if (!existsSync(dir)) return []
  return readdirSync(dir).filter(f => f.endsWith('.md')).map((file) => {
    const { data, content } = matter(readFileSync(join(dir, file), 'utf8'))
    return { file, data, content }
  })
}

for (const section of ['blog', 'projects']) {
  describe(`content/${section}`, () => {
    const es = read('es', section)
    const en = read('en', section)

    it('has entries in both languages', () => {
      expect(es.length).toBeGreaterThan(0)
      expect(en.length).toBeGreaterThan(0)
    })

    for (const entry of [...es, ...en]) {
      it(`${entry.file} has the required fields`, () => {
        expect(entry.data.title, 'title').toBeTruthy()
        expect(entry.data.description, 'description').toBeTruthy()
        expect(entry.data.translationKey, 'translationKey').toBeTruthy()
        expect(entry.file, 'file names are URL-safe').toMatch(/^[a-z0-9-]+\.md$/)
        if (section === 'blog') {
          const date = entry.data.date instanceof Date ? entry.data.date.toISOString().slice(0, 10) : String(entry.data.date)
          expect(date, 'date as YYYY-MM-DD').toMatch(/^\d{4}-\d{2}-\d{2}$/)
          expect(Array.isArray(entry.data.tags), 'tags is a list').toBe(true)
        }
      })
    }

    it('pairs every translationKey across languages', () => {
      const keys = (list: typeof es) => list.map(e => e.data.translationKey).sort()
      expect(keys(es)).toEqual(keys(en))
    })
  })
}
