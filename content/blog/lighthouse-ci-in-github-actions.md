---
title: Enforcing performance budgets with Lighthouse CI
description: Run Lighthouse on every pull request, set pass or fail thresholds, and stop performance regressions before they reach production.
date: 2026-09-14
updated: 2026-10-05
tags: [devops, performance]
cover: /images/covers/lighthouse-ci-in-github-actions.jpg
coverAlt: Abstract blue and orange gradient artwork
author: mira-okafor
---

Performance decays gradually. A new script here, an uncompressed image there, and six months later the score has dropped twenty points with no single culprit. A budget in CI makes each regression visible in the pull request that caused it.

## The workflow

The job installs dependencies, builds the site, serves the output and points Lighthouse CI at a few representative URLs. Running three times per URL and taking the median reduces noise.

```yaml
- run: npm ci
- run: npm run build
- run: npx lhci autorun
```

## Configuration

```js
module.exports = {
  ci: {
    collect: {
      startServerCommand: 'node scripts/serve.mjs',
      url: ['http://localhost:3000/', 'http://localhost:3000/blog/'],
      numberOfRuns: 3,
    },
    assert: {
      assertions: {
        'categories:performance': ['error', { minScore: 0.95 }],
        'categories:seo': ['error', { minScore: 1 }],
        'cumulative-layout-shift': ['error', { maxNumericValue: 0.02 }],
      },
    },
  },
}
```

## Choose URLs that represent templates

Test one page per template: the home page, an article, a listing and a detail page. Testing every URL is slow and adds little.

## Handling flakiness

- Pin the Chrome version, or at least the runner image.
- Use the median of several runs rather than a single sample.
- Prefer ratios and budgets, such as bytes of JavaScript, over raw timings that depend on the machine.

## Keep the signal useful

A check that fails randomly gets ignored. Start with thresholds just below your current scores and ratchet them upwards as you improve. Upload the reports as artefacts so reviewers can open the full audit when something fails.
