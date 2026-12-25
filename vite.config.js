import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const CONTACT_EMAIL = 'sharma.parag6162@gmail.com'

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = []
    req.on('data', (chunk) => chunks.push(chunk))
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')))
    req.on('error', reject)
  })
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

async function sendViaFormSubmit({ name, email, message, pageUrl }) {
  const origin = pageUrl || 'http://localhost:5173/'
  const response = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      Origin: origin.replace(/\/$/, ''),
      Referer: origin,
    },
    body: JSON.stringify({
      name,
      email,
      message,
      _subject: `Portfolio enquiry from ${name}`,
      _replyto: email,
      _template: 'table',
      _captcha: 'false',
      _url: origin,
    }),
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
        ? 'Form delivery needs a one-time activation. Please open the Activate Form email sent to sharma.parag6162@gmail.com, then submit again.'
        : result.message || 'Could not send the message. Please try email or WhatsApp.',
  }
}

function contactApiPlugin() {
  return {
    name: 'contact-api',
    configureServer(server) {
      attachContactRoute(server)
    },
    configurePreviewServer(server) {
      attachContactRoute(server)
    },
  }
}

function attachContactRoute(server) {
  server.middlewares.use('/api/contact', async (req, res) => {
    res.setHeader('Content-Type', 'application/json; charset=utf-8')

    if (req.method === 'OPTIONS') {
      res.statusCode = 204
      res.end()
      return
    }

    if (req.method !== 'POST') {
      res.statusCode = 405
      res.end(JSON.stringify({ ok: false, message: 'Method not allowed' }))
      return
    }

    try {
      const data = JSON.parse((await readBody(req)) || '{}')
      const name = String(data.name || '').trim()
      const email = String(data.email || '').trim()
      const message = String(data.message || '').trim()
      const honey = String(data.website || '').trim()

      if (honey) {
        res.end(JSON.stringify({ ok: true, message: 'Thanks. Your message has been sent.' }))
        return
      }

      if (!name || !email || !message || !isValidEmail(email)) {
        res.statusCode = 400
        res.end(JSON.stringify({ ok: false, message: 'Please fill in a valid name, email, and message.' }))
        return
      }

      const pageUrl = String(req.headers.origin || req.headers.referer || 'http://localhost:5173/')
      const result = await sendViaFormSubmit({ name, email, message, pageUrl })
      res.statusCode = result.ok ? 200 : 502
      res.end(JSON.stringify(result))
    } catch {
      res.statusCode = 500
      res.end(JSON.stringify({ ok: false, message: 'Could not send the message. Please try again.' }))
    }
  })
}

export default defineConfig({
  plugins: [react(), contactApiPlugin()],
  server: {
    port: 5173,
  },
})
