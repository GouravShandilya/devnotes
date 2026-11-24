---
title: Self-hosting web fonts without layout shift
description: Subset, preload and tune a self-hosted font so text renders fast and never jumps when the web font arrives.
date: 2026-03-09
updated: 2026-06-01
tags: [performance, fonts]
cover: /images/covers/self-hosting-fonts-without-layout-shift.jpg
coverAlt: Abstract teal and blue gradient artwork
author: mira-okafor
---

Third-party font hosts add a DNS lookup, a connection and a second round trip before text can settle. Self-hosting removes all three and gives you control over caching.

## Ship less font

Start by deciding which characters you need. A Latin subset of a variable font is often under 50 KB, while a full multi-script family can be several times larger. A variable font also replaces five or six static weight files with one request.

## The @font-face block

```css
@font-face {
  font-family: 'Inter Variable';
  font-weight: 100 900;
  font-display: swap;
  src: url('/fonts/inter-latin-wght.woff2') format('woff2-variations');
  unicode-range: U+0000-00FF, U+0131, U+2000-206F;
}
```

`font-display: swap` shows text immediately in a fallback face. That avoids invisible text, but swapping can shift the layout if the two fonts have different metrics.

## Match the fallback

CSS lets you adjust a local fallback so its metrics approximate the web font:

```css
@font-face {
  font-family: 'Inter Fallback';
  src: local('Arial');
  size-adjust: 107.4%;
  ascent-override: 90.2%;
  descent-override: 22.5%;
}
```

List it right after the web font in `font-family`. The swap becomes nearly invisible, and CLS from fonts drops towards zero.

## Preload only what the first paint needs

```html
<link rel="preload" href="/fonts/inter-latin-wght.woff2" as="font" type="font/woff2" crossorigin />
```

Preloading needs the `crossorigin` attribute even for same-origin files, otherwise the browser fetches the font twice. Preload one file, not the whole family.

## Cache it forever

Font files rarely change, so give them `Cache-Control: public, max-age=31536000, immutable` and rename them when they do.
