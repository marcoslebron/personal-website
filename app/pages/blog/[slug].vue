<script setup lang="ts">
const { t, locale } = useI18n()
const route = useRoute()
const localePath = useLocalePath()
const setI18nParams = useSetI18nParams()
const { siteUrl } = useRuntimeConfig().public

const { data: post } = await useAsyncData(`post-${route.path}`, () =>
  queryCollection(blogCollection(locale.value)).path(route.path).first())

if (!post.value || post.value.draft) {
  throw createError({ statusCode: 404, statusMessage: 'Post not found', fatal: true })
}

const other = otherLocale(locale.value)
const { data: translation } = await useAsyncData(`post-translation-${route.path}`, () =>
  queryCollection(blogCollection(other))
    .where('translationKey', '=', post.value!.translationKey)
    .select('path')
    .first())

// The language switch points to the translated slug, or to the other blog when there is none.
setI18nParams({
  [locale.value]: { slug: slugOf(post.value.path) },
  [other]: { slug: translation.value ? slugOf(translation.value.path) : '' },
})

const { data: all } = await useAsyncData(`post-related-${route.path}`, () =>
  queryCollection(blogCollection(locale.value))
    .where('draft', '=', false)
    .select('path', 'title', 'description', 'date', 'tags', 'rawbody')
    .all())

const related = computed(() => pickRelated(post.value!, all.value ?? []))
const minutes = computed(() => readingMinutes(post.value?.rawbody))
const url = computed(() => `${siteUrl}${post.value!.path}`)
const ogImage = computed(() => `${siteUrl}/og/${locale.value}/blog/${slugOf(post.value!.path)}.png`)

useSeoMeta({
  title: () => post.value!.title,
  description: () => post.value!.description,
  ogType: 'article',
  ogTitle: () => post.value!.title,
  ogDescription: () => post.value!.description,
  ogUrl: () => url.value,
  ogImage: () => ogImage.value,
  ogImageAlt: () => post.value!.title,
  twitterImage: () => ogImage.value,
  articlePublishedTime: () => post.value!.date,
  articleModifiedTime: () => post.value!.updated ?? post.value!.date,
  articleAuthor: () => [`${siteUrl}/${locale.value}/about`],
  articleTag: () => post.value!.tags,
})

useJsonLd('page', () => [
  {
    '@type': 'BlogPosting',
    '@id': `${url.value}#post`,
    'headline': post.value!.title,
    'description': post.value!.description,
    ...(post.value!.summary ? { abstract: post.value!.summary } : {}),
    'image': { '@type': 'ImageObject', 'url': ogImage.value, 'width': 1200, 'height': 630 },
    'datePublished': post.value!.date,
    'dateModified': post.value!.updated ?? post.value!.date,
    'inLanguage': locale.value,
    'url': url.value,
    'mainEntityOfPage': { '@type': 'WebPage', '@id': url.value },
    'keywords': (post.value!.tags ?? []).join(', '),
    'wordCount': (post.value!.rawbody ?? '').split(/\s+/).filter(Boolean).length,
    'timeRequired': `PT${minutes.value}M`,
    'author': { '@id': personId(siteUrl) },
    'publisher': { '@id': personId(siteUrl) },
    'isPartOf': { '@type': 'Blog', '@id': `${siteUrl}/${locale.value}/blog#blog` },
    ...(translation.value ? { workTranslation: { '@id': `${siteUrl}${translation.value.path}#post` } } : {}),
  },
  breadcrumbSchema(siteUrl, [
    { name: t('schema.home'), path: localePath('/') },
    { name: t('blog.title'), path: localePath('/blog') },
    { name: post.value!.title, path: post.value!.path },
  ]),
])

// Reading progress bar
const progress = ref(0)
const article = ref<HTMLElement>()
function onScroll() {
  const el = article.value
  if (!el) return
  const { top, height } = el.getBoundingClientRect()
  const total = height - window.innerHeight
  progress.value = total > 0 ? Math.min(1, Math.max(0, -top / total)) : 1
}
onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <div v-if="post">
    <div class="progress" aria-hidden="true"><span :style="{ transform: `scaleX(${progress})` }" /></div>
    <article ref="article" class="container article">
      <header class="head">
        <div class="tags">
          <NuxtLink v-for="tag in post.tags" :key="tag" :to="localePath(`/blog/tag/${tagSlug(tag)}`)" class="tag">#{{ tag }}</NuxtLink>
        </div>
        <h1>{{ post.title }}</h1>
        <p class="lead">{{ post.description }}</p>
        <div class="byline">
          <div>
            <span class="author">Marcos Lebrón</span>
            <span class="meta">
              <time :datetime="post.date">{{ formatDate(post.date, locale) }}</time>
              <template v-if="post.updated && post.updated !== post.date">
                · <time :datetime="post.updated">{{ t('blog.updated', { date: formatDate(post.updated, locale) }) }}</time>
              </template>
              · {{ t('blog.minRead', { n: minutes }) }}
              <template v-if="translation">
                · <NuxtLink :to="translation.path" :hreflang="other">{{ t('nav.switchLanguage') }}</NuxtLink>
              </template>
            </span>
          </div>
          <ShareBar :url="url" :title="post.title" compact />
        </div>
      </header>

      <aside v-if="post.summary" class="summary" :aria-label="t('blog.summary')">
        <span class="eyebrow">{{ t('blog.summary') }}</span>
        <p>{{ post.summary }}</p>
      </aside>

      <ContentRenderer :value="post" class="prose" />

      <footer class="end">
        <div class="author-box">
          <img src="/images/marcos-avatar-640.webp" width="292" height="640" alt="" loading="lazy" decoding="async">
          <div>
            <span class="eyebrow">{{ t('blog.author') }}</span>
            <NuxtLink :to="localePath('/about')" class="author-name" rel="author">Marcos Lebrón</NuxtLink>
            <p>{{ t('blog.authorBio') }}</p>
          </div>
        </div>
        <ShareBar :url="url" :title="post.title" />
        <NewsletterBlock />
      </footer>
    </article>

    <section v-if="related.length" v-reveal class="container related">
      <h2>{{ t('blog.related') }}</h2>
      <div class="related-grid">
        <PostCard v-for="p in related" :key="p.path" :post="p" />
      </div>
      <NuxtLink :to="localePath('/blog')" class="link-grow back">← {{ t('blog.back') }}</NuxtLink>
    </section>
  </div>
