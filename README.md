# Marcos Lebron - Personal Portfolio & Blog

This is the repository for my personal portfolio, engineering blog, and case studies, built using a modern decoupled frontend stack. The platform serves as a central hub for my technical writing and a showcase for scalable architecture.

## 🚀 Tech Stack

- **Framework:** [Nuxt 4](https://nuxt.com/) (Vue 3, SSR) on Netlify
- **Content:** [Nuxt Content](https://content.nuxt.com/) with one collection per language
- **Languages:** [@nuxtjs/i18n](https://i18n.nuxtjs.org/), Spanish at `/es` and English at `/en`
- **Styling:** plain CSS with design tokens (see `design_guide.md`)
- **Tests:** Vitest for helpers, content and components; Playwright for the main flows

## ✍️ Writing a post

1. Add `content/es/blog/<slug-en-español>.md` and `content/en/blog/<english-slug>.md`.
2. Give both the same `translationKey` so the language switch links them:

```yaml
---
title: Mi artículo
description: Una frase que se verá al compartirlo.
date: 2026-12-18
tags: [ia, arquitectura]
translationKey: my-post
draft: false
---
```

Each post gets its share image (`/og/<lang>/blog/<slug>.png`), RSS entry (`/<lang>/rss.xml`) and sitemap entry automatically at build time. Projects work the same way under `content/<lang>/projects/`.

## 📬 Newsletter

Until a newsletter provider is chosen (Substack or Beehiiv), the weekly newsletter box shows "Coming soon" with links to LinkedIn and RSS. To turn on the sign-up form, set `NUXT_PUBLIC_NEWSLETTER_ACTION` to the provider's form URL.

## 💻 Local Development

```bash
bun install
bun run dev        # http://localhost:3000
bun run test       # unit and component tests
bun run test:e2e   # browser tests (builds the app first)
```
