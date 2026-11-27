export function formatMs(ms: number): string {
  return ms >= 1000 ? `${(ms / 1000).toFixed(1)} s` : `${Math.round(ms)} ms`
}

export function formatBytes(bytes: number): string {
  if (bytes >= 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(2)} MB`
  return `${Math.round(bytes / 1024)} kB`
}

export function formatCls(cls: number): string {
  return cls.toFixed(3)
}

/** Relative change from before to after, e.g. "-62%". Returns an em dash when there is no baseline. */
export function formatChange(before: number, after: number): string {
  if (before === 0) return after === 0 ? '0%' : '—'
  const pct = Math.round(((after - before) / before) * 100)
  return `${pct > 0 ? '+' : ''}${pct}%`
}
