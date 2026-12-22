// Schema.org building blocks shared by pages, llms.txt and tests.
// The Person and WebSite get fixed @ids so every page points at the same entity.

/** Real profile URLs for schema.org sameAs (the visible links go through Linkly). */
export const profileUrls = [
  'https://github.com/marcoslebron',
  'https://www.linkedin.com/in/marcos-lebron',
] as const

export const personId = (siteUrl: string) => `${siteUrl}/#person`
export const websiteId = (siteUrl: string) => `${siteUrl}/#website`
export const studioId = (siteUrl: string) => `${siteUrl}/#creativexdev`

const copy = {
  es: {
    jobTitle: 'Ingeniero de software full-stack e ingeniero de IA',
    description: 'Ingeniero de software full-stack e ingeniero de IA en Santo Domingo, República Dominicana, con más de 9 años construyendo plataformas SaaS, sistemas multi-tenant y microfrontends.',
    knowsAbout: ['IA aplicada', 'Ingeniería de IA', 'Agentes de IA', 'Arquitectura frontend', 'React', 'Next.js', 'Vue', 'Nuxt', 'TypeScript', 'Node.js', '.NET', 'AWS', 'Azure', 'SaaS multi-tenant', 'Microfrontends', 'Automatización con n8n'],
  },
  en: {
    jobTitle: 'Full-stack software engineer and AI engineer',
    description: 'Full-stack software engineer and AI engineer based in Santo Domingo, Dominican Republic, with 9+ years building SaaS platforms, multi-tenant systems and microfrontends.',
    knowsAbout: ['Applied AI', 'AI engineering', 'AI agents', 'Frontend architecture', 'React', 'Next.js', 'Vue', 'Nuxt', 'TypeScript', 'Node.js', '.NET', 'AWS', 'Azure', 'Multi-tenant SaaS', 'Microfrontends', 'n8n automation'],
  },
} as const

export const personCopy = (locale: string) => copy[locale === 'en' ? 'en' : 'es']

export function personSchema(siteUrl: string, locale: string) {
  const c = personCopy(locale)
  return {
    '@type': 'Person',
    '@id': personId(siteUrl),
    'name': 'Marcos Lebrón',
    'url': `${siteUrl}/${locale}/about`,
    'image': `${siteUrl}/images/marcos-avatar-1200.webp`,
    'jobTitle': c.jobTitle,
    'description': c.description,
    'address': { '@type': 'PostalAddress', 'addressLocality': 'Santo Domingo', 'addressCountry': 'DO' },
    'knowsAbout': [...c.knowsAbout],
    'knowsLanguage': ['es', 'en'],
    'alumniOf': [
      { '@type': 'CollegeOrUniversity', 'name': 'CEREM International Business School' },
      { '@type': 'CollegeOrUniversity', 'name': 'Universidad Abierta para Adultos (UAPA)' },
    ],
    'worksFor': { '@id': studioId(siteUrl) },
    'sameAs': [...profileUrls],
  }
}

export function websiteSchema(siteUrl: string, locale: string) {
  return {
    '@type': 'WebSite',
    '@id': websiteId(siteUrl),
    'url': siteUrl,
    'name': 'Marcos Lebrón',
    'inLanguage': locale,
    'author': { '@id': personId(siteUrl) },
    'publisher': { '@id': personId(siteUrl) },
  }
}

export function studioSchema(siteUrl: string, locale: string) {
  return {
    '@type': 'ProfessionalService',
    '@id': studioId(siteUrl),
    'name': 'CreativeXdev',
    'url': `${siteUrl}/${locale}/services`,
    'founder': { '@id': personId(siteUrl) },
    'areaServed': 'Worldwide',
  }
}

/** Home › Blog › Post, as schema.org BreadcrumbList. Paths are site-relative. */
export function breadcrumbSchema(siteUrl: string, items: { name: string, path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    'itemListElement': items.map((item, i) => ({
      '@type': 'ListItem',
      'position': i + 1,
      'name': item.name,
      'item': `${siteUrl}${item.path}`,
    })),
  }
}
