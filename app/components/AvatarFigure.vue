<script setup lang="ts">
withDefaults(defineProps<{ height?: number, eager?: boolean }>(), { height: 440, eager: false })
const { t } = useI18n()
</script>

<template>
  <figure class="avatar" :style="{ '--h': `${height}px` }">
    <span class="glow" aria-hidden="true" />
    <img
      src="/images/marcos-avatar-640.webp"
      srcset="/images/marcos-avatar-640.webp 292w, /images/marcos-avatar-1200.webp 547w"
      :sizes="`${Math.round(height * 0.4555)}px`"
      width="292"
      height="640"
      :alt="t('site.avatarAlt')"
      :loading="eager ? 'eager' : 'lazy'"
      :fetchpriority="eager ? 'high' : undefined"
      decoding="async"
    >
  </figure>
</template>

<style scoped>
.avatar { position: relative; margin: 0; height: min(var(--h), 95vw); display: flex; justify-content: center; align-items: flex-end; }
.avatar img { position: relative; height: 100%; width: auto; filter: drop-shadow(0 24px 30px rgb(0 0 0 / .35)); animation: float 6s ease-in-out infinite; }
.glow {
  position: absolute; left: 50%; top: 38%; width: min(calc(var(--h) * .9), 100%); aspect-ratio: 1; transform: translate(-50%, -50%);
  border-radius: 50%;
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 45%, transparent) 0%, color-mix(in srgb, var(--wine) 35%, transparent) 45%, transparent 70%);
  filter: blur(8px);
  animation: breathe 6s ease-in-out infinite;
}
@keyframes float { 50% { transform: translateY(-10px); } }
@keyframes breathe { 50% { opacity: .7; transform: translate(-50%, -50%) scale(.94); } }
</style>
