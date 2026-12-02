# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: Vite + React (JavaScript) with hand-authored CSS. Chosen because it is fast to run locally, componentises the booking/cart interaction cleanly, and is ready for `vite-plugin-pwa` when the demo becomes an installable PWA. No CSS framework, so the pinned design system stays literal.

## Users

Two audiences share this one surface.

- **Visitor (primary in the narrative):** a Guayaquil professional, 28–45, who wants a weekend away from the heat and the city; researches on their phone, decides on emotion, books a spot online.
- **Prospect (secondary, the reason the demo exists):** the owner of a small retreat, beach hostel, spa, or wellness studio in coastal Ecuador who needs a site that sells an experience and currently books through Instagram DMs.

## Product Purpose

MAREA is a demo brand for a surf-and-wellness retreat house near Olón, Santa Elena (about two hours from Guayaquil). It sells a small number of weekend retreats with limited spots. The landing exists to prove that a well-made site can turn desire into a reservation, and to show prospective clients what their own wellness business could look like.

Success: a visitor understands the offer in one viewport, feels the coast, and can reserve a spot without leaving the page.

## Positioning

Not a hotel and not a spa: a curated retreat house that runs a handful of themed weekends a year, each with a fixed date, a fixed number of spots, and a clear promise. Scarcity is real and visible, not a marketing device.

## Operating Context

- The business runs 6 retreats a year, 10–14 spots each, priced per person for a 2–4 night stay.
- Bookings are the core transaction; there is no physical product.
- The visual language is pinned by the client's prototype (see Brand Commitments).
- The demo must look like a real brand; the portfolio pitch is a single discreet layer, never the page's main voice.

## Capabilities and Constraints

Confirmed for this build:

- Single-page landing with anchored sections.
- A booking interaction: selecting a retreat adds it to a local "cupos" counter and opens the reservation form prefilled.
- Local-only state; no backend, no real payments. The form confirms locally and says so.
- Spanish (Ecuador) copy throughout.
- Responsive down to 360px; later installable as a PWA, so mobile-first composition matters now.

Open decisions:

- Real retreat dates, prices, and capacity are illustrative and must be replaced before any real launch.
- No real photography of the house exists yet; stock imagery stands in and must be swapped for the property's own photos.

## Brand Commitments

- **Name:** MAREA.
- **Voice:** calm, sensory, confident; short sentences; Spanish Ecuador, no hype.
- **Pinned design system (from the client's prototype):** Forest `#01472e`, Sage `#ccd5ae`, Olive `#e9edc9`, Cream `#fefae0`, Moss `#a3b18a`; Anton for display, Inter for body/utility; uppercase tracked labels; extreme rounding (5rem sections, 2.5–3rem cards/images); fixed SVG noise at 0.04; motion cubic-bezier `(0.16, 1, 0.3, 1)`; dark text is always Forest.
- **Tropical translation (approved this session):** cream/sand carries more of the page, a clay/terracotta accent is allowed for emphasis, and imagery is coastal jungle rather than cold forest.

## Evidence on Hand

- No real testimonials, prices, dates, or property photos. Everything commercial is illustrative and must be labelled or replaced.
- Design direction comes from the client's written prototype summary (palette, type, motion, layout).

## Product Principles

1. Sell the sensation first, the logistics second; the coast must be felt before a price is read.
2. Scarcity is honest: show spots left because they are genuinely few.
3. One clear action — reserve a spot — repeated at every decision point.
4. The demo stays a real brand; the portfolio layer is quiet and optional.
5. Tropical light and texture over cold minimalism.

## Accessibility & Inclusion

- WCAG AA contrast on all text, including labels on Sage/Olive.
- Full keyboard operation for nav, cards, booking form, and the demo panel.
- Motion respects `prefers-reduced-motion`; reveals and parallax degrade to visible content.
