import { useState } from 'react'
import { content } from '../content.js'

const STORAGE_KEY = 'gachidamda:waitlist'
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function readWaitlist() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === null) {
      return { emails: [], storageError: false }
    }

    const parsed = JSON.parse(stored)
    if (!Array.isArray(parsed) || !parsed.every((email) => typeof email === 'string')) {
      throw new TypeError('Invalid waitlist data')
    }

    return {
      emails: [...new Set(parsed.map((email) => email.trim().toLowerCase()))],
      storageError: false,
    }
  } catch {
    return { emails: [], storageError: true }
  }
}

function Waitlist() {
  const [storedState] = useState(readWaitlist)
  const [emails, setEmails] = useState(storedState.emails)
  const [storageAvailable, setStorageAvailable] = useState(!storedState.storageError)
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState(storedState.storageError ? 'storageError' : '')

  function handleSubmit(event) {
    event.preventDefault()
    const normalizedEmail = email.trim().toLowerCase()

    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      setStatus('error')
      return
    }

    if (emails.includes(normalizedEmail)) {
      setStatus('duplicate')
      return
    }

    if (!storageAvailable) {
      setStatus('storageError')
      return
    }

    const nextEmails = [...emails, normalizedEmail]
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextEmails))
      setEmails(nextEmails)
      setEmail('')
      setStatus('done')
    } catch {
      setStorageAvailable(false)
      setStatus('storageError')
    }
  }

  return (
    <section className="waitlist-section section-pad" id="waitlist">
      <div className="waitlist-card page-width">
        <div className="waitlist-content">
          <p className="eyebrow">{content.waitlist.eyebrow}</p>
          <h2>{content.waitlist.title}</h2>
          <p className="waitlist-description">{content.waitlist.description}</p>
          <form className="waitlist-form" noValidate onSubmit={handleSubmit}>
            <label className="visually-hidden" htmlFor="waitlist-email">
              {content.waitlist.emailLabel}
            </label>
            <input
              autoComplete="email"
              id="waitlist-email"
              inputMode="email"
              onChange={(event) => {
                setEmail(event.target.value)
                setStatus('')
              }}
              placeholder={content.waitlist.emailPlaceholder}
              type="email"
              value={email}
              aria-describedby="waitlist-status"
              aria-invalid={status === 'error'}
            />
            <button className="button button-primary" type="submit">
              {content.waitlist.buttonLabel}
            </button>
          </form>
          <p
            className={`waitlist-status${status ? ` waitlist-status-${status}` : ''}`}
            id="waitlist-status"
            aria-live="polite"
          >
            {status ? content.waitlist[status] : ''}
          </p>
          <p className="waitlist-count">
            {content.waitlist.countLabel}
            <strong>{emails.length}</strong>
            {content.waitlist.countUnit}
          </p>
        </div>
      </div>
    </section>
  )
}

export default Waitlist
