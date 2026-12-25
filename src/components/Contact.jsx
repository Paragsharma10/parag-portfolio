import { useState } from 'react'
import { CONTACT } from '../data/portfolio'

const initialForm = { name: '', email: '', message: '', website: '' }

async function postJson(url, payload) {
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  })
  const type = response.headers.get('content-type') || ''
  if (!type.includes('application/json')) {
    throw new Error('Unexpected response')
  }
  const data = await response.json()
  return { response, data }
}

async function sendMessage(payload) {
  const endpoints = ['/api/contact', '/contact.php']

  for (const endpoint of endpoints) {
    try {
      const { response, data } = await postJson(endpoint, payload)
      if (response.ok && data.ok) return data
      if (data?.message) throw new Error(data.message)
    } catch (error) {
      if (error.message && error.message !== 'Unexpected response' && error.message !== 'Failed to fetch') {
        throw error
      }
    }
  }

  const response = await fetch(`https://formsubmit.co/ajax/${CONTACT.email}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      name: payload.name,
      email: payload.email,
      message: payload.message,
      _subject: `Portfolio enquiry from ${payload.name}`,
      _replyto: payload.email,
      _template: 'table',
      _captcha: 'false',
      _url: window.location.href,
    }),
  })
  const data = await response.json().catch(() => ({}))
  if (String(data.success) !== 'true') {
    if (/activation/i.test(data.message || '')) {
      throw new Error(
        'Form delivery needs a one-time activation. Please open the Activate Form email sent to sharma.parag6162@gmail.com, then submit again.',
      )
    }
    throw new Error(data.message || 'Could not send the message. Please try email or WhatsApp.')
  }
  return { ok: true, message: 'Thanks. Your message has been sent.' }
}

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState({ type: '', text: '' })
  const [sending, setSending] = useState(false)

  const onChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    const name = form.name.trim()
    const email = form.email.trim()
    const message = form.message.trim()

    if (!name || !email || !message) {
      setStatus({ type: 'err', text: 'Please fill in your name, email, and message.' })
      return
    }

    setSending(true)
    setStatus({ type: '', text: '' })

    try {
      const result = await sendMessage({ name, email, message, website: form.website })
      setStatus({ type: 'ok', text: result.message || 'Thanks. Your message has been sent.' })
      setForm(initialForm)
    } catch (error) {
      setStatus({
        type: 'err',
        text: error.message || 'Could not send the message. Please use WhatsApp, call, or email.',
      })
    } finally {
      setSending(false)
    }
  }

  return (
    <section id="contact">
      <div className="wrap">
        <div className="glass contact reveal">
          <div className="sec-title">Contact</div>
          <h2 style={{ marginBottom: 14 }}>Let&apos;s build something great</h2>
          <p>
            Open to Senior Software Engineer, Technical Lead, and AI-focused engineering roles where scalable systems and
            AI-enabled products meet.
          </p>
          <div className="contact-meta">
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <a href={`tel:${CONTACT.phoneTel}`}>{CONTACT.phoneDisplay}</a>
          </div>
          <form className="cform" onSubmit={onSubmit} autoComplete="on">
            <div className="frow">
              <label className="fld">
                <span>Your name</span>
                <input
                  name="name"
                  type="text"
                  required
                  maxLength={100}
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
                  placeholder="jane@company.com"
                  value={form.email}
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
                placeholder="Tell me about the role or project"
                value={form.message}
                onChange={onChange}
              />
            </label>
            <label className="hp" aria-hidden="true">
              Website
              <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={form.website} onChange={onChange} />
            </label>
            <div className="fact">
              <button className="btn btn-primary" type="submit" disabled={sending}>
                {sending ? 'Sending…' : 'Send message →'}
              </button>
              <a className="btn btn-ghost" href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">
                Connect on LinkedIn
              </a>
            </div>
            <p className="fnote">Your message is delivered to my inbox. I usually reply within a day.</p>
            {status.text ? <p className={`form-status ${status.type}`}>{status.text}</p> : null}
          </form>
        </div>
      </div>
    </section>
  )
}
