<script setup lang="ts">
import { toTool } from '~/utils/content-mappers'
import { formatDate } from '~/utils/format-date'
import { breadcrumbItems, toolCrumbs } from '~/utils/schema'

const slug = String(useRoute().params.slug)
const { data: doc } = await useAsyncData(`tool:${slug}`, async () => {
  try {
    return await queryContent('tools', slug).findOne()
  } catch {
    return null
  }
})
if (!doc.value) {
  throw createError({ statusCode: 404, statusMessage: 'Tool not found', fatal: true })
}

const tool = toTool(doc.value)
const crumbs = toolCrumbs(tool)
const origin = useSiteConfig().url

usePageSeo({
  title: tool.title,
  description: tool.description,
  path: tool.path,
  image: `/og/${tool.slug}.png`,
  modifiedTime: tool.updated,
})
useSchemaOrg([
  defineWebPage({ name: tool.title, description: tool.description }),
  defineBreadcrumb({ itemListElement: breadcrumbItems(crumbs, origin).map((c) => ({ ...c })) }),
])
</script>

<template>
  <div v-if="doc">
    <AppBreadcrumbs :crumbs="crumbs" />
    <article class="max-w-3xl">
      <header>
        <p class="chip">{{ tool.category }}</p>
        <h1 class="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">{{ tool.title }}</h1>
        <p class="mt-4 text-lg text-slate-700">{{ tool.description }}</p>
        <p class="mt-4 text-sm text-muted">
          Pricing: {{ tool.pricing }} · Updated
          <time :datetime="tool.updated">{{ formatDate(tool.updated) }}</time>
        </p>
        <p class="mt-5">
          <a :href="tool.url" class="btn btn-primary" target="_blank" rel="noopener noreferrer">
            Visit the {{ tool.title }} website<span class="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      </header>
      <div class="mt-8">
        <AppCover
          :src="tool.cover"
          :alt="tool.coverAlt"
          :width="1200"
          :height="675"
          sizes="sm:100vw lg:768px"
          priority
        />
      </div>
      <div class="prose-article mt-10">
        <ContentRenderer :value="doc" />
      </div>
    </article>
  </div>
</template>
