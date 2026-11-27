// Minimal static file server for .output/public that mirrors production behaviour:
// pre-compressed Brotli/gzip files, clean URLs and the Cache-Control rules from nuxt.config.ts.
// Used locally and in CI so Lighthouse measures what a CDN would serve.
import { execFileSync } from 'node:child_process'
import { createServer } from 'node:http'
import { createSecureServer } from 'node:http2'
import { tmpdir } from 'node:os'
import { createReadStream, existsSync, mkdtempSync, readFileSync, statSync } from 'node:fs'
import { extname, join, normalize } from 'node:path'

const root = join(process.cwd(), process.env.SERVE_DIR || '.output/public')
const port = Number(process.env.PORT || 3000)

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.avif': 'image/avif',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
}

const IMMUTABLE = 'public, max-age=31536000, immutable'
function cacheControl(url) {
  if (/^\/(_nuxt|_ipx|fonts|images|og)\//.test(url)) return IMMUTABLE
  if (url === '/icon.svg') return 'public, max-age=86400'
  return 'public, max-age=0, must-revalidate'
}

function resolveFile(urlPath) {
  const clean = normalize(decodeURIComponent(urlPath)).replace(/^(\.\.[/\\])+/, '')
  const candidates = [clean, join(clean, 'index.html'), `${clean}.html`]
  for (const c of candidates) {
    const file = join(root, c)
    if (file.startsWith(root) && existsSync(file) && statSync(file).isFile()) return file
  }
  return null
}

function handler(req, res) {
  const url = new URL(req.url || '/', 'http://localhost')
  // _ipx URLs contain & and are stored as directory names, so they resolve like any other path.
  let file = resolveFile(url.pathname)
  let status = 200
  if (!file) {
    file = join(root, '404.html')
    status = 404
  }
  const type = types[extname(file)] || 'application/octet-stream'
  const accept = String(req.headers['accept-encoding'] || '')
  const headers = {
    'content-type': type,
    'cache-control': cacheControl(url.pathname),
    vary: 'Accept-Encoding',
  }
  let send = file
  if (/br/.test(accept) && existsSync(`${file}.br`)) {
    send = `${file}.br`
    headers['content-encoding'] = 'br'
  } else if (/gzip/.test(accept) && existsSync(`${file}.gz`)) {
    send = `${file}.gz`
    headers['content-encoding'] = 'gzip'
  }
  res.writeHead(status, headers)
  createReadStream(send).pipe(res)
}

// H2=1 serves over HTTP/2 with a throwaway self-signed certificate, like any CDN would.
// HTTP/1.1 caps browsers at 6 connections per origin, which skews lab results for pages with many small chunks.
if (process.env.H2 === '1') {
  const dir = mkdtempSync(join(tmpdir(), 'devnotes-cert-'))
  const key = join(dir, 'key.pem')
  const cert = join(dir, 'cert.pem')
  execFileSync(
    'openssl',
    [
      'req',
      '-x509',
      '-newkey',
      'rsa:2048',
      '-nodes',
      '-keyout',
      key,
      '-out',
      cert,
      '-days',
      '1',
      '-subj',
      '/CN=localhost',
    ],
    { stdio: 'ignore' },
  )
  createSecureServer(
    { key: readFileSync(key), cert: readFileSync(cert), allowHTTP1: true },
    handler,
  ).listen(port, () => console.log(`Serving ${root} on https://localhost:${port} (HTTP/2)`))
} else {
  createServer(handler).listen(port, () =>
    console.log(`Serving ${root} on http://localhost:${port}`),
  )
}
