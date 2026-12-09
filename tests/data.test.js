import { describe, it, expect } from 'vitest'
import fs from 'node:fs'
import { products, productGroups } from '../src/data/products'
import { clientList, clientLogos } from '../src/data/clients'
import { gallery } from '../src/data/gallery'
import { industries } from '../src/data/industries'
import { mainNav, footerNav } from '../src/data/navigation'
import manifest from '../src/data/imageManifest.json'

const LIVE_PRODUCTS = ['Semi Continues Steam Sterllizer', 'Batch Steam Sterilizer', 'Continuous Steam Sterilizer With Dryer', 'Retort Steam Sterilizer', 'ETO Sterilizer', 'MBR Fumigation Machine', 'Mass Ribben Paddle Blender', 'Cone Mixuture', 'S. S. Liquid Mixing', 'S. S. Centrifugal Pump', 'Vacuum dryer', 'Continuous Conveyor Dryer', 'Tray dryer', 'Bottle Pouch filling machine', 'Fruits & vegetable Cutting machine', 'Chatni Cooking Kettle', 'Pineapple Skin Remover', 'Cont.Fruit & Veg.Washer', 'Materials & packing conveyers', 'Walk in Cold room', 'Continues Rotary Dryer']

describe('products data (must match the live site)', () => {
  it('has all 21 live products, with live names and order', () => {
    expect(products.map((p) => p.name)).toEqual(LIVE_PRODUCTS)
  })
  it('has unique slugs and valid groups', () => {
    expect(new Set(products.map((p) => p.slug)).size).toBe(products.length)
    const groups = new Set(productGroups.map((g) => g.id))
    products.forEach((p) => expect(groups.has(p.group), p.slug).toBe(true))
  })
  it('only the two "Coming Soon" products are empty', () => {
    const empty = products.filter((p) => p.comingSoon).map((p) => p.slug).sort()
    expect(empty).toEqual(['fruits-vegetable-cutting-machine', 'tray-dryer'])
    products.filter((p) => !p.comingSoon).forEach((p) => { expect(p.items.length, p.slug).toBeGreaterThan(0); expect(p.images.length, p.slug).toBeGreaterThan(0) })
  })
})

describe('images', () => {
  const keys = [...products.flatMap((p) => [...p.images, ...p.diagrams]), ...gallery.map((g) => g.image), ...clientLogos.map((c) => c.image), ...industries.flatMap((i) => [i.icon, i.photo].filter(Boolean)), 'placeholder-logo']
  it('every referenced image has a manifest entry and generated WebP files on disk', () => {
    for (const k of new Set(keys)) {
      expect(manifest[k], `manifest: ${k}`).toBeTruthy()
      for (const w of manifest[k].widths) expect(fs.existsSync(`public/images/${k}-${w}.webp`), `${k}-${w}.webp`).toBe(true)
    }
  })
})

describe('other content', () => {
  it('lists 105 clients, 15 logos and 19 gallery photos', () => {
    expect(clientList).toHaveLength(105)
    expect(clientLogos).toHaveLength(15)
    expect(gallery).toHaveLength(19)
  })
  it('has the four industries', () => { expect(industries.map((i) => i.name)).toEqual(['Food Industry', 'Textile Industry', 'Fabrication', 'Chemical Vessel']) })
  it('every nav link points to a real route', () => {
    const sitemap = fs.readFileSync('public/sitemap.xml', 'utf8')
    const links = [...mainNav.flatMap((n) => [n.to, ...(n.children || []).map((c) => c.to)]), ...footerNav.map((f) => f.to)]
    for (const l of new Set(links)) expect(l === '/' || sitemap.includes(`steamsterilizer.in${l}<`), l).toBe(true)
  })
  it('sitemap contains every product page and no duplicates', () => {
    const sitemap = fs.readFileSync('public/sitemap.xml', 'utf8')
    products.forEach((p) => expect(sitemap).toContain(`/${p.slug}/<`))
    const locs = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1])
    expect(new Set(locs).size).toBe(locs.length)
  })
})
