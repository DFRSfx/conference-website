---
name: ISCCT2026
description: The logbook of a student-run conference, in ISLA Gaia crimson and slate.
colors:
  isla-crimson: "#a50624"
  crimson-blush: "#fde8ec"
  crimson-tinted-white: "#fff7f8"
  rosy-paper: "#fffcfc"
  slate-mist: "#f1f5f9"
  slate-hairline: "#e2e8f0"
  slate-axis: "#64748b"
  slate-graphite: "#475569"
  ink-navy: "#0f172a"
  ink-link-rose: "#fda4af"
  ink-quiet: "#cbd5e1"
typography:
  display:
    fontFamily: "Atkinson Hyperlegible Next, Atkinson fallback, system-ui, sans-serif"
    fontSize: "clamp(2.125rem, 1.3rem + 2.6vw, 3.5rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Atkinson Hyperlegible Next, Atkinson fallback, system-ui, sans-serif"
    fontSize: "clamp(1.875rem, 1.6rem + 1.3vw, 2.625rem)"
    fontWeight: 750
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Atkinson Hyperlegible Next, Atkinson fallback, system-ui, sans-serif"
    fontSize: "clamp(1.1875rem, 1.12rem + 0.3vw, 1.3125rem)"
    fontWeight: 750
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Atkinson Hyperlegible Next, Atkinson fallback, system-ui, sans-serif"
    fontSize: "clamp(1rem, 0.97rem + 0.15vw, 1.0625rem)"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Atkinson Hyperlegible Next, Atkinson fallback, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 650
    lineHeight: 1.3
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
    textColor: "{colors.crimson-tinted-white}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "8px 24px"
    height: "44px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink-navy}"
    rounded: "{rounded.sm}"
    padding: "8px 24px"
    height: "44px"
  button-inverse:
    backgroundColor: "{colors.crimson-tinted-white}"
    textColor: "{colors.isla-crimson}"
    rounded: "{rounded.sm}"
    padding: "8px 32px"
    height: "52px"
  badge-now:
    backgroundColor: "{colors.isla-crimson}"
    textColor: "{colors.crimson-tinted-white}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "1px 9px"
  badge-tentative:
    backgroundColor: "transparent"
    textColor: "{colors.slate-graphite}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "1px 9px"
  panel:
    backgroundColor: "{colors.slate-mist}"
    rounded: "{rounded.md}"
    padding: "24px"
  nav-link:
    textColor: "{colors.ink-navy}"
    height: "44px"
    padding: "0 12px"
---

# Design System: ISCCT2026

## Overview

**Creative North Star: "O Caderno de Bordo" (The Logbook)**

The site is the logbook of a conference being built by students in real time. Every page reads like a well-kept log entry: what is confirmed is stated plainly and set with weight; what is still pending is written down as pending, in its own quieter voice, never hidden and never dressed up. The system's honesty is its aesthetic. A proposed date looks proposed, an empty section disappears, and the crimson is spent only on the one thing that matters now.

It borrows its institutional colours from ISLA Gaia, the host: crimson on white, with slate greys for structure, so the conference reads as part of the school. Density is low and the rhythm is calm: bands of white, slate mist, deep ink and one crimson band take turns, so each section has its own ground without any decoration. Components are restrained and precise: flat, small corners, no shadows at rest, structure carried by rules (hairlines and thick 2px ink lines) rather than by boxes.

Typography does the heavy lifting. A single humanist face built for legibility, Atkinson Hyperlegible Next, carries everything from the 800-weight headline to the 14px labels; hierarchy comes from size and weight steps, never from a second family or decorative caps.

**Key Characteristics:**
- Confirmed facts in weight, pending facts in a marked, quieter voice.
- One accent (ISLA crimson) reserved for the primary action and "now".
- Flat surfaces; depth only from band colour and a single floating-menu shadow.
- Rules, not boxes: 2px ink lines open sections, hairlines divide rows.
- One typeface, many weights; sentence case everywhere.

## Colors

An institutional palette: ISLA crimson against white and slate, with a deep ink navy for the heaviest bands.

