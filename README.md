# DevNotes

A developer blog and tools directory built to demonstrate technical SEO and Core Web Vitals work. Content is local Markdown, statically generated with Nuxt 3 and deployable to Vercel or Netlify as plain HTML.

- **Live demo:** _placeholder, add the deployed URL here_
- **Screenshots:** _placeholder, add home, post and `/perf` screenshots here_

## Architecture

| Concern | Choice |
| --- | --- |
| Framework | Nuxt 3, TypeScript (strict, `no-explicit-any` enforced) |
| Content | `@nuxt/content` v2, Markdown in `content/blog` and `content/tools`; reading time computed at parse time in `server/plugins/reading-time.ts` |
| Styling | Tailwind CSS 3, hand-written article typography (no typography plugin) |
| Images | `@nuxt/image` (`NuxtPicture`, AVIF + WebP), wrapped by `components/AppCover.vue` |
| SEO | `usePageSeo` composable, `nuxt-schema-org`, `@nuxtjs/sitemap`, `@nuxtjs/robots` |
| OG images | `scripts/generate-og.mjs` (satori + resvg) runs before every build |
| Tests | Vitest for utilities and metadata validity of every page, plus `scripts/verify-static.mjs` over the built HTML |
| CI | GitHub Actions: lint, typecheck, test, build, verify, Lighthouse CI |

```
content/        Markdown posts and tools (front matter: title, description, date, updated, tags, cover)
utils/          Pure, unit-tested logic: slugify, reading-time, related-posts, pagination, tags, seo, schema
composables/    usePageSeo, useAllPosts / useAllTools
components/     Small presentational components (PostCard, ToolCard, AppCover, Pagination, TOC ...)
pages/          Routes, including /blog/page/[n] and /blog/tag/[tag]/page/[n]
scripts/        serve.mjs, verify-static.mjs, measure.mjs, generate-og.mjs, generate-covers.mjs
data/           Page metadata, authors, generated perf-results.json
```

## SEO checklist (what and why)

- [x] Unique title and meta description on every page, validated by a test over all content (`tests/metadata.test.ts`). Titles are kept within 60 characters.
- [x] Absolute canonical URL on every page, unique across the site (checked by `verify-static`).
- [x] Open Graph and Twitter card tags with a generated 1200x630 image per post and tool.
- [x] JSON-LD: `WebSite` + `Organization` (home), `BlogPosting` + `BreadcrumbList` (posts), `BreadcrumbList` (tools). Validated as parseable JSON in CI.
- [x] `sitemap.xml` and `robots.txt` generated at build; `/404` excluded and `noindex` on the error page.
- [x] Every route prerendered. `npm run verify` checks the raw HTML (no JavaScript) has exactly one `h1`, a `main` landmark, a skip link, and alt text and dimensions on images.
- [x] Semantic HTML: landmarks, one `h1`, ordered headings, descriptive link text, `aria-current` on navigation, external links with `rel="noopener noreferrer"`.
- [x] No duplicate content: page 1 lives only at `/blog` (`/blog/page/1` is a 404), each listing page is its own canonical and carries `rel="prev"`/`rel="next"`.

**Deviation from the brief:** blog filtering and pagination use real paths (`/blog/tag/seo`, `/blog/page/2`) instead of query parameters. A statically generated site cannot render `?page=2` on the server, so query-string pages would ship page 1 HTML and fill in later with JavaScript. Paths are prerendered, crawlable and fully indexable.

## Performance

Techniques: AVIF/WebP with explicit dimensions and `sizes`, LCP image eager with `fetchpriority="high"` and a preload, lazy images below the fold, one self-hosted Latin variable font (`font-display: swap`, preloaded) with a metric-matched fallback, inlined critical CSS, `Lazy` hydrate-on-visible components for below-the-fold sections, immutable cache headers for `/_nuxt`, `/_ipx`, `/fonts` and `/images` via `routeRules`.

### Before / after (real Lighthouse results)

Produced by `npm run perf:baseline` and `npm run perf:optimised`, stored in `data/perf-results.json` and rendered on `/perf`. Lighthouse 13.6.0, mobile defaults (simulated Slow 4G, 4x CPU), median of 5 runs, served by `scripts/serve.mjs` over local HTTP/2 with Brotli.

The baseline (`BASELINE=1`) serves the full-size JPEG originals with no width/height or lazy loading and loads five static font weights with `font-display: block` and no preload.


**Home** (`/`)

| Metric | Baseline | Optimised |
|---|---|---|
| Performance / A11y / Best Practices / SEO | 73 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| LCP | 6.6 s | 1.5 s |
| CLS | 0.076 | 0.000 |
| TBT | 200 ms | 65 ms |
| Total transferred | 1377 kB | 173 kB |
| JavaScript | 94 kB | 95 kB |
| Images | 1143 kB | 9 kB |
| Fonts | 119 kB | 47 kB |

**Blog post** (`/blog/core-web-vitals-checklist`)

| Metric | Baseline | Optimised |
|---|---|---|
| Performance / A11y / Best Practices / SEO | 69 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| LCP | 5.6 s | 1.7 s |
| CLS | 0.109 | 0.000 |
| TBT | 336 ms | 62 ms |
| Total transferred | 969 kB | 194 kB |
| JavaScript | 110 kB | 110 kB |
| Images | 711 kB | 7 kB |
| Fonts | 119 kB | 47 kB |

**Tool page** (`/tools/lighthouse`)

| Metric | Baseline | Optimised |
|---|---|---|
| Performance / A11y / Best Practices / SEO | 87 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| LCP | 3.0 s | 1.5 s |
| CLS | 0.097 | 0.000 |
| TBT | 244 ms | 47 ms |
| Total transferred | 479 kB | 176 kB |
| JavaScript | 107 kB | 107 kB |
| Images | 235 kB | 2 kB |
| Fonts | 119 kB | 47 kB |

**Read these numbers carefully**

- The cover images are generated abstract gradients, which compress far better than photographs. The image savings here (about 1.1 MB to 9 kB on Home) overstate what real photography would give. The LCP, CLS and font results are not affected by that.
- JavaScript is about 95-110 kB transferred in both builds. Nothing in this project reduced it, so it is the largest remaining cost.
- Served over HTTP/1.1 locally, the optimised Home page measured 99 with LCP of 2.0 s, because the simulation caps connections at six and the page makes around 40 requests. CDNs serve HTTP/2 or HTTP/3, so the table uses HTTP/2. Real-user field data is not measured here.

## How to run

```bash
npm install
npm run dev            # development server
npm run build          # generate OG images, then nuxt generate -> .output/public
npm run verify         # check the built HTML without JavaScript
npm run serve          # static server with production cache headers (H2=1 for HTTP/2)
npm run lint && npm run typecheck && npm test
npm run lhci           # Lighthouse CI against the build, fails below thresholds
npm run perf:baseline && npm run perf:optimised   # regenerate the before/after table
```

Set `NUXT_PUBLIC_SITE_URL` to the production origin before deploying so canonicals, sitemap and JSON-LD use the right host.

## What I would do next

- Cut the JavaScript: audit the Nuxt Content client runtime, and stop prefetching payloads for every visible link.
- Add real-user monitoring (web-vitals) to measure INP in the field, since lab runs only have TBT.
- Add Playwright checks with JavaScript disabled and an axe pass on every template.
- Add an RSS feed, and `hreflang` if translations are added.
- Replace generated covers with real photography and re-measure.
- Deploy to Vercel or Netlify and confirm the header rules in the platform output.
