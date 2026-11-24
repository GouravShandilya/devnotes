<script setup lang="ts">
import { staticPages } from '~/data/pages'
import results from '~/data/perf-results.json'

usePageSeo(staticPages.perf!)
useSchemaOrg([
  defineWebPage({ name: staticPages.perf!.title, description: staticPages.perf!.description }),
])
</script>

<template>
  <div class="max-w-4xl">
    <h1 class="text-3xl font-extrabold tracking-tight sm:text-4xl">Performance results</h1>
    <p v-if="!results.pages.length" class="mt-4 text-lg text-slate-700">
      No measurements have been recorded yet. Run <code>npm run perf</code> to generate them.
    </p>
  </div>
</template>
