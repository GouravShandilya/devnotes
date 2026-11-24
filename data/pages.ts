import type { PageMeta } from '../utils/seo'

/** Metadata for the static pages, kept here so tests can validate every page. */
export const staticPages: Record<string, PageMeta> = {
  home: {
    title: 'DevNotes: web performance, SEO and accessibility notes',
    description:
      'Practical, tested notes on Core Web Vitals, technical SEO and accessibility, plus a hand-picked directory of developer tools.',
    path: '/',
  },
  blog: {
    title: 'Blog',
    description:
      'Articles on Core Web Vitals, structured data, Nuxt prerendering, fonts, images and accessibility, written for working front-end developers.',
    path: '/blog',
  },
  tools: {
    title: 'Developer tools directory',
    description:
      'Twelve tools for auditing, testing and shipping fast, accessible websites, each with a short note on when to reach for it.',
    path: '/tools',
  },
  about: {
    title: 'About DevNotes',
    description:
      'DevNotes is a demo site that shows technical SEO and Core Web Vitals work on a statically generated Nuxt 3 and Nuxt Content project.',
    path: '/about',
  },
  perf: {
    title: 'Performance results',
    description:
      'Measured Lighthouse results for an unoptimised build compared with the optimised DevNotes build: LCP, CLS, TBT, bundle size and scores.',
    path: '/perf',
  },
}
