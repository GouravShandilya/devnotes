import type { Post, Tool } from '../types/content'

type Raw = Record<string, unknown>

const str = (value: unknown, fallback = ''): string =>
  typeof value === 'string' ? value : fallback

/** Front matter dates arrive as strings, Dates or ISO timestamps depending on the parser. */
export function normalizeDate(value: unknown): string {
  if (value instanceof Date) return value.toISOString().slice(0, 10)
  return typeof value === 'string' ? value.slice(0, 10) : ''
}

function lastSegment(path: string): string {
  return path.split('/').filter(Boolean).pop() ?? ''
}

export function toPost(raw: Raw): Post {
  const path = str(raw._path)
  const date = normalizeDate(raw.date)
  return {
    path,
    slug: lastSegment(path),
    title: str(raw.title),
    description: str(raw.description),
    date,
    updated: normalizeDate(raw.updated) || date,
    tags: Array.isArray(raw.tags) ? raw.tags.filter((t): t is string => typeof t === 'string') : [],
    cover: str(raw.cover),
    coverAlt: str(raw.coverAlt),
    author: str(raw.author),
    readingMinutes: typeof raw.readingMinutes === 'number' ? raw.readingMinutes : 1,
  }
}

export function toTool(raw: Raw): Tool {
  const path = str(raw._path)
  return {
    path,
    slug: lastSegment(path),
    title: str(raw.title),
    description: str(raw.description),
    category: str(raw.category),
    url: str(raw.url),
    pricing: str(raw.pricing),
    featured: raw.featured === true,
    updated: normalizeDate(raw.updated),
    cover: str(raw.cover),
    coverAlt: str(raw.coverAlt),
  }
}
