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

  // Fonts are served from this site (no render-blocking request to Google Fonts).
  css: [
    '@fontsource/instrument-serif/400.css',
    '@fontsource/instrument-serif/400-italic.css',
    '@fontsource/inter-tight/400.css',
    '@fontsource/inter-tight/500.css',
    '@fontsource/inter-tight/600.css',
    '@fontsource/jetbrains-mono/400.css',
    '@fontsource/jetbrains-mono/500.css',
    '~/assets/css/main.css',
  ],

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


  // Every page is content, so it is rendered once at build time and served from the CDN.
  // The crawler follows links (hreflang included), so a broken alternate fails the build.
  // "/" stays dynamic: it redirects to /es or /en by browser language.
  nitro: {
    prerender: {
      crawlLinks: true,
      failOnError: true,
      routes: ['/es', '/en', '/sitemap.xml', '/es/rss.xml', '/en/rss.xml', '/llms.txt', '/llms-full.txt'],
      ignore: [/^\/$/],
    },
  },

  compatibilityDate: '2024-04-03',
})
