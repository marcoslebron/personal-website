<script setup lang="ts">
const { t, locale } = useI18n()
const localePath = useLocalePath()

const { data: page } = await useAsyncData(`about-${locale.value}`, () =>
  queryCollection(pagesCollection(locale.value)).path(`/${locale.value}/about`).first(), { watch: [locale] })

const { siteUrl } = useRuntimeConfig().public

// The page that defines who Marcos is, for search engines and answer engines.
useJsonLd('page', () => [
  {
    '@type': 'ProfilePage',
    'url': `${siteUrl}/${locale.value}/about`,
    'name': page.value?.title,
    'inLanguage': locale.value,
    'mainEntity': { '@id': personId(siteUrl) },
    'isPartOf': { '@id': websiteId(siteUrl) },
  },
  breadcrumbSchema(siteUrl, [
    { name: t('schema.home'), path: localePath('/') },
    { name: page.value?.title ?? t('nav.about'), path: localePath('/about') },
  ]),
])

useSeoMeta({
  title: () => page.value?.title ?? t('nav.about'),
  description: () => page.value?.description,
  ogTitle: () => `${page.value?.title ?? t('nav.about')} · Marcos Lebrón`,
  ogDescription: () => page.value?.description,
})
</script>

<template>
  <div class="container page">
    <div class="layout">
      <header class="head">
        <span class="eyebrow">{{ t('site.role') }}</span>
        <h1>{{ page?.title }}</h1>
        <div class="links">
          <a :href="socialLinks.github" rel="noopener" target="_blank" class="link-grow">GitHub</a>
          <a :href="socialLinks.linkedin" rel="noopener" target="_blank" class="link-grow">LinkedIn</a>
          <a :href="socialLinks.email" class="link-grow">Email</a>
          <NuxtLink :to="localePath('/blog')" class="link-grow">{{ t('nav.blog') }}</NuxtLink>
        </div>
        <AvatarFigure :height="420" class="about-avatar" />
      </header>
      <ContentRenderer v-if="page" :value="page" class="prose" />
    </div>
    <div class="letter"><NewsletterBlock /></div>
  </div>
</template>

<style scoped>
.page { padding-top: clamp(56px, 8vw, 96px); }
.layout { display: flex; flex-wrap: wrap; gap: 48px 72px; }
.head { flex: 1 1 280px; display: flex; flex-direction: column; gap: 20px; align-self: flex-start; }
.head h1 { font-size: clamp(52px, 8vw, 96px); animation: rise .7s var(--ease-out) both; }
.about-avatar { margin-top: 16px; }
.links { display: flex; flex-wrap: wrap; gap: 20px; font-size: 15px; }
.prose { flex: 999 1 520px; min-width: 0; max-width: 720px; font-size: 19px; line-height: 1.75; color: var(--text-body); }
.prose :deep(p:first-child) { font-size: 23px; line-height: 1.5; color: var(--text); }
.prose :deep(h2) { font-size: 34px; color: var(--text); margin: 40px 0 14px; }
.prose :deep(h2 a) { color: inherit; text-decoration: none; }
.prose :deep(p) { margin: 0 0 20px; }
.prose :deep(ul) { margin: 0 0 20px; padding-left: 1.2em; }
.prose :deep(li) { margin: 8px 0; }
.prose :deep(li::marker) { color: var(--accent); }
.prose :deep(strong) { color: var(--text); font-weight: 600; }
.letter { margin-top: 96px; }
</style>
