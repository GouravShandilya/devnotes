import type { Author } from '../types/content'

export const authors: Record<string, Author> = {
  'mira-okafor': {
    id: 'mira-okafor',
    name: 'Mira Okafor',
    role: 'Front-end engineer (fictional demo author)',
    bio: 'Writes about web performance, technical SEO and accessibility. This profile is fictional and exists to demonstrate author markup.',
    url: '/about',
  },
}

export const defaultAuthor = authors['mira-okafor'] as Author
