<script setup lang="ts">
const { t, tm, rt, locale } = useI18n()
const localePath = useLocalePath()

const { data: posts } = await useAsyncData(`home-posts-${locale.value}`, () =>
  queryCollection(blogCollection(locale.value))
    .where('draft', '=', false)
    .order('date', 'DESC')
    .limit(4)
    .all(), { watch: [locale] })

const { data: projects } = await useAsyncData(`home-projects-${locale.value}`, () =>
  queryCollection(projectsCollection(locale.value))
    .order('order', 'ASC')
    .limit(3)
    .all(), { watch: [locale] })

const headline = computed(() => (tm('home.headline') as unknown[]).map(w => rt(w as Parameters<typeof rt>[0])))
const stats = computed(() => (tm('home.stats') as { value: unknown, label: unknown }[])
  .map(s => ({ value: rt(s.value as Parameters<typeof rt>[0]), label: rt(s.label as Parameters<typeof rt>[0]) })))

const featured = computed(() => posts.value?.[0])
const rest = computed(() => posts.value?.slice(1) ?? [])

// The tab and search title says who and what; the tagline stays in the H1 and share cards.
useHead({ title: () => t('home.seoTitle'), titleTemplate: null })

useSeoMeta({
  ogTitle: () => t('home.title'),
  ogDescription: () => t('home.lead'),
  description: () => t('home.lead'),
})
</script>

<template>
  <div>
    <section class="container hero">
      <div class="hero-text">
        <span class="eyebrow kicker"><span class="pulse" aria-hidden="true" />{{ t('site.role') }}</span>
        <h1 class="headline">
          <template v-for="(word, i) in headline" :key="`${locale}-${i}`">
            <span
              class="word"
              :class="{ accent: i === 5, soft: i > 5 }"
              :style="{ animationDelay: `${i * 0.08}s` }"
            >{{ word }}</span>{{ i < headline.length - 1 ? ' ' : '' }}
          </template>
        </h1>
        <p class="lead">{{ t('home.lead') }}</p>
        <div class="actions">
          <NuxtLink :to="localePath('/blog')" class="btn btn-primary">{{ t('home.ctaBlog') }}</NuxtLink>
          <a href="#letter" class="btn btn-ghost">{{ t('home.ctaLetter') }}</a>
        </div>
      </div>
      <div class="hero-side">
        <AvatarFigure :height="460" eager class="hero-avatar" />
        <aside class="card now" :aria-label="t('home.nowTitle')">
          <span class="eyebrow">{{ t('home.nowTitle') }}</span>
          <div><span class="now-label">{{ t('home.nowBuilding') }}</span><p>{{ t('home.nowBuildingText') }}</p></div>
          <div><span class="now-label">{{ t('home.nowWriting') }}</span><p>{{ t('home.nowWritingText') }}</p></div>
          <div><span class="now-label">{{ t('home.nowStudying') }}</span><p>{{ t('home.nowStudyingText') }}</p></div>
        </aside>
      </div>
    </section>

    <div class="marquee" aria-hidden="true">
      <div class="track">
        <template v-for="n in 2" :key="n">
          <template v-for="item in ['React', 'Next.js', 'Vue / Nuxt', 'TypeScript', 'NestJS', '.NET 9', 'AWS', 'Azure', 'PostgreSQL', 'OpenAI / Claude APIs', 'n8n']" :key="`${n}-${item}`">
            <span>{{ item }}</span><span class="star">✦</span>
          </template>
        </template>
      </div>
    </div>

    <section v-reveal class="container section">
      <div class="section-head">
        <h2>{{ t('home.latest') }}</h2>
        <NuxtLink :to="localePath('/blog')" class="link-grow">{{ t('home.allPosts') }} →</NuxtLink>
      </div>
      <div class="posts">
        <PostCard v-if="featured" :post="featured" featured class="span-2" />
        <PostCard v-for="post in rest" :key="post.path" :post="post" />
      </div>
    </section>

    <div id="agent" v-reveal class="container section">
      <AgentPlayground />
    </div>

    <section v-reveal class="container section">
      <div class="section-head">
        <h2>{{ t('home.projects') }}</h2>
        <NuxtLink :to="localePath('/projects')" class="link-grow">{{ t('home.allProjects') }} →</NuxtLink>
      </div>
      <div class="grid-3">
        <ProjectCard v-for="project in projects" :key="project.path" :project="project" />
      </div>
      <dl class="stats">
        <div v-for="stat in stats" :key="stat.value">
          <dt>{{ stat.value }}</dt>
          <dd>{{ stat.label }}</dd>
        </div>
      </dl>
    </section>

    <div id="services" v-reveal class="container section">
      <ServicesBlock />
    </div>

    <div v-reveal class="container section">
      <NewsletterBlock />
    </div>
  </div>
