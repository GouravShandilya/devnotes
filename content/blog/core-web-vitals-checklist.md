---
title: A practical Core Web Vitals checklist
description: A short, ordered checklist for fixing LCP, CLS and INP on a content site, with the fixes that move the numbers most.
date: 2026-01-12
updated: 2026-03-02
tags: [performance, seo]
cover: /images/covers/core-web-vitals-checklist.jpg
coverAlt: Abstract blue and violet gradient artwork
author: mira-okafor
---

Core Web Vitals are three field metrics: Largest Contentful Paint (LCP), Cumulative Layout Shift (CLS) and Interaction to Next Paint (INP). Most content sites fail them for boring reasons, so a checklist beats cleverness.

## Largest Contentful Paint

LCP is usually one hero image or one heading. Find out which with the Performance panel, then work through this list in order:

- Serve the LCP element in the initial HTML. If a script has to run first, you have already lost.
- Give the LCP image `fetchpriority="high"` and never lazy-load it.
- Ship AVIF or WebP at the width the layout actually needs.
- Preload the image when it is discovered late, for example inside a CSS background.
- Cut render-blocking CSS and fonts that sit in front of the first paint.

## Cumulative Layout Shift

Layout shift is a reservation problem. Anything that arrives later must already have a box.

- Set `width` and `height` on every image, or use `aspect-ratio` in CSS.
- Reserve space for embeds, ads and cookie banners.
- Use `font-display: swap` together with a fallback font whose metrics match the web font.
- Never insert content above existing content after load, unless the user triggered it.

## Interaction to Next Paint

INP measures how long the page takes to paint after an interaction. The usual culprits are long tasks on the main thread.

```ts
// Yield to the browser between chunks of work.
async function processInChunks<T>(items: T[], work: (item: T) => void) {
  for (let i = 0; i < items.length; i++) {
    work(items[i])
    if (i % 50 === 0) await new Promise((resolve) => setTimeout(resolve, 0))
  }
}
```

Ship less JavaScript, split what remains by route, and hydrate only the components that need to be interactive.

## Measure in the right order

Run Lighthouse for a quick lab signal, then confirm with field data from the Chrome UX Report. Lab numbers are great for finding problems and poor at proving you fixed them for real users, so keep both.
