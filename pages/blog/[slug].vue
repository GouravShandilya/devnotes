<script setup lang="ts">
import { authors, defaultAuthor } from '~/data/authors'
import { toPost } from '~/utils/content-mappers'
import { formatDate } from '~/utils/format-date'
import { relatedPosts } from '~/utils/related-posts'
import { articleProps, breadcrumbItems, postCrumbs } from '~/utils/schema'
import { slugify } from '~/utils/slugify'

const slug = String(useRoute().params.slug)

const { data: doc } = await useAsyncData(`post:${slug}`, async () => {
  try {
    return await queryContent('blog', slug).findOne()
  } catch {
    return null
  }
})
if (!doc.value) {
  throw createError({ statusCode: 404, statusMessage: 'Post not found', fatal: true })
}

const post = toPost(doc.value)
const author = authors[post.author] ?? defaultAuthor
const allPosts = await useAllPosts()
const related = computed(() => relatedPosts(post, allPosts.value))
const crumbs = postCrumbs(post)
const origin = useSiteConfig().url

usePageSeo({
  title: post.title,
  description: post.description,
  path: post.path,
  image: `/og/${post.slug}.png`,
  type: 'article',
  publishedTime: post.date,
  modifiedTime: post.updated,
})

useSchemaOrg([
  defineWebPage({ name: post.title, description: post.description }),
  defineArticle(articleProps(post, author, origin, post.cover)),
  defineBreadcrumb({ itemListElement: breadcrumbItems(crumbs, origin).map((c) => ({ ...c })) }),
])
</script>

<template>
  <div v-if="doc">
    <AppBreadcrumbs :crumbs="crumbs" />
    <article>
      <header class="max-w-3xl">
        <ul class="mb-4 flex flex-wrap gap-2" aria-label="Tags">
          <li v-for="tag in post.tags" :key="tag">
            <NuxtLink :to="`/blog/tag/${slugify(tag)}`" class="chip">{{ tag }}</NuxtLink>
          </li>
        </ul>
        <h1 class="text-3xl font-extrabold tracking-tight sm:text-4xl">{{ post.title }}</h1>
        <p class="mt-4 text-lg text-slate-700">{{ post.description }}</p>
        <p class="mt-4 text-sm text-muted">
          By {{ author.name }} ·
          <time :datetime="post.date">{{ formatDate(post.date) }}</time>
          <template v-if="post.updated !== post.date">
            · Updated <time :datetime="post.updated">{{ formatDate(post.updated) }}</time>
          </template>
          · {{ post.readingMinutes }} min read
        </p>
      </header>

      <div class="mt-8 max-w-4xl">
        <AppCover
          :src="post.cover"
          :alt="post.coverAlt"
          :width="1200"
          :height="675"
          sizes="sm:100vw lg:896px"
          priority
        />
      </div>

      <div class="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_16rem]">
        <div class="prose-article">
          <ContentRenderer :value="doc" />
        </div>
        <aside class="order-first lg:order-last">
          <div class="lg:sticky lg:top-6">
            <TableOfContents :links="doc.body?.toc?.links ?? []" />
          </div>
        </aside>
      </div>
    </article>

    <div class="mt-14 max-w-3xl">
      <LazyAuthorBox :author="author" hydrate-on-visible />
    </div>
    <div class="mt-14">
      <LazyRelatedPosts :posts="related" hydrate-on-visible />
    </div>
  </div>
</template>
