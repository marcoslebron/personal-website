<script setup lang="ts">
const { t, locale } = useI18n()
const route = useRoute()
const localePath = useLocalePath()
const setI18nParams = useSetI18nParams()
const { siteUrl } = useRuntimeConfig().public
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

// Tags are translated too (ia ↔ ai), so the other language's page is found through the
// translated posts: the same position in their tag list. With no match there is no
// equivalent page, and the page declares no hreflang pair instead of one that 404s.
const other = otherLocale(locale.value)
const { data: translations } = await useAsyncData(`tag-translations-${locale.value}-${tag.value}`, () =>
  queryCollection(blogCollection(other))
    .where('draft', '=', false)
    .where('translationKey', 'IN', posts.value.map(p => p.translationKey))
    .select('translationKey', 'tags')
    .all())

const otherTag = computed(() => {
  for (const post of posts.value) {
    const index = (post.tags ?? []).findIndex(x => tagSlug(x) === tag.value)
    const match = translations.value?.find(tr => tr.translationKey === post.translationKey)?.tags?.[index]
    if (match) return tagSlug(match)
  }
  return ''
})

if (otherTag.value) {
  setI18nParams({ [locale.value]: { tag: tag.value }, [other]: { tag: otherTag.value } })
}
else {
  route.meta.noAlternates = true
}

useJsonLd('page', () => [
  {
    '@type': 'CollectionPage',
    'name': t('blog.tagged', { tag: tag.value }),
    'url': `${siteUrl}${route.path}`,
    'inLanguage': locale.value,
    'isPartOf': { '@id': websiteId(siteUrl) },
    'hasPart': posts.value.map(p => ({ '@type': 'BlogPosting', 'headline': p.title, 'url': `${siteUrl}${p.path}` })),
  },
  breadcrumbSchema(siteUrl, [
    { name: t('schema.home'), path: localePath('/') },
    { name: t('blog.title'), path: localePath('/blog') },
    { name: `#${tag.value}`, path: route.path },
  ]),
])

useSeoMeta({
  // Until a tag gathers a few posts its page is thin: crawlable, not indexed (same rule as the sitemap).
  robots: () => (posts.value.length < 3 ? 'noindex, follow' : undefined),
  title: () => t('blog.tagged', { tag: tag.value }),
  description: () => t('blog.lead'),
})
</script>

<template>
  <BlogList :posts="posts" :title="t('blog.tagged', { tag })" :lead="t('blog.lead')" :active-tag="tag" />
</template>
