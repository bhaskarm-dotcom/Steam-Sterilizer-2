# Design System

Tokens live in `src/index.css` (`@theme`). All colours come from `docs/audit/brand-guidelines.md`.

## Colour
| Token | Hex | Use |
|---|---|---|
| `amber` | #edb820 | CTAs, accent bars, active nav, focus ring. Never used as text on white. |
| `ink` | #222222 | Header, hero, dark sections, headings |
| `ink-2` | #333333 | Body text |
| `text-muted` | #555555 | Secondary text (7.5:1 on white) |
| `brand-blue` | #009ad3 | Logo only (reserved) |
| `mist` / `line` | #f5f5f5 / #e5e5e5 | Surfaces and rules |
No gradients. Square corners (2px). One flat shadow style for hover elevation.

## Typography
Montserrat Variable (headings, nav, buttons) and Mulish Variable (body), self-hosted via `@fontsource-variable`. Fluid scale with `clamp()`: `.h-display` (hero, max 4rem), `.h-section` (max 2.5rem), `.h-card` (1.0625rem), `.eyebrow`. Body 17px.

## Spacing and layout
`.container-x` (max 80rem, gutters 1.25 → 2.5rem), `.section-y` (4rem → 6rem). Breakpoints: xs 576, sm 768, md 992, lg 1200, xl 1440.

## Components
`.btn` + `-primary | -dark | -outline | -outline-dark` (min-height 48px), `.card`, `.rule-amber`, `.link-u`, `Reveal`, `SectionHeading`, `PageHeader`, `Breadcrumb`, `Picture`, `Lightbox`, `EnquiryForm`.

## Animation guidelines
- Only `transform` and `opacity` are animated (plus the header height, a single 300 ms transition).
- Entrance: 0.6 s, `cubic-bezier(.16,1,.3,1)`, 24px rise, stagger ≤ 0.07 s per item, once per element.
- Page transition: 0.28 s fade/rise with no exit delay.
- GSAP ScrollTrigger is used only for the hero parallax (≥768px) and the three verified counters, and is loaded lazily.
- `prefers-reduced-motion`: Motion components render statically, GSAP is not started, and CSS durations are cut to ~0.
- No scroll-jacking, no looping animations.
