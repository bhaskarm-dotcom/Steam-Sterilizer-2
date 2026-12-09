# JB Brothers – website redesign (React)

Stack: React 19, Vite 8, Tailwind CSS 4, React Router 7, Motion for React, GSAP + ScrollTrigger, Lucide.

```bash
npm install
npm run dev            # local dev
npm run build          # sitemap + production build + per-route static <head> metadata (dist/)
npm run preview        # serve dist/ locally
npm run test            # 75 automated tests (Vitest + Testing Library)
npm run lint            # ESLint over src, scripts and tests
npm run optimize-images   # regenerate WebP from source-assets/ (needs sharp)
```

Behind a restrictive network, if `npm install` hangs, try `NODE_OPTIONS="--dns-result-order=ipv4first --no-network-family-autoselection"`.

## Where things are
- `src/data/*`: all content (products, clients, site copy, navigation). **Verbatim from steamsterilizer.in.** Edit copy here.
- `docs/audit/*`: Phase 1 inventories. `docs/design-system.md`, `docs/enquiry-integration.md`, `docs/final-report.md`.
- `source-assets/`: original images downloaded from the live site. `public/images/`: generated WebP.

## Deploy
Static hosting with SPA fallback. `public/_redirects` (Netlify/Cloudflare) and `vercel.json` are included. Set `VITE_ENQUIRY_ENDPOINT` to connect the form (see `docs/enquiry-integration.md`). Keep old URLs: all live URLs are unchanged (`docs/audit/existing-urls.md`).

## Tests
`tests/` covers: data integrity vs the live site (21 products, names/slugs/order, images on disk, 105 clients, sitemap/nav links), utilities (validation, spec parsing, image srcsets, Formspree payload, mailto fallback to bhaskarm@whitelabeliq.com), components (enquiry form flow incl. thank-you panel, pagination, active nav states, product pages) and a smoke render of all 43 routes.
