import type { Post } from '../types/content'

/**
 * Ranks other posts by shared tags, then recency. If fewer than `limit` posts share a tag,
 * the list is topped up with the most recent remaining posts so the section is never empty.
 */
export function relatedPosts(current: Post, all: Post[], limit = 3): Post[] {
  const currentTags = new Set(current.tags)
  const scored = all
    .filter((post) => post.path !== current.path)
    .map((post) => ({ post, score: post.tags.filter((tag) => currentTags.has(tag)).length }))
    .sort(
      (a, b) =>
        b.score - a.score ||
        b.post.date.localeCompare(a.post.date) ||
        a.post.path.localeCompare(b.post.path),
    )
  return scored.slice(0, limit).map((entry) => entry.post)
}
