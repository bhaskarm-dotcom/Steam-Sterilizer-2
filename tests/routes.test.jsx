import { describe, it, expect, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import fs from 'node:fs'
import App from '../src/App'

const routes = [...fs.readFileSync('public/sitemap.xml', 'utf8').matchAll(/steamsterilizer\.in(\/[^<]*)</g)].map((m) => m[1])

describe('every sitemap route renders', () => {
  it('sitemap has all 43 routes', () => expect(routes).toHaveLength(43))
  it.each(routes)('%s renders exactly one h1 and no runtime error', async (route) => {
    const err = vi.spyOn(console, 'error').mockImplementation(() => {})
    render(<MemoryRouter initialEntries={[route]}><App /></MemoryRouter>)
    await waitFor(() => expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1), { timeout: 4000 })
    expect(err.mock.calls.filter((c) => /Warning|Error:/.test(String(c[0])))).toEqual([])
  })
  it('unknown URLs show the 404 page', async () => {
    render(<MemoryRouter initialEntries={['/definitely-not-a-page/']}><App /></MemoryRouter>)
    expect(await screen.findByRole('heading', { name: /page not found/i })).toBeInTheDocument()
  })
})
