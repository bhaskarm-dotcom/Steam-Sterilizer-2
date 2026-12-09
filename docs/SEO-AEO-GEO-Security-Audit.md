# SEO · AEO · GEO · Security Audit – JB Brothers website

Audit date: 2026-12-09. Scope: the redesigned React site in this repository, audited as built (`dist/`) and served locally.
**Not audited:** the live domain (this build is not deployed yet), Google Search Console / Bing data, real AI-assistant answers about the company, or the production hosting configuration. Everything below that depends on those is marked as such.

Terms used: **SEO** = search-engine optimisation; **AEO** = answer-engine optimisation (being quoted as the direct answer by search snippets and assistants); **GEO** = generative-engine optimisation (being understood, trusted and cited by AI systems such as ChatGPT, Claude, Perplexity and Google AI Overviews).

---

## 1. Summary

| Area | Before this audit | After | Status |
|---|---|---|---|
| Content visible to a crawler that does **not** run JavaScript | **None.** All 43 pages were an empty `<div>`: 0 words, 0 headings, 0 structured data | Full page content on all 43 pages (e.g. home 1,170 words, product page 325, products 465, quality 277), 1 `<h1>` each, JSON-LD on every page | Fixed |
| Meta descriptions | 2 over 160 characters (196, 212), 13 under 70 | All ≤ 160; 1 under 70 (`/tray-dryer/`, 58, a "coming soon" page) | Fixed |
| Titles / canonicals / Open Graph | Present, unique | Unchanged, verified unique, no mismatches, 43/43 | Good |
| Structured data | Only in the browser (invisible to non-JS crawlers) | In the static HTML: Organization + WebSite on every page, Product on all 21 product pages, BreadcrumbList on inner pages | Fixed |
| `robots.txt` / `llms.txt` | `robots.txt` generic; no `llms.txt` | Explicit allow for major search and AI crawlers; `llms.txt` added | Fixed |
| Soft 404s | Unknown URLs returned the home page with status 200 | Real `404.html` (noindex), no catch-all rewrite | Fixed |
| Security headers | None defined | CSP, HSTS, nosniff, referrer, permissions, COOP, caching, for Netlify/Cloudflare (`public/_headers`) and Vercel (`vercel.json`) | Ready (needs host) |
| Dependency vulnerabilities | – | `npm audit`: 0 (production and dev) | Good |
| Hydration of pre-rendered pages | – | Clean on all 43 routes, including for visitors with reduced-motion on | Good |

Quality gates on the final build: ESLint clean · 75 automated tests pass · 0 axe-core accessibility violations on 15 pages · no overflow or console errors on 43 routes × 7 widths · form works under the production CSP with zero violations.

### One trade-off to know about
Pre-rendering fixed the largest SEO/AEO/GEO problem but cost some **mobile performance on the home page** in Lighthouse (simulated slow phone): Performance **86** (LCP 4.2 s), down from 98–100 before pre-rendering. Desktop home is 99. Product, products and contact pages are 88–97 on mobile. Accessibility, Best Practices and SEO are 100 on every page tested. I tried several fixes (smaller entry bundle, CSS-only hero entrance, font preloads, low-priority below-fold images, no first-load page transition) and could not isolate the remaining cause within the time spent. These are lab numbers on a throttled simulation, not real-visitor data; they should be re-measured on the real host (see §7).

---

## 2. SEO findings

**What was wrong**
1. **Empty HTML for crawlers (critical).** The site was client-rendered. Googlebot renders JavaScript (slowly and not always completely); Bing, social-link previewers and almost all AI crawlers do not. They saw a page with only a `<title>` and meta tags. *Fixed:* a build step now renders every route to static HTML (content, headings, internal links, JSON-LD) and the browser hydrates it.
2. **Descriptions** outside the useful 70–160 character range on 15 pages. *Fixed* via one shared source (`src/data/seoMeta.js`) so runtime and build-time text cannot drift.
3. **Soft 404s.** *Fixed* (see summary).
4. **Structured data only at runtime.** *Fixed* (`src/data/schema.js`, injected at build time; the runtime injection was removed to avoid duplicates).

**What was already good (verified):** one `<h1>` per page; unique titles (20–55 characters) and descriptions; canonical on every page matching the live-site URL convention (trailing slash); all 38 original URLs preserved so no redirects are needed; `lang="en-IN"`; descriptive alt text on every image; 1,863 internal links in static HTML; sitemap with all 43 URLs; Open Graph/Twitter tags on every page.

