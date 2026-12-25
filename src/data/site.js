export function stripTrailingSlash(value) {
  return String(value || '').replace(/\/+$/, '')
}

export function getConfiguredSiteUrl() {
  const fromVite = typeof import.meta !== 'undefined' ? import.meta.env?.VITE_SITE_URL : ''
  const fromNode =
    typeof process !== 'undefined' ? process.env.SITE_URL || process.env.VITE_SITE_URL || '' : ''
  return stripTrailingSlash(fromVite || fromNode)
}

export function getSiteOrigin(explicit) {
  if (explicit) return stripTrailingSlash(explicit)
  if (typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin
  }
  return getConfiguredSiteUrl() || 'http://localhost'
}

export function getBasePath() {
  const fromVite = typeof import.meta !== 'undefined' ? import.meta.env?.BASE_URL : ''
  const fromNode = typeof process !== 'undefined' ? process.env.BASE_PATH || '' : ''
  const raw = fromVite || fromNode || '/'
  if (!raw || raw === './') return '/'
  return raw.endsWith('/') ? raw : `${raw}/`
}

export function withBase(path) {
  const base = getBasePath()
  if (!path || path === '/') return base
  const clean = path.startsWith('/') ? path.slice(1) : path
  return `${base}${clean}`
}

function isFilePath(path) {
  return /\.[a-z0-9]+$/i.test(path)
}

export function pagePath(path) {
  if (!path || path === '/') return '/'
  const clean = `/${String(path).replace(/^\/+|\/+$/g, '')}`
  return `${clean}/`
}

export function absoluteUrl(path, origin) {
  const originOnly = getSiteOrigin(origin)
  const basePath = stripTrailingSlash(getBasePath())
  const prefix = `${originOnly}${basePath}`
  if (!path || path === '/') return `${prefix}/`
  const normalized = path.startsWith('/') ? path : `/${path}`
  if (isFilePath(normalized)) return `${prefix}${normalized}`
  return `${prefix}${pagePath(normalized)}`
}

export function routerBasename() {
  const base = stripTrailingSlash(getBasePath())
  return base || undefined
}
