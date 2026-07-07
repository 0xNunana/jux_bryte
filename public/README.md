# Public assets — placeholders

Replace these with real brand assets before launch. Filenames are referenced by
`app/layout.tsx` and `app/manifest.ts`, so keep the names or update those files.

Required:
- favicon.ico
- apple-touch-icon.png        (180×180)
- icon-192.png                (192×192, PWA)
- icon-512.png                (512×512, PWA)
- og-image.png                (1200×630, social share card)

Notes:
- All photographic imagery is currently loaded from Unsplash via next/image
  (allow-listed in next.config.ts). Swap for licensed brand photography and,
  if self-hosting, move files into /public and update the image paths.
- The logo is a placeholder wordmark + SVG mark in components/layout/Logo.tsx.
