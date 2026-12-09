import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { parseLine, partition } from '../src/utils/specs'
import { imageProps } from '../src/utils/image'
import { validate } from '../src/utils/enquiry'

describe('validate()', () => {
  const ok = { name: 'A B', email: 'a@b.co', phone: '', message: 'Need a machine please' }
  it('accepts a valid enquiry (phone optional)', () => expect(validate(ok)).toEqual({}))
  it('requires name, email and message', () => expect(Object.keys(validate({ name: '', email: '', phone: '', message: '' })).sort()).toEqual(['email', 'message', 'name']))
  it('rejects a malformed email', () => expect(validate({ ...ok, email: 'bad' }).email).toMatch(/valid email/))
  it('rejects a short message and a bad phone', () => {
    expect(validate({ ...ok, message: 'short' }).message).toBeTruthy()
    expect(validate({ ...ok, phone: 'abc' }).phone).toBeTruthy()
    expect(validate({ ...ok, phone: '+91 79 2220 0977' }).phone).toBeUndefined()
  })
})

describe('spec parsing', () => {
  it('splits key/value lines, headings and plain text', () => {
    expect(parseLine('Capacity : 500 Kg./Batch')).toEqual({ type: 'spec', key: 'Capacity', value: '500 Kg./Batch' })
    expect(parseLine('CAPACITY :- 500 Ltrs. to 2,000 Ltrs.')).toMatchObject({ type: 'spec', key: 'CAPACITY' })
    expect(parseLine('Standard Size :')).toEqual({ type: 'head', text: 'Standard Size' })
    expect(parseLine('a) Preparation Table:-').type).toBe('head')
    expect(parseLine('Easy to operate.')).toEqual({ type: 'text', text: 'Easy to operate.' })
  })
  it('partitions without losing any line', () => {
    const items = ['Easy to operate.', 'Capacity : 5 kg', 'Safety Devices']
    const { specs, features } = partition(items, false)
    expect(specs).toHaveLength(1)
    expect(features).toEqual(['Easy to operate.', 'Safety Devices'])
    expect(partition(items, true).ordered).toHaveLength(3)
  })
})

describe('imageProps()', () => {
  it('builds a responsive srcSet from the manifest', () => {
    const p = imageProps('2018_01_eto', '100vw')
    expect(p.srcSet).toMatch(/2018_01_eto-400\.webp 400w/)
    expect(p.width).toBeGreaterThan(0)
    expect(p.src).toMatch(/\.webp$/)
  })
  it('returns null for an unknown key', () => { vi.spyOn(console, 'warn').mockImplementation(() => {}); expect(imageProps('nope')).toBeNull() })
})

describe('submitEnquiry()', () => {
  const base = { name: ' Ray Riddle ', company: '', email: 'ray@example.com', phone: '', fax: '', address: '', product: 'ETO Sterilizer', message: ' Need a sterilizer ', kind: 'enquiry' }
  beforeEach(() => { vi.resetModules() })
  afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals() })

  it('posts a clean, labelled JSON payload to Formspree and omits empty fields', async () => {
    vi.stubEnv('VITE_FORMSPREE_FORM_ID', 'abc123')
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ ok: true }) })
    vi.stubGlobal('fetch', fetchMock)
    const { submitEnquiry } = await import('../src/utils/enquiry')
    await expect(submitEnquiry(base)).resolves.toEqual({ mode: 'sent' })
    const [url, init] = fetchMock.mock.calls[0]
    expect(url).toBe('https://formspree.io/f/abc123')
    expect(init.headers.Accept).toBe('application/json')
    const body = JSON.parse(init.body)
    expect(body).toMatchObject({ name: 'Ray Riddle', email: 'ray@example.com', product: 'ETO Sterilizer', message: 'Need a sterilizer', form: 'Product enquiry' })
    expect(body._subject).toBe('New enquiry: ETO Sterilizer – Ray Riddle')
    expect(body).not.toHaveProperty('company')
    expect(body).not.toHaveProperty('fax')
  })
  it('throws with the service error message on failure', async () => {
    vi.stubEnv('VITE_FORMSPREE_FORM_ID', 'abc123')
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 422, json: async () => ({ errors: [{ message: 'should be an email' }] }) }))
    const { submitEnquiry } = await import('../src/utils/enquiry')
    await expect(submitEnquiry(base)).rejects.toThrow('should be an email')
  })
  it('falls back to a mailto: addressed only to bhaskarm@whitelabeliq.com when no endpoint is set', async () => {
    vi.stubEnv('VITE_FORMSPREE_FORM_ID', '')
    vi.stubEnv('VITE_ENQUIRY_ENDPOINT', '')
    const loc = { href: '' }
    vi.stubGlobal('location', loc)
    vi.stubGlobal('window', { ...window, location: loc })
    const { submitEnquiry } = await import('../src/utils/enquiry')
    await expect(submitEnquiry(base)).resolves.toEqual({ mode: 'mailto' })
    expect(loc.href.startsWith('mailto:bhaskarm@whitelabeliq.com?')).toBe(true)
    expect(loc.href).not.toMatch(/hotmail/)
  })
})
