import type { Page } from '../types/content'

export const POSTS_PER_PAGE = 6

export function totalPages(count: number, perPage = POSTS_PER_PAGE): number {
  return Math.max(1, Math.ceil(count / perPage))
}

/** Parses a route param into a page number. Returns null for anything that is not a positive integer. */
export function parsePage(raw: unknown): number | null {
  if (typeof raw !== 'string' || !/^[1-9]\d*$/.test(raw)) return null
  return Number(raw)
}

export function paginate<T>(items: T[], page: number, perPage = POSTS_PER_PAGE): Page<T> {
  const pages = totalPages(items.length, perPage)
  const current = Math.min(Math.max(1, page), pages)
  const start = (current - 1) * perPage
  return {
    items: items.slice(start, start + perPage),
    page: current,
    totalPages: pages,
    hasPrev: current > 1,
    hasNext: current < pages,
  }
}

/** Canonical path for a blog listing. Page 1 never gets a /page/1 suffix. */
export function listingPath(page: number, tagSlug?: string): string {
  const base = tagSlug ? `/blog/tag/${tagSlug}` : '/blog'
  return page <= 1 ? base : `${base}/page/${page}`
}
