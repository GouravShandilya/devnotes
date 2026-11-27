export const SITE_NAME = 'DevNotes'
export const DEFAULT_OG_IMAGE = '/og/default.png'
export const OG_WIDTH = 1200
export const OG_HEIGHT = 630
export const TITLE_MAX = 60
export const DESCRIPTION_MIN = 70
export const DESCRIPTION_MAX = 160

export interface PageMeta {
  title: string
  description: string
  /** Site-relative path, e.g. /blog/page/2 */
  path: string
  /** Absolute or site-relative image URL for social cards (defaults to /og/default.png) */
  image?: string
  type?: 'website' | 'article'
  publishedTime?: string
  modifiedTime?: string
  noindex?: boolean
}

/** Appends the site name when the result still fits in a typical title width. */
export function fullTitle(title: string): string {
  const suffixed = `${title} | ${SITE_NAME}`
  return suffixed.length <= TITLE_MAX ? suffixed : title
}

export function absoluteUrl(origin: string, path: string): string {
  const base = origin.replace(/\/+$/, '')
  if (/^https?:\/\//.test(path)) return path
  return `${base}${path.startsWith('/') ? path : `/${path}`}`
}

/** Returns a list of human-readable problems; an empty list means the metadata is valid. */
export function validateMeta(meta: PageMeta): string[] {
  const problems: string[] = []
  const title = fullTitle(meta.title)
  if (!meta.title.trim()) problems.push('title is empty')
  if (title.length > TITLE_MAX) problems.push(`title is ${title.length} chars (max ${TITLE_MAX})`)
  if (meta.description.length < DESCRIPTION_MIN)
    problems.push(`description is ${meta.description.length} chars (min ${DESCRIPTION_MIN})`)
  if (meta.description.length > DESCRIPTION_MAX)
    problems.push(`description is ${meta.description.length} chars (max ${DESCRIPTION_MAX})`)
  if (!meta.path.startsWith('/')) problems.push('path must start with /')
  if (/\/{2,}|\s/.test(meta.path)) problems.push('path contains whitespace or double slashes')
  if (meta.type === 'article' && !meta.publishedTime)
    problems.push('article is missing publishedTime')
  return problems
}
