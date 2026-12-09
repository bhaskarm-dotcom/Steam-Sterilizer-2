import '@testing-library/jest-dom/vitest'
import { afterEach, vi } from 'vitest'
import { cleanup } from '@testing-library/react'

afterEach(() => cleanup())

// jsdom lacks these browser APIs
window.matchMedia = window.matchMedia || ((q) => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}, onchange: null, dispatchEvent: () => false }))
window.scrollTo = vi.fn()
Element.prototype.scrollIntoView = vi.fn()
HTMLDialogElement.prototype.showModal = HTMLDialogElement.prototype.showModal || function () { this.open = true }
HTMLDialogElement.prototype.close = HTMLDialogElement.prototype.close || function () { this.open = false }
globalThis.IntersectionObserver = class { observe() {} unobserve() {} disconnect() {} takeRecords() { return [] } }
globalThis.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} }

// GSAP needs real layout; stub it (animation behaviour is covered in browser checks)
vi.mock('gsap', () => ({ gsap: { registerPlugin() {}, to: () => ({ play() {}, kill() {} }), context: (fn) => { fn?.(); return { revert() {} } } } }))
vi.mock('gsap/ScrollTrigger', () => ({ ScrollTrigger: { create: () => ({ kill() {} }) } }))
