// URLs from the previous site keep working with a 301.
// Kept here rather than in routeRules: there, Nuxt adds an empty stub page for each one,
// i18n copies it under /es and /en, and those copies were served as blank 200 pages.
const redirects: Record<string, string> = {
  '/writing': '/en/blog',
  '/writing/how-ai-changed-my-development-workflow': '/en/blog/how-ai-changed-my-development-workflow',
  '/case-studies': '/en/blog',
  '/case-studies/scalable-react-application': '/en/blog/designing-scalable-react-applications',
  '/projects': '/en/projects',
  '/projects/multi-tenant-saas-platform': '/en/projects/multi-tenant-saas-platform',
  '/about': '/en/about',
}

export default defineEventHandler((event) => {
  const path = event.path.split('?')[0]!.replace(/\/$/, '') || '/'
  const to = redirects[path]
  if (to) return sendRedirect(event, to, 301)
})
