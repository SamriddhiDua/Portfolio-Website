import { useRef, useState, type FormEvent } from 'react'
import { ArrowUpRight, Send } from 'lucide-react'
import { contactDetails } from './contactDetails'
import { deliverInquiry, emptyInquiry, inquiryMailto, validateInquiry, type Inquiry, type InquiryErrors } from './inquiry'

const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT?.trim()
const inquiryTypes = ['Engineering opportunity', 'Collaboration', 'Project discussion', 'Other']
const scopes = ['To discuss', 'Prototype', 'Existing project']
type Status = 'idle' | 'sending' | 'success' | 'draft' | 'error'

export function InquiryForm() {
  const [values, setValues] = useState<Inquiry>(emptyInquiry)
  const [errors, setErrors] = useState<InquiryErrors>({})
  const [status, setStatus] = useState<Status>('idle')
  const formRef = useRef<HTMLFormElement>(null)
  const canDeliver = Boolean(endpoint || contactDetails.email)

  function update(field: keyof Inquiry, value: string) {
    setValues(previous => ({ ...previous, [field]: value }))
    setErrors(previous => ({ ...previous, [field]: undefined }))
    if (status !== 'sending') setStatus('idle')
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'sending' || !canDeliver) return
    const nextErrors = validateInquiry(values)
    setErrors(nextErrors)
    const first = Object.keys(nextErrors)[0]
    if (first) {
      formRef.current?.querySelector<HTMLElement>('[name="' + first + '"]')?.focus()
      return
    }
    if (!endpoint && contactDetails.email) {
      window.location.href = inquiryMailto(contactDetails.email, values)
      setStatus('draft')
      return
    }
    if (endpoint) {
      setStatus('sending')
      try {
        await deliverInquiry(endpoint, values)
        setValues(emptyInquiry)
        setStatus('success')
      } catch {
        setStatus('error')
      }
    }
  }

  const fieldError = (field: keyof Inquiry) => errors[field] ? (
    <span className="inquiry-error" id={'inquiry-' + field + '-error'}>{errors[field]}</span>
  ) : null
  const accessibility = (field: keyof Inquiry) => ({
    'aria-invalid': errors[field] ? true : undefined,
    'aria-describedby': errors[field] ? 'inquiry-' + field + '-error' : undefined,
  })

  return (
    <form ref={formRef} className="inquiry-form" aria-labelledby="inquiry-title" onSubmit={submit} noValidate>
      <div className="inquiry-heading">
        <p className="eyebrow">Direct inquiry</p>
        <h3 id="inquiry-title">Start a conversation</h3>
      </div>
      <fieldset disabled={status === 'sending' || !canDeliver}>
        <div className="inquiry-pair">
          <label>
            Name <span aria-hidden="true">*</span>
            <input name="name" autoComplete="name" required maxLength={100} value={values.name} onChange={event => update('name', event.target.value)} {...accessibility('name')} />
            {fieldError('name')}
          </label>
          <label>
            Email <span aria-hidden="true">*</span>
            <input name="email" type="email" autoComplete="email" required maxLength={254} value={values.email} onChange={event => update('email', event.target.value)} {...accessibility('email')} />
            {fieldError('email')}
          </label>
        </div>
        <div className="inquiry-pair">
          <label>
            Inquiry type <span aria-hidden="true">*</span>
            <select name="type" required value={values.type} onChange={event => update('type', event.target.value)} {...accessibility('type')}>
              <option value="">Choose a type</option>
              {inquiryTypes.map(type => <option key={type} value={type}>{type}</option>)}
            </select>
            {fieldError('type')}
          </label>
          <label>
            Scope <span className="inquiry-optional">Optional</span>
            <select name="scope" value={values.scope} onChange={event => update('scope', event.target.value)}>
              <option value="">Prefer to discuss</option>
              {scopes.map(scope => <option key={scope} value={scope}>{scope}</option>)}
            </select>
          </label>
        </div>
        <label>
          Message <span aria-hidden="true">*</span>
          <textarea name="message" required rows={4} maxLength={1500} value={values.message} onChange={event => update('message', event.target.value)} {...accessibility('message')} />
          {fieldError('message')}
        </label>
        <button className="inquiry-submit" type="submit">
          {status === 'sending' ? 'Sending…' : endpoint ? 'Send inquiry' : 'Open email draft'}
          {endpoint ? <Send size={16} aria-hidden="true" /> : <ArrowUpRight size={16} aria-hidden="true" />}
        </button>
      </fieldset>
      {!endpoint && canDeliver && <p className="inquiry-note">Opens your email app so you can review and send the message.</p>}
      {!canDeliver && <p className="inquiry-note">Inquiry delivery is not configured.</p>}
      <p className="inquiry-status" role="status" aria-live="polite">
        {status === 'success' && 'Your inquiry was sent successfully.'}
        {status === 'draft' && 'Email draft requested. Send it from your email app.'}
        {status === 'error' && 'Your inquiry could not be sent. Your entries are preserved. Please try again or use the email link.'}
      </p>
    </form>
  )
}
