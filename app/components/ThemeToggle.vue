<script setup lang="ts">
const { t } = useI18n()
const colorMode = useColorMode()

// On the server the visitor's theme isn't known yet, so the label settles after hydration.
const mounted = ref(false)
onMounted(() => { mounted.value = true })
const isDark = computed(() => colorMode.value !== 'light')
const label = computed(() => (!mounted.value ? t('nav.theme') : isDark.value ? t('nav.themeLight') : t('nav.themeDark')))

function toggle() {
  colorMode.preference = isDark.value ? 'light' : 'dark'
}
</script>

<template>
  <button type="button" class="theme-toggle" :aria-label="label" :title="label" @click="toggle">
    <ClientOnly>
      <svg v-if="isDark" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" /></svg>
      <svg v-else aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>
      <template #fallback>
        <span class="placeholder" aria-hidden="true" />
      </template>
    </ClientOnly>
  </button>
</template>

<style scoped>
.theme-toggle {
  width: 40px; height: 40px; flex: none;
  display: inline-flex; align-items: center; justify-content: center;
  border: 1px solid var(--line); border-radius: 50%; background: none;
  color: var(--text-muted); cursor: pointer;
  transition: color .2s, border-color .2s, transform .3s var(--ease-out);
}
.theme-toggle:hover { color: var(--text); border-color: var(--wine); transform: rotate(15deg); }
.placeholder { width: 18px; height: 18px; }
@media (max-width: 760px) { .theme-toggle { width: 44px; height: 44px; } }
</style>
