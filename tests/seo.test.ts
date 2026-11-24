import { describe, expect, it } from 'vitest'
import { absoluteUrl, fullTitle, validateMeta } from '../utils/seo'

const description = 'x'.repeat(100)

describe('seo helpers', () => {
  it('adds the site name only when it fits', () => {
    expect(fullTitle('Short')).toBe('Short | DevNotes')
    const long = 'x'.repeat(55)
    expect(fullTitle(long)).toBe(long)
  })

  it('builds absolute URLs without double slashes', () => {
    expect(absoluteUrl('https://a.dev/', '/blog')).toBe('https://a.dev/blog')
    expect(absoluteUrl('https://a.dev', 'blog')).toBe('https://a.dev/blog')
    expect(absoluteUrl('https://a.dev', 'https://cdn.dev/x.png')).toBe('https://cdn.dev/x.png')
  })

  it('flags invalid metadata', () => {
    expect(validateMeta({ title: '', description, path: '/' })).toContain('title is empty')
    expect(validateMeta({ title: 'ok', description: 'short', path: '/' })[0]).toMatch(/min 70/)
    expect(validateMeta({ title: 'ok', description: 'x'.repeat(200), path: '/' })[0]).toMatch(
      /max 160/,
    )
    expect(validateMeta({ title: 'ok', description, path: 'blog' })).toContain(
      'path must start with /',
    )
    expect(validateMeta({ title: 'ok', description, path: '/a b' })).toContain(
      'path contains whitespace or double slashes',
    )
    expect(validateMeta({ title: 'ok', description, path: '/p', type: 'article' })).toContain(
      'article is missing publishedTime',
    )
  })

  it('accepts valid metadata', () => {
    expect(validateMeta({ title: 'Good title', description, path: '/blog' })).toEqual([])
  })
})
