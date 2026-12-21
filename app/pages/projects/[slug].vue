<script setup lang="ts">
const { t, locale } = useI18n()
const route = useRoute()
const localePath = useLocalePath()
const setI18nParams = useSetI18nParams()
const { siteUrl } = useRuntimeConfig().public

const { data: project } = await useAsyncData(`project-${route.path}`, () =>
  queryCollection(projectsCollection(locale.value)).path(route.path).first())

if (!project.value) {
  throw createError({ statusCode: 404, statusMessage: 'Project not found', fatal: true })
}

const other = otherLocale(locale.value)
const { data: translation } = await useAsyncData(`project-translation-${route.path}`, () =>
  queryCollection(projectsCollection(other))
    .where('translationKey', '=', project.value!.translationKey)
    .select('path')
    .first())

setI18nParams({
  [locale.value]: { slug: slugOf(project.value.path) },
  [other]: { slug: translation.value ? slugOf(translation.value.path) : '' },
})

useJsonLd('page', () => [
  {
    '@type': 'CreativeWork',
    'name': project.value!.title,
    'description': project.value!.description,
    'url': `${siteUrl}${project.value!.path}`,
    'image': `${siteUrl}/og/${locale.value}/projects/${slugOf(project.value!.path)}.png`,
    'inLanguage': locale.value,
    'creator': { '@id': personId(siteUrl) },
    ...(project.value!.kind ? { genre: project.value!.kind } : {}),
    ...(project.value!.stack.length ? { keywords: project.value!.stack.join(', ') } : {}),
    ...(project.value!.link ? { sameAs: project.value!.link } : {}),
  },
  breadcrumbSchema(siteUrl, [
    { name: t('schema.home'), path: localePath('/') },
    { name: t('projects.title'), path: localePath('/projects') },
    { name: project.value!.title, path: project.value!.path },
  ]),
])

useSeoMeta({
  title: () => project.value!.title,
  description: () => project.value!.description,
  ogTitle: () => project.value!.title,
  ogDescription: () => project.value!.description,
  ogImage: () => `${siteUrl}/og/${locale.value}/projects/${slugOf(project.value!.path)}.png`,
})
</script>

<template>
  <article v-if="project" class="container article">
    <header class="head">
      <span v-if="project.kind" class="eyebrow">{{ project.kind }}</span>
      <h1>{{ project.title }}</h1>
      <p class="lead">{{ project.description }}</p>
      <div v-if="project.stack.length" class="stack" :aria-label="t('projects.stack')">
        <span v-for="item in project.stack" :key="item" class="tag">{{ item }}</span>
      </div>
    </header>
    <ContentRenderer :value="project" class="prose" />
    <NuxtLink :to="localePath('/projects')" class="link-grow back">← {{ t('projects.back') }}</NuxtLink>
  </article>
</template>

<style scoped>
.article { max-width: 760px; padding-top: clamp(48px, 8vw, 88px); }
.head { display: flex; flex-direction: column; gap: 20px; margin-bottom: 40px; padding-bottom: 32px; border-bottom: 1px solid var(--line); }
.head h1 { font-size: clamp(44px, 6vw, 72px); animation: rise .7s var(--ease-out) both; }
.lead { margin: 0; font-size: 21px; line-height: 1.5; color: var(--text-soft); }
.stack { display: flex; flex-wrap: wrap; gap: 8px; }
.prose { font-size: 18px; line-height: 1.75; color: var(--text-body); }
.prose :deep(h2) { font-size: 34px; color: var(--text); margin: 40px 0 14px; }
.prose :deep(h3) { font-family: var(--font-body); font-weight: 600; font-size: 20px; margin: 28px 0 10px; }
.prose :deep(h2 a), .prose :deep(h3 a) { color: inherit; text-decoration: none; }
.prose :deep(p) { margin: 0 0 20px; }
.prose :deep(ul) { margin: 0 0 20px; padding-left: 1.2em; }
.prose :deep(li::marker) { color: var(--accent); }
.prose :deep(strong) { color: var(--text); font-weight: 600; }
.back { display: inline-block; margin-top: 40px; font-size: 15px; }
</style>
