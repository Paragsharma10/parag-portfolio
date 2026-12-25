import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto'
import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const projectRoot = path.dirname(fileURLToPath(import.meta.url))

const CONTACT_EMAIL = 'sharma.parag6162@gmail.com'
const MIN_FILL_MS = 2500
const MAX_TOKEN_AGE_SEC = 7200
const MAX_BODY_BYTES = 12288
const LEAD_CSV_HEADERS = [
  'received_at',
  'name',
  'email',
  'phone',
  'company',
  'need',
  'timeline',
  'preferred_contact',
  'message',
  'email_status',
  'ip',
  'page',
]
const NEED_OPTIONS = [
  'Technical leadership',
  'PHP and Laravel',
  'React and full-stack',
  'API and system design',
  'AI product engineering',
  'Cloud and delivery',
  'Other',
]
const TIMELINE_OPTIONS = ['ASAP', 'Within 1 month', '1–3 months', 'Exploring']
const PREFERRED_CONTACT_OPTIONS = ['Email', 'Phone', 'WhatsApp']
const RATE_LIMIT_MAX = 5
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000
const DUPLICATE_WINDOW_MS = 2 * 60 * 1000
const HONEYPOT_FIELDS = ['ps_hp_url', 'ps_hp_fax', 'website']
const TOKEN_SECRET = randomBytes(32).toString('hex')
const rateHits = new Map()
const usedNonces = new Map()
const recentFingerprints = new Map()

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = []
    let size = 0
    req.on('data', (chunk) => {
      size += chunk.length
      if (size > MAX_BODY_BYTES) {
        reject(new Error('too_large'))
        req.destroy()
        return
      }
      chunks.push(chunk)
    })
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')))
    req.on('error', reject)
  })
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

function json(res, status, payload) {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('Cache-Control', 'no-store')
  res.end(JSON.stringify(payload))
}

function makeToken(issuedAt, nonce) {
  return createHmac('sha256', TOKEN_SECRET).update(`contact|${issuedAt}|${nonce}`).digest('hex')
}

function validToken(token, issuedAt, nonce) {
  if (!token || !issuedAt || !nonce) return false
  const age = Math.floor(Date.now() / 1000) - Number(issuedAt)
  if (age < 0 || age > MAX_TOKEN_AGE_SEC) return false
  const expected = Buffer.from(makeToken(issuedAt, nonce))
  const actual = Buffer.from(String(token))
  return expected.length === actual.length && timingSafeEqual(expected, actual)
}

function pruneTimedMap(store, windowMs) {
  const now = Date.now()
  for (const [key, stamp] of store.entries()) {
    if (now - stamp > windowMs) store.delete(key)
  }
}

function consumeNonce(nonce) {
  pruneTimedMap(usedNonces, MAX_TOKEN_AGE_SEC * 1000)
  if (usedNonces.has(nonce)) return false
  usedNonces.set(nonce, Date.now())
  return true
}

function releaseNonce(nonce) {
  usedNonces.delete(nonce)
}

function fingerprintFor({ name, email, phone, company, message }) {
  return createHmac('sha256', TOKEN_SECRET).update(`${name}|${email}|${phone}|${company}|${message}`).digest('hex')
}

function cleanChoice(value, allowed) {
  const next = cleanText(value, 80)
  return allowed.includes(next) ? next : ''
}

function isValidPhone(phone) {
  return /^[0-9+\-\s()]{7,20}$/.test(phone)
}

