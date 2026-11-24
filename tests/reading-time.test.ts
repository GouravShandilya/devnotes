import { describe, expect, it } from 'vitest'
import { astToText, readingTime } from '../utils/reading-time'

describe('readingTime', () => {
  it('returns at least one minute for empty text', () => {
    expect(readingTime('')).toEqual({ words: 0, minutes: 1 })
  })

  it('counts words regardless of whitespace', () => {
    expect(readingTime('one  two\nthree\t four').words).toBe(4)
  })

  it('rounds up to the next minute', () => {
    const text = Array(201).fill('word').join(' ')
    expect(readingTime(text).minutes).toBe(2)
    expect(readingTime(Array(200).fill('word').join(' ')).minutes).toBe(1)
  })

  it('respects a custom words-per-minute rate', () => {
    expect(readingTime(Array(300).fill('w').join(' '), 100).minutes).toBe(3)
  })
})

describe('astToText', () => {
  it('flattens nested nodes and ignores non-text values', () => {
    const ast = {
      type: 'root',
      children: [
        {
          type: 'element',
          tag: 'p',
          children: [
            { type: 'text', value: 'Hello' },
            { type: 'text', value: 'world' },
          ],
        },
        { type: 'element', tag: 'hr' },
      ],
    }
    expect(astToText(ast)).toBe('Hello world')
  })
})
