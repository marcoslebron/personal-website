<script setup lang="ts">
const { t, locale } = useI18n()
const { items, process, contactHref } = useServices()

const { data: projects } = await useAsyncData(`services-projects-${locale.value}`, () =>
  queryCollection(projectsCollection(locale.value))
    .order('order', 'ASC')
    .limit(3)
    .all(), { watch: [locale] })

const { siteUrl } = useRuntimeConfig().public
const localePath = useLocalePath()

useJsonLd('page', () => [
  {
    ...studioSchema(siteUrl, locale.value),
    'description': t('services.pageLead'),
    'email': 'lebron.marcos@gmail.com',
    'hasOfferCatalog': {
      '@type': 'OfferCatalog',
      'name': t('services.pageTitle'),
      'itemListElement': items.value.map(item => ({
        '@type': 'Offer',
        'itemOffered': { '@type': 'Service', 'name': item.title, 'description': item.text, 'provider': { '@id': studioId(siteUrl) } },
      })),
    },
  },
  breadcrumbSchema(siteUrl, [
    { name: t('schema.home'), path: localePath('/') },
    { name: t('services.pageTitle'), path: localePath('/services') },
  ]),
])

useSeoMeta({
  title: () => t('services.pageTitle'),
  description: () => t('services.pageLead'),
  ogTitle: () => `${t('services.pageTitle')} · CreativeXdev · Marcos Lebrón`,
  ogDescription: () => t('services.pageLead'),
})
</script>

<template>
  <div class="container page">
    <header class="head">
      <span class="eyebrow">{{ t('services.eyebrow') }}</span>
      <h1>{{ t('services.title') }}</h1>
      <p class="lead">{{ t('services.pageLead') }}</p>
      <a :href="contactHref" class="btn btn-primary">{{ t('services.cta') }}</a>
    </header>

    <ol class="items">
      <li v-for="(item, i) in items" :key="item.title" v-reveal class="card item">
        <span class="num">{{ String(i + 1).padStart(2, '0') }}</span>
        <h2>{{ item.title }}</h2>
        <p>{{ item.text }}</p>
      </li>
    </ol>

    <section v-reveal class="block">
      <h2 class="block-title">{{ t('services.processTitle') }}</h2>
      <ol class="process">
        <li v-for="(step, i) in process" :key="step.title">
          <span class="step">{{ i + 1 }}</span>
          <h3>{{ step.title }}</h3>
          <p>{{ step.text }}</p>
        </li>
      </ol>
    </section>

    <section v-if="projects?.length" v-reveal class="block">
      <h2 class="block-title">{{ t('services.proof') }}</h2>
      <div class="grid-3">
        <ProjectCard v-for="project in projects" :key="project.path" :project="project" />
      </div>
    </section>

    <section v-reveal class="cta">
      <h2>{{ t('services.cta') }}</h2>
      <p>{{ t('services.ctaNote') }}</p>
      <a :href="contactHref" class="btn">{{ t('services.cta') }}</a>
    </section>
  </div>
</template>

<style scoped>
.page { padding-top: clamp(48px, 8vw, 88px); }
.head { max-width: 820px; display: flex; flex-direction: column; align-items: flex-start; gap: 20px; margin-bottom: 64px; }
.head h1 { font-size: clamp(48px, 7vw, 88px); line-height: 1; animation: rise .7s var(--ease-out) both; }
.lead { margin: 0; font-size: 21px; line-height: 1.5; color: var(--text-soft); }
.items { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 20px; }
.item { padding: 28px; display: flex; flex-direction: column; gap: 12px; }
.num { font-family: var(--font-mono); font-size: 12px; color: var(--accent); }
.item h2 { font-size: 30px; line-height: 1.1; }
.item p { margin: 0; font-size: 15px; line-height: 1.6; color: var(--text-soft); }
.block { padding-top: 96px; }
.block-title { font-size: clamp(36px, 4.5vw, 52px); margin-bottom: 32px; }
.process { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 32px; border-top: 1px solid var(--line); }
.process li { padding-top: 28px; display: flex; flex-direction: column; gap: 10px; }
.step { font-family: var(--font-display); font-size: 56px; line-height: 1; color: var(--accent); }
.process h3 { font-family: var(--font-body); font-weight: 600; font-size: 20px; }
.process p { margin: 0; color: var(--text-soft); line-height: 1.6; }
.grid-3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 24px; }
.cta {
  margin-top: 96px; padding: clamp(32px, 6vw, 64px); border-radius: 28px;
  background: var(--wine); color: #fff;
  display: flex; flex-direction: column; align-items: flex-start; gap: 16px;
}
.cta h2 { font-size: clamp(36px, 5vw, 56px); }
.cta p { margin: 0; color: var(--wine-ink); font-size: 18px; }
.cta .btn { background: #0A0708; color: #fff; font-weight: 600; min-height: 52px; }
.cta .btn:hover { background: #000; }
</style>
