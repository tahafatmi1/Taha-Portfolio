import { type FormEvent, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Mail, Send, X } from 'lucide-react'
import { profile } from '../data/profile'

type ContactFormModalProps = {
  onClose: () => void
}

export function ContactFormModal({ onClose }: ContactFormModalProps) {
  const modalRef = useRef<HTMLElement>(null)
  const nameInputRef = useRef<HTMLInputElement>(null)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [projectType, setProjectType] = useState('Website development')
  const [message, setMessage] = useState('')

  useEffect(() => {
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    nameInputRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }

      if (event.key === 'Tab') {
        const focusable = Array.from(modalRef.current?.querySelectorAll<HTMLElement>('button, input, select, textarea, a[href]') ?? [])
          .filter((element) => !element.hasAttribute('disabled'))
        if (focusable.length === 0) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      previouslyFocused?.focus()
    }
  }, [onClose])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const subject = `Portfolio inquiry — ${projectType}`
    const body = [
      `Hi Taha,`,
      '',
      message,
      '',
      `Project type: ${projectType}`,
      `Name: ${name}`,
      `Reply email: ${email}`,
    ].join('\n')

    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    onClose()
  }

  return createPortal(
    <div className="contact-form-backdrop" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <section ref={modalRef} className="contact-form-modal" data-lenis-prevent role="dialog" aria-modal="true" aria-labelledby="contact-form-title">
        <button type="button" className="contact-form-close" onClick={onClose} aria-label="Close contact form"><X aria-hidden="true" /></button>
        <div className="contact-form-intro">
          <span><Mail aria-hidden="true" /> START A CONVERSATION</span>
          <h2 id="contact-form-title">Let&apos;s build something great.</h2>
          <p>Share a few details about your project. Your email app will open with everything ready to send.</p>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="contact-form-grid">
            <label>
              <span>Your name</span>
              <input ref={nameInputRef} type="text" value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" placeholder="Enter your name" required />
            </label>
            <label>
              <span>Your email</span>
              <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" placeholder="you@example.com" required />
            </label>
          </div>
          <label>
            <span>What can I help with?</span>
            <select value={projectType} onChange={(event) => setProjectType(event.target.value)}>
              <option>Website development</option>
              <option>WordPress development</option>
              <option>E-commerce website</option>
              <option>Custom web application</option>
              <option>Automation or AI integration</option>
              <option>SAP or data analytics</option>
              <option>Other project</option>
            </select>
          </label>
          <label>
            <span>Project details</span>
            <textarea value={message} onChange={(event) => setMessage(event.target.value)} rows={5} placeholder="Tell me about your goals, timeline, and what you need..." required />
          </label>
          <button type="submit" className="contact-form-submit">PREPARE EMAIL <Send aria-hidden="true" /></button>
        </form>
      </section>
    </div>,
    document.body,
  )
}
