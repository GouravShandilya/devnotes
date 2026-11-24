<script setup lang="ts">
import { staticPages } from '~/data/pages'

const tools = await useAllTools()
usePageSeo(staticPages.tools!)
useSchemaOrg([
  defineWebPage({
    '@type': 'CollectionPage',
    name: staticPages.tools!.title,
    description: staticPages.tools!.description,
  }),
])
</script>

<template>
  <div>
    <h1 class="text-3xl font-extrabold tracking-tight sm:text-4xl">Developer tools directory</h1>
    <p class="mt-3 max-w-prose text-lg text-slate-700">
      The tools I reach for when auditing, testing and shipping fast, accessible sites.
    </p>
    <div class="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <ToolCard v-for="tool in tools" :key="tool.path" :tool="tool" />
    </div>
  </div>
</template>
