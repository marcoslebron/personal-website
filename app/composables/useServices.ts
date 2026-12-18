type Message = Parameters<ReturnType<typeof useI18n>['rt']>[0]
interface Entry { title: string, text: string }

// The services copy lives in i18n (services.items / services.process) so both languages stay in one place.
export function useServices() {
  const { t, tm, rt } = useI18n()
  const list = (key: string) => computed<Entry[]>(() =>
    (tm(key) as { title: Message, text: Message }[]).map(e => ({ title: rt(e.title), text: rt(e.text) })))
  const contactHref = computed(() => `${socialLinks.email}?subject=${encodeURIComponent(t('services.mailSubject'))}`)
  return { items: list('services.items'), process: list('services.process'), contactHref }
}
