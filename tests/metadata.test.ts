import { readdirSync, readFileSync } from 'node:fs'
import { basename, join } from 'node:path'
import matter from 'gray-matter'
import { describe, expect, it } from 'vitest'
import { staticPages } from '../data/pages'
import { authors } from '../data/authors'
import { toPost, toTool } from '../utils/content-mappers'
import { absoluteUrl, fullTitle, validateMeta, type PageMeta } from '../utils/seo'
import { listingMeta } from '../utils/listing-meta'
import { totalPages } from '../utils/pagination'
import { collectTags } from '../utils/tags'
import { postCrumbs, toolCrumbs, breadcrumbItems, articleProps } from '../utils/schema'

function load(dir: 'blog' | 'tools') {
  return readdirSync(join('content', dir))
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const { data } = matter(readFileSync(join('content', dir, f), 'utf8'))
      return { ...data, _path: `/${dir}/${basename(f, '.md')}` } as Record<string, unknown>
    })
}

const posts = load('blog').map(toPost)
const tools = load('tools').map(toTool)

const postMeta = (p: (typeof posts)[number]): PageMeta => ({
  title: p.title,
  description: p.description,
  path: p.path,
  type: 'article',
  publishedTime: p.date,
})
const toolMeta = (t: (typeof tools)[number]): PageMeta => ({
  title: t.title,
  description: t.description,
  path: t.path,
})

describe('content inventory', () => {
  it('has 12 posts and 12 tools', () => {
    expect(posts).toHaveLength(12)
    expect(tools).toHaveLength(12)
  })

  it('has unique slugs and titles', () => {
    for (const list of [posts, tools]) {
      expect(new Set(list.map((i) => i.slug)).size).toBe(list.length)
      expect(new Set(list.map((i) => i.title)).size).toBe(list.length)
    }
  })

  it('does not use slugs that collide with listing routes', () => {
    for (const p of posts) expect(['page', 'tag']).not.toContain(p.slug)
  })
})

describe('page metadata', () => {
  const all: [string, PageMeta][] = [
    ...Object.entries(staticPages),
    ...posts.map((p): [string, PageMeta] => [`post:${p.slug}`, postMeta(p)]),
    ...tools.map((t): [string, PageMeta] => [`tool:${t.slug}`, toolMeta(t)]),
  ]

  it.each(all)('%s has valid metadata', (_name, meta) => {
    expect(validateMeta(meta)).toEqual([])
  })

  it('has unique titles and descriptions across the whole site', () => {
    expect(new Set(all.map(([, m]) => fullTitle(m.title))).size).toBe(all.length)
    expect(new Set(all.map(([, m]) => m.description)).size).toBe(all.length)
  })

  it('posts have complete front matter', () => {
    for (const p of posts) {
      expect(p.date, p.slug).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(p.updated >= p.date, `${p.slug} updated before published`).toBe(true)
      expect(p.tags.length, p.slug).toBeGreaterThan(0)
      expect(p.cover, p.slug).toMatch(/^\/images\/covers\/.+\.jpg$/)
      expect(p.coverAlt.length, p.slug).toBeGreaterThan(5)
      expect(authors[p.author], p.slug).toBeDefined()
    }
  })

  it('tools have complete front matter', () => {
    for (const t of tools) {
      expect(t.url, t.slug).toMatch(/^https:\/\//)
      expect(t.category, t.slug).not.toBe('')
      expect(t.cover, t.slug).toMatch(/^\/images\/covers\/.+\.jpg$/)
    }
  })
})

describe('structured data builders', () => {
  const origin = 'https://devnotes.example.com'

  it('builds an absolute, ordered breadcrumb trail', () => {
    const items = breadcrumbItems(postCrumbs(posts[0]!), origin)
    expect(items.map((i) => i.position)).toEqual([1, 2, 3])
    expect(items.every((i) => i.item.startsWith(origin))).toBe(true)
    expect(breadcrumbItems(toolCrumbs(tools[0]!), origin)[1]?.item).toBe(`${origin}/tools`)
  })

  it('builds BlogPosting data with absolute URLs', () => {
    const post = posts[0]!
    const data = articleProps(post, authors[post.author]!, origin, post.cover)
    expect(data['@type']).toBe('BlogPosting')
    expect(data.image).toBe(absoluteUrl(origin, post.cover))
    expect(data.keywords).toEqual(post.tags)
    expect(data.datePublished).toBe(post.date)
  })
})

describe('listing metadata', () => {
  const tags = collectTags(posts)
  const listings = [
    { tag: undefined as string | undefined, count: posts.length },
    ...tags.map((t) => ({ tag: t.tag as string | undefined, count: t.count })),
  ].flatMap(({ tag, count }) =>
    Array.from({ length: totalPages(count) }, (_, i) =>
      listingMeta({ tag, page: i + 1, pages: totalPages(count), count }),
    ),
  )

  it('covers every tag and page', () => {
    expect(listings.length).toBeGreaterThan(tags.length)
  })

  it('every listing has valid, unique metadata and a clean path', () => {
    for (const meta of listings) expect(validateMeta(meta), meta.path).toEqual([])
    expect(new Set(listings.map((m) => m.path)).size).toBe(listings.length)
    expect(new Set(listings.map((m) => fullTitle(m.title))).size).toBe(listings.length)
    expect(listings.some((m) => m.path.endsWith('/page/1'))).toBe(false)
  })
})
