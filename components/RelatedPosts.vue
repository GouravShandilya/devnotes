<script setup lang="ts">
import type { Post } from '~/types/content'

defineProps<{ posts: Post[] }>()
</script>

<template>
  <section v-if="posts.length" aria-labelledby="related-heading">
    <h2 id="related-heading" class="text-2xl font-bold tracking-tight">Related posts</h2>
    <div class="mt-5 grid gap-6 md:grid-cols-3">
      <PostCard v-for="post in posts" :key="post.path" :post="post" heading-tag="h3" />
    </div>
  </section>
</template>
