<script setup lang="ts">
const { t, locale } = useI18n()

const { data: projects } = await useAsyncData(`projects-${locale.value}`, () =>
  queryCollection(projectsCollection(locale.value)).order('order', 'ASC').all(), { watch: [locale] })

const { siteUrl } = useRuntimeConfig().public
const localePath = useLocalePath()

useJsonLd('page', () => [
  {
    '@type': 'CollectionPage',
    'name': t('projects.title'),
    'url': `${siteUrl}/${locale.value}/projects`,
    'inLanguage': locale.value,
    'isPartOf': { '@id': websiteId(siteUrl) },
    'hasPart': (projects.value ?? []).map(p => ({ '@type': 'CreativeWork', 'name': p.title, 'url': `${siteUrl}${p.path}` })),
  },
  breadcrumbSchema(siteUrl, [
    { name: t('schema.home'), path: localePath('/') },
    { name: t('projects.title'), path: localePath('/projects') },
  ]),
])

useSeoMeta({
  title: () => t('projects.title'),
  description: () => t('projects.lead'),
  ogTitle: () => `${t('projects.title')} · Marcos Lebrón`,
  ogDescription: () => t('projects.lead'),
})
</script>

<template>
  <div class="container page">
    <header class="head">
      <h1>{{ t('projects.title') }}</h1>
      <p class="lead">{{ t('projects.lead') }}</p>
    </header>
    <div class="grid">
      <ProjectCard v-for="project in projects" :key="project.path" v-reveal :project="project" />
    </div>
  </div>
</template>

<style scoped>
.page { padding-top: clamp(56px, 8vw, 96px); }
.head { display: flex; flex-direction: column; gap: 20px; max-width: 820px; margin-bottom: 48px; }
.head h1 { font-size: clamp(52px, 8vw, 96px); animation: rise .7s var(--ease-out) both; }
.lead { margin: 0; font-size: 19px; color: var(--text-soft); }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 24px; }
</style>
