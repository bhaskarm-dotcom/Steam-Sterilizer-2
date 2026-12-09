# Brand Guidelines (extracted from the live site)

## Logo
- `logo_white-1.png` (937×192, transparent PNG): blue **JB** monogram + white wordmark. It is designed for **dark backgrounds**; the white lettering is invisible on white. The live header places it on a dark/transparent banner.
- `icon_white.png` / `icon.png` (512×512): JB monogram. Favicon on live site: `cropped-icon` (32/180/192/270 px).
- The new site uses the **unaltered** file on charcoal surfaces only. It is never recoloured, stretched or redrawn.

## Colours (sampled from theme CSS and logo pixels)
| Role | Hex | Source |
|---|---|---|
| Brand amber (accent, CTAs, hovers, links) | `#edb820` | 66 uses in theme `main.css`; customizer accent |
| Logo blue | `#009ad3` | pixel-sampled from logo |
| Charcoal (page-title bars, dark sections) | `#222222` | customizer `.page-title` |
| Dark text | `#333333` | body text |
| Neutral greys | `#f5f5f5`, `#e5e5e5`, `#8d8e92` | theme neutrals |
| White | `#ffffff` | |

Ignored (WordPress core presets, not brand): `#32373c`, `#fcb900`, `#0693e3`, etc.

Contrast notes (WCAG): amber `#edb820` on charcoal `#222` ≈ 8.9:1 (pass). Charcoal text on amber ≈ 8.9:1 (pass). Amber text on white ≈ 1.8:1 (fail), so amber is used as a fill or accent bar on light backgrounds, never as text. Logo blue on white ≈ 3.1:1, so it is used for graphics/large elements only.

## Typography (live)
- Headings and nav: **Montserrat** (500/700). Body: **Muli** (now **Mulish** on Google Fonts, the renamed same family). The new site self-hosts Montserrat + Mulish variable fonts via `@fontsource-variable`.

## Imagery on the live site
Spice photography banners (stock), product photos on white 500×500, page title banners 1920×600 (stock industrial), client logos.
