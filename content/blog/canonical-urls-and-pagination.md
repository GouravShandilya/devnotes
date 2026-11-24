---
title: Canonical URLs and pagination without duplicate content
description: Decide which URL is the real one, point every variant at it, and handle paginated and tag listings so search engines index the right pages.
date: 2026-06-08
updated: 2026-07-02
tags: [seo, nuxt]
cover: /images/covers/canonical-urls-and-pagination.jpg
coverAlt: Abstract navy and gold gradient artwork
author: mira-okafor
---

Duplicate content is rarely a penalty. It is a dilution problem: ranking signals spread across several URLs for what is really one page.

## Choose one form and stick to it

Pick a single hostname, protocol and trailing-slash policy, redirect the others, and emit the same form in every `canonical` link and sitemap entry. A canonical must be an absolute URL.

## What belongs in the canonical tag

- A page canonicalises to itself unless it is truly a duplicate of another.
- Tracking parameters such as `utm_source` canonicalise to the clean URL.
- Do not canonicalise page 2 of a listing to page 1. They show different items, so each page is its own canonical.

## Pagination

Give every page a real, crawlable URL such as `/blog/page/2`, link to it with ordinary anchors, and keep page 1 at `/blog` rather than also serving `/blog/page/1`. Redirect or 404 the extra form.

`rel="prev"` and `rel="next"` are no longer used by Google for indexing, but other crawlers and some tools still read them, and they cost one line each:

```ts
useHead({
  link: [
    { rel: 'canonical', href: `${origin}/blog/page/2` },
    { rel: 'prev', href: `${origin}/blog` },
    { rel: 'next', href: `${origin}/blog/page/3` },
  ],
})
```

## Tag pages

Tag archives are useful for visitors and can rank for topical queries. Keep them indexable when they list real content, give each a unique title and description, and avoid creating a page for tags with one post unless it earns its place.

## Check your work

Crawl the site and export every canonical. Any URL that appears as a canonical but returns a redirect, or any page whose canonical points elsewhere unintentionally, is a bug worth fixing.
