---
title: Vitest
description: A fast unit test runner that shares configuration with Vite and supports TypeScript out of the box.
category: Testing
url: https://vitest.dev
pricing: Free
featured: true
updated: 2026-07-05
cover: /images/covers/vitest.jpg
coverAlt: Abstract gradient artwork for Vitest
---

## What it is

Vitest is a test runner built around the Vite toolchain. It understands TypeScript and ES modules natively, so most projects need almost no setup.

## When to use it

Use it for unit tests of utilities and composables, and for component tests when paired with a DOM environment. Its watch mode reruns only the tests affected by a change.

## Tips

- Keep logic in pure functions so tests stay trivial.
- Use `it.each` for table-driven cases.
- Run with coverage in CI to spot untested branches.
