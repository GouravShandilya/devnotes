---
title: JSON-LD structured data for blogs, step by step
description: Which schema.org types a blog actually needs, how to nest them, and how to validate the result before search engines do.
date: 2026-02-09
updated: 2026-04-14
tags: [seo, schema]
cover: /images/covers/json-ld-structured-data-guide.jpg
coverAlt: Abstract orange and magenta gradient artwork
author: mira-okafor
---

Structured data tells a search engine what a page is, in a format it does not have to guess at. JSON-LD is the recommended encoding because it lives in one script tag, separate from your markup.

## The types worth adding

For a blog you need only a handful:

- `WebSite` and `Organization` on the home page.
- `BlogPosting` on every article, with `headline`, `datePublished`, `dateModified`, `image` and `author`.
- `BreadcrumbList` on any page more than one level deep.

## A minimal BlogPosting

```json
{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "JSON-LD structured data for blogs",
  "datePublished": "2026-02-09",
  "dateModified": "2026-04-14",
  "author": { "@type": "Person", "name": "Mira Okafor" },
  "image": "https://example.com/images/covers/json-ld.jpg",
  "mainEntityOfPage": "https://example.com/blog/json-ld-structured-data-guide"
}
```

## Rules that save you trouble

1. Describe what is visible. Markup for content the user cannot see risks a manual action.
2. Use absolute URLs for `image` and `mainEntityOfPage`.
3. Keep `dateModified` honest. Bumping it without a real edit teaches crawlers to ignore it.
4. Link entities by `@id` so the author, publisher and site form one graph rather than disconnected blobs.

## Generating it in Nuxt

A module can build the graph for you, but the idea is simple enough to write by hand. Create a function that accepts a page's front matter and returns the object, then pass it to `useHead` as a `script` of type `application/ld+json`. Because it is a plain function, you can unit test it.

## Validate before you ship

Paste the rendered page into a rich results validator, and also run a plain JSON linter in CI. A trailing comma will silently invalidate the whole block.
