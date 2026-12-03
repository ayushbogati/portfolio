// Contact form delivery through EmailJS.
//
// SECURITY: only the EmailJS *public key* is used in the browser (it is meant to be
// public). Never add a private key or password to this project. Restrict the key to
// your domain in the EmailJS dashboard (Account > Security) to limit abuse.

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

export const isContactConfigured = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY)

const COOLDOWN_MS = 60 * 1000
const LAST_SENT_KEY = 'ab-last-sent'

export const limits = { name: 80, email: 120, subject: 120, message: 2000 }

export function validate({ name, email, subject, message }) {
  const errors = {}
  if (name.trim().length < 2) errors.name = 'Enter your name (at least 2 characters).'
  else if (name.length > limits.name) errors.name = `Keep your name under ${limits.name} characters.`

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) errors.email = 'Enter a valid email address.'
  else if (email.length > limits.email) errors.email = 'That email address is too long.'

  if (subject.trim().length < 3) errors.subject = 'Enter a subject (at least 3 characters).'
  else if (subject.length > limits.subject) errors.subject = `Keep the subject under ${limits.subject} characters.`

  if (message.trim().length < 10) errors.message = 'Write a message of at least 10 characters.'
  else if (message.length > limits.message) errors.message = `Keep the message under ${limits.message} characters.`
  return errors
}

const secondsUntilNextSend = () => {
  try {
    const last = Number(localStorage.getItem(LAST_SENT_KEY) || 0)
    return Math.max(0, Math.ceil((last + COOLDOWN_MS - Date.now()) / 1000))
  } catch {
    return 0
  }
}

export async function sendContactMessage(values, { honeypot = '', openedAt = Date.now() } = {}) {
  // Spam protection 1: hidden field that humans never fill in. Pretend success to bots.
  if (honeypot) return { ok: true, silent: true }

  // Spam protection 2: real people take more than a few seconds to write a message.
  if (Date.now() - openedAt < 3000) {
    throw new Error('That was very fast. Please check your message and send it again.')
  }

  // Spam protection 3: one message per minute from this browser.
  const wait = secondsUntilNextSend()
  if (wait > 0) throw new Error(`Please wait ${wait} seconds before sending another message.`)

  if (!isContactConfigured) {
    throw new Error('The contact form is not configured yet. Please email me directly instead.')
  }

  const { default: emailjs } = await import('@emailjs/browser')
  try {
    await emailjs.send(
      SERVICE_ID,
      TEMPLATE_ID,
      {
        from_name: values.name.trim(),
        from_email: values.email.trim(),
        reply_to: values.email.trim(),
        subject: values.subject.trim(),
        message: values.message.trim(),
      },
      { publicKey: PUBLIC_KEY },
    )
  } catch (err) {
    const status = err?.status
    if (status === 429) throw new Error('Too many messages were sent. Please try again later.')
    if (status === 400 || status === 401 || status === 403) {
      throw new Error('The message service rejected the request. Please email me directly instead.')
    }
    throw new Error('The message could not be delivered. Check your connection or email me directly.')
  }

  try {
    localStorage.setItem(LAST_SENT_KEY, String(Date.now()))
  } catch {
    /* ignore */
  }
  return { ok: true }
}
