---
title: Nuxt prerendering, explained without the buzzwords
description: How Nuxt turns routes into static HTML at build time, when to use prerender versus SSR, and how to check the output really works without JavaScript.
date: 2026-01-26
updated: 2026-02-10
tags: [nuxt, seo]
cover: /images/covers/nuxt-prerendering-explained.jpg
coverAlt: Abstract green and teal gradient artwork
author: mira-okafor
---

Prerendering means your server-side render runs once, at build time, and the resulting HTML is saved as a file. Visitors and crawlers get that file from a CDN. There is no server work per request.

## What happens during a generate

When you run `nuxt generate`, Nitro starts the app, requests each route you listed, and writes the response to disk. With `crawlLinks` enabled it also follows every internal link it finds in the HTML, so pagination and tag pages are discovered for free.

```ts
export default defineNuxtConfig({
  nitro: {
    prerender: {
      crawlLinks: true,
      failOnError: true,
      routes: ['/sitemap.xml'],
    },
  },
})
```

`failOnError` matters. A route that throws should break the build, not silently ship a missing page.

## Prerender, SSR or SPA?

- **Prerender** fits content that only changes when you deploy: blogs, docs, landing pages.
- **SSR** fits content that depends on the request, such as personalised pages.
- **SPA** fits authenticated dashboards where search engines do not matter.

You can mix them per route with `routeRules`, which is the cleanest way to keep a static marketing site next to a dynamic app.

## Query strings and static files

A static file cannot react to `?page=2`. If a listing needs distinct, crawlable URLs, give each page a real path such as `/blog/page/2` and let the crawler find it. Query-string pagination only becomes server-rendered content when a server is in the loop.

## Verify with JavaScript disabled

Do not trust that it worked. Fetch the file and look for your content:

```bash
npx nuxt generate
grep -c "<article" .output/public/blog/index.html
curl -s localhost:3000/blog | grep "<h1"
```

If the headline and the first article are in the raw HTML, a crawler that never runs JavaScript sees them too. That is the whole point of the exercise.
