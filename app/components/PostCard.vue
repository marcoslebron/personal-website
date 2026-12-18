<script setup lang="ts">
const props = defineProps<{
  post: { path: string, title: string, description?: string, date: string, tags?: string[], rawbody?: string }
  featured?: boolean
}>()
const { t, locale } = useI18n()
const minutes = computed(() => readingMinutes(props.post.rawbody))
</script>

<template>
  <NuxtLink :to="post.path" class="card post-card" :class="{ featured }">
    <span class="eyebrow meta">
      <template v-if="featured">{{ t('home.featured') }} · </template>
      <template v-if="post.tags?.length">#{{ post.tags[0] }} · </template>
      {{ t('blog.minRead', { n: minutes }) }}
    </span>
    <h3 class="title">{{ post.title }}</h3>
    <p v-if="post.description" class="desc">{{ post.description }}</p>
    <time class="date" :datetime="post.date">{{ formatDate(post.date, locale) }}</time>
  </NuxtLink>
</template>

<style scoped>
.post-card { padding: 28px; display: flex; flex-direction: column; gap: 14px; height: 100%; }
.meta { color: var(--accent); }
.title { font-size: 30px; line-height: 1.1; }
.desc { margin: 0; font-size: 15px; line-height: 1.55; color: var(--text-muted); }
.date { margin-top: auto; font-family: var(--font-mono); font-size: 12px; color: var(--text-faint); }

.featured { background: var(--wine); border-color: var(--wine); color: #fff; padding: 36px; min-height: 300px; justify-content: space-between; }
.featured .meta { color: var(--wine-ink-soft); }
.featured .title { font-size: clamp(34px, 4vw, 46px); }
.featured .desc { font-size: 17px; color: var(--wine-ink); }
.featured .date { color: var(--wine-ink-soft); margin-top: 0; }
a.featured:hover { border-color: var(--accent); color: #fff; }
</style>
