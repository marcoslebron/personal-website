<script setup lang="ts">
const { t } = useI18n()
const id = useId()
const { newsletterAction } = useRuntimeConfig().public
</script>

<template>
  <section id="letter" class="letter" aria-labelledby="letter-title">
    <div class="copy">
      <span class="eyebrow">{{ t('letter.eyebrow') }}</span>
      <h2 id="letter-title">{{ t('letter.title') }}</h2>
      <p>{{ t('letter.lead') }}</p>
    </div>
    <form class="form" :action="newsletterAction || '/'" method="post" target="_blank">
      <label :for="id" class="sr-only">{{ t('letter.email') }}</label>
      <input :id="id" name="email" type="email" required autocomplete="email" :placeholder="t('letter.placeholder')">
      <button type="submit" class="btn">{{ t('letter.submit') }}</button>
    </form>
  </section>
</template>

<style scoped>
.letter {
  background: var(--wine);
  border-radius: 28px;
  padding: clamp(28px, 5vw, 56px);
  display: flex; flex-wrap: wrap; gap: 32px 40px; align-items: center; justify-content: space-between;
  scroll-margin-top: 100px;
}
.copy { flex: 1 1 420px; min-width: 0; display: flex; flex-direction: column; gap: 12px; }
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
.form .btn { background: var(--bg); color: #fff; font-weight: 600; min-height: 52px; }
.form .btn:hover { background: #000; }
</style>
