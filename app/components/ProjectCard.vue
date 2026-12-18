<script setup lang="ts">
defineProps<{
  project: { path: string, title: string, description?: string, kind?: string, stack?: string[] }
}>()
</script>

<template>
  <NuxtLink :to="project.path" class="card project-card">
    <span v-if="project.kind" class="kind">{{ project.kind }}</span>
    <h3 class="title">{{ project.title }}</h3>
    <p v-if="project.description" class="desc">{{ project.description }}</p>
    <span v-if="project.stack?.length" class="stack">{{ project.stack.slice(0, 5).join(' · ') }}</span>
  </NuxtLink>
</template>

<style scoped>
.project-card { padding: 28px; display: flex; flex-direction: column; gap: 14px; height: 100%; }
.kind { font-family: var(--font-mono); font-size: 12px; color: var(--text-muted); }
.title { font-size: 32px; line-height: 1.1; }
.desc { margin: 0; font-size: 15px; line-height: 1.55; color: var(--text-soft); }
.stack { margin-top: auto; font-family: var(--font-mono); font-size: 12px; color: var(--tag-text); }
</style>
