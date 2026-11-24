---
title: Focus styles and skip links that people actually use
description: Keyboard users navigate your site differently from mouse users. Build visible focus, a skip link and sensible tab order into the base layout.
date: 2026-05-11
updated: 2026-05-11
tags: [accessibility, html]
cover: /images/covers/accessible-focus-and-skip-links.jpg
coverAlt: Abstract rose and violet gradient artwork
author: mira-okafor
---

Roughly speaking, if you can complete every task with the Tab, Enter, Space and Escape keys, your site is keyboard accessible. Three small pieces of the base layout get you most of the way.

## Never remove the focus ring

The default outline exists so people can see where they are. If you restyle it, make it stronger, not weaker.

```css
:focus-visible {
  outline: 3px solid #4338ca;
  outline-offset: 2px;
}
```

`:focus-visible` shows the ring for keyboard focus and hides it for most mouse clicks, so designers and keyboard users are both happy. Check that the ring has at least a 3:1 contrast ratio against the background it sits on.

## Add a skip link

The first focusable element should jump past the navigation:

```html
<a href="#main" class="skip-link">Skip to main content</a>
<header>…</header>
<main id="main" tabindex="-1">…</main>
```

Hide it visually until it receives focus, never with `display: none`, which removes it from the tab order.

## Use landmarks and one h1

Screen reader users move between regions. Use `header`, `nav`, `main` and `footer`, and give a second `nav` an `aria-label`. Keep exactly one `h1` and do not skip heading levels, because the outline is their table of contents.

## Respect motion preferences

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

## Test it in two minutes

Unplug the mouse and tab through each template. Can you see where you are? Can you reach and operate everything? Does the order match the visual order? Then run an automated checker for the rest.