**Remaining recommendations**
- **Home `<title>` contains a typo carried over from the live site:** "Leading Food Processing *Machinary* Company". It was kept to preserve existing ranking signals, but "Machinary" is a misspelling users do not search for. Recommend correcting to "Machinery" (client decision).
- `sitemap.xml` `<lastmod>` is the build date for every URL. Use real content-change dates once the content workflow exists.
- Static HTML for **Our Clients** contains only the first 15 of 105 clients (pagination). If the full list should be crawlable, render all rows in the HTML and paginate visually.
- Several pages are thin by nature ("Coming Soon": Infrastructure, Network, Our Service, Tray dryer, Fruits & vegetable cutting machine). Consider `noindex` until content exists, or publish content.
- No `hreflang` is needed (single language). If export markets need other languages, plan for it.
- Submit the sitemap in Google Search Console and Bing Webmaster Tools after launch; verify indexing of the 43 URLs.

---

## 3. AEO findings (answer-engine optimisation)

AEO rewards short, factual, well-structured answers that match real questions.

**Strengths:** machine-readable facts are consistent and complete in structured data (name, address, phones, areas served). Product pages state capacities and specifications as labelled rows ("Capacity", "Process time", "Standard size") that answer engines can lift directly. Every page has a single clear H1 matching the topic, and headings are in logical order.

