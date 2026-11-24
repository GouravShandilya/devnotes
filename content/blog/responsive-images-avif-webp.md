---
title: Responsive images with AVIF and WebP, done right
description: Choose formats, widths and quality for photographs on the web, and ship them without hurting layout stability or LCP.
date: 2026-02-23
updated: 2026-05-06
tags: [performance, images]
cover: /images/covers/responsive-images-avif-webp.jpg
coverAlt: Abstract purple and pink gradient artwork
author: mira-okafor
---

Images are usually the heaviest thing on a page and the most common LCP element. Getting them right is the highest-leverage performance work you can do.

## Pick formats with a fallback chain

AVIF compresses photographs best, WebP is a safe middle, and JPEG is the universal fallback. The `<picture>` element lets the browser pick the first format it understands:

```html
<picture>
  <source type="image/avif" srcset="hero-800.avif 800w, hero-1600.avif 1600w" sizes="100vw" />
  <source type="image/webp" srcset="hero-800.webp 800w, hero-1600.webp 1600w" sizes="100vw" />
  <img src="hero-1600.jpg" width="1600" height="900" alt="Describe the picture" />
</picture>
```

## Describe the layout with sizes

`srcset` lists candidates and `sizes` tells the browser how wide the image will be. Without an accurate `sizes`, browsers assume full viewport width and download more than needed. A card that is a third of the screen on desktop should say so.

## Always set dimensions

Width and height attributes let the browser compute the aspect ratio before the file arrives. Pair that with `height: auto` in CSS and the image scales fluidly while still reserving its space. This is the single most effective fix for image-driven layout shift.

## Treat the LCP image differently

- Load it eagerly and add `fetchpriority="high"`.
- Preload it if it is not in the initial HTML.
- Use a slightly higher quality, since it is the first thing people notice.

Every other image below the fold should be `loading="lazy"` with `decoding="async"`.

## Let tooling do the repetitive part

An image component or CDN can generate the widths and formats from one source file at build time. Keep the originals out of the shipped bundle so nobody links to a 4 MB file by accident.
