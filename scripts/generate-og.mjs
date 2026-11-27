// Generates 1200x630 Open Graph cards (public/og/*.png) from front matter with satori + resvg.
// Runs automatically before `npm run build`. Output is git-ignored.
import { mkdirSync, readdirSync, readFileSync } from 'node:fs'
import { basename, join } from 'node:path'
import { Resvg } from '@resvg/resvg-js'
import matter from 'gray-matter'
import satori from 'satori'

const W = 1200
const H = 630
const outDir = 'public/og'
mkdirSync(outDir, { recursive: true })

const fontDir = 'node_modules/@fontsource/inter/files'
const fonts = [
  {
    name: 'Inter',
    weight: 400,
    style: 'normal',
    data: readFileSync(join(fontDir, 'inter-latin-400-normal.woff')),
  },
  {
    name: 'Inter',
    weight: 800,
    style: 'normal',
    data: readFileSync(join(fontDir, 'inter-latin-800-normal.woff')),
  },
]

function hash(str) {
  let h = 2166136261
  for (const c of str) h = Math.imul(h ^ c.charCodeAt(0), 16777619)
  return h >>> 0
}

const el = (type, style, children) => ({ type, props: { style, children } })

function card({ slug, title, kicker }) {
  const h = hash(slug)
  const hue = h % 360
  const hue2 = (hue + 50) % 360
  return el(
    'div',
    {
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      boxSizing: 'border-box',
      width: W,
      height: H,
      padding: 72,
      color: '#fff',
      fontFamily: 'Inter',
      backgroundImage: `linear-gradient(135deg, hsl(${hue} 70% 22%), hsl(${hue2} 75% 36%))`,
    },
    [
      el('div', { display: 'flex', fontSize: 30, fontWeight: 400, opacity: 0.9 }, kicker),
      el(
        'div',
        {
          display: 'flex',
          fontSize: title.length > 48 ? 64 : 76,
          fontWeight: 800,
          lineHeight: 1.1,
        },
        title,
      ),
      el('div', { display: 'flex', fontSize: 34, fontWeight: 800 }, 'DevNotes'),
    ],
  )
}

const entries = [
  {
    slug: 'default',
    title: 'Fast, findable, accessible websites',
    kicker: 'Web performance, SEO and accessibility',
  },
]
for (const [dir, kicker] of [
  ['blog', 'Blog'],
  ['tools', 'Developer tool'],
]) {
  for (const f of readdirSync(join('content', dir)).filter((f) => f.endsWith('.md'))) {
    const { data } = matter(readFileSync(join('content', dir, f), 'utf8'))
    entries.push({ slug: basename(f, '.md'), title: data.title, kicker })
  }
}

for (const entry of entries) {
  const svg = await satori(card(entry), { width: W, height: H, fonts })
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: W } }).render().asPng()
  await import('node:fs/promises').then((fs) =>
    fs.writeFile(join(outDir, `${entry.slug}.png`), png),
  )
}
console.log(`Generated ${entries.length} OG images in ${outDir}`)
