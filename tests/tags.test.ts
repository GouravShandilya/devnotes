import { describe, expect, it } from 'vitest'
import type { Post } from '../types/content'
import { collectTags, postsForTag } from '../utils/tags'

const post = (slug: string, tags: string[]): Post => ({
  path: `/blog/${slug}`,
  slug,
  title: slug,
  description: '',
  date: '2026-01-01',
  updated: '2026-01-01',
  tags,
  cover: '',
  coverAlt: '',
  author: '',
  readingMinutes: 1,
})

describe('tags', () => {
  const posts = [post('a', ['SEO', 'nuxt']), post('b', ['SEO']), post('c', ['css'])]

  it('counts and sorts tags', () => {
    expect(collectTags(posts)).toEqual([
      { tag: 'SEO', slug: 'seo', count: 2 },
      { tag: 'css', slug: 'css', count: 1 },
      { tag: 'nuxt', slug: 'nuxt', count: 1 },
    ])
  })

  it('filters posts by slugified tag', () => {
    expect(postsForTag(posts, 'seo').map((p) => p.slug)).toEqual(['a', 'b'])
    expect(postsForTag(posts, 'missing')).toEqual([])
  })
})
