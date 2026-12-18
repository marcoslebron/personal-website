<script setup lang="ts">
const props = defineProps<{
  posts: { path: string, title: string, description?: string, date: string, tags?: string[], rawbody?: string }[]
  title: string
  lead: string
  activeTag?: string
}>()
const { t, locale } = useI18n()
const localePath = useLocalePath()

const { data: everything } = await useAsyncData(`blog-tags-${locale.value}`, () =>
  queryCollection(blogCollection(locale.value)).where('draft', '=', false).select('tags').all(), { watch: [locale] })

const tags = computed(() => [...new Set((everything.value ?? []).flatMap(p => p.tags ?? []))].sort())
</script>

<template>
  <div class="container page">
    <header class="head">
      <span class="eyebrow">marcoslebron.com/{{ locale }}/blog</span>
      <h1>{{ title }}</h1>
      <p class="lead">{{ lead }}</p>
      <nav class="tags" :aria-label="t('blog.allTags')">
        <NuxtLink :to="localePath('/blog')" class="tag" :class="{ on: !activeTag }">{{ t('blog.allTags') }}</NuxtLink>
        <NuxtLink
          v-for="tag in tags"
          :key="tag"
          :to="localePath(`/blog/tag/${tagSlug(tag)}`)"
          class="tag"
          :class="{ on: activeTag === tagSlug(tag) }"
        >#{{ tag }}</NuxtLink>
        <a :href="`/${locale}/rss.xml`" class="rss link-grow">{{ t('blog.rss') }}</a>
      </nav>
    </header>
    <div v-if="props.posts.length" class="list">
      <PostCard v-for="post in props.posts" :key="post.path" v-reveal :post="post" />
    </div>
    <p v-else class="empty">{{ t('blog.empty') }}</p>
    <div class="letter"><NewsletterBlock /></div>
  </div>
</template>

<style scoped>
.page { padding-top: clamp(56px, 8vw, 96px); }
.head { display: flex; flex-direction: column; gap: 20px; max-width: 820px; margin-bottom: 48px; }
.head h1 { font-size: clamp(52px, 8vw, 96px); animation: rise .7s var(--ease-out) both; }
.lead { margin: 0; font-size: 19px; color: var(--text-soft); }
.tags { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
.tag.on { background: var(--accent); color: var(--on-accent); }
.rss { margin-left: 8px; font-size: 14px; }
.list { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 24px; }
.empty { color: var(--text-muted); }
.letter { margin-top: 96px; }
</style>
