import { beforeAll, describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import PostCard from '~/components/PostCard.vue'
import ProjectCard from '~/components/ProjectCard.vue'
import ShareBar from '~/components/ShareBar.vue'
import NewsletterBlock from '~/components/NewsletterBlock.vue'
import SiteHeader from '~/components/SiteHeader.vue'
import ThemeToggle from '~/components/ThemeToggle.vue'

// The test browser reports English; these tests check the Spanish (default) copy.
beforeAll(async () => {
  await useNuxtApp().$i18n.setLocale('es')
})

const post = {
  path: '/es/blog/mi-post',
  title: 'Mi post',
  description: 'Una descripción',
  date: '2026-03-24',
  tags: ['ia'],
  rawbody: 'palabra '.repeat(500),
}

describe('PostCard', () => {
  it('shows title, first tag, reading time and date, and links to the post', async () => {
    const card = await mountSuspended(PostCard, { props: { post } })
    expect(card.text()).toContain('Mi post')
    expect(card.text()).toContain('#ia')
    expect(card.text()).toContain('3 min de lectura')
    expect(card.find('time').attributes('datetime')).toBe('2026-03-24')
    expect(card.find('a').attributes('href')).toBe('/es/blog/mi-post')
  })

  it('marks the featured post', async () => {
    const card = await mountSuspended(PostCard, { props: { post, featured: true } })
    expect(card.find('a').classes()).toContain('featured')
    expect(card.text()).toContain('Destacado')
  })
})

describe('ProjectCard', () => {
  it('shows at most five stack items', async () => {
    const card = await mountSuspended(ProjectCard, {
      props: { project: { path: '/es/projects/x', title: 'X', stack: ['alpha', 'beta', 'gamma', 'delta', 'epsilon', 'zeta'] } },
    })
    expect(card.text()).toContain('alpha · beta · gamma · delta · epsilon')
    expect(card.text()).not.toContain('zeta')
  })
})

describe('ShareBar', () => {
  it('builds LinkedIn and X share links with the encoded URL', async () => {
    const bar = await mountSuspended(ShareBar, { props: { url: 'https://marcoslebron.com/es/blog/a b', title: 'Hola & adiós' } })
    const hrefs = bar.findAll('a').map(a => a.attributes('href'))
    expect(hrefs[0]).toBe('https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fmarcoslebron.com%2Fes%2Fblog%2Fa%20b')
    expect(hrefs[1]).toContain('https://x.com/intent/post?text=Hola%20%26%20adi%C3%B3s')
    expect(bar.find('button').attributes('aria-label')).toBe('Copiar enlace')
  })

  it('gives icon-only buttons an accessible name in compact mode', async () => {
    const bar = await mountSuspended(ShareBar, { props: { url: 'https://x.y', title: 't', compact: true } })
    for (const el of bar.findAll('a, button')) {
      expect(el.attributes('aria-label')).toBeTruthy()
    }
  })
})

describe('NewsletterBlock', () => {
  it('says the weekly newsletter is coming soon until a provider is set', async () => {
    const block = await mountSuspended(NewsletterBlock)
    expect(block.text()).toContain('Un boletín a la semana')
    expect(block.text()).toContain('Próximamente')
    expect(block.find('form').exists()).toBe(false)
    expect(block.find('a[href="/es/rss.xml"]').exists()).toBe(true)
  })
})

describe('SiteHeader', () => {
  it('links to the localized sections and offers the other language', async () => {
    const header = await mountSuspended(SiteHeader)
    const hrefs = header.findAll('a').map(a => a.attributes('href'))
    expect(hrefs).toEqual(expect.arrayContaining(['/es/blog', '/es/projects', '/es/services', '/es/about']))
    expect(header.text()).toContain('EN')
  })

  it('shows social icons that go through Linkly', async () => {
    const header = await mountSuspended(SiteHeader)
    expect(header.find('a[aria-label="GitHub"]').attributes('href')).toBe('https://linkly.link/2eu1R')
    expect(header.find('a[aria-label="LinkedIn"]').attributes('href')).toBe('https://linkly.link/2eu1V')
  })

  it('toggles the mobile menu', async () => {
    const header = await mountSuspended(SiteHeader)
    const burger = header.find('button.burger')
    expect(burger.attributes('aria-expanded')).toBe('false')
    await burger.trigger('click')
    expect(burger.attributes('aria-expanded')).toBe('true')
    expect(header.find('nav').classes()).toContain('open')
  })
})

describe('ThemeToggle', () => {
  it('switches between dark and light and says what it will do', async () => {
    const colorMode = useColorMode()
    colorMode.preference = 'dark'
    colorMode.value = 'dark'
    const toggle = await mountSuspended(ThemeToggle)
    const button = toggle.find('button')
    expect(button.attributes('aria-label')).toBe('Cambiar a modo claro')
    await button.trigger('click')
    expect(colorMode.preference).toBe('light')
  })
})
