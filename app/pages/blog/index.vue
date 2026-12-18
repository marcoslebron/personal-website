<script setup lang="ts">
const { t, locale } = useI18n()

const { data: posts } = await useAsyncData(`blog-${locale.value}`, () =>
  queryCollection(blogCollection(locale.value))
    .where('draft', '=', false)
    .order('date', 'DESC')
    .all(), { watch: [locale] })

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
