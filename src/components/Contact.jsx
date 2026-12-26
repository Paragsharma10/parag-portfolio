import { useEffect, useRef, useState } from 'react'
import { CONTACT } from '../data/portfolio'
import { withBase } from '../data/site'

const initialForm = {
  name: '',
  email: '',
  phone: '',
  company: '',
  message: '',
}
const CONTACT_ENDPOINTS = [withBase('/api/contact'), withBase('/contact.php')]
const SUCCESS_MESSAGE = 'Thanks. Your message has been sent.'

async function readJson(response) {
  const text = await response.text()
  try {
    return JSON.parse(text)
  } catch {
    const error = new Error('Unexpected response')
    error.fallback = response.status === 404 || response.status === 405 || !text.trim().startsWith('{')
    throw error
  }
}

async function fetchChallenge() {
  for (const endpoint of CONTACT_ENDPOINTS) {
    try {
      const response = await fetch(endpoint, {
        method: 'GET',
        headers: { Accept: 'application/json' },
        cache: 'no-store',
      })
      const data = await readJson(response)
      if (response.ok && data?.token && data?.issuedAt && data?.nonce) {
        return {
          token: String(data.token),
          issuedAt: Number(data.issuedAt),
          nonce: String(data.nonce),
        }
      }
    } catch {
      // Try the next same-origin endpoint.
    }
  }
  return null
}

async function postMessage(endpoint, payload) {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  })

  const data = await readJson(response)
  if (response.ok && data.ok) return data
  const error = new Error(data?.message || 'Could not send the message. Please try again.')
  error.status = response.status
  error.deliveryFailed = Boolean(data?.fallback) || response.status >= 500
  throw error
}

function canFallback(error) {
  return Boolean(
    error?.fallback ||
      error?.deliveryFailed ||
      error?.message === 'Failed to fetch' ||
      error?.message === 'Unexpected response' ||
      /rate limit/i.test(error?.message || ''),
  )
}

