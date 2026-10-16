import { ArrowUpRight, CheckCircle2, Send } from 'lucide-react'
import { type FormEvent, useState } from 'react'
import { profile } from '../data/profile'

type InquiryForm = {
  name: string
  email: string
  company: string
  service: string
  budget: string
  message: string
}

const initialForm: InquiryForm = {
  name: '',
  email: '',
  company: '',
  service: 'Custom website or web application',
  budget: 'Let us discuss it',
  message: '',
}

export function ContactInquiryForm() {
  const [form, setForm] = useState<InquiryForm>(initialForm)
  const [prepared, setPrepared] = useState(false)

  const update = (field: keyof InquiryForm, value: string) => {
    setPrepared(false)
    setForm((current) => ({ ...current, [field]: value }))
  }

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const subject = `Portfolio enquiry from ${form.name}${form.company ? ` - ${form.company}` : ''}`
    const body = [
      `Hi Taha,`,
      '',
      `I would like to discuss: ${form.service}`,
      `Budget / scope: ${form.budget}`,
      '',
      form.message,
      '',
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      form.company ? `Company: ${form.company}` : '',
    ].filter(Boolean).join('\n')

    setPrepared(true)
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <form className="inquiry-form" onSubmit={submit}>
      <div className="inquiry-form-heading">
        <span><Send aria-hidden="true" /> PROJECT BRIEF</span>
        <h2>Tell me what you are building.</h2>
        <p>Share the essentials. I will reply with the clearest next step, not a generic sales pitch.</p>
      </div>

      <div className="inquiry-fields">
        <label>
          <span>Your name *</span>
          <input value={form.name} onChange={(event) => update('name', event.target.value)} name="name" autoComplete="name" placeholder="How should I address you?" required />
        </label>
        <label>
          <span>Email address *</span>
          <input value={form.email} onChange={(event) => update('email', event.target.value)} name="email" type="email" autoComplete="email" placeholder="you@company.com" required />
        </label>
        <label>
          <span>Company</span>
          <input value={form.company} onChange={(event) => update('company', event.target.value)} name="company" autoComplete="organization" placeholder="Company or project name" />
        </label>
        <label>
          <span>What do you need? *</span>
          <select value={form.service} onChange={(event) => update('service', event.target.value)} name="service" required>
            <option>Custom website or web application</option>
            <option>WordPress or WooCommerce development</option>
            <option>Booking, membership or payment platform</option>
            <option>AI, automation or data solution</option>
            <option>Performance, UX or technical audit</option>
            <option>Something else</option>
          </select>
        </label>
        <label className="inquiry-budget">
          <span>Budget / scope</span>
          <select value={form.budget} onChange={(event) => update('budget', event.target.value)} name="budget">
            <option>Let us discuss it</option>
            <option>Focused improvement</option>
            <option>Full website build</option>
            <option>Custom platform build</option>
            <option>Ongoing development support</option>
          </select>
        </label>
        <label className="inquiry-message">
          <span>Project details *</span>
          <textarea value={form.message} onChange={(event) => update('message', event.target.value)} name="message" rows={7} placeholder="What are you building, who is it for, and what should it achieve?" required />
        </label>
      </div>

      <div className="inquiry-submit-row">
        <button type="submit">PREPARE EMAIL <ArrowUpRight aria-hidden="true" /></button>
        <p className={prepared ? 'is-ready' : ''} aria-live="polite">
          {prepared && <CheckCircle2 aria-hidden="true" />}
          {prepared ? 'Your email app should now be open.' : 'This securely opens your email app. No form data is stored.'}
        </p>
      </div>
    </form>
  )
}
