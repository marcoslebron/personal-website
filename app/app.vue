<script setup lang="ts">
const { t, locale } = useI18n()
const head = useLocaleHead()
const route = useRoute()

// A page with no equivalent in the other language sets meta.noAlternates,
// so it keeps its canonical but declares no hreflang pair that would 404.
const localeLinks = computed(() => (head.value.link || [])
  .filter(l => !(route.meta.noAlternates && l.rel === 'alternate' && l.hreflang)))

useHead(() => ({
  htmlAttrs: { lang: head.value.htmlAttrs?.lang },
  link: [
    ...localeLinks.value,
    { rel: 'alternate', type: 'application/rss+xml', title: 'Marcos Lebrón · Blog', href: `/${locale.value}/rss.xml` },
  ],
  meta: [...(head.value.meta || [])],
  titleTemplate: (title?: string) => (title ? `${title} · Marcos Lebrón` : `Marcos Lebrón · ${t('site.role')}`),
}))

const { siteUrl } = useRuntimeConfig().public

// Who runs the site, on every page: one Person and one WebSite with fixed @ids.
useJsonLd('site', () => [
  personSchema(siteUrl, locale.value),
  websiteSchema(siteUrl, locale.value),
  studioSchema(siteUrl, locale.value),
])

useSeoMeta({
  description: () => t('site.description'),
  ogImage: () => `${siteUrl}/og/${locale.value}/default.png`,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogUrl: () => `${siteUrl}${route.path}`,
  ogSiteName: 'Marcos Lebrón',
  twitterCard: 'summary_large_image',
})
</script>

<template>
  <div class="app">
    <SiteHeader />
    <NuxtRouteAnnouncer />
    <main id="main">
      <NuxtPage />
    </main>
    <SiteFooter />
  </div>
</template>

<style>
.app { min-height: 100vh; display: flex; flex-direction: column; }
#main { flex: 1; }
</style>
