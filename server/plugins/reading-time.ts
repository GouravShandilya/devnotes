import { astToText, readingTime } from '../../utils/reading-time'
import type { MarkdownNode } from '../../types/content'

// Computes reading time once at content-parse time so listings do not need the Markdown body.
export default defineNitroPlugin((nitroApp) => {
  nitroApp.hooks.hook('content:file:afterParse', (file) => {
    if (file._extension !== 'md') return
    const body = file.body as MarkdownNode | undefined
    const { minutes } = readingTime(body ? astToText(body) : '')
    Object.assign(file, { readingMinutes: minutes })
  })
})
