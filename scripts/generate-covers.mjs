// Generates original abstract cover art (no third-party imagery) for every post and tool.
// Usage: node scripts/generate-covers.mjs
import { readdirSync, readFileSync } from 'node:fs'
import { join, basename } from 'node:path'
import sharp from 'sharp'
import matter from 'gray-matter'

const W = 2400
const H = 1350
const outDir = 'public/images/covers'

function hash(str) {
  let h = 2166136261
  for (const c of str) h = Math.imul(h ^ c.charCodeAt(0), 16777619)
  return h >>> 0
}

function svgFor(slug) {
  const h = hash(slug)
  const hue = h % 360
  const hue2 = (hue + 40 + (h % 70)) % 360
  const shapes = Array.from({ length: 7 }, (_, i) => {
    const s = hash(slug + i)
    const cx = s % W
    const cy = (s >> 8) % H
    const r = 120 + (s % 360)
    const o = 0.12 + ((s >> 4) % 25) / 100
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="hsl(${(hue + i * 28) % 360} 85% 70%)" opacity="${o}"/>`
  }).join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="hsl(${hue} 70% 22%)"/>
      <stop offset="1" stop-color="hsl(${hue2} 75% 38%)"/>
    </linearGradient>
    <filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="${h % 1000}"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.3 0"/></filter>
    <filter id="b"><feGaussianBlur stdDeviation="40"/></filter>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <g filter="url(#b)">${shapes}</g>
  <rect width="100%" height="100%" filter="url(#n)" opacity="0.7"/>
</svg>`
}

const slugs = []
for (const dir of ['content/blog', 'content/tools']) {
  for (const f of readdirSync(dir).filter((f) => f.endsWith('.md'))) {
    const { data } = matter(readFileSync(join(dir, f), 'utf8'))
    slugs.push(basename(data.cover || `/images/covers/${basename(f, '.md')}.jpg`, '.jpg'))
  }
}
slugs.push('home-hero', 'about')

for (const slug of new Set(slugs)) {
  await sharp(Buffer.from(svgFor(slug)))
    .jpeg({ quality: 85, mozjpeg: true })
    .toFile(join(outDir, `${slug}.jpg`))
  console.log('cover', slug)
}
