// Lighthouse CI: serves the generated site over HTTP/2 and fails the build below these thresholds.
const origin = 'https://localhost:3200'

module.exports = {
  ci: {
    collect: {
      startServerCommand: 'H2=1 PORT=3200 node scripts/serve.mjs',
      startServerReadyPattern: 'Serving',
      url: [`${origin}/`, `${origin}/blog/core-web-vitals-checklist`, `${origin}/tools/lighthouse`],
      numberOfRuns: 3,
      settings: {
        onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
        chromeFlags: '--headless=new --no-sandbox --ignore-certificate-errors',
      },
    },
    assert: {
      aggregationMethod: 'median-run',
      assertions: {
        'categories:performance': ['error', { minScore: 0.95 }],
        'categories:accessibility': ['error', { minScore: 1 }],
        'categories:best-practices': ['error', { minScore: 1 }],
        'categories:seo': ['error', { minScore: 1 }],
        'largest-contentful-paint': ['error', { maxNumericValue: 1800 }],
        'cumulative-layout-shift': ['error', { maxNumericValue: 0.02 }],
        // INP needs real interaction; Total Blocking Time is the lab proxy.
        'total-blocking-time': ['error', { maxNumericValue: 200 }],
      },
    },
    upload: { target: 'filesystem', outputDir: '.lighthouseci' },
  },
}
