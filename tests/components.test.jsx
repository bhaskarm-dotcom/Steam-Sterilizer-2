import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import Pagination from '../src/components/common/Pagination'
import EnquiryForm from '../src/components/common/EnquiryForm'
import Header from '../src/components/layout/Header'
import Footer from '../src/components/layout/Footer'
import ProductDetails from '../src/pages/ProductDetails'
import { getProduct } from '../src/data/products'

const at = (ui, path = '/') => render(<MemoryRouter initialEntries={[path]}>{ui}</MemoryRouter>)
afterEach(() => vi.unstubAllGlobals())

describe('Pagination', () => {
  it('collapses long ranges with ellipses and marks the current page', () => {
    render(<Pagination page={6} total={12} onChange={() => {}} />)
    const labels = screen.getAllByRole('button').map((b) => b.getAttribute('aria-label'))
    expect(labels).toEqual(['Previous page', 'Page 1', 'Page 5', 'Page 6', 'Page 7', 'Page 12', 'Next page'])
    expect(screen.getByRole('button', { name: 'Page 6' })).toHaveAttribute('aria-current', 'page')
  })
  it('disables Previous on the first page and calls onChange', async () => {
    const onChange = vi.fn()
    render(<Pagination page={1} total={7} onChange={onChange} />)
    expect(screen.getByRole('button', { name: 'Previous page' })).toBeDisabled()
    await userEvent.click(screen.getByRole('button', { name: 'Next page' }))
    expect(onChange).toHaveBeenCalledWith(2)
  })
  it('renders nothing for a single page', () => { const { container } = render(<Pagination page={1} total={1} onChange={() => {}} />); expect(container).toBeEmptyDOMElement() })
})

describe('EnquiryForm', () => {
  it('shows accessible errors, marks fields invalid and focuses the first one', async () => {
    at(<EnquiryForm />)
    await userEvent.click(screen.getByRole('button', { name: /send enquiry/i }))
    expect(screen.getByLabelText(/full name/i)).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByLabelText(/full name/i)).toHaveFocus()
    expect(screen.getByText(/Please enter your name/i)).toBeInTheDocument()
    expect(screen.getByText(/Please correct 3 fields/i)).toBeInTheDocument()
  })
  it('submits, then replaces the whole form with the thank-you panel and can reset', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => ({ ok: true }) }))
    at(<EnquiryForm header={<h2>Send an enquiry</h2>} defaultProduct="ETO Sterilizer" />)
    await userEvent.type(screen.getByLabelText(/full name/i), 'Ray Riddle')
    await userEvent.type(screen.getByLabelText(/^email/i), 'ray@example.com')
    await userEvent.type(screen.getByLabelText(/your requirement/i), 'Need an ETO sterilizer')
    await userEvent.click(screen.getByRole('button', { name: /send enquiry/i }))
    expect(await screen.findByRole('heading', { name: /thank you, ray/i })).toBeInTheDocument()
    expect(screen.queryByRole('form')).not.toBeInTheDocument()
    expect(screen.queryByText('Send an enquiry')).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: /send another enquiry/i }))
    expect(screen.getByLabelText(/full name/i)).toHaveValue('')
    expect(screen.getByLabelText(/product of interest/i)).toHaveValue('ETO Sterilizer')
  })
  it('keeps what was typed and shows the reason when sending fails', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 500, json: async () => ({}) }))
    at(<EnquiryForm />)
    await userEvent.type(screen.getByLabelText(/full name/i), 'Ray')
    await userEvent.type(screen.getByLabelText(/^email/i), 'ray@example.com')
    await userEvent.type(screen.getByLabelText(/your requirement/i), 'Need an ETO sterilizer')
    await userEvent.click(screen.getByRole('button', { name: /send enquiry/i }))
    expect(await screen.findByText(/could not be sent \(Submission failed \(500\)\)/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/full name/i)).toHaveValue('Ray')
  })
})

describe('navigation active states', () => {
  const activeLinks = () => [...document.querySelectorAll('header nav[aria-label="Main"] a.active')].map((a) => a.textContent)
  it('highlights Products on a product page and Company on a company page', () => {
    at(<Header />, '/vacuum-dryer/'); expect(activeLinks()).toEqual(['Products']); cleanupDom()
    at(<Header />, '/quality/'); expect(activeLinks()).toEqual(['Company'])
  })
  it('highlights only Home on /', () => { at(<Header />, '/'); expect(activeLinks()).toEqual(['Home']) })
  it('footer marks the current page link', () => {
    at(<Footer />, '/quality/')
    const nav = screen.getByRole('navigation', { name: 'Footer' })
    expect(within(nav).getByRole('link', { name: 'Quality' })).toHaveAttribute('aria-current', 'page')
    expect(within(nav).getByRole('link', { name: 'Mission' })).not.toHaveAttribute('aria-current')
  })
})
function cleanupDom() { document.body.innerHTML = '' }

describe('ProductDetails', () => {
  it('renders specs, features and the enquiry link for a full product', () => {
    at(<ProductDetails product={getProduct('batch-steam-sterilizer-2')} />, '/batch-steam-sterilizer-2/')
    expect(screen.getByRole('heading', { level: 1, name: 'Batch Steam Sterilizer' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /technical specifications/i })).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: /request an enquiry/i })[0]).toHaveAttribute('href', expect.stringContaining('/contact/?product=Batch%20Steam%20Sterilizer'))
  })
  it('shows an honest "coming soon" state with no invented specs', () => {
    at(<ProductDetails product={getProduct('tray-dryer')} />, '/tray-dryer/')
    expect(screen.getByRole('heading', { name: /details coming soon/i })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: /technical specifications/i })).not.toBeInTheDocument()
  })
})
