---
title: Keeping Tailwind CSS small in production
description: How Tailwind removes unused styles, what quietly defeats it, and how to verify the shipped stylesheet is only a few kilobytes.
date: 2026-04-27
updated: 2026-05-18
tags: [css, performance]
cover: /images/covers/tailwind-purge-and-bundle-size.jpg
coverAlt: Abstract amber and red gradient artwork
author: mira-okafor
---

Tailwind generates only the utilities that appear in your source files, so a finished site often ships a stylesheet under 15 KB compressed. That only holds if the scanner can see your class names.

## How content scanning works

Tailwind reads the files listed under `content` as plain text and looks for strings that resemble class names. It does not execute your code. This has two consequences.

## Do not build class names dynamically

```vue
<!-- Bad: Tailwind never sees "text-red-600" as a whole string -->
<p :class="`text-${color}-600`">Error</p>

<!-- Good: complete class names appear literally -->
<p :class="isError ? 'text-red-600' : 'text-green-700'">Status</p>
```

Safelisting everything to work around this brings the weight back.

## Include every place classes live

Components, pages, layouts, Markdown that contains HTML, and any config that returns class strings must all be inside `content`. The Nuxt module adds the standard folders for you, but a custom `utils/` file that returns classes needs to be added.

## Verify, do not assume

After a build, measure the real file:

```bash
ls -l .output/public/_nuxt/*.css
gzip -c .output/public/_nuxt/*.css | wc -c
```

Compare it to a build with the scanner disabled to see what you are saving.

## Other habits that keep CSS lean

- Skip the typography plugin if you only style a few elements. Ten hand-written lines are cheaper.
- Avoid importing component libraries that bring their own CSS.
- Inline critical CSS for the first paint. Nuxt does this for you with `inlineStyles`.
- Prefer design tokens through the theme over arbitrary values, which each generate a new rule.
