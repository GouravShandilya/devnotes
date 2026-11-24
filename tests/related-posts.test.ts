import { describe, expect, it } from 'vitest'
import type { Post } from '../types/content'
import { relatedPosts } from '../utils/related-posts'

const make = (slug: string, date: string, tags: string[]): Post => ({
  path: `/blog/${slug}`,
  slug,
  title: slug,
  description: '',
  date,
  updated: date,
  tags,
  cover: '',
  coverAlt: '',
  author: '',
  readingMinutes: 1,
})

const current = make('current', '2026-05-01', ['seo', 'nuxt'])
const all = [
  current,
  make('both', '2026-01-01', ['seo', 'nuxt']),
  make('one-new', '2026-04-01', ['seo']),
  make('one-old', '2026-02-01', ['nuxt']),
  make('none', '2026-06-01', ['css']),
]

describe('relatedPosts', () => {
  it('never includes the current post', () => {
    expect(relatedPosts(current, all, 10).map((p) => p.slug)).not.toContain('current')
  })

  it('ranks by shared tags, then recency', () => {
    expect(relatedPosts(current, all, 4).map((p) => p.slug)).toEqual([
      'both',
      'one-new',
      'one-old',
      'none',
    ])
  })

  it('respects the limit', () => {
    expect(relatedPosts(current, all, 2)).toHaveLength(2)
  })

  it('tops up with recent posts when nothing shares a tag', () => {
    const lonely = make('lonely', '2026-03-01', ['other'])
    expect(relatedPosts(lonely, all, 2).map((p) => p.slug)).toEqual(['none', 'current'])
  })

  it('returns an empty list when there is nothing else', () => {
    expect(relatedPosts(current, [current])).toEqual([])
  })
})
