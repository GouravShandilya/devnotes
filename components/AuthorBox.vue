<script setup lang="ts">
import type { Author } from '~/types/content'

defineProps<{ author: Author }>()
</script>

<template>
  <section
    aria-labelledby="author-heading"
    class="flex gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5"
  >
    <div
      class="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand text-lg font-bold text-white"
      aria-hidden="true"
    >
      {{
        author.name
          .split(' ')
          .map((p) => p[0])
          .join('')
      }}
    </div>
    <div>
      <h2 id="author-heading" class="text-base font-bold text-ink">Written by {{ author.name }}</h2>
      <p class="text-sm text-muted">{{ author.role }}</p>
      <p class="mt-2 text-sm text-slate-700">{{ author.bio }}</p>
      <p class="mt-2 text-sm">
        <NuxtLink :to="author.url" class="font-medium text-brand underline underline-offset-2">
          About DevNotes
        </NuxtLink>
      </p>
    </div>
  </section>
</template>
