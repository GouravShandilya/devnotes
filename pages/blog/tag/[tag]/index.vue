<script setup lang="ts">
const tag = String(useRoute().params.tag)
</script>

<template>
  <BlogListing :page="1" :tag="tag" />
</template>
