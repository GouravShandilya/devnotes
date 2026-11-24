import type { MarkdownNode } from '../types/content'

const WORDS_PER_MINUTE = 200

export interface ReadingTime {
  words: number
  minutes: number
}

/** Counts words and estimates minutes (always at least one). */
export function readingTime(text: string, wordsPerMinute = WORDS_PER_MINUTE): ReadingTime {
  const words = text.trim().split(/\s+/).filter(Boolean).length
  return { words, minutes: Math.max(1, Math.ceil(words / wordsPerMinute)) }
}

/** Flattens a parsed Markdown AST (as produced by @nuxt/content) into plain text. */
export function astToText(node: MarkdownNode): string {
  if (node.type === 'text') return node.value ?? ''
  return (node.children ?? [])
    .map(astToText)
    .filter((part) => part !== '')
    .join(' ')
}
