# JB Brothers – Website

Redesigned website for **JB Brothers**, a food processing machinery manufacturer in Ahmedabad, Gujarat, India (steam sterilizers, ETO sterilizers, MBR fumigation machines, blenders, dryers and more).

**Live (Vercel):** https://steam-sterilizer-2.vercel.app/

This is a redesign, not a rebranding. The original logo, brand colours, page structure, URLs, products and company content from steamsterilizer.in are preserved. Nothing was invented: where the live site has no content (for example some "Coming Soon" pages) the new site says so.

## What's inside

- **43 pages:** home, about, 21 product pages (original URLs), industries (+4 detail pages), management, quality, export, mission, vision, MD's desk, R&D, infrastructure, network, our clients (paginated list), gallery (lightbox), contact, feedback, 404.
- **Forms:** contact/enquiry and feedback, validated in the browser and sent through [Formspree](https://formspree.io). A branded thank-you panel replaces the form on success.
- **Animation:** Motion for React and GSAP ScrollTrigger (split-text and blur reveals, magnetic buttons, tilt, spotlight cards, logo loop, scroll-linked effects). Touch devices and visitors who prefer reduced motion get a calm, static experience.
- **Accessibility:** semantic HTML, keyboard-accessible menus, visible focus, labelled forms, WCAG-oriented colour contrast (axe-core: 0 violations on the pages tested).
- **SEO / AEO / GEO:** every route is pre-rendered to static HTML (content, headings, links, JSON-LD) and then hydrated, so search and AI crawlers that don't run JavaScript still read the full page. Also: unique titles/descriptions/canonicals, Open Graph, sitemap, `robots.txt` (search and AI crawlers allowed), `llms.txt`, real 404 page.
- **Security:** strict Content-Security-Policy and other headers (`public/_headers` and `vercel.json`), no third-party scripts or cookies, `npm audit` clean.

## Stack

React 19 · Vite 8 · Tailwind CSS 4 · React Router 7 · Motion for React · GSAP + ScrollTrigger · Lucide icons · Vitest + Testing Library. Fonts (Montserrat, Mulish) and all images are self-hosted.

## Getting started

Requires Node.js 20 or newer.

```bash
npm install
cp .env.example .env     # then set VITE_FORMSPREE_FORM_ID (see "Forms" below)
npm run dev              # development server
```

| Command | What it does |
|---|---|
| `npm run dev` | Local development server (client-rendered). |
| `npm run build` | Production build: generates the sitemap, builds the app, builds the server renderer, then pre-renders all 43 routes (content + metadata + JSON-LD), `llms.txt` and `404.html` into `dist/`. |
| `npm run preview` | Serves `dist/` locally to check the production build. |
| `npm test` | 75 automated tests (data integrity vs the live site, utilities, forms, navigation states, a smoke render of every route). |
| `npm run lint` | ESLint over source, scripts and tests. |
| `npm run optimize-images` | Regenerates responsive WebP images in `public/images/` from `source-assets/` and the manifest in `src/data/imageManifest.json`. |

If `npm install` hangs on a restrictive network, try `NODE_OPTIONS="--dns-result-order=ipv4first --no-network-family-autoselection"`.

## Project structure

```
src/
  components/
    layout/    Header, MobileMenu, ProductMegaMenu, Footer, PageTransition, ScrollProgress…
    common/    Button, Seo, SectionHeading, Picture, Lightbox, EnquiryForm, ThankYou, Pagination, animation helpers…
    home/      Hero and the home-page sections
    products/  ProductCard, ProductGallery, ProductSpecifications, RelatedProducts
  pages/       One file per page type (Home, ProductDetails, Clients, Contact…)
  data/        All content: products, clients, gallery, industries, navigation, site copy, schema, meta descriptions
  hooks/       useReducedMotion (hydration-safe), useFinePointer, useParallax, useSpotlight, useScrolled
  utils/       Form validation and submission (enquiry.js), spec parsing, image srcsets
  entry-server.jsx   Build-time renderer used by the pre-render step
scripts/       Sitemap, image optimisation, and the pre-render step (prerender-meta.mjs)
tests/         Vitest suites
public/        robots.txt, security headers, redirects, optimised images, product video
source-assets/ Original images downloaded from the live site
docs/          Audit and design documentation (see below)
```

Edit copy in `src/data/*`. The text there is carried over verbatim from the live site, including its original spelling.

## Forms (Formspree)

Both forms post to Formspree. Set your form ID at build time:

```bash
VITE_FORMSPREE_FORM_ID=your_form_id
```

The recipient address is configured in your Formspree form settings, not in the code. Without an ID the forms fall back to opening the visitor's email app with a pre-filled message. `.env` is git-ignored; set the same variable in your hosting provider's environment settings. Details: [`docs/enquiry-integration.md`](docs/enquiry-integration.md).

## Deployment

Static hosting. `npm run build` produces everything in `dist/`; every route has its own pre-rendered `index.html`, so no catch-all rewrite is used and unknown URLs get a real 404.

- **Vercel:** `vercel.json` includes headers and redirects. Add `VITE_FORMSPREE_FORM_ID` under Project → Settings → Environment Variables.
- **Netlify / Cloudflare Pages:** `public/_headers` and `public/_redirects` are included.
- Security headers only take effect on a host that applies these files. After deploying, verify them (for example with securityheaders.com).
- All original URLs are unchanged (`docs/audit/existing-urls.md`), so no redirects are needed apart from `/wp-sitemap.xml` and `/home`.

## Documentation

- [`docs/SEO-AEO-GEO-Security-Audit.md`](docs/SEO-AEO-GEO-Security-Audit.md): SEO, AEO, GEO and security findings, measurements, and next steps
- [`docs/final-report.md`](docs/final-report.md): build report (pages, components, testing, outstanding issues)
- [`docs/design-system.md`](docs/design-system.md): colours, typography, components, animation rules
- [`docs/enquiry-integration.md`](docs/enquiry-integration.md): form and Formspree setup
- [`docs/audit/`](docs/audit/): Phase 1 audit of the original site (pages, products, assets, brand, URLs)

## Known issues and decisions pending

- The original site's About Us, Mission and MD's Desk text contains conflicting or template-residue wording (a textile company named "KB", "Specialist for Plasting"). It is preserved as published and needs the client's confirmation.
- Two different contact emails appear on the original site; both are kept as public contact details. Forms deliver only to the Formspree recipient.
- The home page title keeps the original spelling "Machinary"; correcting it to "Machinery" is a client decision.
- On a simulated slow phone, Lighthouse scores the home page mobile Performance in the high 80s to mid 90s (LCP about 3–4 s); other pages and desktop score higher. Accessibility, Best Practices and SEO are 100. Re-measure on real-user data after launch.
- The product photographs are mostly 500 px catalogue images from the original site; new photography would improve the look.

## Content rules

No invented products, specifications, clients, certifications, statistics or testimonials. Everything shown comes from the original website. Where information is missing, the page says "coming soon".
