// All enquiry and feedback submissions are addressed only to this mailbox.
export const FORM_RECIPIENT = 'bhaskarm@whitelabeliq.com'

/**
 * Enquiry / feedback submission via Formspree (https://formspree.io).
 *  - Set VITE_FORMSPREE_FORM_ID (e.g. "xyzabcde" from https://formspree.io/f/xyzabcde) at build time.
 *    The form then POSTs JSON to Formspree, which emails the submission to the address set in the Formspree dashboard.
 *  - VITE_ENQUIRY_ENDPOINT may be used instead to point at any other JSON endpoint.
 *  - With neither set, it falls back to a pre-filled email to FORM_RECIPIENT using the visitor's mail app.
 * See docs/enquiry-integration.md.
 */
const FORM_ID = (import.meta.env.VITE_FORMSPREE_FORM_ID || '').trim()
export const ENDPOINT = import.meta.env.VITE_ENQUIRY_ENDPOINT || (FORM_ID ? `https://formspree.io/f/${FORM_ID}` : '')

export function validate(v) {
  const e = {}
  if (!v.name.trim()) e.name = 'Please enter your name.'
  if (!v.email.trim()) e.email = 'Please enter your email address.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Please enter a valid email address, for example name@company.com.'
  if (v.phone.trim() && !/^[+()\d][\d\s()+\-./]{6,}$/.test(v.phone.trim())) e.phone = 'Please enter a valid phone number (digits, spaces, + or - only).'
  if (!v.message.trim()) e.message = 'Please tell us what you need.'
  else if (v.message.trim().length < 10) e.message = 'Please add a little more detail (at least 10 characters).'
  return e
}

export async function submitEnquiry(v) {
  if (ENDPOINT) {
    const isFeedback = v.kind === 'feedback'
    // Readable notification email: clear subject, labelled fields in a sensible order, empty fields left out.
    // Formspree uses the lower-case "email" field as the reply-to address and "_subject" as the subject.
    const who = [v.name.trim(), v.company.trim() && `(${v.company.trim()})`].filter(Boolean).join(' ')
    const fields = {
      _subject: `${isFeedback ? 'New feedback' : 'New enquiry'}: ${v.product ? `${v.product} – ` : ''}${who}`,
      form: isFeedback ? 'Website feedback' : 'Product enquiry',
      name: v.name.trim(),
      company: v.company.trim(),
      email: v.email.trim(),
      phone: v.phone.trim(),
      fax: v.fax.trim(),
      address: v.address.trim(),
      product: v.product,
      message: v.message.trim(),
      page: window.location.href,
      received: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' }) + ' IST',
    }
    const payload = Object.fromEntries(Object.entries(fields).filter(([, val]) => val))
    const res = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload) })
    if (!res.ok) {
      let detail = ''
      try { detail = (await res.json()).errors?.map((e) => e.message).join('; ') } catch { /* non-JSON error body */ }
      throw new Error(detail || `Submission failed (${res.status})`)
    }
    return { mode: 'sent' }
  }
  const body = [`Name: ${v.name}`, v.company && `Company: ${v.company}`, `Email: ${v.email}`, v.phone && `Phone: ${v.phone}`, v.fax && `Fax: ${v.fax}`, v.address && `Address: ${v.address}`, v.product && `Product: ${v.product}`, '', v.message].filter((l) => l !== undefined && l !== false).join('\n')
  const href = `mailto:${FORM_RECIPIENT}?subject=${encodeURIComponent(v.kind === 'feedback' ? 'Website feedback' : v.product ? `Enquiry: ${v.product}` : 'Website enquiry')}&body=${encodeURIComponent(body)}`
  window.location.href = href
  return { mode: 'mailto' }
}
