// v-reveal: fades a section up the first time it scrolls into view.
// Nothing is hidden on the server, so content shows without JavaScript.
export default defineNuxtPlugin((nuxtApp) => {
  let observer: IntersectionObserver | undefined

  nuxtApp.vueApp.directive<HTMLElement>('reveal', {
    getSSRProps: () => ({}),
    mounted(el) {
      if (typeof IntersectionObserver === 'undefined') return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      const rect = el.getBoundingClientRect()
      if (rect.top < window.innerHeight) return // already on screen: leave it be
      el.classList.add('reveal')
      observer ??= new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer?.unobserve(entry.target)
          }
        }
      }, { rootMargin: '0px 0px -10% 0px' })
      observer.observe(el)
    },
    unmounted(el) {
      observer?.unobserve(el)
    },
  })
})
