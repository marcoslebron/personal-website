<script setup lang="ts">
const { t } = useI18n()
const head = useLocaleHead()

useHead(() => ({
  htmlAttrs: { lang: head.value.htmlAttrs?.lang },
  link: [...(head.value.link || [])],
  meta: [...(head.value.meta || [])],
  titleTemplate: (title?: string) => (title ? `${title} · Marcos Lebrón` : `Marcos Lebrón · ${t('site.role')}`),
}))

useSeoMeta({
  description: () => t('site.description'),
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
