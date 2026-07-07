# JUXBRYTE — Corporate Website

Production-grade corporate website for **JUXBRYTE**, a Ghanaian logistics, trading and
distribution company. Built with Next.js 15 (App Router), React 19, TypeScript,
TailwindCSS v4, Mantine UI v8, Framer Motion and Lucide.

---

## Quick start

```bash
npm install
cp .env.example .env.local   # then fill in values
npm run dev                  # http://localhost:3000
```

Build for production:

```bash
npm run build
npm run start
```

> **Node:** use Node 18.18+ (Node 20 LTS recommended).

---

## Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical base URL — powers metadata, sitemap, robots, Open Graph. |
| `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT` | Where the contact form POSTs JSON. Leave empty to simulate success in demos. |

---

## Rebranding (the two files that matter)

Brand values are centralised so a rebrand is a two-file edit:

1. **`app/globals.css`** — colour tokens under `:root` / `.dark` and the
   `--brand-*` variables (signal amber, freight blue, ink). Change these to
   recolour the entire site. Radii, header height and the "readout" label style
   also live here.
2. **`components/providers/theme.ts`** — the Mantine theme (colour tuples +
   font wiring). Keep it in sync with the CSS tokens so Mantine components
   (form inputs, accordion) match.

Fonts are injected in `app/layout.tsx` via `next/font` and exposed as
`--font-archivo` (display), `--font-inter` (body) and `--font-plex-mono` (data).
Swap the imports there to change typography.

Text content and links live in **`constants/index.ts`** (company info, contact
details, socials) and **`data/*.ts`** (services, stats, testimonials, FAQs, etc.).

The logo is a placeholder in **`components/layout/Logo.tsx`** — replace with the
real mark. Image/icon placeholders are documented in `public/README.md`.

---

## Architecture

Feature-based, server-components-by-default:

```
app/                 Routes, layouts, metadata, sitemap/robots/manifest
  layout.tsx         Root: fonts, Mantine, providers, chrome, JSON-LD
  page.tsx           Home
  about/             About page
  services/          Services listing + [slug] detail (SSG)
  contact/           Contact page
components/
  layout/            Navbar, Footer, MegaMenu, ScrollToTop, WhatsApp, Loading
  ui/                Reusable primitives (Button, Reveal, cards, counters…)
  providers/         Mantine provider + theme + colour-scheme bridge
features/            Page sections grouped by page (home / about / services / contact)
hooks/               useScrollPosition, usePrefersReducedMotion, useMediaQuery
lib/                 utils, animation variants, SEO helpers
types/               Shared TypeScript interfaces
constants/           Site + contact + social constants
data/                Structured content (services, stats, testimonials, …)
public/              Static assets (placeholders — see public/README.md)
```

### Key decisions
- **Server Components by default**; client components (`"use client"`) only where
  interaction/animation requires it (nav, sliders, counters, form).
- **Dark mode** is driven by Mantine's colour scheme, bridged to Tailwind's
  `.dark` class in `components/providers/Providers.tsx`.
- **Animation** is centralised in `lib/animations.ts` and surfaced through a
  single `<Reveal>` / `<RevealItem>` wrapper that respects
  `prefers-reduced-motion`.
- **SEO**: per-page metadata via `lib/seo.ts` (`pageMetadata`), plus Organization
  and Service JSON-LD, a generated `sitemap.xml`, `robots.txt` and PWA manifest.
- **Accessibility**: semantic landmarks, keyboard-navigable menus, focus-visible
  styles, reduced-motion support, AA-minded contrast on brand tokens.

---

## Notes & things to wire before launch

- **Images** come from Unsplash via `next/image` (allow-listed in
  `next.config.ts`). Replace with licensed brand photography for production.
- **Contact form**: set `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT` or replace the fetch
  in `features/contact/ContactForm.tsx` with a Route Handler / email provider.
- **Map**: `features/contact/MapPlaceholder.tsx` is a styled placeholder — drop in
  an embedded Google Map / Mapbox once you have a key and the real coordinates
  (`constants/index.ts → CONTACT.coordinates`).
- **Package versions** in `package.json` reflect the target stack; run
  `npm install` to resolve exact compatible releases, and adjust if a newer
  patch is required.
- All company details (phone, email, address, hours) in `constants/index.ts` are
  placeholders — replace with the real values.
