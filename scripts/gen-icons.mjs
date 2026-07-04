#!/usr/bin/env node
/**
 * PWA icon generator.
 *
 * Reads public/icons/icon.svg and writes PNGs at every size listed in
 * public/manifest.json. Also writes apple-touch-icon.png (180×180) and a
 * favicon.png at 32×32.
 *
 * Usage:
 *   npm install --save-dev sharp
 *   node scripts/gen-icons.mjs
 *
 * No CLI flags — sizes are hardcoded against the manifest spec.
 */

import { readFile, writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const ICONS_DIR = resolve(ROOT, "public", "icons");
const SVG_PATH = resolve(ICONS_DIR, "icon.svg");

const SIZES = [72, 96, 128, 144, 152, 192, 384, 512];
const SPECIAL = [
  { name: "apple-touch-icon.png", size: 180 },
  { name: "favicon-32.png", size: 32 },
];

async function main() {
  let sharp;
  try {
    ({ default: sharp } = await import("sharp"));
  } catch {
    console.error(
      "✗ The `sharp` package is required.\n  Run:  npm install --save-dev sharp\n"
    );
    process.exit(1);
  }

  if (!existsSync(SVG_PATH)) {
    console.error(`✗ Source SVG not found: ${SVG_PATH}`);
    process.exit(1);
  }
  if (!existsSync(ICONS_DIR)) {
    await mkdir(ICONS_DIR, { recursive: true });
  }

  const svgBuffer = await readFile(SVG_PATH);
  console.log(`→ Reading ${SVG_PATH}`);

  for (const size of SIZES) {
    const out = resolve(ICONS_DIR, `icon-${size}.png`);
    await sharp(svgBuffer, { density: Math.max(96, size * 4) })
      .resize(size, size, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png({ compressionLevel: 9 })
      .toFile(out);
    console.log(`  ✓ ${out}`);
  }

  for (const { name, size } of SPECIAL) {
    const out = resolve(ICONS_DIR, name);
    await sharp(svgBuffer, { density: Math.max(96, size * 4) })
      .resize(size, size, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png({ compressionLevel: 9 })
      .toFile(out);
    console.log(`  ✓ ${out}`);
  }

  // Write a favicon.ico fallback (PNG bytes named .ico — most modern browsers accept it,
  // but for a real .ico container, use the png-to-ico npm package).
  const faviconOut = resolve(ROOT, "public", "favicon.ico");
  await sharp(svgBuffer, { density: 384 })
    .resize(48, 48, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png({ compressionLevel: 9 })
    .toFile(faviconOut);
  console.log(`  ✓ ${faviconOut}  (PNG bytes; for a true .ico container, run \`npx png-to-ico public/icons/icon-128.png > public/favicon.ico\`)`);

  console.log("\n✓ Done. Commit the new PNGs.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
