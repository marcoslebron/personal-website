<script setup lang="ts">
const icons = [
  {
    name: 'GitHub',
    href: socialLinks.github,
    paths: ['M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4', 'M9 18c-4.51 2-5-2-7-2'],
  },
  {
    name: 'LinkedIn',
    href: socialLinks.linkedin,
    paths: ['M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z', 'M2 9h4v12H2z', 'M6 4a2 2 0 1 1-4 0 2 2 0 0 1 4 0z'],
  },
]
</script>

<template>
  <span class="socials">
    <a
      v-for="icon in icons"
      :key="icon.name"
      :href="icon.href"
      :aria-label="icon.name"
      :title="icon.name"
      class="social"
      target="_blank"
      rel="noopener"
    >
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path v-for="d in icon.paths" :key="d" :d="d" />
      </svg>
    </a>
  </span>
</template>

<style scoped>
.socials { display: inline-flex; gap: 6px; }
.social {
  width: 38px; height: 38px; border-radius: 50%;
  display: inline-grid; place-items: center;
  color: var(--text-muted); border: 1px solid var(--line);
  transition: color .2s, border-color .2s, transform .2s var(--ease-out);
}
.social:hover { color: var(--accent); border-color: var(--accent); transform: translateY(-2px); }
</style>
