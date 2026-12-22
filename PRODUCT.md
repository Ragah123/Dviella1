# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: travelers choosing a stay in Kemiling, Bandar Lampung — families and groups, couples, and leisure travelers (domestic and international). They are comparing three accommodations (the private Villa, Kirana, Tedja Family Room), checking photos, facilities, price, and date availability, then sending a reservation request. Secondary: the owner/admin, who reviews requests and confirms them manually.

## Product Purpose

An information-and-reservation website for DVIELLA, a lodging property. It introduces the brand, presents the Villa and two hotel options clearly enough for a guest to choose between them, shows photos/facilities/price/availability, and routes the guest into a WhatsApp reservation request. Success = a guest understands the options, trusts the property, and sends a well-formed reservation message that the owner can confirm.

## Positioning

A small, owner-run property in Kemiling, Bandar Lampung with three distinct accommodations under one brand — a private Villa plus two named hotel rooms (Kirana, which has a small private pool, and Tedja Family Room for families). Reservations are personal: confirmed by the owner over WhatsApp, not an automated instant-booking engine.

## Operating Context

- Guest browses (often on mobile), compares accommodations, checks an availability calendar per accommodation, then submits a reservation form that opens WhatsApp with a pre-filled message naming the accommodation and dates.
- Availability is tracked separately per accommodation: booking one must not block the others.
- A WhatsApp request is a request, not a confirmed booking, until the owner approves it.
- Bilingual: Bahasa Indonesia is the default, English available via switcher; switching language must not lose the selected accommodation or dates.

## Capabilities and Constraints

- Three accommodations: Villa (type: villa); Kirana and Tedja Family Room (type: hotel). Villa is presented before Hotel.
- Per-accommodation: gallery, description, capacity, bedrooms, facilities, house rules, pricing (weekday/weekend/holiday), availability.
- Reservation form → request summary → WhatsApp click-to-chat with the accommodation name and dates encoded.
- Reservation statuses (owner side): Pending, Confirmed, Cancelled. Confirmed dates block that accommodation only.
- Stack (existing): Next.js (App Router) + Tailwind CSS. Phase 1 is static (statically exported, deployed to GitHub Pages at base path /Dviella1). Intended backend for later phases: Supabase (data, auth, storage). Current build has no server at request time.
- Multilingual, responsive (desktop/tablet/mobile), modern browsers, basic SEO (titles, descriptions, alt text), image lazy-loading.

## Brand Commitments

- Name: **DVIELLA** (binding).
- Tagline: "Discover Dviella. Experience Comfort. Create Memories." (binding).
- Location is a fact: Kemiling, Bandar Lampung, Indonesia.
- The content must not claim facilities or services the owner has not confirmed.

## Evidence on Hand

- Source of truth: PRD v1.1 (`PRD_DVIELLA_Villa_Hotel_v1.1.docx` in repo).
- NOT yet available from owner (must not be fabricated as final): real photos of Villa/Kirana/Tedja; exact capacity, bedroom/bed configuration; full facility lists; real weekday/weekend/holiday prices and extra fees; the real reservation WhatsApp number; exact address/Google Maps coordinates; check-in/out times and cancellation rules; whether each accommodation is a single unit or several identical units; official logo and social accounts.
- Current site uses clearly-marked PLACEHOLDER data (Unsplash photos, example prices, WhatsApp number 628000000000) in `lib/accommodations.js` and `lib/site-config.js`.
- Testimonials: only owner-approved reviews may show; current ones are placeholders.

## Product Principles

1. **Choosing is the job.** Make the three accommodations easy to tell apart and compare; Kirana's small pool is a real differentiator and should read at a glance.
2. **Honest by default.** Never present unconfirmed facilities, prices, or reviews as final; placeholder data stays visibly provisional and easy to replace.
3. **The request must be clean.** Every path to reserve produces a WhatsApp message that names the accommodation and dates, so the owner can act on it.
4. **Separate availability.** Dates are per-accommodation; nothing about one accommodation's booking may imply another's.
5. **Two languages, one state.** ID default and EN are equal; switching language preserves the guest's selection.

## Accessibility & Inclusion

Readable contrast and type sizes, keyboard-reachable interactive controls (nav, language switch, gallery lightbox, calendar, form), meaningful alt text, and motion that does not impede use. Bilingual content (ID/EN) is a first-class requirement, not an afterthought.
