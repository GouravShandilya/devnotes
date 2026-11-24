import type { Post, TagSummary } from '../types/content'
import { slugify } from './slugify'

export function collectTags(posts: Post[]): TagSummary[] {
  const counts = new Map<string, number>()
  for (const post of posts) {
    for (const tag of post.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1)
  }
  return [...counts.entries()]
    .map(([tag, count]) => ({ tag, slug: slugify(tag), count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag))
}

export function postsForTag(posts: Post[], tagSlug: string): Post[] {
  return posts.filter((post) => post.tags.some((tag) => slugify(tag) === tagSlug))
}