</template>

<style scoped>
.hero { display: flex; flex-wrap: wrap; gap: 56px; align-items: flex-end; padding-top: clamp(56px, 10vw, 112px); padding-bottom: 80px; }
.hero-text { flex: 999 1 620px; min-width: 0; display: flex; flex-direction: column; gap: 28px; }
.kicker { animation: rise .7s var(--ease-out) both; }
.pulse { display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: var(--accent); margin-right: 10px; animation: pulse 2s ease-in-out infinite; }
@keyframes pulse { 50% { opacity: .35; } }
.headline { font-size: clamp(48px, 7.4vw, 100px); line-height: 1; letter-spacing: -0.015em; }
.word { display: inline-block; animation: rise .7s var(--ease-out) both; }
.word.accent { color: var(--accent); font-style: italic; }
.word.soft { color: var(--text-muted); }
.lead { margin: 0; max-width: 640px; font-size: 19px; color: var(--text-soft); animation: rise .7s var(--ease-out) .55s both; }
.actions { display: flex; flex-wrap: wrap; gap: 12px; animation: rise .7s var(--ease-out) .65s both; }
.hero-side { flex: 1 1 320px; min-width: 0; display: flex; flex-direction: column; align-items: stretch; }
.hero-avatar { animation: rise .8s var(--ease-out) .3s both; }
.now { position: relative; z-index: 1; margin-top: -150px; min-width: 0; padding: 26px; display: flex; flex-direction: column; gap: 16px; animation: rise .7s var(--ease-out) .75s both; }
.now p { margin: 4px 0 0; font-size: 16px; line-height: 1.45; }
.now-label { font-size: 13px; color: var(--accent); }

.marquee { border-block: 1px solid var(--line); background: var(--bg-band); overflow: hidden; padding: 18px 0; }
.track { display: flex; gap: 48px; width: max-content; font-family: var(--font-mono); font-size: 15px; color: var(--text-muted); white-space: nowrap; animation: marquee 40s linear infinite; }
.star { color: var(--wine); }
@keyframes marquee { to { transform: translateX(-50%); } }

.section { padding-top: 96px; }
.section-head { display: flex; flex-wrap: wrap; gap: 16px; justify-content: space-between; align-items: flex-end; margin-bottom: 36px; }
.section-head h2 { font-size: clamp(40px, 5vw, 56px); }
.section-head a { font-size: 15px; }

.posts { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; }
.posts .span-2 { grid-column: span 2; }
.grid-3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 24px; }

.stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 24px; margin: 48px 0 0; padding-top: 32px; border-top: 1px solid var(--line); }
.stats dt { font-family: var(--font-display); font-size: 56px; line-height: 1; color: var(--accent); }
.stats dd { margin: 8px 0 0; font-size: 14px; color: var(--text-muted); }

@media (max-width: 900px) {
  .posts { grid-template-columns: minmax(0, 1fr); }
  .posts .span-2 { grid-column: auto; }
}
</style>
