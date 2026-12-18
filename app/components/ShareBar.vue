<script setup lang="ts">
const props = defineProps<{ url: string, title: string, compact?: boolean }>()
const { t } = useI18n()

const linkedin = computed(() => `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(props.url)}`)
const x = computed(() => `https://x.com/intent/post?text=${encodeURIComponent(props.title)}&url=${encodeURIComponent(props.url)}`)

const copied = ref(false)
const canShare = ref(false)
onMounted(() => { canShare.value = typeof navigator !== 'undefined' && 'share' in navigator })

async function copy() {
  try {
    await navigator.clipboard.writeText(props.url)
    copied.value = true
    setTimeout(() => { copied.value = false }, 2000)
  }
  catch { /* clipboard blocked: nothing to do */ }
}
async function nativeShare() {
  try { await navigator.share({ title: props.title, url: props.url }) }
  catch { /* dismissed */ }
}
</script>

<template>
  <div class="share" :class="{ compact }">
    <span v-if="!compact" class="title">{{ t('share.title') }}</span>
    <div class="buttons">
      <a :href="linkedin" target="_blank" rel="noopener" class="btn-share" :aria-label="t('share.linkedin')">
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>
        <span v-if="!compact">LinkedIn</span>
      </a>
      <a :href="x" target="_blank" rel="noopener" class="btn-share" :aria-label="t('share.x')">
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.48 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77L17.75 3Zm-1.08 16.2h1.7L7.4 4.73H5.58l11.09 14.47Z" /></svg>
        <span v-if="!compact">X</span>
      </a>
      <button type="button" class="btn-share" :aria-label="t('share.copy')" @click="copy">
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7" /><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7" /></svg>
        <span v-if="!compact">{{ copied ? t('share.copied') : t('share.copy') }}</span>
      </button>
      <button v-if="canShare && compact" type="button" class="btn-share" :aria-label="t('share.title')" @click="nativeShare">
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" /><path d="M16 6l-4-4-4 4" /><path d="M12 2v13" /></svg>
      </button>
    </div>
    <span class="sr-only" aria-live="polite">{{ copied ? t('share.copied') : '' }}</span>
  </div>
</template>

<style scoped>
.share { display: flex; flex-wrap: wrap; gap: 16px; align-items: center; justify-content: space-between; }
.share:not(.compact) { background: var(--bg-elevated); border: 1px solid var(--line); border-radius: var(--radius); padding: 24px 28px; }
.title { font-family: var(--font-display); font-size: 28px; }
.buttons { display: flex; flex-wrap: wrap; gap: 8px; }
.btn-share {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  min-width: 44px; height: 44px; padding: 0 14px;
  border: 1px solid var(--line); border-radius: 999px; background: none;
  color: var(--text); font: inherit; font-size: 14px; text-decoration: none; cursor: pointer;
  transition: background-color .2s, border-color .2s;
}
.compact .btn-share { padding: 0; width: 44px; }
.btn-share:hover { background: var(--wine-tint); border-color: var(--wine); color: var(--text); }
</style>
