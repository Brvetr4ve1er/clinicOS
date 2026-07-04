# PWA Icons — Omni-Diabétologie

This folder contains the icons referenced by `public/manifest.json` and the root layout.

## Files

| File | Purpose | Status |
|---|---|---|
| `icon.svg` | Master monogram, viewBox 512×512, scalable, declared in manifest with `purpose: "any maskable"` | ✅ Provided (Phase 1 placeholder) |
| `icon-72.png` | PWA install icon (legacy) | ⚠️ Generate from SVG |
| `icon-96.png` | PWA install icon | ⚠️ Generate from SVG |
| `icon-128.png` | PWA install icon | ⚠️ Generate from SVG |
| `icon-144.png` | Windows tile | ⚠️ Generate from SVG |
| `icon-152.png` | iOS install | ⚠️ Generate from SVG |
| `icon-192.png` | Manifest minimum + apple-touch | ⚠️ Generate from SVG |
| `icon-384.png` | Splash medium | ⚠️ Generate from SVG |
| `icon-512.png` | Manifest minimum maskable + splash high-res | ⚠️ Generate from SVG |
| `apple-touch-icon.png` | iOS home-screen 180×180 | ⚠️ Generate from SVG |

PNG bytes are NOT committed because raster generation requires a binary tool (sharp / ImageMagick).
The manifest still validates with the SVG entry alone — most modern browsers honor the SVG.
For a passing Lighthouse PWA score (≥95), generate the PNGs once and commit them.

## Generate PNGs from the SVG

A ready-to-run script lives at `scripts/gen-icons.mjs`. It uses the `sharp` package.

```bash
# 1. Install sharp as a dev dependency
npm install --save-dev sharp

# 2. Generate all sizes from public/icons/icon.svg
node scripts/gen-icons.mjs

# 3. Commit the resulting PNGs
git add public/icons/*.png && git commit -m "chore(pwa): generate PWA icon set"
```

The script reads `public/icons/icon.svg` and writes PNGs at every size listed in `manifest.json`.

## Alternative: ImageMagick one-liner

If you'd rather not pull in `sharp`:

```bash
cd public/icons
for size in 72 96 128 144 152 180 192 384 512; do
  magick icon.svg -resize ${size}x${size} -background none icon-${size}.png
done
mv icon-180.png apple-touch-icon.png
```

## Generating a `favicon.ico`

Browsers still hit `/favicon.ico`. Generate one from the 32px raster:

```bash
magick icon.svg -resize 32x32 -background none ../favicon.ico
```

Or in JS land:

```bash
npx png-to-ico public/icons/icon-128.png > public/favicon.ico
```

## Design notes

- Primary green `#1A6B5A` background with subtle gradient.
- White serif "BC" monogram (matches the brand display font, Playfair Display).
- Subtle WhatsApp-green pulse line at the bottom hints at the heartbeat / instant-message dual identity of the cabinet.
- 96px corner radius reads as `rounded-2xl` at any size — matches the design system.
- Maskable safe area: all content fits within the central 80% of the canvas (~410×410 around the center).
- When real brand assets land, replace this SVG and rerun the generator.
