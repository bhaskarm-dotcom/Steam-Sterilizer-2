import { products } from './products'

// Mirrors the live header menu order: Home · Products ▾ · Management · Quality · Export · Infrastructure · Mission · Network
// plus the footer-only pages (About Us, R & D, Vision, Our Clients, Feedback, Contact Us) and MD's Desk / Gallery / Industries.
export const mainNav = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about-us/' },
  { label: 'Products', to: '/products/', children: products.map((p) => ({ label: p.name, to: `/${p.slug}/` })) },
  { label: 'Industries', to: '/industries/' },
  {
    label: 'Company',
    to: '/management/',
    children: [
      { label: 'Management', to: '/management/' },
      { label: 'MD’s Desk', to: '/mds-desk/' },
      { label: 'Vision', to: '/vision/' },
      { label: 'Mission', to: '/mission/' },
      { label: 'Quality', to: '/quality/' },
      { label: 'R & D', to: '/r-d/' },
      { label: 'Infrastructure', to: '/infrastructure/' },
      { label: 'Network', to: '/network/' },
    ],
  },
  { label: 'Export', to: '/export/' },
  { label: 'Our Clients', to: '/our-clients/' },
  { label: 'Gallery', to: '/gallery/' },
]

export const footerNav = [
  { label: 'About Us', to: '/about-us/' },
  { label: 'R & D', to: '/r-d/' },
  { label: 'Vision', to: '/vision/' },
  { label: 'Our Clients', to: '/our-clients/' },
  { label: 'Export', to: '/export/' },
  { label: 'Feedback', to: '/feedback/' },
  { label: 'Contact Us', to: '/contact/' },
  { label: 'Management', to: '/management/' },
  { label: 'Quality', to: '/quality/' },
  { label: 'Mission', to: '/mission/' },
]
