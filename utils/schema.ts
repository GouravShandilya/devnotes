import type { Author, Post, Tool } from '../types/content'
import { absoluteUrl } from './seo'

export interface Crumb {
  name: string
  path: string
}

export function postCrumbs(post: Pick<Post, 'title' | 'path'>): Crumb[] {
  return [
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
    { name: post.title, path: post.path },
  ]
}

export function toolCrumbs(tool: Pick<Tool, 'title' | 'path'>): Crumb[] {
  return [
    { name: 'Home', path: '/' },
    { name: 'Tools', path: '/tools' },
    { name: tool.title, path: tool.path },
  ]
}

export function breadcrumbItems(crumbs: Crumb[], origin: string) {
  return crumbs.map((crumb, index) => ({
    position: index + 1,
    name: crumb.name,
    item: absoluteUrl(origin, crumb.path),
  }))
}

export function articleProps(post: Post, author: Author, origin: string, image: string) {
  return {
    '@type': 'BlogPosting' as const,
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated,
    image: absoluteUrl(origin, image),
    keywords: post.tags,
    author: { '@type': 'Person' as const, name: author.name, url: absoluteUrl(origin, author.url) },
  }
}
