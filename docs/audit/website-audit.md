# Website Audit – steamsterilizer.in (JB Brothers)

Audit date: 2026-12-09. Method: read-only. The homepage HTML, the public WordPress REST API (`/wp-json/wp/v2/pages|posts|media`), the WP sitemap, `robots.txt` and theme CSS were fetched. Nothing on the live site was modified.

## Platform
- WordPress 6.3.15, theme "Nah" (ThemeFlat), WPBakery (Visual Composer 5.1.1), Slider Revolution 5.4.5.1, Contact Form 7 5.7.3.
- Site title: "JB Brothers – Leading Food Processing Machinary Company" (spelling as live).
- Last content edits on pages: Jan–Feb 2018. Client logos added June 2020.

## Key findings
1. **38 pages, 21 products** (each product is a WP *page*, flat URL, no `/product/` prefix). Details in `pages-inventory.md` / `products-inventory.md`.
2. **The live site has no Industries, Food Industry, Textile Industry, Fabrication, Chemical Vessel, Gallery-content, or MD's Desk menu items.**
   - The four industries exist only as a homepage "What We Do" icon row (Food Insustry [sic], Textile Industry, Fabrication, Chemical Vessal [sic]) with *no descriptions and no links*.
   - `/gallery/`, `/products/`, `/our-service/` exist as pages with empty content (rendered by theme templates / WPBakery grid).
   - `/mds-desk/`, `/vision/`, `/about-us/`, `/r-d/`, `/our-clients/`, `/contact/`, `/feedback/` exist but are only linked from the footer or the homepage.
3. **Header menu (verbatim order):** Home · Products ▾ (21 items) · Management · Quality · Export · Infrastructure · Mission · Network.
   **Footer menus:** About Us, R & D, Vision, Our Clients, Export | Feedback, Contact Us, Management, Quality, Mission.
4. **"Coming Soon" pages:** Infrastructure, Network, Tray dryer, Fruits & vegetable Cutting machine. They are preserved as honest "details coming soon" states and nothing is invented.
5. **8 blog posts** (March 2017) are unmodified theme-demo leftovers ("Here are some pictures of our jobs Electric did…"). They are not JB content, are not in the menu, and are not migrated. Flagged for client confirmation.
6. **97 media files from 2017/03 and ~70 from 2016** are theme-demo assets and are not used.
7. **Homepage contents:** banner "FOOD PROCESSING MACHINERY" over a spice photograph; three featured sterilizers (Continuous 01, Batch 02, Semi Continuous 03); "What We Do" (4 industries); Gallery (19 product photos, "View All Gallery"); MD's Desk; Our Clients (15 logos). The testimonial and "about" slots are empty on the live site.
8. **Contact form:** the only form is a CF7 "Feedback" form (Name, Address, Phone, Fax, Email, Comments). The Contact page itself has address/phone/email only.

## Content-quality issues found (preserved verbatim, flagged for client review)
- About Us describes **KARSANDAS BECHARDAS & SONS (KB)**, a textile processing and woollen machinery firm established 1945, which is inconsistent with the JB Food Processing Machinery positioning elsewhere. Preserved as-is, in the About page only, under its own heading.
- Mission page text says "We do not want to manufacture only bags" and refers to "KB". Preserved.
- MD's Desk / Vision refer to "Specialist for Plasting for all type job" (likely template residue). Preserved.
- Vision says "export import from last 47 years".
- Two different email addresses: `kbsons@hotmail.com` (Contact page) and `j.b.brothers@hotmail.com` (footer). Both preserved, with their original contexts.
- Typos in product names ("Sterllizer", "Mixuture", "Ribben", "Chatni") are preserved because the brief says to keep product names exactly. URL slugs are preserved too.
- Home banner product captions use "Sterlizer" spelling, a third variant.
- Rotary dryer page HTML has malformed `<li` tags that hid two features. These were recovered from the raw source.

## SEO (existing)
- Title: "JB Brothers – Leading Food Processing Machinary Company". No custom meta description found. No Yoast/RankMath. Sitemap: `/wp-sitemap.xml` (WP core). robots.txt allows all except /wp-admin/.
- Canonical URLs are trailing-slash. The new site keeps this convention.
