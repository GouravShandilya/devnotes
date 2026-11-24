<script setup lang="ts">
import type { TagSummary } from '~/types/content'

defineProps<{ tags: TagSummary[]; active?: string }>()
</script>

<template>
  <nav aria-label="Filter posts by tag">
    <ul class="flex flex-wrap gap-2">
      <li>
        <NuxtLink
          to="/blog"
          class="chip"
          :class="!active ? '!bg-brand !text-white' : ''"
          :aria-current="!active ? 'page' : undefined"
        >
          All
        </NuxtLink>
      </li>
      <li v-for="t in tags" :key="t.slug">
        <NuxtLink
          :to="`/blog/tag/${t.slug}`"
          class="chip"
          :class="active === t.slug ? '!bg-brand !text-white' : ''"
          :aria-current="active === t.slug ? 'page' : undefined"
        >
          {{ t.tag }} ({{ t.count }})
        </NuxtLink>
      </li>
    </ul>
  </nav>
</template>
