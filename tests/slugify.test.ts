import { describe, expect, it } from 'vitest'
import { slugify } from '../utils/slugify'

describe('slugify', () => {
  it.each([
    ['Hello World', 'hello-world'],
    ['  Trim  me ', 'trim-me'],
    ['Crème brûlée', 'creme-brulee'],
    ['C++ & Rust!', 'c-rust'],
    ['already-a-slug', 'already-a-slug'],
    ['---', ''],
    ['', ''],
  ])('turns %j into %j', (input, expected) => {
    expect(slugify(input)).toBe(expected)
  })
})
