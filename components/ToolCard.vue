<script setup lang="ts">
import type { Tool } from '~/types/content'

defineProps<{ tool: Tool; headingTag?: 'h2' | 'h3' }>()
</script>

<template>
  <article
    class="relative flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-5 hover:shadow-md"
  >
    <p class="flex items-center justify-between text-xs font-semibold">
      <span class="chip">{{ tool.category }}</span>
      <span class="text-muted">{{ tool.pricing }}</span>
    </p>
    <component :is="headingTag ?? 'h2'" class="text-lg font-bold">
      <NuxtLink
        :to="tool.path"
        class="text-ink after:absolute after:inset-0 after:content-[''] hover:text-brand"
      >
        {{ tool.title }}
      </NuxtLink>
    </component>
    <p class="text-slate-700">{{ tool.description }}</p>
  </article>
</template>