</template>

<style scoped>
.progress { position: fixed; top: 0; left: 0; right: 0; height: 3px; z-index: 30; background: transparent; }
.progress span { display: block; height: 100%; background: var(--accent); transform-origin: 0 50%; }
.article { max-width: 760px; padding-top: clamp(48px, 8vw, 88px); }
.head { display: flex; flex-direction: column; gap: 24px; margin-bottom: 40px; }
.tags { display: flex; flex-wrap: wrap; gap: 8px; }
.head h1 { font-size: clamp(44px, 6vw, 72px); line-height: 1.02; animation: rise .7s var(--ease-out) both; }
.lead { margin: 0; font-size: 21px; line-height: 1.5; color: var(--text-soft); }
.byline { display: flex; flex-wrap: wrap; gap: 16px; justify-content: space-between; align-items: center; padding: 16px 0; border-block: 1px solid var(--line); }
.byline > div { display: flex; flex-direction: column; gap: 2px; }
.author { font-weight: 500; }
.meta { font-family: var(--font-mono); font-size: 12px; color: var(--text-muted); }

.prose { font-size: 19px; line-height: 1.75; color: var(--text-body); }
.prose :deep(h2) { font-size: 36px; line-height: 1.15; color: var(--text); margin: 48px 0 16px; }
.prose :deep(h3) { font-family: var(--font-body); font-weight: 600; font-size: 20px; margin: 32px 0 12px; }
.prose :deep(h2 a), .prose :deep(h3 a) { color: inherit; text-decoration: none; }
.prose :deep(p) { margin: 0 0 22px; }
.prose :deep(ul), .prose :deep(ol) { margin: 0 0 22px; padding-left: 1.2em; }
.prose :deep(li) { margin: 6px 0; }
.prose :deep(li::marker) { color: var(--accent); }
.prose :deep(blockquote) { margin: 32px 0; padding: 4px 0 4px 28px; border-left: 3px solid var(--accent); font-family: var(--font-display); font-style: italic; font-size: 30px; line-height: 1.25; color: var(--text); }
.prose :deep(code) { font-family: var(--font-mono); font-size: .85em; background: var(--bg-elevated); border: 1px solid var(--line); border-radius: 6px; padding: 1px 6px; }
.prose :deep(pre) { background: var(--bg-elevated); border: 1px solid var(--line); border-radius: 14px; padding: 22px 24px; overflow-x: auto; font-size: 14px; line-height: 1.7; }
.prose :deep(pre code) { background: none; border: 0; padding: 0; font-size: inherit; }
.prose :deep(a) { color: var(--accent); }
.prose :deep(strong) { color: var(--text); font-weight: 600; }

.summary { margin: 0 0 40px; padding: 20px 24px; border: 1px solid var(--line); border-left: 3px solid var(--accent); border-radius: 14px; background: var(--bg-elevated); display: flex; flex-direction: column; gap: 8px; }
.summary p { margin: 0; font-size: 18px; line-height: 1.6; color: var(--text); }
.author-box { display: flex; gap: 20px; align-items: center; padding: 20px 0; border-block: 1px solid var(--line); }
.author-box img { width: 64px; height: 88px; object-fit: cover; object-position: top; border-radius: 12px; background: var(--wine); flex: none; }
.author-box div { display: flex; flex-direction: column; gap: 4px; }
.author-name { font-weight: 600; color: var(--text); text-decoration: none; }
.author-box p { margin: 0; color: var(--text-soft); font-size: 15px; line-height: 1.5; }
.end { display: flex; flex-direction: column; gap: 32px; margin-top: 48px; }
.related { padding-top: 96px; }
.related h2 { font-size: 44px; margin-bottom: 28px; }
.related-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 24px; }
.back { display: inline-block; margin-top: 32px; font-size: 15px; }
</style>
