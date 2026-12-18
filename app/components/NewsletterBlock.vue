<script setup lang="ts">
const { t, locale } = useI18n()
const id = useId()
const { newsletterAction } = useRuntimeConfig().public

const email = ref('')
const status = ref<'idle' | 'sending' | 'done' | 'error'>('idle')

// With NUXT_PUBLIC_NEWSLETTER_ACTION set (for example a Buttondown embed URL) the form posts there.
// Otherwise the address is stored with Netlify Forms (see public/__forms.html).
async function submit(event: Event) {
  if (newsletterAction) return // let the browser post to the provider
  event.preventDefault()
  status.value = 'sending'
  try {
    const body = new URLSearchParams({ 'form-name': 'newsletter', 'email': email.value, 'locale': locale.value, 'company': '' })
    const res = await fetch('/__forms.html', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body.toString(),
    })
    status.value = res.ok ? 'done' : 'error'
  }
  catch {
    status.value = 'error'
  }
}
</script>

<template>
  <section id="letter" class="letter" aria-labelledby="letter-title">
    <div class="copy">
      <span class="eyebrow">{{ t('letter.eyebrow') }}</span>
      <h2 id="letter-title">{{ t('letter.title') }}</h2>
      <p>{{ t('letter.lead') }}</p>
    </div>
    <p v-if="status === 'done'" class="done" role="status">{{ t('letter.thanks') }}</p>
    <form
      v-else
      class="form"
      :action="newsletterAction || undefined"
      method="post"
      :target="newsletterAction ? '_blank' : undefined"
      @submit="submit"
    >
      <label :for="id" class="sr-only">{{ t('letter.email') }}</label>
      <input :id="id" v-model="email" name="email" type="email" required autocomplete="email" :placeholder="t('letter.placeholder')">
      <button type="submit" class="btn" :disabled="status === 'sending'">{{ t('letter.submit') }}</button>
      <p v-if="status === 'error'" class="error" role="alert">{{ t('letter.error') }}</p>
    </form>
  </section>
</template>

<style scoped>
.letter {
  background: var(--wine);
  color: #fff;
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
.form .btn { background: #0A0708; color: #fff; font-weight: 600; min-height: 52px; }
.form .btn:hover { background: #000; }
.form .btn:disabled { opacity: .6; cursor: progress; }
.done { flex: 1 1 340px; margin: 0; font-family: var(--font-display); font-size: 30px; }
.error { flex-basis: 100%; margin: 0; color: #fff; font-size: 14px; }
</style>
