const CONTACT_EMAIL = 'sharma.parag6162@gmail.com'
const MIN_FILL_MS = 2500
const MAX_TOKEN_AGE_SEC = 7200
const MAX_BODY_BYTES = 12288
const RATE_LIMIT_MAX = 5
const RATE_LIMIT_WINDOW_SEC = 15 * 60
const DUPLICATE_WINDOW_SEC = 2 * 60
const HONEYPOT_FIELDS = ['ps_hp_url', 'ps_hp_fax', 'website']
const SUCCESS_MESSAGE = 'Thanks. Your message has been sent.'

const memoryNonces = new Map()
const memoryFingerprints = new Map()
const memoryHits = new Map()

function json(status, payload) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'no-store',
      'Referrer-Policy': 'same-origin',
    },
  })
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

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

function isValidPhone(phone) {
  return /^[0-9+\-\s()]{7,20}$/.test(phone)
}

function looksLikeSpam(name, message) {
  if (/https?:\/\/|www\./i.test(name)) return true
  return (message.match(/https?:\/\/|www\./gi) || []).length > 4
}

function honeypotTripped(data) {
  return HONEYPOT_FIELDS.some((field) => String(data[field] || '').trim() !== '')
}

function requestHost(request) {
  return new URL(request.url).host.toLowerCase()
}

function urlHost(value) {
  try {
    return new URL(value).host.toLowerCase()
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

function sameHostRequest(request) {
  const host = requestHost(request)
  const origin = String(request.headers.get('origin') || '')
  if (origin && hostsMatch(urlHost(origin), host)) return true
  const fetchSite = String(request.headers.get('sec-fetch-site') || '').toLowerCase()
  if (fetchSite === 'same-origin' || fetchSite === 'same-site') return true
  const referer = String(request.headers.get('referer') || '')
  return Boolean(referer && hostsMatch(urlHost(referer), host))
}

function siteOrigin(request) {
  const origin = String(request.headers.get('origin') || '')
  if (origin && hostsMatch(urlHost(origin), requestHost(request))) return origin.replace(/\/+$/, '')
  return new URL(request.url).origin
}

function contactSecret(env, request) {
  const configured = String(env.CONTACT_SECRET || '').trim()
  if (configured) return configured
  return `parag-contact|${requestHost(request)}`
}

function toHex(buffer) {
  return [...new Uint8Array(buffer)].map((byte) => byte.toString(16).padStart(2, '0')).join('')
}

async function hmacHex(secret, message) {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  )
  const signature = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(message))
  return toHex(signature)
}

function timingSafeEqual(left, right) {
  const encoder = new TextEncoder()
  const a = encoder.encode(left)
  const b = encoder.encode(right)
  if (a.byteLength !== b.byteLength) return false
  return crypto.subtle.timingSafeEqual(a, b)
}

async function makeToken(secret, issuedAt, nonce) {
  return hmacHex(secret, `contact|${issuedAt}|${nonce}`)
}

async function validToken(secret, token, issuedAt, nonce) {
  if (!token || !issuedAt || !nonce) return false
  const age = Math.floor(Date.now() / 1000) - Number(issuedAt)
  if (age < 0 || age > MAX_TOKEN_AGE_SEC) return false
  const expected = await makeToken(secret, issuedAt, nonce)
  return timingSafeEqual(expected, String(token))
}

function pruneMemory(store, windowMs) {
  const now = Date.now()
  for (const [key, stamp] of store.entries()) {
    if (now - stamp > windowMs) store.delete(key)
  }
}

async function cacheHas(key) {
  const hit = await caches.default.match(`https://contact-form.internal/${key}`)
  return Boolean(hit)
}

async function cachePut(key, ttlSec) {
  await caches.default.put(
    `https://contact-form.internal/${key}`,
    new Response('1', { headers: { 'Cache-Control': `max-age=${ttlSec}` } }),
  )
}

async function consumeNonce(nonce) {
  pruneMemory(memoryNonces, MAX_TOKEN_AGE_SEC * 1000)
  if (memoryNonces.has(nonce) || (await cacheHas(`nonce/${nonce}`))) return false
  memoryNonces.set(nonce, Date.now())
  await cachePut(`nonce/${nonce}`, MAX_TOKEN_AGE_SEC)
  return true
}

async function releaseNonce(nonce) {
  memoryNonces.delete(nonce)
  await caches.default.delete(`https://contact-form.internal/nonce/${nonce}`)
}

async function isDuplicate(fingerprint) {
  pruneMemory(memoryFingerprints, DUPLICATE_WINDOW_SEC * 1000)
  return memoryFingerprints.has(fingerprint) || (await cacheHas(`fp/${fingerprint}`))
}

async function rememberFingerprint(fingerprint) {
  memoryFingerprints.set(fingerprint, Date.now())
  await cachePut(`fp/${fingerprint}`, DUPLICATE_WINDOW_SEC)
}

