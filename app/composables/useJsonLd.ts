/**
 * Adds one schema.org JSON-LD script to the page. `key` keeps one script per kind
 * (the site-wide graph in app.vue, the page's own graph elsewhere).
 */
export function useJsonLd(key: string, nodes: () => object[]) {
  useHead({
    script: [{
      key: `ld-${key}`,
      type: 'application/ld+json',
      innerHTML: () => JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes() }),
    }],
  })
}
