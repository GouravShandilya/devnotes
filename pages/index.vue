<script setup lang="ts">
import { staticPages } from '~/data/pages'

const posts = await useAllPosts()
const tools = await useAllTools()
const latest = computed(() => posts.value.slice(0, 6))
const featuredTools = computed(() => tools.value.filter((t) => t.featured))

usePageSeo({ ...staticPages.home!, image: '/images/covers/home-hero.jpg' })
useSchemaOrg([
  defineWebSite({ name: 'DevNotes', description: staticPages.home!.description }),
  defineWebPage({
    '@type': 'CollectionPage',
    name: staticPages.home!.title,
    description: staticPages.home!.description,
  }),
])
</script>

<template>
  <div>
    <section aria-labelledby="hero-heading" class="max-w-3xl">
      <h1 id="hero-heading" class="text-4xl font-extrabold tracking-tight sm:text-5xl">
        Fast, findable, accessible websites, with receipts.
      </h1>
      <p class="mt-5 text-lg text-slate-700">
        DevNotes is a developer blog and tools directory built to prove its own advice: statically
        generated, measured with Lighthouse and tested in CI.
      </p>
      <p class="mt-6 flex flex-wrap gap-3">
        <NuxtLink to="/blog" class="btn btn-primary">Read the blog</NuxtLink>
        <NuxtLink to="/perf" class="btn btn-secondary">See the performance numbers</NuxtLink>
      </p>
    </section>

    <section aria-labelledby="latest-heading" class="mt-14">
      <div class="flex items-end justify-between gap-4">
        <h2 id="latest-heading" class="text-2xl font-bold tracking-tight">Latest posts</h2>
        <NuxtLink to="/blog" class="text-sm font-semibold text-brand underline underline-offset-2">
          View all blog posts
        </NuxtLink>
      </div>
      <div class="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <PostCard
          v-for="(post, i) in latest"
          :key="post.path"
          :post="post"
          :featured="i === 0"
          heading-tag="h3"
        />
      </div>
    </section>

    <section aria-labelledby="tools-heading" class="mt-14">
      <div class="flex items-end justify-between gap-4">
        <h2 id="tools-heading" class="text-2xl font-bold tracking-tight">Featured tools</h2>
        <NuxtLink to="/tools" class="text-sm font-semibold text-brand underline underline-offset-2">
          Browse all developer tools
        </NuxtLink>
      </div>
      <div class="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <ToolCard v-for="tool in featuredTools" :key="tool.path" :tool="tool" heading-tag="h3" />
      </div>
    </section>
  </div>
</template>