function csvSafe(value) {
  let next = String(value ?? '').replace(/\r\n?/g, '\n')
  if (/^[=+\-@]/.test(next)) next = `'${next}`
  if (/[",\n]/.test(next)) next = `"${next.replace(/"/g, '""')}"`
  return next
}

function storageDir() {
  const dir = path.join(projectRoot, 'storage')
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true })
  return dir
}

function leadCsvPath() {
  return path.join(storageDir(), 'leads.csv')
}

function appendLeadCsv(lead) {
  const file = leadCsvPath()
  const isNew = !existsSync(file) || readFileSync(file, 'utf8').trim() === ''
  const row = LEAD_CSV_HEADERS.map((header) => csvSafe(lead[header])).join(',')
  const prefix = isNew ? `\uFEFF${LEAD_CSV_HEADERS.join(',')}\n` : ''
  appendFileSync(file, `${prefix}${row}\n`, 'utf8')
  return true
}

function updateLastLeadEmailStatus(status) {
  const file = leadCsvPath()
  if (!existsSync(file)) return
  const raw = readFileSync(file, 'utf8').replace(/^\uFEFF/, '')
  const lines = raw.split(/\r?\n/).filter((line, index, all) => line !== '' || index < all.length - 1)
  if (lines.length < 2) return
  const last = lines[lines.length - 1]
  const cells = []
  let current = ''
  let quoted = false
  for (let i = 0; i < last.length; i += 1) {
    const char = last[i]
    if (quoted) {
      if (char === '"' && last[i + 1] === '"') {
        current += '"'
        i += 1
      } else if (char === '"') {
        quoted = false
      } else {
        current += char
      }
    } else if (char === '"') {
      quoted = true
    } else if (char === ',') {
      cells.push(current)
      current = ''
    } else {
      current += char
    }
  }
  cells.push(current)
  const statusIndex = LEAD_CSV_HEADERS.indexOf('email_status')
  if (statusIndex >= 0) cells[statusIndex] = status
  lines[lines.length - 1] = cells.map((cell) => csvSafe(cell)).join(',')
  writeFileSync(file, `\uFEFF${lines.join('\n')}\n`, 'utf8')
}

function isDuplicate(fingerprint) {
  pruneTimedMap(recentFingerprints, DUPLICATE_WINDOW_MS)
  return recentFingerprints.has(fingerprint)
}

function rememberFingerprint(fingerprint) {
  recentFingerprints.set(fingerprint, Date.now())
}

function formSubmitOrigin(pageUrl) {
  try {
    return new URL(pageUrl).origin
  } catch {
    return 'http://localhost:5173'
  }
}

function honeypotTripped(data) {
  return HONEYPOT_FIELDS.some((field) => String(data[field] || '').trim() !== '')
}

function looksLikeSpam(name, message) {
  if (/https?:\/\/|www\./i.test(name)) return true
  return (message.match(/https?:\/\/|www\./gi) || []).length > 4
}

function clientIp(req) {
  return String(req.socket?.remoteAddress || 'unknown')
}

function rateLimitOk(ip) {
  const now = Date.now()
  const hits = (rateHits.get(ip) || []).filter((stamp) => now - stamp < RATE_LIMIT_WINDOW_MS)
  if (hits.length >= RATE_LIMIT_MAX) {
    rateHits.set(ip, hits)
    return false
  }
  hits.push(now)
  rateHits.set(ip, hits)
  return true
}

function requestHost(req) {
  return String(req.headers.host || '').toLowerCase()
}

function urlHost(value) {
  try {
    const url = new URL(value)
    return url.host.toLowerCase()
  } catch {
    return ''
  }
}

function hostsMatch(left, right) {
  if (!left || !right) return false
  if (left === right) return true
  const strip = (host) => host.split(':')[0]
  const local = new Set(['localhost', '127.0.0.1', '::1'])
  return local.has(strip(left)) && local.has(strip(right))
}

function sameHostRequest(req) {
  const host = requestHost(req)
  const origin = String(req.headers.origin || '')
  if (origin && hostsMatch(urlHost(origin), host)) return true
  const fetchSite = String(req.headers['sec-fetch-site'] || '').toLowerCase()
  if (fetchSite === 'same-origin' || fetchSite === 'same-site') return true
  const referer = String(req.headers.referer || '')
  return Boolean(referer && hostsMatch(urlHost(referer), host))
}

function cleanText(value, max) {
  return String(value || '')
    .replace(/\0/g, '')
    .replace(/<[^>]*>/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max)
}

function cleanMessage(value, max) {
  return String(value || '')
    .replace(/\0/g, '')
    .replace(/<[^>]*>/g, '')
    .replace(/\r\n?/g, '\n')
    .trim()
    .slice(0, max)
}

async function sendViaFormSubmit(lead, pageUrl) {
  const origin = formSubmitOrigin(pageUrl || 'http://localhost:5173/')
  const receivedAt = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
  const body = new URLSearchParams({
    name: lead.name,
    email: lead.email,
    phone: lead.phone,
    company: lead.company,
    need: lead.need,
    timeline: lead.timeline,
    preferred_contact: lead.preferred_contact,
    message: lead.message,
    Received: `${receivedAt} IST`,
    Page: origin,
    _subject: `Portfolio inquiry from ${lead.name}`,
    _replyto: lead.email,
    _template: 'box',
    _captcha: 'false',
    _url: origin,
  })
  const response = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      Origin: origin,
      Referer: `${origin}/contact`,
    },
    body,
  })

  const result = await response.json().catch(() => ({}))
  const ok = String(result.success) === 'true'
  const needsActivation = /activation/i.test(result.message || '')

  return {
    ok,
    needsActivation,
    message: ok
      ? 'Thanks. Your message has been sent.'
      : needsActivation
        ? 'Form delivery needs a one-time activation. Please try again shortly.'
        : result.message || 'Could not send the message. Please try again.',
  }
}

function denyStorageRequests(server) {
  server.middlewares.use((req, res, next) => {
    const urlPath = decodeURIComponent((req.url || '/').split('?')[0])
    if (urlPath === '/storage' || urlPath.startsWith('/storage/')) {
      res.statusCode = 403
      res.setHeader('Content-Type', 'text/plain; charset=utf-8')
      res.end('Forbidden')
      return
    }
    next()
  })
}

function contactApiPlugin() {
  return {
    name: 'contact-api',
    configureServer(server) {
      denyStorageRequests(server)
      attachContactRoute(server)
    },
    configurePreviewServer(server) {
      denyStorageRequests(server)
      attachContactRoute(server)
    },
  }
}

function attachContactRoute(server) {
  server.middlewares.use('/api/contact', async (req, res) => {
    res.setHeader('Content-Type', 'application/json; charset=utf-8')
    res.setHeader('X-Content-Type-Options', 'nosniff')
    res.setHeader('Cache-Control', 'no-store')
    res.setHeader('Referrer-Policy', 'same-origin')

    if (req.method === 'OPTIONS') {
      res.statusCode = sameHostRequest(req) ? 204 : 403
      res.end()
      return
    }

    if (!sameHostRequest(req)) {
      json(res, 403, { ok: false, message: 'Request blocked.' })
      return
    }

    if (req.method === 'GET') {
      const issuedAt = Math.floor(Date.now() / 1000)
      const nonce = randomBytes(16).toString('hex')
      json(res, 200, {
        ok: true,
        token: makeToken(issuedAt, nonce),
        issuedAt,
        nonce,
        minFillMs: MIN_FILL_MS,
      })
      return
    }

    if (req.method !== 'POST') {
      json(res, 405, { ok: false, message: 'Method not allowed' })
      return
    }

    try {
      const data = JSON.parse((await readBody(req)) || '{}')
      const name = cleanText(data.name, 100)
      const email = cleanText(data.email, 150)
      const phone = cleanText(data.phone, 20)
      const company = cleanText(data.company, 120)
      const need = cleanChoice(data.need, NEED_OPTIONS)
      const timeline = cleanChoice(data.timeline, TIMELINE_OPTIONS)
      const preferredContact = cleanChoice(data.preferredContact, PREFERRED_CONTACT_OPTIONS)
      const message = cleanMessage(data.message, 2000)
      const token = String(data.token || '').trim()
      const issuedAt = Number(data.issuedAt || 0)
      const nonce = String(data.nonce || '').trim()
      const formStartedAt = Number(data.formStartedAt || 0)

      if (honeypotTripped(data)) {
        json(res, 200, { ok: true, message: 'Thanks. Your message has been sent.' })
        return
      }

      if (formStartedAt > 0 && Date.now() - formStartedAt < MIN_FILL_MS) {
        json(res, 200, { ok: true, message: 'Thanks. Your message has been sent.' })
        return
      }

      if (!validToken(token, issuedAt, nonce)) {
        json(res, 400, { ok: false, message: 'Your session expired. Please refresh the page and try again.' })
        return
      }

      if (!name || !email || !message || !isValidEmail(email) || /[\r\n]/.test(name + email) || looksLikeSpam(name, message) || looksLikeSpam(company, message)) {
        json(res, 400, { ok: false, message: 'Please fill in a valid name, email, and message.' })
        return
      }

      if (phone && !isValidPhone(phone)) {
        json(res, 400, { ok: false, message: 'Please enter a valid phone number, or leave it blank.' })
        return
      }

      const fingerprint = fingerprintFor({ name, email, phone, company, message })
      if (isDuplicate(fingerprint)) {
        json(res, 200, { ok: true, message: 'Thanks. Your message has been sent.' })
        return
      }

      if (!consumeNonce(nonce)) {
        json(res, 200, { ok: true, message: 'Thanks. Your message has been sent.' })
        return
      }

      if (!rateLimitOk(clientIp(req))) {
        releaseNonce(nonce)
        json(res, 429, { ok: false, message: 'Too many messages. Please wait a few minutes and try again.' })
        return
      }

      const pageUrl = String(req.headers.origin || req.headers.referer || 'http://localhost:5173/')
      const lead = {
        received_at: new Date().toISOString(),
        name,
        email,
        phone,
        company,
        need,
        timeline,
        preferred_contact: preferredContact,
        message,
        email_status: 'pending',
        ip: clientIp(req),
        page: formSubmitOrigin(pageUrl),
      }

      try {
        appendLeadCsv(lead)
      } catch {
        releaseNonce(nonce)
        json(res, 500, { ok: false, message: 'Could not save the inquiry. Please try again.' })
        return
      }

      const result = await sendViaFormSubmit(lead, pageUrl)
      updateLastLeadEmailStatus(result.ok ? 'sent' : result.needsActivation ? 'needs_activation' : 'failed')
      rememberFingerprint(fingerprint)
      json(res, 200, { ok: true, message: 'Thanks. Your message has been sent.' })
    } catch (error) {
      if (error?.message === 'too_large') {
        json(res, 413, { ok: false, message: 'Message is too large.' })
        return
      }
      json(res, 500, { ok: false, message: 'Could not send the message. Please try again.' })
    }
  })
}

function previewStaticPlugin() {
  return {
    name: 'preview-static-routes',
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
          if (req.method !== 'GET' && req.method !== 'HEAD') {
            next()
            return
          }

          const urlPath = decodeURIComponent((req.url || '/').split('?')[0])
          if (urlPath.startsWith('/api/') || urlPath.includes('.')) {
            next()
            return
          }

          const distDir = path.join(projectRoot, 'dist')
          const clean = urlPath.replace(/\/+$/, '') || '/'
          const candidates =
            clean === '/'
              ? [path.join(distDir, 'index.html')]
              : [path.join(distDir, clean, 'index.html'), path.join(distDir, `${clean}.html`)]

          const match = candidates.find((file) => existsSync(file))
          if (match) {
            res.statusCode = 200
            res.setHeader('Content-Type', 'text/html; charset=utf-8')
            res.end(readFileSync(match))
            return
          }

          const notFound = path.join(distDir, '404.html')
          if (existsSync(notFound)) {
            res.statusCode = 404
            res.setHeader('Content-Type', 'text/html; charset=utf-8')
            res.end(readFileSync(notFound))
            return
          }

          next()
        })
    },
  }
}

const basePath = process.env.BASE_PATH || '/'

export default defineConfig({
  base: basePath.endsWith('/') ? basePath : `${basePath}/`,
  plugins: [react(), contactApiPlugin(), previewStaticPlugin()],
  server: {
    port: 5173,
  },
  preview: {
    port: 4173,
  },
})
