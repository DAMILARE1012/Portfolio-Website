import { useRef, useState } from 'react'
import { useSendMessageMutation } from '../../features/contact/contactApi'
import Button from '../common/Button'

const initialForm = { name: '', email: '', message: '', botcheck: '' }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MESSAGE_MIN = 10
const MESSAGE_MAX = 5000
const COOLDOWN_MS = 60_000
const COOLDOWN_STORAGE_KEY = 'contact:lastSubmitAt'

function msSinceLastSubmit() {
  const last = Number(window.localStorage.getItem(COOLDOWN_STORAGE_KEY) || 0)
  return Date.now() - last
}

export default function ContactForm() {
  const [form, setForm] = useState(initialForm)
  const [validationError, setValidationError] = useState('')
  const startedAtRef = useRef(Date.now())
  const [sendMessage, { isLoading, isSuccess, isError }] = useSendMessageMutation()

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setValidationError('')

    if (msSinceLastSubmit() < COOLDOWN_MS) {
      setValidationError('Please wait a moment before sending another message.')
      return
    }
    if (form.name.trim().length < 2) {
      setValidationError('Please enter your name.')
      return
    }
    if (!EMAIL_RE.test(form.email.trim())) {
      setValidationError('Please enter a valid email address.')
      return
    }
    if (form.message.trim().length < MESSAGE_MIN) {
      setValidationError('Your message is too short.')
      return
    }
    if (form.message.trim().length > MESSAGE_MAX) {
      setValidationError('Your message is too long.')
      return
    }

    const result = await sendMessage({
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
      botcheck: form.botcheck,
      startedAt: startedAtRef.current,
    })

    if (!result.error) {
      window.localStorage.setItem(COOLDOWN_STORAGE_KEY, String(Date.now()))
      setForm(initialForm)
      startedAtRef.current = Date.now()
    } else {
      setValidationError('Something went wrong. Please try again.')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="relative max-w-xl space-y-5">
      {/* Honeypot: invisible to real visitors, but bots fill in every field they find. */}
      <div className="absolute -left-[9999px] top-0" aria-hidden="true">
        <label htmlFor="botcheck">Leave this field empty</label>
        <input
          id="botcheck"
          name="botcheck"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.botcheck}
          onChange={handleChange}
        />
      </div>

      <div>
        <label htmlFor="name" className="text-sm font-medium text-ink-muted">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          value={form.name}
          onChange={handleChange}
          className="mt-1 w-full rounded-md border border-line bg-base-raised px-4 py-3 text-ink outline-none focus:border-accent/60"
        />
      </div>

      <div>
        <label htmlFor="email" className="text-sm font-medium text-ink-muted">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          value={form.email}
          onChange={handleChange}
          className="mt-1 w-full rounded-md border border-line bg-base-raised px-4 py-3 text-ink outline-none focus:border-accent/60"
        />
      </div>

      <div>
        <label htmlFor="message" className="text-sm font-medium text-ink-muted">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          maxLength={MESSAGE_MAX}
          value={form.message}
          onChange={handleChange}
          className="mt-1 w-full rounded-md border border-line bg-base-raised px-4 py-3 text-ink outline-none focus:border-accent/60"
        />
      </div>

      <Button type="submit" variant="solid" disabled={isLoading}>
        {isLoading ? 'Sending…' : 'Send message'}
      </Button>

      {validationError && <p className="text-sm text-red-400">{validationError}</p>}
      {isSuccess && <p className="text-sm text-accent">Thanks — your message is on its way.</p>}
      {isError && !validationError && (
        <p className="text-sm text-red-400">Something went wrong. Please try again.</p>
      )}
    </form>
  )
}
