import { useEffect, useId, useRef, useState } from 'react'
import { Send, CheckCircle2, AlertCircle } from 'lucide-react'
import { products } from '../../data/products'
import ThankYou from './ThankYou'
import { validate, submitEnquiry, ENDPOINT } from '../../utils/enquiry'

const empty = { name: '', company: '', email: '', phone: '', product: '', message: '', address: '', fax: '' }

export default function EnquiryForm({ defaultProduct = '', tone = 'light', feedback = false, header = null }) {
  const uid = useId()
  const [v, setV] = useState({ ...empty, product: defaultProduct })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ state: 'idle' })
  const [sent, setSent] = useState(null)
  const refs = useRef({})
  const statusRef = useRef(null)
  useEffect(() => {
    if (['sent', 'error', 'mailto'].includes(status.state)) statusRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }, [status.state])
  const dark = tone === 'dark'

  const set = (k) => (e) => {
    setV((s) => ({ ...s, [k]: e.target.value }))
    if (errors[k]) setErrors((s) => ({ ...s, [k]: undefined }))
  }

  async function onSubmit(e) {
    e.preventDefault()
    const errs = validate(v)
    setErrors(errs)
    const first = Object.keys(errs)[0]
    if (first) { setStatus({ state: 'invalid', count: Object.keys(errs).length }); refs.current[first]?.focus(); return }
    setStatus({ state: 'sending' })
    try {
      const { mode } = await submitEnquiry({ ...v, kind: feedback ? 'feedback' : 'enquiry' })
      setStatus({ state: mode === 'sent' ? 'sent' : 'mailto' })
      if (mode === 'sent') { setSent({ name: v.name.trim(), email: v.email.trim(), product: v.product, at: new Date() }); setV({ ...empty, product: defaultProduct }) }
    } catch (err) {
      console.error('Form submission failed:', err)
      setStatus({ state: 'error', detail: err?.message || 'Network error' })
    }
  }

  const field = (k, label, props = {}, { required = false, hint } = {}) => {
    const id = `${uid}-${k}`
    const err = errors[k]
    const cls = `w-full min-h-12 px-4 py-3 border-2 rounded-[2px] bg-white text-ink placeholder:text-text-muted focus:outline-none focus:border-amber ${err ? 'border-red-600' : 'border-line'}`
    const common = {
      id, name: k, value: v[k], onChange: set(k), ref: (el) => (refs.current[k] = el),
      'aria-invalid': err ? 'true' : undefined, 'aria-describedby': [err && `${id}-err`, hint && `${id}-hint`].filter(Boolean).join(' ') || undefined,
      required: required || undefined,
      className: cls,
    }
    return (
      <div>
        <label htmlFor={id} className={`block text-sm font-semibold mb-1.5 ${dark ? 'text-white' : 'text-ink'}`}>
          {label}{required && <span aria-hidden="true" className="text-red-700"> *</span>}
        </label>
        {props.as === 'textarea' ? <textarea rows={props.autoComplete === 'street-address' ? 3 : 5} {...common} {...props} as={undefined} />
          : props.as === 'select' ? (
            <select {...common} className={`${cls} select-field !pr-12`}>
              <option value="">Select a product (optional)</option>
              {products.map((p) => <option key={p.slug} value={p.name}>{p.name}</option>)}
            </select>
          ) : <input {...common} {...props} />}
        {hint && <p id={`${id}-hint`} className={`text-xs mt-1 ${dark ? 'text-[#bcbcbc]' : 'text-text-muted'}`}>{hint}</p>}
        {err && <p id={`${id}-err`} className="mt-1.5 text-sm font-semibold text-red-700 bg-white inline-flex items-center gap-1.5 px-2 py-0.5"><AlertCircle size={14} aria-hidden="true" />{err}</p>}
      </div>
    )
  }

  const reset = () => { setSent(null); setStatus({ state: 'idle' }); setErrors({}) }
  if (status.state === 'sent' && sent) return <ThankYou sent={sent} feedback={feedback} onReset={reset} />

  return (
    <>
    {header}
    <form onSubmit={onSubmit} noValidate aria-label={feedback ? 'Feedback form' : 'Enquiry form'} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        {field('name', 'Full name', { type: 'text', autoComplete: 'name' }, { required: true })}
        {feedback ? field('fax', 'Fax number', { type: 'tel', autoComplete: 'tel' }) : field('company', 'Company', { type: 'text', autoComplete: 'organization' })}
        {field('email', 'Email', { type: 'email', autoComplete: 'email', inputMode: 'email' }, { required: true })}
        {field('phone', 'Phone', { type: 'tel', autoComplete: 'tel', inputMode: 'tel' }, { hint: 'Include country code for international numbers.' })}
      </div>
      {feedback && field('address', 'Address', { as: 'textarea', autoComplete: 'street-address' })}
      {!feedback && field('product', 'Product of interest', { as: 'select' })}
      {field('message', feedback ? 'Comments' : 'Your requirement', { as: 'textarea', placeholder: feedback ? '' : 'Product, capacity, material, destination country…' }, { required: true })}
      <div ref={statusRef} aria-live="polite" role="status" className="empty:hidden scroll-mt-32">
        {status.state === 'sending' && <p className="bg-mist text-ink border-l-4 border-ink px-4 py-3 text-sm font-semibold">Sending your message… this can take a few seconds.</p>}
        {status.state === 'invalid' && <p className="bg-red-50 text-red-800 border-l-4 border-red-600 px-4 py-3 text-sm font-semibold">Please correct {status.count} {status.count === 1 ? 'field' : 'fields'} below.</p>}
        {status.state === 'error' && <p className="bg-red-50 text-red-800 border-l-4 border-red-600 px-4 py-3 text-sm font-semibold">Sorry, your message could not be sent{status.detail ? ` (${status.detail})` : ''}. Please try again or call us.</p>}
        {status.state === 'sent' && <p className="bg-green-50 text-green-900 border-l-4 border-green-700 px-4 py-3 text-sm font-semibold flex gap-2"><CheckCircle2 size={18} aria-hidden="true" className="shrink-0" />Thank you. Your message has been sent.</p>}
        {status.state === 'mailto' && <p className="bg-amber/20 text-ink border-l-4 border-amber px-4 py-3 text-sm font-semibold">Your email app should now open with your enquiry pre-filled. Please press send there to complete it.</p>}
      </div>
      <div>
        <button type="submit" disabled={status.state === 'sending'} className="btn btn-primary disabled:opacity-60">
          <Send size={16} aria-hidden="true" />{status.state === 'sending' ? 'Sending…' : feedback ? 'Send feedback' : 'Send enquiry'}
        </button>
        {!ENDPOINT && <p className={`text-xs mt-3 ${dark ? 'text-[#bcbcbc]' : 'text-text-muted'}`}>This form opens your email app addressed to JB Brothers.</p>}
      </div>
    </form>
    </>
  )
}
