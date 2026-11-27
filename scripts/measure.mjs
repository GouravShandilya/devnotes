// Runs Lighthouse (mobile, simulated Slow 4G + 4x CPU, the Lighthouse defaults) against the built site
// and stores median results in data/perf-results.json under the given label.
// Usage: node scripts/measure.mjs <baseline|optimised> [runs]
// Expects .output/public to contain the matching build.
import { execFileSync, spawn } from 'node:child_process'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'

const label = process.argv[2]
const runs = Number(process.argv[3] || 5)
if (!['baseline', 'optimised'].includes(label)) {
  console.error('Usage: node scripts/measure.mjs <baseline|optimised> [runs]')
  process.exit(1)
}

const PORT = 3100
const origin = `https://localhost:${PORT}`
const pages = [
  { name: 'Home', path: '/' },
  { name: 'Blog post', path: '/blog/core-web-vitals-checklist' },
  { name: 'Tool page', path: '/tools/lighthouse' },
]

const server = spawn('node', ['scripts/serve.mjs'], {
  env: { ...process.env, H2: '1', PORT: String(PORT) },
  stdio: 'ignore',
})
const stop = () => server.kill()
process.on('exit', stop)

async function waitForServer() {
  for (let i = 0; i < 50; i++) {
    try {
      process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0'
      const res = await fetch(`${origin}/`)
      if (res.ok) return
    } catch {
      /* not up yet */
    }
    await new Promise((r) => setTimeout(r, 200))
  }
  throw new Error('server did not start')
}

const median = (xs) => [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)]

function runOnce(url) {
  const out = execFileSync(
    'npx',
    [
      'lighthouse',
      url,
      '--quiet',
      '--output=json',
      '--output-path=stdout',
      '--only-categories=performance,accessibility,best-practices,seo',
      '--chrome-flags=--headless=new --no-sandbox --ignore-certificate-errors',
    ],
    {
      env: { ...process.env, CHROME_PATH: process.env.CHROME_PATH || '/usr/bin/google-chrome' },
      maxBuffer: 1 << 28,
    },
  )
  const r = JSON.parse(out.toString())
  const a = r.audits
  const bytes = (type) =>
    a['network-requests'].details.items
      .filter((i) => i.resourceType === type)
      .reduce((s, i) => s + i.transferSize, 0)
  return {
    performance: Math.round(r.categories.performance.score * 100),
    accessibility: Math.round(r.categories.accessibility.score * 100),
    bestPractices: Math.round(r.categories['best-practices'].score * 100),
    seo: Math.round(r.categories.seo.score * 100),
    fcp: a['first-contentful-paint'].numericValue,
    lcp: a['largest-contentful-paint'].numericValue,
    cls: a['cumulative-layout-shift'].numericValue,
    tbt: a['total-blocking-time'].numericValue,
    speedIndex: a['speed-index'].numericValue,
    totalBytes: a['total-byte-weight'].numericValue,
    scriptBytes: bytes('Script'),
    imageBytes: bytes('Image'),
    fontBytes: bytes('Font'),
    requests: a['network-requests'].details.items.length,
    version: r.lighthouseVersion,
    chrome: r.environment.hostUserAgent,
  }
}

await waitForServer()
const results = {}
let meta = {}
for (const page of pages) {
  const samples = []
  for (let i = 0; i < runs; i++) {
    samples.push(runOnce(`${origin}${page.path}`))
    console.log(
      `${label} ${page.name} run ${i + 1}/${runs}: perf ${samples.at(-1).performance}, LCP ${Math.round(samples.at(-1).lcp)}ms`,
    )
  }
  const keys = Object.keys(samples[0]).filter((k) => typeof samples[0][k] === 'number')
  results[page.path] = {
    name: page.name,
    ...Object.fromEntries(keys.map((k) => [k, median(samples.map((s) => s[k]))])),
  }
  meta = { lighthouse: samples[0].version, chrome: samples[0].chrome }
}
stop()

const file = 'data/perf-results.json'
const existing = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {}
const next = {
  ...existing,
  measuredAt: new Date().toISOString().slice(0, 10),
  environment: {
    ...meta,
    runs,
    aggregation: 'median',
    profile:
      'Lighthouse mobile defaults (simulated Slow 4G, 4x CPU slowdown, Moto G Power viewport)',
    serving: 'scripts/serve.mjs: local HTTP/2 static server, Brotli, production cache headers',
  },
  [label]: results,
}
writeFileSync(file, `${JSON.stringify(next, null, 2)}\n`)
console.log(`Saved ${label} results to ${file}`)
