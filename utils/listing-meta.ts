import type { PageMeta } from './seo'
import { listingPath } from './pagination'

interface ListingInput {
  tag?: string
  page: number
  pages: number
  count: number
}

/** Unique title and description for every blog listing: all posts or one tag, and each page. */
export function listingMeta({ tag, page, pages, count }: ListingInput): PageMeta {
  const suffix = page > 1 ? `, page ${page}` : ''
  const pageNote = pages > 1 ? ` Page ${page} of ${pages}.` : ''
  const tagSlug = tag?.toLowerCase().replace(/[^a-z0-9]+/g, '-')

  if (!tag) {
    return {
      title: `Blog${suffix}`,
      description: `Articles on Core Web Vitals, structured data, Nuxt prerendering, fonts, images and accessibility.${pageNote}`,
      path: listingPath(page),
    }
  }
  return {
    title: `Articles tagged ${tag}${suffix}`,
    description: `${count} DevNotes ${count === 1 ? 'article' : 'articles'} tagged ${tag}: practical notes on web performance, technical SEO and accessibility.${pageNote}`,
    path: listingPath(page, tagSlug),
  }
}
