# Enquiry & Feedback forms: Formspree integration

Both forms (Contact page / product enquiries, and Feedback) submit through **Formspree**. The site is static (no backend), so Formspree receives the submission and emails it to you.

## One-time setup (needs a Formspree account)
1. Sign up at https://formspree.io and **create a form**. Create it under the Formspree account for **bhaskarm@whitelabeliq.com** and set that as the only notification email (Form → Settings → Notifications). Formspree decides the recipient, not the website, so do not add other addresses there.
2. Copy the form ID: the part after `/f/` in the endpoint, e.g. `https://formspree.io/f/xyzabcde` → `xyzabcde`.
3. Set it where the site is built and **rebuild** (Vite reads it at build time):
   - locally: copy `.env.example` to `.env` and fill `VITE_FORMSPREE_FORM_ID=xyzabcde`, then `npm run build`
   - on a host (Netlify/Vercel/Cloudflare): add `VITE_FORMSPREE_FORM_ID` as an environment variable, then redeploy.
4. In the Formspree dashboard: add the production domain to the allowed domains, turn on spam protection (reCAPTCHA or its built-in filtering), and send one test submission (the first one may need an email confirmation click).

Until step 3 is done, the forms fall back to opening the visitor's email app with a pre-filled message addressed to `bhaskarm@whitelabeliq.com` (set as `FORM_RECIPIENT` in `src/utils/enquiry.js`).

Note: the `kbsons@hotmail.com` and `j.b.brothers@hotmail.com` addresses are still shown as plain contact details (and open a normal email when clicked); they are not used by the forms.

## What the site sends
`POST https://formspree.io/f/<ID>` with `Content-Type: application/json`, `Accept: application/json`. Empty fields are left out so the email has no blank rows:
```json
{ "_subject": "New enquiry: ETO Sterilizer – Ray Riddle (Company)", "Form": "Product enquiry",
  "Name": "", "Company": "", "email": "", "Phone": "", "Product": "", "Message": "",
  "Sent from page": "https://…/contact/", "Received (IST)": "9 Dec 2026, 4:52 pm" }
```
Feedback submissions use "New feedback" in the subject, `"Form": "Website feedback"`, and also include `Fax` and `Address`.
Formspree uses the lower-case `email` field as the reply-to address and `_subject` as the email subject. The visual layout of the notification email itself is controlled by Formspree, not by this website. On the free plan the layout cannot be customised, so the default Formspree email is used.

`docs/formspree-admin-email-template.html` is a branded HTML design that is **not in use**. It could be used if the Formspree plan is upgraded (to a plan that supports custom templates; unverified) or with another email service (e.g. EmailJS).

## In the browser (`src/utils/enquiry.js`, `src/components/common/EnquiryForm.jsx`)
- Client-side checks first: name, valid email and a message of at least 10 characters are required; phone is optional but must look like a phone number. Errors show under each field and focus moves to the first one.
- There is no client-side honeypot (it silently blocked form-filler browser extensions). Spam protection is handled in the Formspree dashboard (spam filtering and, optionally, reCAPTCHA).
- On success the form clears and shows "Thank you. Your message has been sent." On failure it shows an error message and keeps what was typed.

## Notes
- Submissions leave the site and are stored/processed by Formspree; add a privacy notice if required for the markets served.
- The free Formspree plan has a monthly submission limit. Check their current plan limits.
- `VITE_ENQUIRY_ENDPOINT` can still be used instead to target a different JSON endpoint.
