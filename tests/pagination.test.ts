import { describe, expect, it } from 'vitest'
import { listingPath, paginate, parsePage, totalPages } from '../utils/pagination'

describe('pagination', () => {
  const items = Array.from({ length: 13 }, (_, i) => i + 1)

  it('computes page counts', () => {
    expect(totalPages(0)).toBe(1)
    expect(totalPages(12)).toBe(2)
    expect(totalPages(13)).toBe(3)
  })

  it('slices pages and reports neighbours', () => {
    const second = paginate(items, 2, 6)
    expect(second.items).toEqual([7, 8, 9, 10, 11, 12])
    expect(second.hasPrev).toBe(true)
    expect(second.hasNext).toBe(true)
    expect(paginate(items, 3, 6).items).toEqual([13])
    expect(paginate(items, 3, 6).hasNext).toBe(false)
  })

  it('clamps out-of-range pages', () => {
    expect(paginate(items, 99, 6).page).toBe(3)
    expect(paginate(items, 0, 6).page).toBe(1)
  })

  it.each([
    ['1', 1],
    ['12', 12],
    ['0', null],
    ['-1', null],
    ['1.5', null],
    ['abc', null],
    ['01', null],
    [undefined, null],
  ])('parsePage(%j) -> %j', (input, expected) => {
    expect(parsePage(input)).toBe(expected)
  })

  it('never emits /page/1 URLs', () => {
    expect(listingPath(1)).toBe('/blog')
    expect(listingPath(2)).toBe('/blog/page/2')
    expect(listingPath(1, 'seo')).toBe('/blog/tag/seo')
    expect(listingPath(3, 'seo')).toBe('/blog/tag/seo/page/3')
  })
})
