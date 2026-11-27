import { describe, expect, it } from 'vitest'
import { formatBytes, formatChange, formatCls, formatMs } from '../utils/format-metrics'

describe('format-metrics', () => {
  it('formats durations', () => {
    expect(formatMs(850.4)).toBe('850 ms')
    expect(formatMs(1500)).toBe('1.5 s')
  })

  it('formats byte sizes', () => {
    expect(formatBytes(2048)).toBe('2 kB')
    expect(formatBytes(3 * 1024 * 1024)).toBe('3.00 MB')
  })

  it('formats CLS to three decimals', () => {
    expect(formatCls(0)).toBe('0.000')
    expect(formatCls(0.1234)).toBe('0.123')
  })

  it('formats relative change', () => {
    expect(formatChange(200, 100)).toBe('-50%')
    expect(formatChange(100, 150)).toBe('+50%')
    expect(formatChange(0, 0)).toBe('0%')
    expect(formatChange(0, 5)).toBe('—')
  })
})
