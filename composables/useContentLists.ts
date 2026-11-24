import type { Post, Tool } from '~/types/content'
import { toPost, toTool } from '~/utils/content-mappers'

const POST_FIELDS = [
  '_path',
  'title',
  'description',
  'date',
  'updated',
  'tags',
  'cover',
  'coverAlt',
  'author',
  'readingMinutes',
]
const TOOL_FIELDS = [
  '_path',
  'title',
  'description',
  'category',
  'url',
  'pricing',
  'featured',
  'updated',
  'cover',
  'coverAlt',
]

/** All posts, newest first, without the Markdown bodies. */
export async function useAllPosts() {
  const { data } = await useAsyncData<Post[]>('posts:all', async () => {
    const docs = await queryContent('blog').only(POST_FIELDS).sort({ date: -1 }).find()
    return docs.map((doc) => toPost(doc))
  })
  return computed(() => data.value ?? [])
}

/** All tools, alphabetical, without the Markdown bodies. */
export async function useAllTools() {
  const { data } = await useAsyncData<Tool[]>('tools:all', async () => {
    const docs = await queryContent('tools').only(TOOL_FIELDS).sort({ title: 1 }).find()
    return docs.map((doc) => toTool(doc))
  })
  return computed(() => data.value ?? [])
}
