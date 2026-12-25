import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const origin = String(process.env.SITE_URL || process.env.VITE_SITE_URL || 'http://localhost').replace(/\/+$/, '')
const basePath = String(process.env.BASE_PATH || '/').replace(/\/+$/, '')

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function abs(urlPath) {
  const prefix = `${origin}${basePath}`
  if (!urlPath || urlPath === '/') return `${prefix}/`
  const normalized = urlPath.startsWith('/') ? urlPath : `/${urlPath}`
  if (/\.[a-z0-9]+$/i.test(normalized)) return `${prefix}${normalized}`
  return `${prefix}${normalized.replace(/\/+$/, '')}/`
}

function upsert(html, pattern, replacement) {
  if (pattern.test(html)) return html.replace(pattern, replacement)
  return html.replace('</head>', `    ${replacement}\n  </head>`)
}

function applySeo(html, page, jsonLd) {
  const url = abs(page.path)
  const image = abs('/og-image.png')
  const robots = page.index ? 'index, follow' : 'noindex, follow'
  let next = html
    .replace(/<title>.*?<\/title>/s, `<title>${escapeHtml(page.title)}</title>`)
    .replace(/<html lang=".*?">/, '<html lang="en">')

  next = upsert(next, /<meta name="description" content=".*?"\s*\/>/, `<meta name="description" content="${escapeHtml(page.description)}" />`)
  next = upsert(next, /<meta name="robots" content=".*?"\s*\/>/, `<meta name="robots" content="${robots}" />`)
  if (page.index === false) {
    next = next.replace(/<link rel="canonical" href=".*?"\s*\/>/, '')
  } else {
    next = upsert(next, /<link rel="canonical" href=".*?"\s*\/>/, `<link rel="canonical" href="${escapeHtml(url)}" />`)
  }
  next = upsert(next, /<meta property="og:title" content=".*?"\s*\/>/, `<meta property="og:title" content="${escapeHtml(page.title)}" />`)
  next = upsert(
    next,
    /<meta property="og:description" content=".*?"\s*\/>/,
    `<meta property="og:description" content="${escapeHtml(page.description)}" />`,
  )
  next = upsert(
    next,
    /<meta property="og:type" content=".*?"\s*\/>/,
    `<meta property="og:type" content="${page.type === 'article' ? 'article' : 'website'}" />`,
  )
  next = upsert(next, /<meta property="og:url" content=".*?"\s*\/>/, `<meta property="og:url" content="${escapeHtml(url)}" />`)
  next = upsert(next, /<meta property="og:image" content=".*?"\s*\/>/, `<meta property="og:image" content="${escapeHtml(image)}" />`)
  next = upsert(next, /<meta name="twitter:card" content=".*?"\s*\/>/, `<meta name="twitter:card" content="summary_large_image" />`)
  next = upsert(next, /<meta name="twitter:title" content=".*?"\s*\/>/, `<meta name="twitter:title" content="${escapeHtml(page.title)}" />`)
  next = upsert(
    next,
    /<meta name="twitter:description" content=".*?"\s*\/>/,
    `<meta name="twitter:description" content="${escapeHtml(page.description)}" />`,
  )
  next = upsert(next, /<meta name="twitter:image" content=".*?"\s*\/>/, `<meta name="twitter:image" content="${escapeHtml(image)}" />`)

  next = next.replace(/<script[^>]*type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/g, '')
  next = next.replace(
    '</head>',
    `    <script id="seo-jsonld" type="application/ld+json">${JSON.stringify(jsonLd)}</script>\n  </head>`,
  )

  return next
}

function injectApp(html, appHtml) {
  if (html.includes('<div id="root"></div>')) {
    return html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
  }
  return html.replace(/<div id="root">[\s\S]*?<\/div>/, `<div id="root">${appHtml}</div>`)
}

async function writePage(filePath, html) {
  await mkdir(path.dirname(filePath), { recursive: true })
  await writeFile(filePath, html)
}

const vite = await createServer({
  root,
  logLevel: 'error',
  appType: 'custom',
  server: { middlewareMode: true, hmr: false },
})

try {
  const { render } = await vite.ssrLoadModule('/src/entry-server.jsx')
  const { getAllSeoRoutes, getPageSeo, buildJsonLd } = await vite.ssrLoadModule('/src/data/seo.js')
  const template = await readFile(path.join(dist, 'index.html'), 'utf8')
  const pages = getAllSeoRoutes()

  for (const route of pages) {
    const page = getPageSeo(route.path)
    const appHtml = render(route.path)
    const html = injectApp(applySeo(template, page, buildJsonLd(page, origin)), appHtml)
    if (route.path === '/') {
      await writePage(path.join(dist, 'index.html'), html)
    } else {
      await writePage(path.join(dist, route.path.slice(1), 'index.html'), html)
    }
  }

  const notFound = getPageSeo('/page-not-found')
  const notFoundHtml = injectApp(applySeo(template, notFound, buildJsonLd(notFound, origin)), render('/page-not-found'))
  await writePage(path.join(dist, '404.html'), notFoundHtml)

  const sitemapUrls = pages
    .map((page) => `  <url><loc>${escapeHtml(abs(page.path))}</loc></url>`)
    .join('\n')
  await writeFile(
    path.join(dist, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls}\n</urlset>\n`,
  )
  await writeFile(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${abs('/sitemap.xml')}\n`)

  if (!process.env.SITE_URL && !process.env.VITE_SITE_URL) {
    console.warn('SITE_URL is not set. Prerendered absolute URLs use http://localhost.')
  }
  console.log(`Prerendered ${pages.length} SEO pages and 404.html`)
} finally {
  await vite.close()
}
