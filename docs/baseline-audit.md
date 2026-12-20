# Technical Baseline Audit — Phase 1

- **Audit Date:** 2026-12-20
- **Baseline Branch:** `main`
- **Baseline Commit SHA:** `2a9fe128aa6336bc45ae6fb0dc4041cce7656ab5`
- **Feature Branch:** `feat/portfolio-client-acquisition`
- **Canonical Production Domain:** `https://www.sunkanmiolowonishaye.dev`

## 1. Confirmed Framework & Dependency Versions (`package.json`)

- `next`: `16.4.6` (App Router, Turbopack, `cacheComponents: true`, `partialPrefetching: true`)
- `react` / `react-dom`: `19.3.0`
- `tailwindcss` / `@tailwindcss/turbopack`: `4.3.3`
- `typescript`: `^5`
- `lucide-react`: `^1.78.0`
- `resend`: installed (contact form backend)
- `@vercel/analytics`: installed (`<Analytics />` in `src/app/layout.tsx`)

## 2. Route Inventory (20 Build Routes)

| Route | Type | Purpose |
|---|---|---|
| `/` | Static | Homepage (Hero, AgencyBanner, TechnicalSkills, BrandingShowcase, Projects, Services, MidPageCta, About, FAQ, Contact) |
| `/projects` | Static | Portfolio with category filters & case-study modal |
| `/contact` | Static | Dedicated contact page & Resend-backed inquiry form |
| `/partnership` | Static | Upwork & SK PROJECTS engagement models |
| `/about` | Static | Curriculum Vitae, credentials & experience timeline |
| `/agency` | Static | SK PROJECTS studio overview |
| `/workflow` | Static | Workflow hub (3 core workflows + 4-step methodology) |
| `/workflow/construction-branding` | Static | Construction branding workflow |
| `/workflow/construction-systems` | Static | Construction systems & IoT telemetry workflow |
| `/workflow/project-management` | Static | Technical project management workflow |
| `/api/contact` | Dynamic | `POST` Resend email handler (admin alert + sender confirmation) |
| `/sitemap.xml` | Dynamic | 10 canonical public URLs |
| `/robots.txt` | Static | Search + AI crawler directives & sitemap reference |
| `/manifest.webmanifest` | Static | Web App Manifest |
| `/opengraph-image`, `/twitter-image` | Static | 1200x630 generated social preview images |
| `/llms.txt`, `/llms-full.txt` | Static (`public/`) | GEO / LLM structured context files |

## 3. Environment Variable Names (Values Redacted)

- `RESEND_API_KEY` (server-only)
- `CONTACT_FROM_EMAIL` (server-only, fallback `Sunkanmi Olowonishaye <info@sunkanmiolowonishaye.dev>`)
- `CONTACT_TO_EMAIL` (server-only, fallback `info@sunkanmiolowonishaye.dev`)

## 4. Analytics & Tracking Inventory

- **Google Analytics 4:** `G-DWP92WGK1R` (Stream ID `16488197152`) via `gtag.js` in `src/app/layout.tsx`
- **Google Tag Manager:** `GTM-W5DZPK72` via inline bootstrap + `<noscript>` iframe in `src/app/layout.tsx`
- **Vercel Web Analytics:** `<Analytics />` from `@vercel/analytics/next`
- **Custom Lead Events (`src/lib/analytics.ts`):** `contact_form_submit`, `whatsapp_click`, `phone_call_click`, `email_click`, `upwork_click`, `agency_click`, `contact_cta_click`, plus standard GA4 `generate_lead` (no PII transmitted)

## 5. Verified Phase 1 Defect Audit (Repository Confirmation)

| Ticket | Priority | Confirmed Location | Root Cause |
|---|---|---|---|
| `C01` | P0 | `src/components/ProjectsSection.tsx:326` | Modal inquiry link used `href="#contact"`, which has no visible target on `/projects`. |
| `S03` | P2 | `src/components/BrandingShowcase.tsx:101`, `src/components/AgencyBanner.tsx:48` | Local `#contact` and `#projects` anchors break on `/workflow/construction-branding` and `/agency`. |
| `A01` | P1 | `src/components/ContactSection.tsx` | Form labels lacked `htmlFor`; controls lacked `id`, `name`, `autoComplete`. |
| `C02` | P1 | `src/components/ContactSection.tsx` | Scope defaulted to construction hardware with only 5 narrow options. |
| `A02` | P1 | `src/components/ProjectsSection.tsx` | Project cards used clickable `<div>` without keyboard-accessible semantics. |
| `A03` | P1 | `src/components/ProjectsSection.tsx` | Case study modal lacked `role="dialog"`, `aria-modal`, `aria-labelledby`, Escape close, and focus restoration. |
| `A04` | P1 | `src/components/Footer.tsx:103`, `ContactSection.tsx:301` | `text-zinc-500` on `bg-zinc-950` fell below WCAG 2.2 AA 4.5:1 contrast. |
| `A05` | P2 | `src/components/TechnicalSkillsSection.tsx:229-253` | Heading level skipped from `<h2>` directly to `<h4>`. |
| `A06` | P1 | `src/components/TechnicalSkillsSection.tsx`, `ScrollReveal.tsx` | Marquee triple-duplicated skills in accessibility tree; `ScrollReveal` did not respect `prefers-reduced-motion`. |
| `A07` / `C08` | P2 | `src/components/Navbar.tsx` | Missing skip-to-content link; duplicate `Partnership` link in desktop nav; mobile drawer lacked `aria-expanded`/`aria-controls`/Escape close. |
| `S02` | P2 | `about`, `contact`, `partnership`, `workflow` pages | Duplicate `"| Sunkanmi Olowonishaye"` suffix caused by layout title template. |
| `M02` | P1 | `src/components/FloatingContactWidget.tsx` | Fixed bottom-left widget needed safe-area spacing and Escape close. |
