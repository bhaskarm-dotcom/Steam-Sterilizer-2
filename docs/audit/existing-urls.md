# Existing URLs → New route map

All existing URLs are kept **identically** (flat slugs, trailing slash tolerated), so no permanent redirects are required for the pages below. Server-level note: configure the host to serve `index.html` for all paths (SPA fallback); `public/_redirects` and `vercel.json` are included.

| Existing URL | New route | Notes |
|---|---|---|
| / | / | Home |
| /about-us/ | /about-us/ | |
| /products/ | /products/ | listing |
| /<product-slug>/ (21) | /<product-slug>/ | see products-inventory.md |
| /management/ | /management/ | |
| /quality/ | /quality/ | Quality Objective + Policy |
| /export/ | /export/ | |
| /infrastructure/ | /infrastructure/ | "Coming Soon" |
| /mission/ | /mission/ | |
| /network/ | /network/ | "Coming Soon" |
| /vision/ | /vision/ | |
| /mds-desk/ | /mds-desk/ | |
| /r-d/ | /r-d/ | |
| /our-clients/ | /our-clients/ | |
| /gallery/ | /gallery/ | |
| /our-service/ | /our-service/ | empty on live site → "Coming Soon" state |
| /feedback/ | /feedback/ | |
| /contact/ | /contact/ | |
| /wp-sitemap.xml | /sitemap.xml | **301** → /sitemap.xml (in `_redirects`) |
| /feed/, /comments/feed/ , /xmlrpc.php, /wp-json/ | n/a | WordPress-only. 410/404 acceptable. |
| /category/*, /?p= posts (8 demo posts) | n/a | demo content, not migrated |

## New routes (not on the live site)
- /industries/ — new index page for the four homepage "What We Do" categories (Food, Textile, Fabrication, Chemical Vessel).
- /industries/food-industry/, /industries/textile-industry/, /industries/fabrication/, /industries/chemical-vessel/.
