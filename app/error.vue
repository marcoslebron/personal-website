<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const { t } = useI18n()
const localePath = useLocalePath()
useHead({ title: () => (props.error.statusCode === 404 ? t('notFound.title') : 'Error') })
</script>

<template>
  <div class="app">
    <SiteHeader />
    <main id="main" class="container error">
      <span class="eyebrow">{{ error.statusCode }}</span>
      <h1>{{ error.statusCode === 404 ? t('notFound.title') : error.statusMessage }}</h1>
      <NuxtLink :to="localePath('/')" class="btn btn-primary">{{ t('notFound.back') }}</NuxtLink>
    </main>
    <SiteFooter />
  </div>
</template>

<style scoped>
.app { min-height: 100vh; display: flex; flex-direction: column; }
.error { flex: 1; display: flex; flex-direction: column; align-items: flex-start; gap: 24px; padding-top: 120px; padding-bottom: 120px; }
.error h1 { font-size: clamp(44px, 7vw, 80px); }
</style>
