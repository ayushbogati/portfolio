import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AlertCircle, CheckCircle2, Loader2, Mail, MapPin, Send } from 'lucide-react'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import { personalInfo } from '../data/personalInfo'
import { isContactConfigured, limits, sendContactMessage, validate } from '../services/contactService'

const empty = { name: '', email: '', subject: '', message: '' }

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 flex items-center gap-1.5 text-sm text-red-400">
          <AlertCircle size={14} aria-hidden="true" /> {error}
        </p>
      )}
    </div>
  )
}

const contactLinks = [
  { icon: Mail, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
  { icon: GithubIcon, label: 'GitHub', value: 'github.com/ayushbogati', href: personalInfo.github, external: true },
  { icon: LinkedinIcon, label: 'LinkedIn', value: 'Ayush Bogati', href: personalInfo.linkedin, external: true },
]

export default function Contact() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [feedback, setFeedback] = useState('')
  const honeypot = useRef('')
  const openedAt = useRef(Date.now())
  const formRef = useRef(null)

  const update = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
    if (status === 'success' || status === 'error') setStatus('idle')
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    if (status === 'sending') return
    const found = validate(values)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      formRef.current?.elements[first]?.focus()
      return
    }
    setStatus('sending')
    setFeedback('')
    try {
      await sendContactMessage(values, { honeypot: honeypot.current, openedAt: openedAt.current })
      setValues(empty)
      setStatus('success')
    } catch (err) {
      setFeedback(err.message)
      setStatus('error')
    }
  }

  const common = (name) => ({
    id: name,
    name,
    value: values[name],
    onChange: update,
    className: 'field',
    'aria-invalid': errors[name] ? 'true' : 'false',
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
    maxLength: limits[name],
  })

  return (
    <section id="contact" aria-labelledby="contact-title" className="section">
      <SectionHeading id="contact-title" title="Contact" lead="Have a project, an idea or a question? Send a message and I'll reply by email." />

      <div className="grid gap-8 lg:grid-cols-5 lg:gap-12">
        <Reveal className="lg:col-span-2">
          <ul className="grid gap-3">
            {contactLinks.map(({ icon: Icon, label, value, href, external }) => (
              <li key={label}>
                <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="glass glass-hover flex items-center gap-4 p-4 !rounded-2xl">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/15 text-accent ring-1 ring-primary/30">
                    <Icon size={20} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm text-muted">{label}</span>
                    <span className="block truncate font-semibold">{value}</span>
                    {external && <span className="sr-only">(opens in a new tab)</span>}
                  </span>
                </a>
              </li>
            ))}
            <li className="glass flex items-center gap-4 p-4 !rounded-2xl">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/15 text-accent ring-1 ring-primary/30">
                <MapPin size={20} />
              </span>
              <span>
                <span className="block text-sm text-muted">Location</span>
                <span className="block font-semibold">{personalInfo.location}</span>
              </span>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-3">
          <form ref={formRef} onSubmit={onSubmit} noValidate className="glass grid gap-5 p-5 sm:p-8" aria-label="Contact form">
            {!isContactConfigured && (
              <p className="rounded-2xl border border-amber-400/40 bg-amber-400/10 p-4 text-sm">
                Messages can't be sent from this form right now. Please email{' '}
                <a href={`mailto:${personalInfo.email}`} className="font-semibold underline">{personalInfo.email}</a> directly.
                {import.meta.env.DEV && <span className="mt-1 block text-muted">Developer note: add your EmailJS keys to .env (see README).</span>}
              </p>
            )}

            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="name" label="Name" error={errors.name}>
                <input {...common('name')} type="text" autoComplete="name" placeholder="Your name" />
              </Field>
              <Field id="email" label="Email" error={errors.email}>
                <input {...common('email')} type="email" autoComplete="email" inputMode="email" placeholder="you@example.com" />
              </Field>
            </div>
            <Field id="subject" label="Subject" error={errors.subject}>
              <input {...common('subject')} type="text" placeholder="What is this about?" />
            </Field>
            <Field id="message" label="Message" error={errors.message}>
              <textarea {...common('message')} rows={6} placeholder="Write your message here" className="field resize-y" />
              <p className="mt-1.5 text-right text-xs text-muted">{values.message.length} / {limits.message}</p>
            </Field>

            {/* Honeypot: invisible to people, tempting to bots */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label htmlFor="website">Leave this field empty</label>
              <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" onChange={(e) => (honeypot.current = e.target.value)} />
            </div>

            <div aria-live="polite" className="min-h-0">
              <AnimatePresence mode="wait">
                {status === 'success' && (
                  <motion.p key="ok" role="status" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-start gap-2 rounded-2xl border border-emerald-400/40 bg-emerald-400/10 p-4 text-sm">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-400" /> Message sent. Thank you, I'll reply to your email soon.
                  </motion.p>
                )}
                {status === 'error' && (
                  <motion.p key="err" role="alert" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-start gap-2 rounded-2xl border border-red-400/40 bg-red-400/10 p-4 text-sm">
                    <AlertCircle size={18} className="mt-0.5 shrink-0 text-red-400" /> {feedback}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <button type="submit" disabled={status === 'sending' || !isContactConfigured} aria-disabled={status === 'sending' || !isContactConfigured} className="btn btn-primary w-full sm:w-auto sm:justify-self-start">
              {status === 'sending' ? (<><Loader2 size={18} className="animate-spin" /> Sending</>) : (<><Send size={18} /> Send Message</>)}
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
