// Verifies the prerendered HTML as a crawler without JavaScript would see it.
// Usage: node scripts/verify-static.mjs [dir]
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'

const root = process.argv[2] || '.output/public'
const skip = new Set(['200.html', '404.html'])
const baseline = process.env.BASELINE === '1'

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name)
    if (name === '_ipx' || name === '_nuxt') return []
    return statSync(full).isDirectory() ? walk(full) : [full]
  })
}

const pages = walk(root).filter((f) => f.endsWith('.html') && !skip.has(relative(root, f)))
const canonicals = new Map()
const problems = []
const count = (html, re) => (html.match(re) || []).length

for (const file of pages) {
  const name = relative(root, file)
  const html = readFileSync(file, 'utf8')
  const fail = (msg) => problems.push(`${name}: ${msg}`)

  if (count(html, /<h1[\s>]/g) !== 1)
    fail(`expected exactly one <h1>, found ${count(html, /<h1[\s>]/g)}`)
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1]
  if (!title) fail('missing <title>')
  if (!/<meta name="description" content="[^"]{50,}/.test(html))
    fail('missing or short meta description')
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1]
  if (!canonical) fail('missing canonical')
  else if (canonicals.has(canonical))
    fail(`duplicate canonical, also on ${canonicals.get(canonical)}`)
  else canonicals.set(canonical, name)
  for (const prop of ['og:title', 'og:description', 'og:url', 'og:image']) {
    if (!html.includes(`property="${prop}"`)) fail(`missing ${prop}`)
  }
  if (!html.includes('name="twitter:card"')) fail('missing twitter:card')
  if (!html.includes('<main')) fail('missing <main> landmark')
  if (!html.includes('class="skip-link"')) fail('missing skip link')

  const imgs = html.match(/<img\b[^>]*>/g) || []
  for (const img of imgs) {
    if (!/\salt="/.test(img)) fail(`<img> without alt: ${img.slice(0, 80)}`)
    if (!baseline && !/\swidth="\d+"/.test(img)) fail(`<img> without width: ${img.slice(0, 80)}`)
  }

  for (const [, json] of html.matchAll(
    /<script type="application\/ld\+json"[^>]*>([^<]*)<\/script>/g,
  )) {
    try {
      JSON.parse(json)
    } catch {
      fail('invalid JSON-LD')
    }
  }
  if (name.startsWith('blog/') && !/page\/|tag\//.test(name) && name !== 'blog/index.html') {
    if (!html.includes('"BlogPosting"')) fail('post missing BlogPosting JSON-LD')
    if (!html.includes('"BreadcrumbList"')) fail('post missing BreadcrumbList JSON-LD')
  }
  if (
    name.startsWith('tools/') &&
    name !== 'tools/index.html' &&
    !html.includes('"BreadcrumbList"')
  ) {
    fail('tool missing BreadcrumbList JSON-LD')
  }
  if (name === 'index.html' && !(html.includes('"WebSite"') && html.includes('"Organization"'))) {
    fail('home missing WebSite/Organization JSON-LD')
  }
}

console.log(`Checked ${pages.length} HTML pages.`)
if (problems.length) {
  console.error(`\n${problems.length} problem(s):\n- ${problems.join('\n- ')}`)
  process.exit(1)
}
console.log('All pages passed.')
