---
name: ISCCT2026
description: The logbook of an international academic conference, adhering to the official ISLA Gaia Brand Identity Manual (DIN typography & Pantone 505 C / Pantone Black C color system).
colors:
  isla-crimson: "#762123"      # PANTONE 505 C 100% (RGB 118 33 35)
  isla-crimson-soft: "#ba9183" # PANTONE 505 C 40% (RGB 186 145 131)
  isla-black-90: "#414142"     # PANTONE Black C 90% (RGB 65 65 66)
  isla-black-45: "#9d9fa2"     # PANTONE Black C 45% (RGB 157 159 162)
  bg-paper: "#fcfbfb"
  surface-soft: "#f4f3f2"
  surface-warm: "#eee8e5"
  ink-charcoal: "#2b2b2c"
typography:
  display:
    fontFamily: "DIN, D-DIN, DINish, Tahoma, Verdana, Arial, sans-serif"
    fontSize: "clamp(2.125rem, 1.3rem + 2.6vw, 3.5rem)"
    fontWeight: 900
    lineHeight: 1.02
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "DIN, D-DIN, DINish, Tahoma, Verdana, Arial, sans-serif"
    fontSize: "clamp(1.875rem, 1.6rem + 1.3vw, 2.625rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.015em"
  title:
    fontFamily: "DIN, D-DIN, DINish, Tahoma, Verdana, Arial, sans-serif"
    fontSize: "clamp(1.1875rem, 1.12rem + 0.3vw, 1.3125rem)"
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: "-0.005em"
  body:
    fontFamily: "DIN, D-DIN, DINish, Tahoma, Verdana, Arial, sans-serif"
    fontSize: "clamp(1rem, 0.97rem + 0.15vw, 1.0625rem)"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "DIN, D-DIN, DINish, Tahoma, Verdana, Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.25
rounded:
  sm: "6px"
  md: "10px"
spacing:
  s-1: "4px"
  s-2: "8px"
  s-3: "12px"
  s-4: "16px"
  s-5: "24px"
  s-6: "32px"
  s-7: "48px"
  s-8: "72px"
  s-9: "112px"
components:
  button-primary:
    backgroundColor: "{colors.isla-crimson}"
    textColor: "#ffffff"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "8px 24px"
    height: "44px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.isla-black-90}"
    rounded: "{rounded.sm}"
    padding: "8px 24px"
    height: "44px"
  button-inverse:
    backgroundColor: "#ffffff"
    textColor: "{colors.isla-crimson}"
    rounded: "{rounded.sm}"
    padding: "8px 32px"
    height: "52px"
  badge-now:
    backgroundColor: "{colors.isla-crimson}"
    textColor: "#ffffff"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "1px 9px"
  badge-tentative:
    backgroundColor: "transparent"
    textColor: "{colors.isla-black-45}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "1px 9px"
  panel:
    backgroundColor: "{colors.surface-soft}"
    rounded: "{rounded.md}"
    padding: "24px"
  nav-link:
    textColor: "{colors.isla-black-90}"
    height: "44px"
    padding: "0 12px"
---

# Design System: ISCCT2026

## Overview

**Creative North Star: "O Caderno de Bordo" (The Logbook)**

The site is the logbook of an international academic conference hosted by ISLA Gaia. Every page reads like a well-kept log entry: what is confirmed is stated plainly and set with weight; what is still pending is written down as pending in its own quieter voice.

The visual language follows the **ISLA Gaia Graphic Standards Manual (Manual de Normas Gráficas)**:
- **DIN Typography**: DIN Black for powerful display titles, DIN Bold for section titles, DIN Medium for navigation and interactive controls, and DIN Regular/Light for body and captions.
- **Institutional Pantone Palette**: PANTONE 505 C 100% (#762123) and PANTONE 505 C 40% (#ba9183) paired with PANTONE Black C 90% (#414142) and PANTONE Black C 45% (#9d9fa2).

## Colors

Official brand colours from the ISLA Gaia Manual de Normas:

### Institutional Palette
- **PANTONE 505 C 100%** (`#762123`, RGB 118 33 35): primary action (filled buttons, header CTA), "now" markers, focus rings, primary links, and hero accent bands. Contrast on white is **10.8:1** (exceeds WCAG AAA).
- **PANTONE 505 C 40%** (`#ba9183`, RGB 186 145 131): warm secondary accent, subtle badges, callout borders, and warm decorative highlights.
- **PANTONE Black C 90%** (`#414142`, RGB 65 65 66): body typography, primary headings, dark contrast surfaces (footer, keynote speaker bands). Contrast on white is **10.3:1** (exceeds WCAG AAA).
- **PANTONE Black C 45%** (`#9d9fa2`, RGB 157 159 162): timeline axis, button borders, table dividers, secondary metadata.

### Surfaces & Neutrals
- **Luminous Paper** (`#fcfbfb`): soft clean background canvas.
- **Mineral Surface** (`#f4f3f2`): cards, table alternate rows, panels.
- **Warm Surface** (`#eee8e5`): highlighted callout panels.
- **Dark Ink** (`#2b2b2c` / `#414142`): footer and high-contrast section bands.

## Typography

**Official Family:** DIN (self-hosted WOFF2 files in `public/fonts/`):
- `din-light.woff2` (300)
- `din-regular.woff2` (400)
- `din-medium.woff2` (500)
- `din-bold.woff2` (700)
- `din-black.woff2` (800/900)

**Fallback Hierarchy (Official Manual Recommendation):**
`'DIN', 'D-DIN', 'DINish', Tahoma, Verdana, Arial, sans-serif`

### Hierarchy
- **Display** (DIN Black 900, clamp(2.125rem → 3.5rem), 1.02): main hero title and primary numbers.
- **Headline** (DIN Bold 700, clamp(1.875rem → 2.625rem), 1.08): section headings.
- **Title** (DIN Medium 500, clamp(1.1875rem → 1.3125rem), 1.25): cards, tracks, dates.
- **Body** (DIN Regular 400, clamp(1rem → 1.0625rem), 1.55): running text, held to 66ch.
- **Label / UI** (DIN Medium 500, 0.875rem): buttons, badges, nav links.