**Gaps**
- **No FAQ content.** There is no verified question-and-answer material on the live site, and none was invented (company rule: no fabricated content). Without it there is nothing for `FAQPage` markup or featured snippets to use. *Recommendation:* ask the client for 8–10 real customer questions with approved answers (e.g. capacity ranges, process times, export countries, how to request a quote) and add them to product and Export pages with `FAQPage` JSON-LD.
- **No dated or attributed content** (no "last updated", no author/company-person for MD's Desk). Answer engines prefer content with provenance.
- Product descriptions are bullet fragments copied from the 2018 site, with typos ("Sterllizer", "Mixuture", "Ribben"). These weaken snippet quality. Recommend a copy-edit pass **with client approval** (names are preserved verbatim today by project rule).
- **Conflicting company facts** on the live content (About Us describes "KARSANDAS BECHARDAS & SONS (KB)", a textile-machinery firm established 1945, while Vision says JB has operated "47 years"; MD's Desk says "Specialist for Plasting"). Answer engines resolve conflicts by distrusting the source. Resolving this is the single most valuable content fix.

---

## 4. GEO findings (generative-engine optimisation)

GEO is about whether AI systems can **reach**, **parse**, **trust** and **cite** the site.

| Factor | Finding |
|---|---|
| Crawler access | `robots.txt` now explicitly allows GPTBot, ChatGPT-User, OAI-SearchBot, ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended and Applebot-Extended. This is a policy choice; remove entries if the client prefers to opt out of AI training/search. |
| Readable without JavaScript | Yes, after the pre-rendering fix. This was the main blocker. |
| `llms.txt` | Added (`/llms.txt`): company summary, address, phones and links to all 21 products and key pages, generated from the site's own data. |
| Entity clarity | Organization JSON-LD with address, phones, fax, emails and `areaServed` (from the Export page). No `sameAs` links because the live site shows **no social or directory profiles**. |
| Trust and citation signals | **Weak.** No certifications, standards, case studies, named clients with outcomes, testimonials, awards (the 105 textile clients are only a name/city table), dated publications or external mentions. Per company rules none were invented. Recommend the client supply verifiable items (ISO/other certificates if held, a Google Business Profile, IndiaMART/TradeIndia profile links, case studies with permission). |
| Consistency (NAP) | Address and phones consistent. **Two different email addresses** appear on the live site (`kbsons@hotmail.com`, `j.b.brothers@hotmail.com`); both are published in structured data. Pick one canonical contact email. |
| Quotable facts | Capacities, sizes and process times are present per product. Add comparison-style content (e.g. "Batch vs continuous steam sterilizer") that AI systems like to cite. |
| Lighthouse "agentic browsing" category | Now 75 (was 50 before `llms.txt` and static content). Not a ranking factor; shown for reference. |

**Not tested:** real AI answers. I did not query ChatGPT, Perplexity, Gemini, etc. about JB Brothers (the new site is not public, so there is nothing for them to cite yet). Re-run a citation check 4–8 weeks after launch.

---

## 5. Security findings

**Applied / verified**
- **Dependencies:** `npm audit` reports 0 vulnerabilities (production and dev). Versions are locked by `package-lock.json`.
- **Secrets:** none in source or in the built bundle (scanned for API keys/tokens/private keys). `.env` is git-ignored; only `.env.example` is committed. The Formspree form ID in the bundle is public by design (it is part of the form's web address).
- **Source maps:** not published.
- **Injection:** the only `dangerouslySetInnerHTML` use is for JSON-LD built from the site's own static data, and `<` is escaped (`<`). No user input is ever rendered as HTML. No `eval`, no inline event handlers.
- **Third parties:** none at runtime except Formspree (form submission). No analytics, tracking pixels, ads or cookies. Fonts and all images/video are self-hosted.
- **Links:** no `target="_blank"` links (no `noopener` concerns); no plain `http://` URLs in source.
- **Content Security Policy** (strict: `script-src 'self'`, `connect-src 'self' https://formspree.io`, `frame-ancestors 'none'`, `object-src 'none'`, `base-uri 'self'`, `form-action` limited). **Tested in a real browser** across home, product, gallery, clients, products, the video page and the full enquiry flow: **zero violations**. One inline script left by React's renderer was found by this test and removed from the build.
- **Other headers:** `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` (camera, mic, geolocation, payment, USB disabled), `Strict-Transport-Security` (1 year), `Cross-Origin-Opener-Policy: same-origin`, immutable caching for hashed assets/images.
- **Forms:** HTTPS to Formspree only; client-side validation for UX; recipient is configured in Formspree (not in client code), so it cannot be changed by a visitor.

**Risks and recommendations**
1. **Headers are not active until deployed on a host that applies `_headers` / `vercel.json`.** Static file servers ignore them. Test with securityheaders.com and the browser console after deploy. If the host is Apache/Nginx, translate them to server config. HSTS requires HTTPS on the final domain.
2. **Spam / abuse of the form.** The client-side honeypot was removed (it silently blocked form-filler browser extensions). Protection now relies on Formspree. Enable **reCAPTCHA or Formspree spam rules**, restrict **allowed domains** to the production domain, and review the Spam folder (test messages were filtered there).
3. **Privacy:** visitor details are sent to and stored by Formspree. Add a short privacy notice and link it from the forms (needed for EU visitors given the export focus).
4. **Email harvesting:** two company email addresses and phone numbers are in plain HTML (they were public on the old site too). Spam risk is accepted; the Contact form is the preferred channel.
5. **Repository contents:** the repo includes `source-assets/` (original images), `docs/audit/` (client list, contact details). All are already public on the live site; if the repository is public, confirm the client is comfortable with that.
6. **CSP uses `style-src 'unsafe-inline'`** because the animation library applies inline styles. This is a known, low-risk trade-off (scripts are fully locked down).
7. Optional: add `/.well-known/security.txt` with a contact address.

**Not tested:** penetration testing, host/TLS configuration, DNS/email (SPF/DKIM/DMARC) for the company domain, Formspree account security (enable two-factor authentication there).

---

## 6. What changed in the code

| File | Change |
|---|---|
| `src/entry-server.jsx` (new), `scripts/prerender-meta.mjs` (rewritten), `package.json` build script | Static rendering of all 43 routes + head metadata + JSON-LD + `llms.txt` + real `404.html`; inlines lazy sections so content is plain HTML |
| `src/main.jsx` | Hydrates the pre-rendered markup |
| `src/data/schema.js`, `src/data/seoMeta.js` (new) | Structured data and shared meta descriptions |
| `src/hooks/useReducedMotion.js` (new) + 15 components | Hydration-safe reduced-motion handling (fixed a hydration error for reduced-motion visitors) |
| `src/components/layout/PageTransition.jsx` | No animation on first page load (content must be visible before hydration) |
| `src/components/home/Hero.jsx`, `src/index.css` | CSS-only hero entrance, visible-at-first-paint hero image |
| `src/components/common/Picture.jsx` | Low fetch priority for non-priority images |
| `public/robots.txt`, `public/_headers`, `public/_redirects`, `vercel.json` | AI-crawler rules, security headers, no soft-404 catch-all |
| `eslint.config.js` | Ignore generated `dist-ssr` |

Run `npm run build` (renders and writes everything) and `npm test` (75 tests).

---

## 7. Prioritised action list

**Before launch**
1. Deploy to the real host, then re-run Lighthouse against the live URL and check real-user speed. The home-mobile score (86) is the one open performance item; ideas in order: lighter animation library setup (LazyMotion), splitting the entry bundle further, trimming hero-adjacent images.
2. Confirm the host applies the security headers and serves `404.html` with a 404 status.
3. In Formspree: enable spam protection, restrict domains, confirm `bhaskarm@whitelabeliq.com` is the only recipient.
4. Decide on the home title spelling ("Machinary" → "Machinery").

**First month**
5. Resolve the conflicting company facts (About Us / Vision / MD's Desk) with the client.
6. Submit sitemap to Search Console and Bing; check indexing of all 43 URLs.
7. Collect real FAQs, certifications, profile links (Google Business Profile, trade directories) and add `FAQPage` / `sameAs` markup.

**Ongoing**
8. Re-test AI citation visibility 4–8 weeks after launch; add dated, attributed content; refresh `lastmod` accurately.
