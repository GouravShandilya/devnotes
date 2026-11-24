<script setup lang="ts">
import { staticPages } from '~/data/pages'
import { defaultAuthor } from '~/data/authors'

usePageSeo(staticPages.about!)
useSchemaOrg([
  defineWebPage({
    '@type': 'AboutPage',
    name: staticPages.about!.title,
    description: staticPages.about!.description,
  }),
])
</script>

<template>
  <div class="max-w-3xl">
    <h1 class="text-3xl font-extrabold tracking-tight sm:text-4xl">About DevNotes</h1>
    <div class="prose-article mt-6">
      <p>
        DevNotes is a portfolio project: a developer blog and tools directory whose content is plain
        Markdown, statically generated with Nuxt 3 and deployed as HTML files.
      </p>
      <h2>Why it exists</h2>
      <p>
        Claims about SEO and performance are cheap. This site publishes its own
        <NuxtLink to="/perf">Lighthouse results</NuxtLink>, runs them in CI and fails the build when
        they regress.
      </p>
      <h2>What is under the hood</h2>
      <ul>
        <li>Nuxt 3, TypeScript in strict mode and Tailwind CSS.</li>
        <li>Nuxt Content for Markdown, with reading time computed at build time.</li>
        <li>Structured data, sitemap, robots rules and canonical URLs on every page.</li>
        <li>Self-hosted, subsetted fonts and AVIF/WebP images with reserved space.</li>
      </ul>
      <h2>About the author</h2>
      <p>
        {{ defaultAuthor.name }} is a fictional author used to demonstrate author markup.
        {{ defaultAuthor.bio }}
      </p>
    </div>
  </div>
</template>
