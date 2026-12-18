<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const { items, contactHref } = useServices()
</script>

<template>
  <section class="services" aria-labelledby="services-title">
    <div class="intro">
      <span class="eyebrow">{{ t('services.eyebrow') }}</span>
      <h2 id="services-title">{{ t('services.title') }}</h2>
      <p>{{ t('services.lead') }}</p>
      <div class="actions">
        <a :href="contactHref" class="btn btn-primary">{{ t('services.cta') }}</a>
        <NuxtLink :to="localePath('/services')" class="link-grow">{{ t('services.more') }} →</NuxtLink>
      </div>
    </div>
    <ol class="items">
      <li v-for="(item, i) in items" :key="item.title" class="card item">
        <span class="num">{{ String(i + 1).padStart(2, '0') }}</span>
        <h3>{{ item.title }}</h3>
        <p>{{ item.text }}</p>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.services { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 48px; align-items: start; }
.intro { display: flex; flex-direction: column; gap: 18px; position: sticky; top: 110px; }
.intro h2 { font-size: clamp(40px, 5vw, 56px); }
.intro p { margin: 0; font-size: 18px; line-height: 1.6; color: var(--text-soft); }
.actions { display: flex; flex-wrap: wrap; align-items: center; gap: 14px 24px; margin-top: 8px; }
.actions .link-grow { font-size: 15px; }
.items { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; }
.item { padding: 26px; display: flex; flex-direction: column; gap: 10px; }
.num { font-family: var(--font-mono); font-size: 12px; color: var(--accent); }
.item h3 { font-size: 28px; line-height: 1.1; }
.item p { margin: 0; font-size: 15px; line-height: 1.55; color: var(--text-soft); }
@media (max-width: 900px) {
  .services { grid-template-columns: 1fr; }
  .intro { position: static; }
}
@media (max-width: 560px) { .items { grid-template-columns: 1fr; } }
</style>
