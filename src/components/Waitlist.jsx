import { useState } from 'react'
import content from '../content.js'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const STORAGE_KEY = 'hankki-waitlist-emails'

function readRegisteredEmails() {
  try {
    const storedEmails = window.localStorage.getItem(STORAGE_KEY)
    if (storedEmails === null) {
      return { emails: [], failed: false }
    }

    const parsedEmails = JSON.parse(storedEmails)
    if (
      !Array.isArray(parsedEmails) ||
      parsedEmails.some(
        (email) => typeof email !== 'string' || !EMAIL_PATTERN.test(email),
      )
    ) {
      throw new TypeError('Stored waitlist data is invalid.')
    }

    return {
      emails: [...new Set(parsedEmails.map((email) => email.trim().toLowerCase()))],
      failed: false,
    }
  } catch {
    return { emails: [], failed: true }
  }
}

function Waitlist() {
  const [email, setEmail] = useState('')
  const [savedEmails, setSavedEmails] = useState(readRegisteredEmails)
  const { emails: registeredEmails, failed: storageError } = savedEmails
  const [message, setMessage] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    const normalizedEmail = email.trim().toLowerCase()
    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      setMessage('error')
      return
    }

    if (storageError) {
      return
    }

    if (registeredEmails.includes(normalizedEmail)) {
      setMessage('duplicate')
      return
    }

    const updatedEmails = [...registeredEmails, normalizedEmail]
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedEmails))
    } catch {
      setSavedEmails({ emails: registeredEmails, failed: true })
      setMessage('')
      return
    }

    setSavedEmails({ emails: updatedEmails, failed: false })
    setEmail('')
    setMessage('done')
  }

  return (
    <section className="content-section waitlist-section" id={content.waitlist.id}>
      <div className="waitlist-content">
        <div className="section-heading section-heading-centered">
          <p className="eyebrow">{content.waitlist.eyebrow}</p>
          <h2>{content.waitlist.title}</h2>
          <p className="section-description">{content.waitlist.description}</p>
        </div>
        <form className="waitlist-form" noValidate onSubmit={handleSubmit}>
          <label className="visually-hidden" htmlFor="waitlist-email">
            {content.waitlist.emailLabel}
          </label>
          <input
            id="waitlist-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder={content.waitlist.emailPlaceholder}
            value={email}
            onChange={(event) => {
              setEmail(event.target.value)
              setMessage('')
            }}
          />
          <button type="submit">{content.waitlist.submitLabel}</button>
        </form>
        <p className="waitlist-count" aria-live="polite">
          {storageError
            ? content.waitlist.storageError
            : content.waitlist.count.replace('{count}', registeredEmails.length)}
        </p>
        {message && !storageError && (
          <p
            className={`waitlist-message waitlist-message-${message}`}
            role="status"
          >
            {content.waitlist[message]}
          </p>
        )}
      </div>
    </section>
  )
}

export default Waitlist
