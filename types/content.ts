export interface Post {
  path: string
  slug: string
  title: string
  description: string
  /** ISO date (YYYY-MM-DD) */
  date: string
  /** ISO date (YYYY-MM-DD) */
  updated: string
  tags: string[]
  cover: string
  coverAlt: string
  author: string
  readingMinutes: number
}

export interface Tool {
  path: string
  slug: string
  title: string
  description: string
  category: string
  url: string
  pricing: string
  featured: boolean
  updated: string
  cover: string
  coverAlt: string
}

export interface Author {
  id: string
  name: string
  role: string
  bio: string
  url: string
}

export interface TagSummary {
  tag: string
  slug: string
  count: number
}

export interface Page<T> {
  items: T[]
  page: number
  totalPages: number
  hasPrev: boolean
  hasNext: boolean
}

export interface MarkdownNode {
  type: string
  value?: string
  tag?: string
  children?: MarkdownNode[]
}
