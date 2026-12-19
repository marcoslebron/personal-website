<script setup lang="ts">
const { t, locale } = useI18n()
const id = useId()
const { newsletterAction } = useRuntimeConfig().public
</script>

<template>
  <section id="letter" class="letter" aria-labelledby="letter-title">
    <figure class="reader">
      <img
        src="/images/marcos-newsletter-520.webp"
        srcset="/images/marcos-newsletter-520.webp 294w, /images/marcos-newsletter-1040.webp 589w"
        sizes="200px"
        width="294"
        height="520"
        :alt="t('letter.avatarAlt')"
        loading="lazy"
        decoding="async"
      >
    </figure>
    <div class="copy">
      <span class="eyebrow">{{ t('letter.eyebrow') }}</span>
      <h2 id="letter-title">{{ t('letter.title') }}</h2>
      <p>{{ t('letter.lead') }}</p>
    </div>
    <!-- Until a newsletter provider is chosen, the box says "coming soon".
         Set NUXT_PUBLIC_NEWSLETTER_ACTION to the provider's form URL to show the sign-up form. -->
    <form v-if="newsletterAction" class="form" :action="newsletterAction" method="post" target="_blank">
      <label :for="id" class="sr-only">{{ t('letter.email') }}</label>
      <input :id="id" name="email" type="email" required autocomplete="email" :placeholder="t('letter.placeholder')">
      <button type="submit" class="btn">{{ t('letter.submit') }}</button>
    </form>
    <div v-else class="soon">
      <span class="badge"><span class="dot" aria-hidden="true" />{{ t('letter.soon') }}</span>
      <p>{{ t('letter.soonLead') }}</p>
      <div class="links">
        <a class="btn" :href="socialLinks.linkedin" rel="noopener" target="_blank">{{ t('letter.soonLinkedin') }}</a>
        <a class="rss" :href="`/${locale}/rss.xml`">{{ t('letter.soonRss') }}</a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.letter {
  position: relative;
  background: radial-gradient(120% 140% at 0% 100%, var(--wine-deep) 0%, var(--wine) 55%);
  color: #fff;
  border-radius: 28px;
  padding: clamp(28px, 5vw, 56px);
  display: grid; grid-template-columns: auto minmax(0, 1fr) minmax(0, 1fr); gap: 28px 40px; align-items: center;
  scroll-margin-top: 100px;
}
/* The reader sits on the bottom edge and leans out over the top of the box */
.reader { grid-row: 1 / span 2; margin: -110px 0 calc(-1 * clamp(28px, 5vw, 56px)); align-self: end; }
.reader img { display: block; height: 360px; width: auto; filter: drop-shadow(0 18px 24px rgb(0 0 0 / .45)); }
@media (max-width: 1100px) {
  .letter { grid-template-columns: auto minmax(0, 1fr); }
}
@media (max-width: 700px) {
  .letter { grid-template-columns: minmax(0, 1fr); margin-top: 80px; }
  .reader { grid-row: auto; display: flex; justify-content: center; margin: -120px 0 0; align-self: center; }
  .reader img { height: 260px; }
}
.copy { min-width: 0; display: flex; flex-direction: column; gap: 12px; }
.copy .eyebrow { color: var(--wine-ink-soft); }
.copy h2 { font-size: clamp(34px, 4vw, 48px); }
.copy p { margin: 0; color: var(--wine-ink); font-size: 17px; }
.form { flex: 1 1 340px; min-width: 0; display: flex; flex-wrap: wrap; gap: 10px; }
.form input {
  flex: 1 1 200px; min-width: 0; min-height: 52px; padding: 0 20px;
  font: inherit; font-size: 16px; color: #fff;
  background: var(--wine-deep); border: 1px solid #A84453; border-radius: 999px;
}
.form input::placeholder { color: var(--wine-ink-soft); opacity: .8; }
.btn { background: #0A0708; color: #fff; font-weight: 600; min-height: 52px; }
.btn:hover { background: #000; }
.soon { min-width: 0; display: flex; flex-direction: column; align-items: flex-start; gap: 14px; }
.badge {
  display: inline-flex; align-items: center; gap: 10px;
  padding: 8px 16px; border-radius: 999px;
  background: var(--wine-deep); border: 1px solid #A84453;
  font-family: var(--font-mono); font-size: 12px; letter-spacing: .12em; text-transform: uppercase;
}
.dot { width: 8px; height: 8px; border-radius: 50%; background: #fff; animation: pulse 1.8s ease-in-out infinite; }
.soon p { margin: 0; color: var(--wine-ink); font-size: 16px; }
.links { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 20px; }
.rss { color: #fff; text-decoration: underline; text-underline-offset: 4px; }
@keyframes pulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: .35; transform: scale(.7); } }
@media (prefers-reduced-motion: reduce) { .dot { animation: none; } }
</style>
