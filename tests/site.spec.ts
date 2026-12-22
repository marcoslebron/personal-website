import { expect, test } from '@nuxt/test-utils/playwright'

test.use({ locale: 'es-ES' })

test('the root sends Spanish visitors to /es', async ({ page, goto }) => {
  await goto('/', { waitUntil: 'hydration' })
  await expect(page).toHaveURL(/\/es$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName(/Software que escala/)
})

test('an article links to its translation, not to a missing page', async ({ page, goto }) => {
  await goto('/es/blog/como-la-ia-cambio-mi-flujo-de-desarrollo', { waitUntil: 'hydration' })
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Cómo la IA cambió mi flujo de desarrollo')
  await page.getByRole('banner').getByRole('link', { name: 'Read in English' }).click()
  await expect(page).toHaveURL(/\/en\/blog\/how-ai-changed-my-development-workflow$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('How AI changed my development workflow')
})

test('articles carry share tags and buttons', async ({ page, goto }) => {
  await goto('/en/blog/designing-scalable-react-applications', { waitUntil: 'hydration' })
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /\/og\/en\/blog\/designing-scalable-react-applications\.png$/)
  await expect(page.locator('link[hreflang="es"]')).toHaveAttribute('href', /\/es\/blog\/disenar-aplicaciones-react-que-escalan$/)
  await expect(page.getByRole('link', { name: 'Share on LinkedIn' }).first()).toBeVisible()
})

test('tags filter the blog', async ({ page, goto }) => {
  await goto('/es/blog/tag/arquitectura', { waitUntil: 'hydration' })
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Artículos sobre #arquitectura')
  await expect(page.getByRole('heading', { level: 3 })).toHaveCount(1)
})

test('RSS and sitemap are served', async ({ request }) => {
  const rss = await request.get('/en/rss.xml')
  expect(rss.headers()['content-type']).toContain('application/rss+xml')
  expect(await rss.text()).toContain('<title>How AI changed my development workflow</title>')
  const sitemap = await request.get('/sitemap.xml')
  expect(await sitemap.text()).toContain('/es/projects/cartcloser')
})

test('old URLs redirect to the new blog', async ({ page, goto }) => {
  await goto('/writing/how-ai-changed-my-development-workflow', { waitUntil: 'hydration' })
  await expect(page).toHaveURL(/\/en\/blog\/how-ai-changed-my-development-workflow$/)
})

test('the mobile menu opens', async ({ page, goto }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await goto('/es', { waitUntil: 'hydration' })
  await page.getByRole('button', { name: 'Menú' }).click()
  await page.getByRole('link', { name: 'Proyectos', exact: true }).click()
  await expect(page).toHaveURL(/\/es\/projects$/)
})

test('the theme toggle switches to light mode and remembers it', async ({ page, goto }) => {
  await page.emulateMedia({ colorScheme: 'dark' })
  await goto('/es', { waitUntil: 'hydration' })
  await expect(page.locator('html')).toHaveClass(/dark/)
  await page.getByRole('button', { name: 'Cambiar a modo claro' }).click()
  await expect(page.locator('html')).toHaveClass(/light/)
  await page.reload()
  await expect(page.locator('html')).toHaveClass(/light/)
})

test('the agent demo runs a task to the end', async ({ page, goto }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await goto('/es', { waitUntil: 'hydration' })
  await page.getByRole('button', { name: 'Recuperar un carrito' }).click()
  await expect(page.getByRole('status').filter({ hasText: 'Listo' })).toBeVisible({ timeout: 15_000 })
  await expect(page.locator('.log .answer')).toContainText('VUELVE10')
  await expect(page.getByRole('button', { name: 'Ejecutar' })).toBeEnabled()
})

test('the services page offers CreativeXdev services and a way to get in touch', async ({ page, goto }) => {
  await goto('/es/services', { waitUntil: 'hydration' })
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('IA y software que funcionan en producción.')
  await expect(page.getByRole('heading', { level: 2, name: 'IA aplicada' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Hablemos de tu proyecto' }).first()).toHaveAttribute('href', /^mailto:.*subject=/)
  await expect(page.locator('link[rel="icon"][type="image/svg+xml"]')).toHaveAttribute('href', '/favicon.svg')
})

test('the avatar shows on the home and about pages', async ({ page, goto }) => {
  for (const path of ['/es', '/es/about']) {
    await goto(path, { waitUntil: 'hydration' })
    const avatar = page.getByRole('img', { name: /sudadera roja, usando una tablet/ })
    await expect(avatar).toBeVisible()
    expect(await avatar.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0)
  }
})

test('the newsletter box shows the reading avatar', async ({ page, goto }) => {
  await goto('/es/blog', { waitUntil: 'hydration' })
  const avatar = page.getByRole('img', { name: /silla gamer/ })
  await avatar.scrollIntoViewIfNeeded()
  await expect(avatar).toBeVisible()
})

test('the home title says who and what, and the headline reads as words', async ({ page, goto }) => {
  await goto('/es', { waitUntil: 'hydration' })
  await expect(page).toHaveTitle('Marcos Lebrón · Ingeniero de software full-stack e IA')
  await expect(page.locator('h1')).toHaveText('Software que escala. IA que sirve. Lo que aprendo, en abierto.')
})

test('tag pages point hreflang at the translated tag', async ({ page, goto }) => {
  await goto('/es/blog/tag/ia', { waitUntil: 'hydration' })
  await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute('href', 'https://marcoslebron.com/en/blog/tag/ai')
})

test('pages describe Marcos and the post in JSON-LD', async ({ page, goto }) => {
  await goto('/en/blog/how-ai-changed-my-development-workflow', { waitUntil: 'hydration' })
  const graphs = await page.locator('script[type="application/ld+json"]').allTextContents()
  const types = graphs.flatMap(g => (JSON.parse(g)['@graph'] as { '@type': string }[]).map(n => n['@type']))
  expect(types).toEqual(expect.arrayContaining(['Person', 'WebSite', 'BlogPosting', 'BreadcrumbList']))
})

test('llms.txt and robots.txt welcome AI assistants', async ({ request }) => {
  const llms = await (await request.get('/llms.txt')).text()
  expect(llms).toContain('# Marcos Lebrón')
  expect(llms).toContain('/es/blog/como-la-ia-cambio-mi-flujo-de-desarrollo')
  expect(await (await request.get('/robots.txt')).text()).toContain('User-agent: GPTBot')
})

test('old URLs that only existed as redirects are not blank pages under /es', async ({ request }) => {
  const res = await request.get('/es/writing', { maxRedirects: 0 })
  expect(res.status()).toBe(404)
})
