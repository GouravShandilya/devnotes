import type { NitroConfig } from 'nitropack/types'

// BASELINE=1 builds the deliberately unoptimised variant used for the before/after table in /perf.
const baseline = process.env.BASELINE === '1'
const siteUrl = process.env.NUXT_PUBLIC_SITE_URL || 'https://devnotes.example.com'

const routeRules: NonNullable<NitroConfig['routeRules']> = {
  // Long-lived immutable caching for fingerprinted and generated assets.
  '/_nuxt/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
  '/_ipx/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
  '/fonts/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
  '/images/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
  '/icon.svg': { headers: { 'cache-control': 'public, max-age=86400' } },
  // HTML is always revalidated so new deploys show up immediately.
  '/**': { prerender: true, headers: { 'cache-control': 'public, max-age=0, must-revalidate' } },
}

const nitro = {
  prerender: {
    crawlLinks: true,
    failOnError: true,
    routes: ['/', '/blog', '/tools', '/about', '/perf', '/sitemap.xml', '/robots.txt'],
  },
  compressPublicAssets: true,
  routeRules,
} satisfies NitroConfig

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  telemetry: false,

  modules: [
    '@nuxt/content',
    '@nuxt/image',
    '@nuxtjs/tailwindcss',
    '@nuxtjs/sitemap',
    '@nuxtjs/robots',
    'nuxt-schema-org',
    '@nuxt/eslint',
  ],

  css: [baseline ? '~/assets/css/fonts-baseline.css' : '~/assets/css/fonts.css'],

  tailwindcss: { cssPath: '~/assets/css/main.css', viewer: false },

  site: {
    url: siteUrl,
    name: 'DevNotes',
    description: 'Practical notes on web performance, technical SEO and accessibility.',
    defaultLocale: 'en',
  },

  schemaOrg: {
    identity: {
      type: 'Organization',
      name: 'DevNotes',
      url: siteUrl,
      logo: '/icon.svg',
    },
  },

  runtimeConfig: {
    public: { baseline },
  },

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#ffffff' },
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/icon.svg' }],
    },
  },

  content: {
    highlight: false,
    markdown: { toc: { depth: 3, searchDepth: 3 } },
  },

  image: {
    format: ['avif', 'webp'],
    quality: 70,
    screens: { sm: 480, md: 768, lg: 1024, xl: 1280 },
  },

  sitemap: {
    exclude: ['/404'],
  },

  robots: {
    disallow: ['/404'],
  },

  features: { inlineStyles: true },

  experimental: { payloadExtraction: true },

  nitro,

  typescript: { strict: true, typeCheck: false },
})
