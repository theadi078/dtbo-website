# DTBO Pvt. Ltd. — Design System & Frontend Handoff

**Theme:** Architectural Minimal (Espresso Charcoal + Slate Teal)  
**Maintainer:** Aditya Gupta (`css/common.css`, `css/home.css`, `js/main.js`, `index.html`)  
**Tech Stack:** Semantic HTML5, CSS3, Vanilla ES6 JS, Bootstrap 5.3.3 (CDN), Bootstrap Icons 1.11.3 (CDN), Google Fonts (`Plus Jakarta Sans` 600/700/800 & `Inter` 400/500/600).

> Do **not** modify `:root` tokens or shared layout rules inside `css/common.css` without coordinating with the team. Add page-specific styles in your own stylesheet (e.g., `css/services.css`, `css/about.css`, `css/contact.css`) and load it **after** `css/common.css`.

---

## 1. Exact Page Filenames & Ownership

| Owner | Files | Routing / Notes |
| --- | --- | --- |
| **Aditya Gupta** | `index.html`, `css/common.css`, `css/home.css`, `js/main.js`, `DESIGN_SYSTEM_HANDOFF.md` | Shared system, header, footer, Home page |
| **Govind Vishwakarma** | `services.html`, `service-detail.html` | Reusable detail view linked via `service-detail.html?service=1` through `?service=4` |
| **Arati Nannaware** | `about.html`, `contact.html` | Company overview, frontend-validated enquiry form, contact details, FAQ accordion |

---

## 2. Color Palette (`:root` in `css/common.css`)

| Role | Token | Hex / Value | Usage |
| --- | --- | --- | --- |
| Primary | `--dtbo-primary` | `#1E2428` | Headings, wordmark, footer BG, dark surfaces |
| Primary Dark | `--dtbo-primary-dark` | `#14191C` | Footer logo box & deep contrast surfaces |
| Accent / CTA | `--dtbo-accent` | `#2C5F66` | Primary buttons, active nav, icons, checkmarks |
| Accent Hover | `--dtbo-accent-hover` | `#214A50` | Primary button & link hover state |
| Dark-BG Teal | `--dtbo-teal-dark-bg` | `#6EA3AA` | Logo dot & SVG highlights on dark surfaces |
| Footer Icon Tint | `--dtbo-footer-icon-tint` | `#9EC4C9` | Footer contact icons & social hover border/icon |
| Soft Tint | `--dtbo-soft-tint` | `#EDF2F3` | Eyebrow pills, icon boxes, nav hover fill, active FAQ |
| Main Background | `--dtbo-bg-main` | `#FFFFFF` | Primary page & card background |
| Alt Section BG | `--dtbo-bg-alt` | `#F6F5F2` | Alternate sections, subpage headers, metric panels |
| Body Text | `--dtbo-text-body` | `#22272B` | Paragraphs & standard copy |
| Muted Text | `--dtbo-text-muted` | `#52595E` | Secondary copy, subtitles, captions |
| Border / Divider | `--dtbo-border` | `#DFE0DC` | Card borders, navbar divider, input borders |
| Card Hover Border | `--dtbo-border-hover` | `#C8CBC6` | Card hover border |
| Placeholder Badge | `--dtbo-badge-bg` / `text` / `border` | `#FEF3C7` / `#92400E` / `#FCD34D` | `.placeholder-tag` |
| Form Error | `--dtbo-form-error` | `#B42318` | Invalid input border, focus halo, error text |
| Footer Text | `--dtbo-footer-text` | `#D6DADA` | Footer body & links |
| Footer Muted | `--dtbo-footer-muted` | `#C5CBCB` | Footer bottom bar & `[Placeholder]` markers |
| Footer Divider | `--dtbo-footer-divider` | `rgba(255, 255, 255, 0.14)` | Bottom bar top rule |
| Social Border | `--dtbo-footer-social-border` | `rgba(255, 255, 255, 0.22)` | Footer social icon rings |

Do not invent extra accent colors or leave default Bootstrap green/red feedback visible.

---

## 3. Typography

- **Headings (`h1`–`h4`):** `'Plus Jakarta Sans', system-ui, -apple-system, sans-serif` (600, 700, 800)
- **Body, nav, labels, buttons:** `'Inter', system-ui, -apple-system, sans-serif` (400, 500, 600)
- **Hero H1:** `clamp(1.9rem, 4.2vw, 3rem)`, line-height `1.15`, letter-spacing `-0.02em`
- **Section H2:** `clamp(1.6rem, 3vw, 2.15rem)`, line-height `1.25`
- **Card H3:** `1.25rem` (~20px)
- **Body:** `16px` (`1rem`), line-height `1.6` (keep all `<p>` elements >= `14px`)
- **Eyebrow / Caption:** `13px` uppercase eyebrow (`0.04em` tracking) / `14px` caption
- **Readable long-form container:** Apply `.prose-narrow` (`max-width: 65ch`) on About and Service Detail text blocks.

---

## 4. Button Specs

- **Shape:** `border-radius: 8px` (do not turn primary CTAs into pills).
- **Default sizing:** `padding: 12px 24px`, `font-size: 15px`, SemiBold (`600`).
- **Compact header CTA:** Add `.btn-dtbo-sm` (`padding: 9px 18px`, `font-size: 14px`).
- **Variants:**
  - `.btn-dtbo-primary` — Solid `#2C5F66`, white text, hover `#214A50` + lift shadow
  - `.btn-dtbo-outline` — Transparent, `1.5px solid #1E2428`, hover fills `#1E2428`
  - `.btn-dtbo-light` — Solid `#FFFFFF`, `#1E2428` text (dark banners)
  - `.btn-dtbo-outline-light` — Transparent, translucent white border, white text (dark banners)
- **Button group helper:** Wrap paired buttons in `.dtbo-btn-group` so they automatically stretch to `100%` width on screens `<= 420px`.
- **Rule:** Maximum **1 primary + 1 outline** button per banner or section.

---

## 5. Header & Footer Reuse Rules

Copy the exact blocks in `index.html` wrapped between:
```html
<!-- COPY VERBATIM TO ALL PAGES -->
...
<!-- END COPY VERBATIM TO ALL PAGES -->