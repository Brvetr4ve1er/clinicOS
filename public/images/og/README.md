# OG Images — Omni-Diabétologie

Open Graph + Twitter Card images for social sharing.

## Files

| File | Use | Status |
|---|---|---|
| `og-default.svg` | Master 1200×630 fallback OG card | ✅ Provided |
| `og-default.jpg` | What `metadata.ts` references — must exist at build time | ⚠️ Generate from SVG |

## Why a JPG is needed

Open Graph spec requires absolute pixel dimensions and most scrapers (Facebook, Twitter, WhatsApp, LinkedIn)
prefer raster JPG/PNG over SVG. Convert once and commit:

```bash
# With sharp (recommended — matches the icon pipeline)
node -e "require('sharp')('public/images/og/og-default.svg').jpeg({quality:85}).toFile('public/images/og/og-default.jpg')"

# Or with ImageMagick
magick public/images/og/og-default.svg -quality 85 public/images/og/og-default.jpg
```

## Per-page OG images

Article and service pages get a default-shared OG unless they pass their own `ogImage` to
`buildPageMetadata()`. To create a per-article card, drop a file in this folder named after the
post slug:

```
/public/images/og/<slug>.jpg
```

and pass `ogImage: "/images/og/<slug>.jpg"` to `buildPageMetadata()`.

## Future: dynamic OG via App Router

Phase 2 may switch to `app/og/route.tsx` with Next's `ImageResponse` for fully dynamic per-page
cards. Phase 1 sticks to a single static fallback to keep edge bundle small.
