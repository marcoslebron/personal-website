<script setup lang="ts">
const { t, locale } = useI18n()

const { data: posts } = await useAsyncData(`blog-${locale.value}`, () =>
  queryCollection(blogCollection(locale.value))
    .where('draft', '=', false)
    .order('date', 'DESC')
    .all(), { watch: [locale] })

const { siteUrl } = useRuntimeConfig().public
const localePath = useLocalePath()

useJsonLd('page', () => [
  {
    '@type': 'Blog',
    '@id': `${siteUrl}/${locale.value}/blog#blog`,
    'name': `${t('blog.title')} · Marcos Lebrón`,
    'description': t('blog.lead'),
    'url': `${siteUrl}/${locale.value}/blog`,
    'inLanguage': locale.value,
    'author': { '@id': personId(siteUrl) },
    'isPartOf': { '@id': websiteId(siteUrl) },
    'blogPost': (posts.value ?? []).map(p => ({
      '@type': 'BlogPosting',
      '@id': `${siteUrl}${p.path}#post`,
      'headline': p.title,
      'url': `${siteUrl}${p.path}`,
      'datePublished': p.date,
    })),
  },
  breadcrumbSchema(siteUrl, [
    { name: t('schema.home'), path: localePath('/') },
    { name: t('blog.title'), path: localePath('/blog') },
  ]),
])

useSeoMeta({
  title: () => t('blog.title'),
  description: () => t('blog.lead'),
  ogTitle: () => `${t('blog.title')} · Marcos Lebrón`,
  ogDescription: () => t('blog.lead'),
})
</script>

<template>
  <BlogList :posts="posts ?? []" :title="t('blog.title')" :lead="t('blog.lead')" />
</template>