### Primary
- **ISLA Crimson** (#a50624): the primary action (filled buttons, header CTA), the "now" markers (today line, next-date badge, next event on the timeline), focus rings, links and the closing call-to-action band. 7.9:1 on white.
- **Crimson Blush** (#fde8ec): hover wash behind outlined and inverse buttons, the active item in the A–Z index.
- **Crimson-Tinted White** (#fff7f8): text and icons on crimson, and the inverse button face. Never pure white.

### Neutral
- **Rosy Paper** (#fffcfc): the page background; white with an imperceptible crimson tint.
- **Slate Mist** (#f1f5f9): alternating section bands, side panels, page headers that carry a photo.
- **Slate Hairline** (#e2e8f0): row dividers, header and table borders.
- **Slate Axis** (#64748b): timeline axis, outlined-button borders, the outline of "proposed" badges. 4.8:1, enough for UI strokes.
- **Slate Graphite** (#475569): secondary text, labels, captions, credits. 7.6:1.
- **Ink Navy** (#0f172a): body text and headings; also the background of the student-organisers band and the footer.
- **Ink Quiet** (#cbd5e1) and **Ink Link Rose** (#fda4af): secondary text and links on Ink Navy surfaces (12:1 and 9.4:1).

### Named Rules
**The One Signal Rule.** Crimson marks only the primary action and what is happening now. If two crimson things compete on one screen, one of them is wrong.

**The Tinted White Rule.** No pure #ffffff past the token block: text on crimson or ink uses the tinted whites.

**The Proposed Is Not Confirmed Rule.** A tentative fact is outlined (transparent badge with a Slate Axis ring, or "(proposta)" in graphite), never filled. Fill is for what is certain or current.

## Typography

**Display Font:** Atkinson Hyperlegible Next (self-hosted variable woff2, 200–800), falling back to a metric-adjusted Segoe UI/Arial, then system-ui.
**Body Font:** the same family.

**Character:** a humanist sans drawn by the Braille Institute for legibility, which suits a bilingual academic site that must work for every reader. Personality comes from weight range (400 body to 800 hero) and tight negative tracking on large sizes.

### Hierarchy
- **Display** (800, clamp(2.125rem → 3.5rem), 1.02): the home hero title only, with the acronym as a first line at half size.
- **Headline** (750, clamp(1.875rem → 2.625rem), 1.08): section titles in bands; the student-organisers band steps up to clamp(2.375rem → 3.75rem) and the facts band steps down to clamp(1.5rem → 1.875rem) to give the page rhythm.
- **Title** (750, clamp(1.1875rem → 1.3125rem), 1.3): card and team titles, programme session titles, timeline dates.
- **Body** (400, clamp(1rem → 1.0625rem), 1.6): running text, held to 66ch.
- **Label** (650, 0.875rem): badges, captions, nav group headings. Sentence case, untracked.

### Named Rules
**The No Eyebrow Rule.** No small label above a heading, no tracked capitals. The heading carries its own weight.

**The Balanced Heading Rule.** Headings use `text-wrap: balance` and `overflow-wrap: break-word`; body uses `text-wrap: pretty`.

## Layout

A centred container capped at 76rem with a fluid gutter (1rem → 2.5rem, never smaller than the safe-area inset). The home page is a sequence of full-bleed bands, each with its own ground: rosy paper hero, slate mist facts, an optional timeline, ink navy organisers, paper venue, an optional news band, and a crimson closing band. Inner pages use a left-aligned page head (breadcrumb, h1 up to 18ch, lead up to 52ch), then content with an optional sticky 20rem side panel from 60–64rem up.

Spacing follows an 8px-based scale (4, 8, 12, 16, 24, 32, 48, 72, 112px); bands breathe at 72px top and bottom. Grids use `repeat(auto-fit, minmax(min(Xrem, 100%), 1fr))` so they collapse to one column without breakpoints, and image tracks are always `minmax(0, 1fr)`. Breakpoints in use: 40rem (header CTA appears), 48rem (two-column definition rows), 52rem (timeline turns horizontal), 60–64rem (two-column page layouts), 68rem (desktop navigation).

## Elevation & Depth

The system is flat. Depth comes from the alternation of band colours (paper, slate mist, ink, crimson) and from 2px ink rules that open each block. There is exactly one shadow, on the only element that floats over content: the desktop navigation dropdown.

### Shadow Vocabulary
- **Floating menu** (`box-shadow: 0 12px 32px -12px rgb(15 23 42 / 0.22)`): desktop nav dropdown panels only.

### Named Rules
**The Flat Page Rule.** Nothing on the page casts a shadow. If a card seems to need one, use a band colour or a rule instead.

**The Dashed Is Undecided Rule.** The dashed outline is reserved for the Pending block: content that is not yet decided. Nothing confirmed ever gets a dashed edge.

## Shapes

Small, consistent corners: 6px on controls (buttons, badges, the A–Z index, the logo plate) and 10px on surfaces (panels, photos, the carousel, topic blocks). Text blocks have no corners at all; they are opened by a 2px Ink Navy top rule or divided by 1px hairlines. Photos carry a 1px inner outline of black at 10% so they hold their edge on any ground. On the timeline, a multi-day event becomes a bar the length of the event; a single-day event (the current conference) stays a ring. The "Pendente" block is the one dashed outline in the system: a dashed 1px Slate Axis border marks content that is not yet decided.

## Components

Restrained and precise: flat, small radius, no shadow, every control at least 44px tall, press feedback by scaling to 0.96.

### Buttons
- **Shape:** gently rounded (6px), 44px minimum height, 650 weight label, no wrap.
- **Primary:** ISLA Crimson fill with crimson-tinted white text. One per screen region: the call for papers or the submit link.
- **Secondary:** transparent with a 1.5px Slate Axis border and Ink Navy text; the border darkens to Ink Navy on hover.
- **Inverse:** crimson-tinted white face with crimson text, 52px tall, used only on the crimson band (save the date / add to calendar).
- **On ink:** outlined in Ink Quiet with Ink-on text, for the organisers band.
- **Hover / Focus / Active:** hover only on fine pointers (`hover: hover` and `pointer: fine`); 3px focus outline in ISLA Crimson (tinted white on dark bands), offset 3px; `:active` scales to 0.96 over 160ms with a strong ease-out.

### Badges
- **Now:** ISLA Crimson fill, tinted white label ("Próxima data", "Atualizado a 4 nov").
- **Proposed:** transparent with a 1px Slate Axis ring and Slate Graphite label ("Proposta").
- **Neutral:** Slate Mist fill with Ink Navy label ("A anunciar", "Concluído"); on Slate Mist bands it switches to a Rosy Paper fill so it stays visible.

### Cards / Containers
- **Corner Style:** 10px.
- **Background:** Slate Mist on paper (panels), Rosy Paper on Slate Mist (topic blocks, publication aside).
- **Shadow Strategy:** none; see Elevation & Depth.
- **Border:** none; structure comes from the 2px top rule on content blocks.
- **Internal Padding:** 24px.

### Navigation
- **Desktop (68rem and up):** three groups (Conference, Submissions, Take part); pages without confirmed content (Registration, Programme, News, Publications, Presentation guidelines) are left out of the menu and the sitemap and carry noindex until they have content; groups open as native `<details>` panels (exclusive), with a 6px-radius item hover in Slate Mist and the current page in crimson. The current top-level item gets a 2px crimson underline. Language switch ("EN"/"PT" with the full name as hidden text) and the primary CTA sit on the right; on the call-for-papers page the CTA points to the next step (submission guidelines) instead of itself. The bar wraps to a second line rather than clipping when text is enlarged. The brand name stays visible at every width.
- **Mobile:** one `<details>` disclosure labelled "Menu" that becomes "Fechar/Close" when open; the primary CTA sits at the top of the panel, then the groups expanded as plain lists with graphite group headings.
- Works without JavaScript; a ~0.4 KB inline script adds Escape and click-outside closing.

### Timeline (signature component)
The conference calendar drawn to scale on a 2px Slate Axis line: done stretch in Ink Navy, the build date as a crimson line with an "Atualizado a 4 nov" badge (never "Hoje", which would go stale between builds), events as 14px rings (filled ink when done, crimson when next), labels alternating above and below. Horizontal from 52rem, vertical below. Proposed dates carry "(proposta)". Where a detailed date list follows on the same page, the timeline is `aria-hidden` so screen readers do not hear the dates twice. The axis draws in on scroll with CSS scroll-driven animation where supported, and is static under reduced motion.

### Pending block (signature component)
The logbook's "still to be defined" entry: a 10px-radius block with a dashed 1px Slate Axis border, graphite text, a title with a neutral "A anunciar" badge, one row per pending item with the responsible organising team on the right, and the contact email at the end. One canonical list (submission guidelines); other pages link to it instead of repeating it.

### Photo carousel
Native horizontal scroll-snap track with 10px corners and a bottom caption on an opaque ink scrim (place or "illustrative" label plus photographer credit), solid under the whole text block so it holds AA on bright photos. A small script adds previous/next, a counter (announced only on user action) and a 6s autoplay that pauses on hover, focus or a visible pause button, and never runs under reduced motion.

## Do's and Don'ts

### Do:
- **Do** state confirmed facts in Ink Navy at title or body weight, and mark everything else as "A anunciar / To be announced" or "Proposta".
- **Do** keep crimson (#a50624) to the primary action and the "now" markers.
- **Do** open content blocks with a 2px Ink Navy rule and divide rows with 1px Slate Hairline.
- **Do** keep every interactive element at 44px minimum, with a visible 3px focus outline.
- **Do** gate hover styles behind `(hover: hover) and (pointer: fine)` and give every pressable element a 0.96 press scale.
- **Do** label illustrative photos as illustrative and credit every photographer.

### Don't:
- **Don't** add an eyebrow or tracked-capitals label above a heading.
- **Don't** use pure #ffffff past the token block, or literal colours outside `tokens.css`.
- **Don't** add shadows to cards, photos or buttons; the dropdown is the only floating surface.
- **Don't** add a dark mode; the site is light-only, like ISLA Gaia.
- **Don't** invent figures, testimonials, speakers or logos to fill a section; hide the section until it has content.
- **Don't** use em or en dashes in copy, arrows glued to link text, or middle-dot-joined meta strings.
