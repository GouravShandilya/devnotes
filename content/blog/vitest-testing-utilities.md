---
title: Unit testing pure utilities with Vitest
description: Why small pure functions are the best investment in your test suite, with patterns for table-driven tests and edge cases.
date: 2026-04-06
updated: 2026-04-20
tags: [testing, typescript]
cover: /images/covers/vitest-testing-utilities.jpg
coverAlt: Abstract lime and green gradient artwork
author: mira-okafor
---

Component tests are valuable, but they are slow to write and brittle. Pure functions, such as slug generators, reading-time calculators and sorting helpers, give you the most confidence per line of test code.

## Extract logic from components

If a component computes something, move that computation into `utils/` and import it back. The function takes inputs and returns outputs, with no DOM, no router and no store. That makes the test a single call.

## Table-driven tests

```ts
import { describe, expect, it } from 'vitest'
import { slugify } from '../utils/slugify'

describe('slugify', () => {
  it.each([
    ['Hello World', 'hello-world'],
    ['  Trim  me ', 'trim-me'],
    ['Crème brûlée', 'creme-brulee'],
    ['C++ & Rust!', 'c-rust'],
  ])('turns %j into %j', (input, expected) => {
    expect(slugify(input)).toBe(expected)
  })
})
```

One table covers many cases and reads like documentation.

## Test the edges on purpose

- Empty input and whitespace-only input.
- Unicode, accents and emoji.
- Very long strings.
- Duplicates and ties when sorting.

## Use the content as test data

For a content site, one of the strongest tests reads every Markdown file and checks the front matter. A broken description or missing date then fails CI instead of failing silently in production.

## Keep the suite fast

Vitest reuses your Vite config and runs files in parallel. Keep unit tests in a node environment unless they truly need a DOM, and the whole suite stays in the low seconds, which means people actually run it.
