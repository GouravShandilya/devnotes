---
title: Migrating a Vue project to TypeScript strict mode
description: A staged plan for turning on strict, killing implicit any, and keeping the team shipping while the errors are fixed.
date: 2026-03-23
updated: 2026-03-23
tags: [typescript, vue]
cover: /images/covers/typescript-strict-mode-migration.jpg
coverAlt: Abstract indigo and cyan gradient artwork
author: mira-okafor
---

Turning on `strict` in a mature codebase produces hundreds of errors on day one. The trick is to make the migration boring and incremental.

## Know what strict enables

`strict` is a bundle: `noImplicitAny`, `strictNullChecks`, `strictFunctionTypes`, `strictBindCallApply`, `strictPropertyInitialization`, `noImplicitThis`, `alwaysStrict` and `useUnknownInCatchVariables`. The one that hurts is `strictNullChecks`, because it exposes every place that assumed a value was present.

## A staged plan

1. Add `vue-tsc` to CI as a non-blocking job and record the error count.
2. Enable flags one at a time, starting with `noImplicitThis` and `alwaysStrict`, which are cheap.
3. Turn on `noImplicitAny` and fix files directory by directory.
4. Finish with `strictNullChecks`, the largest step.
5. Replace the individual flags with `"strict": true` and make the CI job blocking.

## Prefer unknown to any

When data comes from outside the program, type it as `unknown` and narrow it:

```ts
function isPost(value: unknown): value is { title: string } {
  return typeof value === 'object' && value !== null && typeof (value as { title?: unknown }).title === 'string'
}
```

An `any` disables checking for everything it touches. Add `@typescript-eslint/no-explicit-any` as an error so new ones never land.

## Vue specifics

- Use `defineProps<{ title: string }>()` with a type-only declaration.
- Type `ref<string | null>(null)` explicitly when the initial value is empty.
- Template refs are `null` until mounted, so guard before use.

## Keep momentum

Do not ban merges for a month. Fix errors in files you touch, track the count on a chart, and celebrate when it reaches zero.
