import { useState } from 'react'
import Reveal from './Reveal'
import { profile } from '../data/profile'

const WEB3FORMS_ACCESS_KEY = 'ffaa10d6-8e6b-44a0-b0e7-19ffb0a17edd'
const emptyForm = { name: '', email: '', message: '' }

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [status, setStatus] = useState('idle')
  const [feedback, setFeedback] = useState('')

  const copyWithFallback = () => {
    const input = document.createElement('textarea')
    input.value = profile.email
    input.setAttribute('readonly', '')
    input.style.position = 'absolute'
    input.style.left = '-9999px'
    document.body.appendChild(input)
    input.select()
    const copied = document.execCommand('copy')
    document.body.removeChild(input)
    return copied
  }

  const copyEmail = async () => {
    let copied = false

    try {
      await Promise.race([
        navigator.clipboard.writeText(profile.email),
        new Promise((_, reject) => {
          window.setTimeout(() => reject(new Error('Clipboard timeout')), 800)
        }),
      ])
      copied = true
    } catch {
      copied = copyWithFallback()
    }

    setCopied(copied)
    if (copied) {
      window.setTimeout(() => setCopied(false), 1800)
    }
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    if (status === 'sending') return

    setStatus('sending')
    setFeedback('')

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
          subject: `Portfolio inquiry from ${form.name.trim()}`,
          from_name: 'Portfolio Contact',
          botcheck: false,
        }),
      })

      const result = await response.json()

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Unable to send the message.')
      }

      setForm(emptyForm)
      setStatus('success')
      setFeedback('Message sent. I will reply by email.')
    } catch {
      setStatus('error')
      setFeedback('The message could not be sent. Please try again or email me directly.')
    }
  }

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
    if (status === 'success' || status === 'error') {
      setStatus('idle')
      setFeedback('')
    }
  }

  const sending = status === 'sending'

  return (
    <section className="section section-alt" id="contact">
      <div className="container contact-grid">
        <Reveal>
          <p className="eyebrow">Contact</p>
          <h2>Let’s build the next app, dashboard, or fix.</h2>
          <p className="contact-lead">
            Share the project goal, platform, and timeline. I usually reply by email
            or WhatsApp.
          </p>
          <div className="contact-list">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={`tel:${profile.phoneTel}`}>{profile.phoneDisplay}</a>
            <a href={profile.whatsapp} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
          <button className="btn btn-ghost" type="button" onClick={copyEmail}>
            {copied ? 'Email copied' : 'Copy email'}
          </button>
        </Reveal>

        <Reveal delay={120}>
          <form className="contact-form" onSubmit={onSubmit}>
            <input
              className="botcheck"
              type="checkbox"
              name="botcheck"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />
            <label>
              Name
              <input
                required
                name="name"
                autoComplete="name"
                disabled={sending}
                value={form.name}
                onChange={updateField('name')}
              />
            </label>
            <label>
              Email
              <input
                required
                type="email"
                name="email"
                autoComplete="email"
                disabled={sending}
                value={form.email}
                onChange={updateField('email')}
              />
            </label>
            <label>
              Project details
              <textarea
                required
                name="message"
                rows="5"
                disabled={sending}
                value={form.message}
                onChange={updateField('message')}
              />
            </label>
            <button className="btn btn-block" type="submit" disabled={sending}>
              {sending ? (
                <>
                  <span className="btn-spinner" aria-hidden="true" />
                  Sending...
                </>
              ) : (
                'Send message'
              )}
            </button>
            {feedback ? (
              <p
                className={`form-status ${status === 'success' ? 'is-success' : 'is-error'}`}
                role="status"
              >
                {feedback}
              </p>
            ) : null}
          </form>
        </Reveal>
      </div>
    </section>
  )
}
