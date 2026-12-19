// https://nuxt.com/docs/api/configuration/nuxt-config
const siteUrl = 'https://marcoslebron.com'

export default defineNuxtConfig({
  modules: [
    '@nuxt/content',
    '@nuxtjs/i18n',
    '@nuxtjs/color-mode',
    '@nuxt/test-utils/module',
    '@netlify/nuxt',
  ],

  devtools: { enabled: true },

  css: ['~/assets/css/main.css'],

  app: {
    head: {
      meta: [
        { name: 'theme-color', content: '#0A0708', media: '(prefers-color-scheme: dark)' },
        { name: 'theme-color', content: '#FBF7F6', media: '(prefers-color-scheme: light)' },
      ],
      link: [
        { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap',
        },
      ],
    },
  },

  runtimeConfig: {
    public: {
      siteUrl,
      // Form endpoint for the monthly letter (e.g. a Buttondown embed URL). Set NUXT_PUBLIC_NEWSLETTER_ACTION.
      newsletterAction: '',
    },
  },

  // Dark by default (the brand look); follows the system when it asks for light,
  // and remembers the visitor's choice from the header toggle.
  colorMode: {
    preference: 'system',
    fallback: 'dark',
    classSuffix: '',
    storageKey: 'ml-theme',
  },

  i18n: {
    baseUrl: siteUrl,
    defaultLocale: 'es',
    strategy: 'prefix',
    langDir: 'locales',
    locales: [
      { code: 'es', language: 'es-DO', name: 'Español', file: 'es.json' },
      { code: 'en', language: 'en-US', name: 'English', file: 'en.json' },
    ],
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_lang',
      redirectOn: 'root',
      fallbackLocale: 'es',
    },
  },

  // Old URLs from the previous site keep working.
  routeRules: {
    '/writing': { redirect: { to: '/en/blog', statusCode: 301 } },
    '/writing/how-ai-changed-my-development-workflow': { redirect: { to: '/en/blog/how-ai-changed-my-development-workflow', statusCode: 301 } },
    '/case-studies': { redirect: { to: '/en/blog', statusCode: 301 } },
    '/case-studies/scalable-react-application': { redirect: { to: '/en/blog/designing-scalable-react-applications', statusCode: 301 } },
    '/projects': { redirect: { to: '/en/projects', statusCode: 301 } },
    '/projects/multi-tenant-saas-platform': { redirect: { to: '/en/projects/multi-tenant-saas-platform', statusCode: 301 } },
    '/about': { redirect: { to: '/en/about', statusCode: 301 } },
  },

  compatibilityDate: '2024-04-03',
})
