<script setup lang="ts">
const { t, locale } = useI18n()
const head = useLocaleHead()

useHead(() => ({
  htmlAttrs: { lang: head.value.htmlAttrs?.lang },
  link: [
    ...(head.value.link || []),
    { rel: 'alternate', type: 'application/rss+xml', title: 'Marcos Lebrón · Blog', href: `/${locale.value}/rss.xml` },
  ],
  meta: [...(head.value.meta || [])],
  titleTemplate: (title?: string) => (title ? `${title} · Marcos Lebrón` : `Marcos Lebrón · ${t('site.role')}`),
}))

const { siteUrl } = useRuntimeConfig().public
const route = useRoute()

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
