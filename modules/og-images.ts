// Draws a 1200×630 share image for every post, project and language at build time,
// into public/og/<locale>/... so LinkedIn, X and WhatsApp show a branded preview.
import { readFile, readdir, mkdir, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { join, basename } from 'node:path'
import { createRequire } from 'node:module'
import { defineNuxtModule, useLogger } from '@nuxt/kit'
import matter from 'gray-matter'
import satori from 'satori'
import { Resvg } from '@resvg/resvg-js'

const COLORS = { bg: '#0A0708', wine: '#7A1626', accent: '#EF4452', ink: '#F7DADD', inkSoft: '#F7C9CE' }

const COPY = {
  es: { role: 'Ingeniero Full-Stack e IA', title: 'Software que escala. IA que sirve.', section: { blog: 'blog', projects: 'proyectos' } },
  en: { role: 'Full-Stack & AI Engineer', title: 'Software that scales. AI that’s useful.', section: { blog: 'blog', projects: 'projects' } },
} as const

type Locale = keyof typeof COPY
type Node = { type: string, props: Record<string, unknown> }
const h = (type: string, style: Record<string, unknown>, children?: unknown): Node => ({ type, props: { style, children } })

function card(title: string, eyebrow: string, footer: string): Node {
  const size = title.length > 70 ? 64 : title.length > 40 ? 76 : 92
  return h('div', {
    width: 1200, height: 630, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
    padding: '64px 72px', background: COLORS.wine, fontFamily: 'Inter Tight',
  }, [
    h('div', { display: 'flex', fontFamily: 'JetBrains Mono', fontSize: 26, color: COLORS.inkSoft, letterSpacing: 1 }, eyebrow),
    h('div', { display: 'flex', fontFamily: 'Instrument Serif', fontSize: size, lineHeight: 1.04, color: '#FFFFFF', letterSpacing: -1 }, title),
    h('div', { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }, [
      h('div', { display: 'flex', fontSize: 28, color: COLORS.ink }, footer),
      h('div', { display: 'flex', fontFamily: 'Instrument Serif', fontStyle: 'italic', fontSize: 84, lineHeight: 1, color: '#FFFFFF' }, [
        h('span', {}, 'M'),
        h('span', { color: COLORS.accent }, '.'),
      ]),
    ]),
  ])
}

export default defineNuxtModule({
  meta: { name: 'og-images' },
  setup(_, nuxt) {
    const logger = useLogger('og-images')
    const root = nuxt.options.rootDir
    const require = createRequire(join(root, 'package.json'))
    const font = (pkg: string, file: string) => readFile(join(require.resolve(`${pkg}/package.json`), '..', 'files', file))

    async function generate() {
      const fonts = [
        { name: 'Instrument Serif', data: await font('@fontsource/instrument-serif', 'instrument-serif-latin-400-normal.woff'), weight: 400 as const, style: 'normal' as const },
        { name: 'Instrument Serif', data: await font('@fontsource/instrument-serif', 'instrument-serif-latin-400-italic.woff'), weight: 400 as const, style: 'italic' as const },
        { name: 'Inter Tight', data: await font('@fontsource/inter-tight', 'inter-tight-latin-400-normal.woff'), weight: 400 as const, style: 'normal' as const },
        { name: 'JetBrains Mono', data: await font('@fontsource/jetbrains-mono', 'jetbrains-mono-latin-400-normal.woff'), weight: 400 as const, style: 'normal' as const },
      ]
      const render = async (node: Node, out: string) => {
        const svg = await satori(node as never, { width: 1200, height: 630, fonts })
        const png = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng()
        await mkdir(join(out, '..'), { recursive: true })
        await writeFile(out, png)
      }

      const outDir = join(root, 'public', 'og')
      let count = 0
      for (const locale of Object.keys(COPY) as Locale[]) {
        const copy = COPY[locale]
        await render(card(copy.title, 'marcoslebron.com', `Marcos Lebrón · ${copy.role}`), join(outDir, locale, 'default.png'))
        count++
        for (const section of ['blog', 'projects'] as const) {
          const dir = join(root, 'content', locale, section)
          if (!existsSync(dir)) continue
          for (const file of (await readdir(dir)).filter(f => f.endsWith('.md'))) {
            const { data } = matter(await readFile(join(dir, file), 'utf8'))
            if (!data.title) continue
            await render(
              card(String(data.title), `marcoslebron.com/${copy.section[section]}`, `Marcos Lebrón · ${copy.role}`),
              join(outDir, locale, section, `${basename(file, '.md')}.png`),
            )
            count++
          }
        }
      }
      logger.success(`Drew ${count} share images`)
    }

    let done = false
    nuxt.hook('build:before', async () => {
      if (done) return
      done = true
      try { await generate() }
      catch (error) { logger.warn('Could not draw share images:', error) }
    })
  },
})
