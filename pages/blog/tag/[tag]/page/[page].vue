<script setup lang="ts">
import { parsePage } from '~/utils/pagination'

const route = useRoute()
const tag = String(route.params.tag)
const page = parsePage(route.params.page)
if (page === null || page < 2) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}
</script>

<template>
  <BlogListing :page="page" :tag="tag" />
</template>
