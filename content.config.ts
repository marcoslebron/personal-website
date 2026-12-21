import { defineContentConfig, defineCollection, z } from '@nuxt/content'

const blogSchema = z.object({
  date: z.string(),
  // Last meaningful revision (YYYY-MM-DD); shown on the post and sent as dateModified.
  updated: z.string().optional(),
  // Two or three sentences that answer the post's question on their own (shown as "In short").
  summary: z.string().optional(),
  tags: z.array(z.string()).default([]),
  translationKey: z.string(),
  draft: z.boolean().default(false),
  image: z.string().optional(),
  rawbody: z.string(),
})

const projectSchema = z.object({
  kind: z.string().optional(),
  stack: z.array(z.string()).default([]),
  order: z.number().default(99),
  link: z.string().optional(),
  translationKey: z.string(),
})

// rawbody keeps the markdown source, which llms-full.txt serves as is.
const pageSchema = z.object({ rawbody: z.string() })

// Each language gets its own collections. File paths become routes,
// so content/es/blog/foo.md is served at /es/blog/foo.
export default defineContentConfig({
  collections: {
    blog_es: defineCollection({ type: 'page', source: 'es/blog/**', schema: blogSchema }),
    blog_en: defineCollection({ type: 'page', source: 'en/blog/**', schema: blogSchema }),
    projects_es: defineCollection({ type: 'page', source: 'es/projects/**', schema: projectSchema }),
    projects_en: defineCollection({ type: 'page', source: 'en/projects/**', schema: projectSchema }),
    pages_es: defineCollection({ type: 'page', source: 'es/*.md', schema: pageSchema }),
    pages_en: defineCollection({ type: 'page', source: 'en/*.md', schema: pageSchema }),
  },
})
