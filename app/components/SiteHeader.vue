<script setup lang="ts">
const { t, locale } = useI18n()
const localePath = useLocalePath()
const route = useRoute()

const open = ref(false)
watch(() => route.fullPath, () => { open.value = false })

const links = computed(() => [
  { to: localePath('/blog'), label: t('nav.blog') },
  { to: localePath('/projects'), label: t('nav.projects') },
  { to: localePath('/services'), label: t('nav.services') },
  { to: localePath('/about'), label: t('nav.about') },
])
const other = computed(() => (locale.value === 'es' ? 'en' : 'es'))
</script>

<template>
  <header class="site-header">
    <a href="#main" class="skip">{{ t('nav.skip') }}</a>
    <div class="container bar">
      <NuxtLink :to="localePath('/')" class="brand">
        <img src="/favicon.svg" alt="" width="34" height="34" class="brand-mark">
        <span>Marcos Lebrón<span class="dot">.</span></span>
      </NuxtLink>

      <nav class="nav" :class="{ open }" :aria-label="t('nav.menu')">
        <NuxtLink v-for="link in links" :key="link.to" :to="link.to" class="link-grow nav-link">
          {{ link.label }}
        </NuxtLink>
        <SocialIcons />
        <ThemeToggle />
        <span class="lang">
          <span class="lang-current" aria-current="true">{{ locale.toUpperCase() }}</span>
          <span aria-hidden="true">/</span>
          <SwitchLocalePathLink :locale="other" :hreflang="other" :aria-label="t('nav.switchLanguage')" class="lang-other">
            {{ other.toUpperCase() }}
          </SwitchLocalePathLink>
        </span>
        <NuxtLink :to="{ path: localePath('/'), hash: '#letter' }" class="btn btn-primary subscribe">
          {{ t('nav.subscribe') }}
        </NuxtLink>
      </nav>

      <button
        type="button"
        class="burger"
        :aria-expanded="open"
        :aria-label="open ? t('nav.close') : t('nav.menu')"
        @click="open = !open"
      >
        <span /><span />
      </button>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  position: sticky; top: 0; z-index: 20;
  background: var(--header-bg);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid transparent;
}
.skip { position: absolute; left: -999px; top: 8px; background: var(--accent); color: var(--on-accent); padding: 8px 14px; border-radius: 8px; }
.skip:focus { left: 16px; }
.bar { display: flex; align-items: center; justify-content: space-between; gap: 16px; min-height: 76px; }
.brand { display: inline-flex; align-items: center; gap: 12px; font-family: var(--font-display); font-size: 26px; color: var(--text); text-decoration: none; }
.brand-mark { display: block; width: 34px; height: 34px; border-radius: 8px; transition: transform .4s var(--ease-out); }
.brand:hover .brand-mark { transform: rotate(-6deg) scale(1.04); }
@media (prefers-reduced-motion: reduce) { .brand:hover .brand-mark { transform: none; } }
.brand .dot { color: var(--accent); }
.nav { display: flex; align-items: center; gap: 24px; font-size: 15px; }
.nav-link { color: var(--text-muted); }
.nav-link:hover, .nav-link.router-link-active { color: var(--text); }
.lang { font-family: var(--font-mono); font-size: 12px; border: 1px solid var(--line); border-radius: 999px; padding: 6px 12px; color: var(--text-faint); display: inline-flex; gap: 6px; }
.lang-current { color: var(--accent); }
.lang-other { color: var(--text-muted); text-decoration: none; }
.lang-other:hover { color: var(--text); }
.subscribe { min-height: 40px; padding: 0 18px; font-size: 15px; }
.burger { display: none; width: 44px; height: 44px; border: 1px solid var(--line); border-radius: 50%; background: none; cursor: pointer; flex-direction: column; justify-content: center; align-items: center; gap: 6px; }
.burger span { display: block; width: 18px; height: 1.5px; background: var(--text); transition: transform .3s var(--ease-out); }
.burger[aria-expanded='true'] span:first-child { transform: translateY(3.75px) rotate(45deg); }
.burger[aria-expanded='true'] span:last-child { transform: translateY(-3.75px) rotate(-45deg); }

@media (max-width: 900px) {
  .burger { display: inline-flex; }
  .nav {
    position: absolute; left: 0; right: 0; top: 100%;
    flex-direction: column; align-items: flex-start; gap: 20px;
    padding: 24px 20px 32px; background: var(--bg); border-bottom: 1px solid var(--line);
    font-size: 22px;
    display: none;
  }
  .nav.open { display: flex; animation: rise .35s var(--ease-out); }
}
</style>
