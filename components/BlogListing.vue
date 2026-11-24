<script setup lang="ts">
import { listingMeta } from '~/utils/listing-meta'
import { listingPath, paginate, totalPages } from '~/utils/pagination'
import { collectTags, postsForTag } from '~/utils/tags'

const props = defineProps<{ page: number; tag?: string }>()

const posts = await useAllPosts()
const tags = computed(() => collectTags(posts.value))
const activeTag = computed(() => tags.value.find((t) => t.slug === props.tag))
const filtered = computed(() => (props.tag ? postsForTag(posts.value, props.tag) : posts.value))
const pages = computed(() => totalPages(filtered.value.length))

if ((props.tag && !activeTag.value) || props.page > pages.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}

const current = computed(() => paginate(filtered.value, props.page))
const heading = computed(() =>
  activeTag.value ? `Articles tagged “${activeTag.value.tag}”` : 'Blog',
)

const meta = listingMeta({
  tag: activeTag.value?.tag,
  page: props.page,
  pages: pages.value,
  count: filtered.value.length,
})

usePageSeo(meta, {
  prev: current.value.hasPrev ? listingPath(props.page - 1, props.tag) : undefined,
  next: current.value.hasNext ? listingPath(props.page + 1, props.tag) : undefined,
})
useSchemaOrg([
  defineWebPage({ '@type': 'CollectionPage', name: meta.title, description: meta.description }),
])
</script>

<template>
  <div>
    <h1 class="text-3xl font-extrabold tracking-tight sm:text-4xl">{{ heading }}</h1>
    <p class="mt-3 max-w-prose text-lg text-slate-700">
      Notes on making websites fast, findable and accessible.
    </p>
    <div class="mt-6">
      <TagFilter :tags="tags" :active="tag" />
    </div>
    <div class="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <PostCard v-for="post in current.items" :key="post.path" :post="post" />
    </div>
    <AppPagination :page="current.page" :total-pages="pages" :tag="tag" />
  </div>
</template>
