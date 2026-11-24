<script setup lang="ts">
import type { Crumb } from '~/utils/schema'

defineProps<{ crumbs: Crumb[] }>()
</script>

<template>
  <nav aria-label="Breadcrumb" class="mb-6 text-sm text-muted">
    <ol class="flex flex-wrap items-center gap-x-2">
      <li v-for="(crumb, i) in crumbs" :key="crumb.path" class="flex items-center gap-x-2">
        <span v-if="i > 0" aria-hidden="true">/</span>
        <span v-if="i === crumbs.length - 1" aria-current="page" class="font-medium text-ink">{{
          crumb.name
        }}</span>
        <NuxtLink v-else :to="crumb.path" class="underline underline-offset-2 hover:text-brand">
          {{ crumb.name }}
        </NuxtLink>
      </li>
    </ol>
  </nav>
</template>
