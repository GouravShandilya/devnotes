<script setup lang="ts">
import type { Post } from '~/types/content'
import { formatDate } from '~/utils/format-date'

withDefaults(
  defineProps<{
    post: Post
    headingTag?: 'h2' | 'h3'
    /** Large layout with an LCP-prioritised image. */
    featured?: boolean
  }>(),
  { headingTag: 'h2', featured: false },
)
</script>

<template>
  <article
    class="group relative flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow hover:shadow-md"
    :class="featured ? 'md:col-span-2 lg:col-span-3 lg:flex-row' : ''"
  >
    <div :class="featured ? 'lg:w-3/5' : ''">
      <AppCover
        :src="post.cover"
        :alt="post.coverAlt"
        :width="featured ? 1200 : 640"
        :height="featured ? 675 : 360"
        :sizes="featured ? 'sm:100vw lg:700px' : 'sm:100vw md:50vw lg:360px'"
        :priority="featured"
      />
    </div>
    <div
      class="flex flex-1 flex-col gap-3 p-5"
      :class="featured ? 'lg:w-2/5 lg:justify-center lg:p-8' : ''"
    >
      <p class="text-sm text-muted">
        <time :datetime="post.date">{{ formatDate(post.date) }}</time>
        · {{ post.readingMinutes }} min read
      </p>
      <component
        :is="headingTag"
        :class="featured ? 'text-2xl font-bold lg:text-3xl' : 'text-lg font-bold'"
      >
        <NuxtLink
          :to="post.path"
          class="text-ink after:absolute after:inset-0 after:content-[''] hover:text-brand"
        >
          {{ post.title }}
        </NuxtLink>
      </component>
      <p class="text-slate-700">{{ post.description }}</p>
    </div>
  </article>
</template>
