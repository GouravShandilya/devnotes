<script setup lang="ts">
import { listingPath } from '~/utils/pagination'

const props = defineProps<{ page: number; totalPages: number; tag?: string }>()
const pages = computed(() => Array.from({ length: props.totalPages }, (_, i) => i + 1))
const link = 'rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold hover:bg-slate-50'
</script>

<template>
  <nav v-if="totalPages > 1" aria-label="Pagination" class="mt-10">
    <ul class="flex flex-wrap items-center gap-2">
      <li v-if="page > 1">
        <NuxtLink :to="listingPath(page - 1, tag)" rel="prev" :class="link">Previous page</NuxtLink>
      </li>
      <li v-for="n in pages" :key="n">
        <NuxtLink
          :to="listingPath(n, tag)"
          :class="[link, n === page ? '!border-brand !bg-brand !text-white' : '']"
          :aria-label="`Page ${n}`"
          :aria-current="n === page ? 'page' : undefined"
        >
          {{ n }}
        </NuxtLink>
      </li>
      <li v-if="page < totalPages">
        <NuxtLink :to="listingPath(page + 1, tag)" rel="next" :class="link">Next page</NuxtLink>
      </li>
    </ul>
  </nav>
</template>
