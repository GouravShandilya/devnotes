---
title: Cache headers for static sites that deploy often
description: Which Cache-Control values to set for HTML, fingerprinted assets and images so repeat visits are instant and deploys are never stale.
date: 2026-07-20
updated: 2026-08-03
tags: [performance, devops]
cover: /images/covers/cache-headers-for-static-sites.jpg
coverAlt: Abstract emerald and slate gradient artwork
author: mira-okafor
---

A static site is cacheable by design, yet many deployments leave it on defaults. Two rules cover nearly every file.

## Rule one: fingerprinted files are immutable

Bundlers add a content hash to filenames, such as `entry.4f3a9c.js`. If the content changes, the name changes, so the old URL can safely be cached forever.

```
Cache-Control: public, max-age=31536000, immutable
```

Apply this to your build output folder, generated image variants and fonts you version by name.

## Rule two: HTML must be revalidated

The HTML file has a stable URL and points at the current hashed assets. If it is cached too long, visitors see an old page that references files you may have deleted.

```
Cache-Control: public, max-age=0, must-revalidate
```

The browser still stores the file, but it asks the CDN whether it changed. With an ETag, that is a tiny 304 response.

## Setting them in Nuxt

```ts
export default defineNuxtConfig({
  routeRules: {
    '/_nuxt/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
    '/**': { headers: { 'cache-control': 'public, max-age=0, must-revalidate' } },
  },
})
```

On static hosts these rules are compiled into the platform's header config at build time, so check the generated file rather than assuming.

## Things to watch

- Do not give unhashed images a year-long lifetime unless you rename them on change.
- `immutable` stops reload revalidation in supporting browsers, which is what you want for hashed files.
- Compression is separate: serve Brotli for text assets and make sure `Vary: Accept-Encoding` is present.

## Verify

`curl -I https://your.site/_nuxt/entry.js` should show the long max-age. Lighthouse also flags inefficient cache policy, which is a quick regression check.
