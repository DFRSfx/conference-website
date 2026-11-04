# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Authors (primary, until the submission phase closes):** students of the Research Methodologies class of the MSc in Computer Engineering at ISLA Gaia. Only this class can submit. They come to the site to learn what to submit, how (EasyChair), and by when.
- **Attendees (primary, from the decision phase to the conference):** people coming to the ISLA Gaia auditorium on 2 Dec 2026. They need date, place, programme and how to get there.
- **The organisers themselves:** the same students, split into teams, who use the site as the public record of what has been decided.

## Product Purpose

The public website of ISCCT2026, the International Student Conference on Computing and Technology: a one-day student-organised academic conference with submission and review of scientific papers and presentation in sessions.

The site's job changes with the calendar: first get the class to submit on time with clear rules, then inform and bring attendees to the auditorium. Success is every class author submitting by the deadline knowing the rules, and attendees arriving at the right room on the day.

## Positioning

A real scientific conference built by MSc students as part of their Research Methodologies course: the students run the call for papers, the review and the sessions themselves, with the course lecturer giving scientific and pedagogical advice. It is a learning exercise run with the standards of a real conference, not a generic event.

## Operating Context

- Conference: Wednesday 2 December 2026, ISLA Gaia auditorium, Vila Nova de Gaia, Portugal.
- Proposed calendar (from the organisers' team plan of 29 Oct 2026, still subject to confirmation): call for papers opens 5 Nov, submissions by 12 Nov, reviews and decisions 19 Nov, final versions 26 Nov. Rehearsal (25 Nov) and debrief (3 Dec) are internal and not published.
- Submissions and reviews are planned to run on EasyChair; the link is not yet available.
- Organising teams: Scientific Programme; Publication and Quality; Scientific Sessions; Technology and Website; Communication and Design; Organisation and Logistics (members in `src/content/teams.json`).
- The site is rebuilt on deploy; date status ("today", "next date") is computed at build time.

## Capabilities and Constraints

- Static Astro site, bilingual PT-PT (default) and EN. Content lives in `src/content/` (JSON and Markdown) and `src/config/site.ts`.
- Zero JS by default; small inline scripts only with a written justification (menu close, carousel controls).
- **Never invent facts.** Anything not confirmed by the organisers is shown as "A anunciar / To be announced", and empty sections hide until they have content. Proposed dates are labelled as proposals.
- Still undecided: submission guidelines (format, template, page limits, language, AI-use declaration), registration, programme, Scientific Programme Committee membership, publication of accepted papers, and the bilingual PT/EN policy.
- Official contact for now: a22609978@mail.islagaia.pt. No phone number.

## Brand Commitments

- Name: ISCCT2026, "International Student Conference on Computing and Technology". The ISCCT logo is being designed by the Communication and Design team; the current "IS" monogram is a placeholder.
- Host institution identity: ISLA Gaia. Official ISLA Gaia logo at `public/logos/isla-gaia.svg` (from islagaia.pt). The site follows the ISLA Gaia visual identity as reference (islagaia.pt and the ISLA campus booking site), as the user requested.
- Light theme only, matching ISLA Gaia.

## Evidence on Hand

- Team plan presentation of 29 Oct 2026 (organisers' internal document): calendar proposal, teams and members.
- Organising team names, published with the user's confirmation that everyone agrees to appear.
- Photography: Unsplash photos of Vila Nova de Gaia (real places) and illustrative photos of people, labelled as illustrative. No photo of the ISLA Gaia auditorium yet.
- Absent, must not be fabricated: keynote speakers, programme, fees, committee reviewers, news, testimonials, attendance or submission numbers, publication venue (ISBN/DOI).

## Product Principles

1. Confirmed or labelled: every fact on the site is confirmed by the organisers, or explicitly marked as proposed or to be announced.
2. Follow the calendar: the most useful next step (submit, then attend) leads the page, and it changes as the phases change.
3. The students are the story: the course-built, student-run nature is the conference's identity, not a footnote.
4. Fast and readable for everyone: static, light pages that work on any phone and pass AA.

## Accessibility & Inclusion

WCAG 2.x AA contrast, full keyboard navigation, visible focus, `prefers-reduced-motion` respected, semantic HTML, 44px touch targets, bilingual content with correct `lang` attributes.
