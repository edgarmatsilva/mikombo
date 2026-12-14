# Mikombo logo

Two discs, A (blue) and B (orange), overlapping where the mix happens. The two "o" in the wordmark are the same discs.

The Mikombo name and logo are not covered by the code license (GPL-3.0). Forks must use their own name and logo.

## Files

| File | Use |
|---|---|
| `mikombo-symbol.svg` | The icon, with the centre dots. 96 px and up. |
| `mikombo-symbol-plain.svg` | No dots. 48-64 px. |
| `mikombo-symbol-small.svg` | Thicker rings, no dots. 32 px and below (also `icons/favicon.svg`). |
| `mikombo-symbol-maskable.svg` | Full-bleed square, for maskable icons. |
| `mikombo-symbol-mono-white.svg`, `-mono-black.svg` | One colour, transparent background. The front disc covers the back one, with a gap. |
| `mikombo-wordmark-dark.svg` | Wordmark for dark backgrounds. `-light` for light backgrounds; `-white`, `-black` for one colour. |
| `mikombo-lockup-horizontal-*.svg`, `mikombo-lockup-stacked-*.svg` | Icon and wordmark together. `dark` / `light` = background they go on. |
| `og-image.svg` | Source of `icons/og-image.png` (1200×630 share image). |

Letters are outlines (no font needed). Wordmark: Space Grotesk Bold, letter-spacing −0.03 em; dots only at 40 px and up.

Colours: tile `#111214`; on dark: text `#efeeea`, A `#5aa9ff`, B `#ff9f43`; on light: text `#121316`, A `#3d8fe8`, B `#f08a2a`.

## In the app

```html
<link rel="icon" href="icons/favicon.ico" sizes="any">
<link rel="icon" href="icons/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
```

```json
"icons": [
  { "src": "icons/icon-192.png", "sizes": "192x192", "type": "image/png", "purpose": "any" },
  { "src": "icons/icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any" },
  { "src": "icons/icon-maskable-192.png", "sizes": "192x192", "type": "image/png", "purpose": "maskable" },
  { "src": "icons/icon-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable" },
  { "src": "icons/icon-monochrome-192.png", "sizes": "192x192", "type": "image/png", "purpose": "monochrome" },
  { "src": "icons/icon-monochrome-512.png", "sizes": "512x512", "type": "image/png", "purpose": "monochrome" }
]
```

## Rebuilding

`build/` has the scripts that made these files: `measure.js` measures the approved wordmark in Chromium with the real font, `gen.py` writes the SVGs (fontTools), `raster.js` renders the PNGs (Playwright).
