<script setup lang="ts">
const { t, locale } = useI18n()
const route = useRoute()
const tag = computed(() => String(route.params.tag))

const { data: all } = await useAsyncData(`blog-${locale.value}`, () =>
  queryCollection(blogCollection(locale.value))
    .where('draft', '=', false)
    .order('date', 'DESC')
    .all(), { watch: [locale] })

const posts = computed(() => (all.value ?? []).filter(p => (p.tags ?? []).some(x => tagSlug(x) === tag.value)))
if (!posts.value.length) {
  throw createError({ statusCode: 404, statusMessage: 'Tag not found', fatal: true })
}

useSeoMeta({
  title: () => t('blog.tagged', { tag: tag.value }),
  description: () => t('blog.lead'),
})
</script>

<template>
  <BlogList :posts="posts" :title="t('blog.tagged', { tag })" :lead="t('blog.lead')" :active-tag="tag" />
</template>