async function sendViaFormSubmit(payload) {
  const response = await fetch(`https://formsubmit.co/ajax/${CONTACT.email}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      name: payload.name,
      email: payload.email,
      phone: payload.phone,
      company: payload.company,
      message: payload.message,
      _subject: `Portfolio inquiry from ${payload.name}`,
      _replyto: payload.email,
      _template: 'box',
      _captcha: 'false',
    }),
  })

  const data = await readJson(response)
  if (String(data.success) === 'true') {
    return { ok: true, message: SUCCESS_MESSAGE }
  }
  if (/activation/i.test(data.message || '')) {
    throw new Error('Form delivery needs a one-time activation. Please check the inbox and try again shortly.')
  }
  if (/rate limit/i.test(data.message || '') || response.status === 429) {
    throw new Error('The form is busy right now. Please wait a minute and try again.')
  }
  throw new Error(data?.message || 'Could not send the message. Please try again.')
}

async function sendMessage(payload) {
  try {
    return await postMessage(CONTACT_ENDPOINTS[0], payload)
  } catch (error) {
    if (!canFallback(error)) throw error
  }

  try {
    return await postMessage(CONTACT_ENDPOINTS[1], payload)
  } catch (error) {
    if (!canFallback(error)) throw error
  }

  return sendViaFormSubmit(payload)
}

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState({ type: '', text: '' })
  const [sending, setSending] = useState(false)
  const [challenge, setChallenge] = useState(null)
  const formStartedAt = useRef(0)
  const sendingLock = useRef(false)
  const honeypotUrl = useRef(null)
  const honeypotFax = useRef(null)

  const resetForm = () => {
    setForm(initialForm)
    if (honeypotUrl.current) honeypotUrl.current.value = ''
    if (honeypotFax.current) honeypotFax.current.value = ''
    formStartedAt.current = Date.now()
  }

  useEffect(() => {
    formStartedAt.current = Date.now()
    let cancelled = false

    fetchChallenge().then((next) => {
      if (!cancelled && next) setChallenge(next)
    })

    return () => {
      cancelled = true
    }
  }, [])

  const onChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    if (sendingLock.current) return

    const name = form.name.trim()
    const email = form.email.trim()
    const phone = form.phone.trim()
    const company = form.company.trim()
    const message = form.message.trim()
    const trapUrl = honeypotUrl.current?.value?.trim() || ''
    const trapFax = honeypotFax.current?.value?.trim() || ''

    if (trapUrl || trapFax) {
      setStatus({ type: 'ok', text: SUCCESS_MESSAGE })
      resetForm()
      return
    }

    if (!name || !email || !message) {
      setStatus({ type: 'err', text: 'Please fill in your name, email, and message.' })
      return
    }

    sendingLock.current = true
    setSending(true)
    setStatus({ type: '', text: '' })

    try {
      const nextChallenge = challenge || (await fetchChallenge())
      if (nextChallenge && !challenge) setChallenge(nextChallenge)

      const result = nextChallenge
        ? await sendMessage({
            name,
            email,
            phone,
            company,
            message,
            ps_hp_url: trapUrl,
            ps_hp_fax: trapFax,
            token: nextChallenge.token,
            issuedAt: nextChallenge.issuedAt,
            nonce: nextChallenge.nonce,
            formStartedAt: formStartedAt.current,
          })
        : await sendViaFormSubmit({ name, email, phone, company, message })
      setStatus({ type: 'ok', text: result.message || SUCCESS_MESSAGE })
      resetForm()
      const refreshed = await fetchChallenge()
      if (refreshed) setChallenge(refreshed)
    } catch (error) {
      setStatus({
        type: 'err',
        text: error.message || 'Could not send the message. Please try again.',
      })
      const refreshed = await fetchChallenge()
      if (refreshed) setChallenge(refreshed)
    } finally {
      sendingLock.current = false
      setSending(false)
    }
  }

  return (
    <section id="contact">
      <div className="wrap">
        <div className="glass contact reveal">
          <div className="sec-title">Contact</div>
          <h2 style={{ marginBottom: 14 }}>Let&apos;s talk about the product</h2>
          <p>
            Share the platform, the constraint, and the outcome you need. I work on architecture, delivery speed, and
            AI-enabled product features that have to hold up in production.
          </p>
          <form className="cform" onSubmit={onSubmit} autoComplete="on">
            <div className="frow">
              <label className="fld">
                <span>Your name</span>
                <input
                  name="name"
                  type="text"
                  required
                  maxLength={100}
                  autoComplete="name"
                  placeholder="Jane Doe"
                  value={form.name}
                  onChange={onChange}
                />
              </label>
              <label className="fld">
                <span>Your email</span>
                <input
                  name="email"
                  type="email"
                  required
                  maxLength={150}
                  autoComplete="email"
                  placeholder="jane@company.com"
                  value={form.email}
                  onChange={onChange}
                />
              </label>
            </div>
            <div className="frow">
              <label className="fld">
                <span>Phone</span>
                <input
                  name="phone"
                  type="tel"
                  maxLength={20}
                  autoComplete="tel"
                  placeholder="+91 98765 43210"
                  value={form.phone}
                  onChange={onChange}
                />
              </label>
              <label className="fld">
                <span>Company</span>
                <input
                  name="company"
                  type="text"
                  maxLength={120}
                  autoComplete="organization"
                  placeholder="Company or product name"
                  value={form.company}
                  onChange={onChange}
                />
              </label>
            </div>
            <label className="fld">
              <span>Message</span>
              <textarea
                name="message"
                rows={5}
                required
                maxLength={2000}
                placeholder="Tell me about the product or challenge"
                value={form.message}
                onChange={onChange}
              />
            </label>
            <div className="hp" aria-hidden="true" inert={true}>
              <label>
                Company website
                <input
                  ref={honeypotUrl}
                  name="ps_hp_url"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  defaultValue=""
                />
              </label>
              <label>
                Fax number
                <input
                  ref={honeypotFax}
                  name="ps_hp_fax"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  defaultValue=""
                />
              </label>
            </div>
            <div className="fact">
              <button className="btn btn-primary" type="submit" disabled={sending}>
                {sending ? 'Sending…' : 'Send message →'}
              </button>
              <a className="btn btn-ghost" href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">
                Connect on LinkedIn
              </a>
            </div>
            <p className="fnote">Your message is delivered to my inbox. I usually reply within a day.</p>
            <p className={`form-status ${status.type}`} role="status" aria-live="polite" aria-atomic="true">
              {status.text}
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
