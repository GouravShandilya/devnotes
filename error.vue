<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const is404 = computed(() => props.error.statusCode === 404)

useSeoMeta({
  title: is404.value ? 'Page not found | DevNotes' : 'Something went wrong | DevNotes',
  robots: 'noindex, nofollow',
})
</script>

<template>
  <NuxtLayout>
    <div class="max-w-xl">
      <h1 class="text-3xl font-extrabold tracking-tight sm:text-4xl">
        {{ is404 ? 'Page not found' : 'Something went wrong' }}
      </h1>
      <p class="mt-4 text-lg text-slate-700">
        {{
          is404
            ? 'The page you are looking for does not exist or has moved.'
            : 'An unexpected error occurred.'
        }}
      </p>
      <p class="mt-6 flex gap-3">
        <NuxtLink to="/" class="btn btn-primary" @click="clearError()"
          >Go to the home page</NuxtLink
        >
        <NuxtLink to="/blog" class="btn btn-secondary" @click="clearError()"
          >Browse the blog</NuxtLink
        >
      </p>
    </div>
  </NuxtLayout>
</template>
