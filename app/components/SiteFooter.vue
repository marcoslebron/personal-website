<script setup lang="ts">
const { t, locale } = useI18n()
const year = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer">
    <div class="container inner">
      <p class="motto">{{ t('site.motto') }}</p>
      <nav class="links" aria-label="Social">
        <a class="link-grow" href="https://github.com/marcoslebron" rel="me noopener" target="_blank">GitHub</a>
        <a class="link-grow" href="https://linkedin.com/in/marcos-lebron" rel="me noopener" target="_blank">LinkedIn</a>
        <a class="link-grow" :href="`/${locale}/rss.xml`">RSS</a>
        <a class="link-grow" href="mailto:lebron.marcos@gmail.com">Email</a>
      </nav>
    </div>
    <div class="container legal">© {{ year }} Marcos Lebrón. {{ t('footer.rights') }}</div>
  </footer>
</template>

<style scoped>
.site-footer { border-top: 1px solid var(--line); margin-top: 48px; padding: 40px 0 32px; }
.inner { display: flex; flex-wrap: wrap; gap: 24px; justify-content: space-between; align-items: center; }
.motto { margin: 0; font-family: var(--font-display); font-style: italic; font-size: 26px; }
.links { display: flex; flex-wrap: wrap; gap: 24px; font-size: 15px; }
.links a { color: var(--text-muted); }
.links a:hover { color: var(--text); }
.legal { margin-top: 24px; font-size: 13px; color: var(--text-faint); }
</style>
