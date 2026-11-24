<script setup lang="ts">
import { parsePage } from '~/utils/pagination'

const page = parsePage(useRoute().params.page)
// /blog/page/1 is deliberately not a route: page 1 lives at /blog, so there is one URL per page.
if (page === null || page < 2) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}
</script>

<template>
  <BlogListing :page="page" />
</template>