function rateLimitOk(ip) {
  const now = Date.now()
  const hits = (memoryHits.get(ip) || []).filter((stamp) => now - stamp < RATE_LIMIT_WINDOW_SEC * 1000)
  if (hits.length >= RATE_LIMIT_MAX) {
    memoryHits.set(ip, hits)
    return false
  }
  hits.push(now)
  memoryHits.set(ip, hits)
  return true
}

async function readJsonBody(request) {
  const raw = await request.text()
  if (raw.length > MAX_BODY_BYTES) {
    const error = new Error('too_large')
    throw error
  }
  return JSON.parse(raw || '{}')
}

async function sendViaFormSubmit(lead, origin) {
  const receivedAt = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
  const body = new URLSearchParams({
    name: lead.name,
    email: lead.email,
    phone: lead.phone,
    company: lead.company,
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
      Referer: `${origin}/contact/`,
    },
    body,
  })

  const text = await response.text()
  let result = {}
  try {
    result = JSON.parse(text)
  } catch {
    result = {}
  }

  const ok = String(result.success) === 'true'
  const needsActivation = /activation/i.test(result.message || '')
  return {
    ok,
    needsActivation,
    message: ok
      ? SUCCESS_MESSAGE
      : needsActivation
        ? 'Form delivery needs a one-time activation. Please check the inbox and try again shortly.'
        : result.message || 'Could not send the message. Please try again.',
  }
}

async function handleContact(request, env) {
  if (request.method === 'OPTIONS') {
    return new Response(null, { status: sameHostRequest(request) ? 204 : 403 })
  }

  if (!sameHostRequest(request)) {
    return json(403, { ok: false, message: 'Request blocked.' })
  }

  const secret = contactSecret(env, request)

  if (request.method === 'GET') {
    const issuedAt = Math.floor(Date.now() / 1000)
    const nonce = toHex(crypto.getRandomValues(new Uint8Array(16)))
    return json(200, {
      ok: true,
      token: await makeToken(secret, issuedAt, nonce),
      issuedAt,
      nonce,
      minFillMs: MIN_FILL_MS,
    })
  }

  if (request.method !== 'POST') {
    return json(405, { ok: false, message: 'Method not allowed' })
  }

  try {
    const data = await readJsonBody(request)
    const name = cleanText(data.name, 100)
    const email = cleanText(data.email, 150)
    const phone = cleanText(data.phone, 20)
    const company = cleanText(data.company, 120)
    const message = cleanMessage(data.message, 2000)
    const token = String(data.token || '').trim()
    const issuedAt = Number(data.issuedAt || 0)
    const nonce = String(data.nonce || '').trim()
    const formStartedAt = Number(data.formStartedAt || 0)

    if (honeypotTripped(data)) {
      return json(200, { ok: true, message: SUCCESS_MESSAGE })
    }

    if (formStartedAt > 0 && Date.now() - formStartedAt < MIN_FILL_MS) {
      return json(200, { ok: true, message: SUCCESS_MESSAGE })
    }

    if (!(await validToken(secret, token, issuedAt, nonce))) {
      return json(400, { ok: false, message: 'Your session expired. Please refresh the page and try again.' })
    }

    if (
      !name ||
      !email ||
      !message ||
      !isValidEmail(email) ||
      /[\r\n]/.test(name + email) ||
      looksLikeSpam(name, message) ||
      looksLikeSpam(company, message)
    ) {
      return json(400, { ok: false, message: 'Please fill in a valid name, email, and message.' })
    }

    if (phone && !isValidPhone(phone)) {
      return json(400, { ok: false, message: 'Please enter a valid phone number, or leave it blank.' })
    }

    const fingerprint = await hmacHex(secret, `${name}|${email}|${phone}|${company}|${message}`)
    if (await isDuplicate(fingerprint)) {
      return json(200, { ok: true, message: SUCCESS_MESSAGE })
    }

    if (!(await consumeNonce(nonce))) {
      return json(200, { ok: true, message: SUCCESS_MESSAGE })
    }

    const ip = String(request.headers.get('cf-connecting-ip') || 'unknown')
    if (!rateLimitOk(ip)) {
      await releaseNonce(nonce)
      return json(429, { ok: false, message: 'Too many messages. Please wait a few minutes and try again.' })
    }

    const origin = siteOrigin(request)
    const result = await sendViaFormSubmit(
      { name, email, phone, company, message },
      origin,
    )

    if (!result.ok) {
      await releaseNonce(nonce)
      return json(result.needsActivation ? 503 : 502, {
        ok: false,
        fallback: true,
        message: result.message,
      })
    }

    await rememberFingerprint(fingerprint)
    return json(200, { ok: true, message: SUCCESS_MESSAGE })
  } catch (error) {
    if (error?.message === 'too_large') {
      return json(413, { ok: false, message: 'Message is too large.' })
    }
    return json(500, { ok: false, message: 'Could not send the message. Please try again.' })
  }
}

function isContactPath(pathname) {
  return pathname === '/api/contact' || pathname === '/api/contact/' || pathname === '/contact.php'
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    if (isContactPath(url.pathname)) {
      return handleContact(request, env)
    }
    return env.ASSETS.fetch(request)
  },
}
