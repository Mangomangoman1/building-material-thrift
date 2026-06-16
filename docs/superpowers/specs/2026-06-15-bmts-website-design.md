# Building Material Thrift Store — Website Mockup Design

**Date:** 2026-06-15
**Status:** Approved, in build
**Type:** Client mockup (marketing/utility site for a local nonprofit reuse store)

## Overview

A high-craft, mobile-first marketing site for **Building Material Thrift Store (BMTS)**, a
nonprofit reuse store in Bellevue, ID. The job of the site is to instantly split visitors into
three paths — **Donate**, **Shop**, **Request Pickup** — and answer the practical questions each
group has (what's accepted, hours, location, phone, where the money goes).

This is a self-contained static mockup intended to win the build and serve as the production base.

## Goals

- Sell itself on first look — distinctive, clearly *designed*, not a template.
- Three-path conversion (Donate / Shop / Pickup) obvious above the fold.
- Mobile-first; phone number never buried (people call from job sites & parking lots).
- Practical answers fast: hours (with live open/closed status), address, what's accepted.
- Warm, useful, local, trustworthy. Clean — not rustic-cliché, not luxury, not generic SaaS.

## Signature concept: "The Workshop Wall"

Every section is rendered as a **real object from the store** rather than a generic card:
reclaimed-wood hero, hanging price tags, manila donation checklist, pegboard inventory wall,
receipt-style pickup flow, shop-door hours placard, tag-drawer FAQ, receipt-bottom footer.
Handmade objects + confident modern type/space = designed, not kitschy. Section rhythm changes
constantly to avoid the "card stack" look.

## Visual system

**Palette (MOUNTAIN_CRAFT):**
- Cream paper `#F7F0E3` (primary bg) · Card white `#FFFDF8`
- Wood brown `#7B5539` · Forest green `#2F4A3A` (primary CTA/depth) · Charcoal ink `#292622`
- Clay `#B76E4C` (accent/energy/tags) · Sage `#D9E2D0` (quiet sections)
- Plus derived border/shadow/hover steps as CSS custom properties.

**Type (3 roles):**
- Display: **Fraunces** (sturdy, warm serif, characterful).
- Body/UI: clean grotesque (**Work Sans** / Hanken Grotesk).
- Stamped details (tag numbers, prices, hours, SKUs): **monospace** (e.g. Spline Sans Mono).
- All with robust system-font fallback stacks.

**Texture (all CSS, zero image dependencies):**
- Paper grain on cream; layered-gradient reclaimed wood; radial-dot pegboard; dashed receipt rules.
- Recurring price-tag component (punched hole + string) that swings gently on hover.

**Motion (refined & purposeful, all behind `prefers-reduced-motion`):**
- IntersectionObserver scroll-reveals; gentle hero parallax; count-up on impact number;
  tag-swing / peg-tilt hovers; live "Open today" badge; sticky mobile Call bar.

## Pages & sections

### Home (`index.html`)
1. **Hero "workbench"** — wood-grain full-bleed, "Good Materials Deserve a Second Life",
   subhead, three CTA tags on a rail (Donate / Shop / Call), address + phone + live hours,
   RECLAIM·RECYCLE·REPURPOSE·REUSE stamp.
2. **Three paths** — Donate / Shop / Pickup as distinct staggered kraft panels (No. 01–03),
   CTAs: See What We Accept / Visit the Store / Request Pickup.
3. **What we take** — manila checklist, animated checks, 11 categories, cautious acceptance note.
4. **What you'll find** — pegboard wall of category cards w/ price tags + honest inventory banner.
5. **Impact** — forest/sage section, animated 1,000+ items/month counter, impact cards,
   before-landfill → after-reuse CSS visual. Careful community-care/crisis wording.
6. **Pickup flow** — 3 steps on a perforated receipt + big Call CTA.
7. **Visit** — door-placard hours (today highlighted + open/closed), address, click-to-call,
   framed map block with Get Directions link.
8. **Volunteer/support** — option chips + "Ask About Volunteering".
9. **FAQ** — accessible accordion as tag-drawers (7 questions). **Footer** — receipt-bottom.

### About (`about.html`)
Mission block, "what we do" core functions, community-care / where-the-money-goes story
(careful crisis-hotline phrasing), reuse-cycle visual, volunteer CTA, shared footer.

### Contact (`contact.html`)
Address + click-to-call + hours placard + map; **Request-a-Pickup** work-order form (name, phone,
what/where/condition) — tasteful demo form with client-side validation, clearly a mockup.

## Tech & structure

```
index.html, about.html, contact.html
assets/css/styles.css        (CSS custom properties: palette, type scale, spacing)
assets/js/main.js            (live hours, scroll-reveal, count-up, accordion, mobile nav, form)
assets/favicon.svg           (self-contained stamped BMTS mark)
```

No build step. Hosts anywhere; trivial to maintain under a care plan.

## Quality bar

- **Mobile-first** above-the-fold: name, one-line purpose, Donate, Call, "Bellevue, ID", today's hours.
- **Accessible:** semantic HTML, visible focus styles, contrast-checked text, ARIA on
  accordion/nav/form, `prefers-reduced-motion` honored.
- **SEO:** title/meta/OpenGraph from brief; semantic headings; keywords in natural copy.
- **Verify:** screenshot in a real browser (desktop + mobile widths) and iterate before done.

## Business facts (from brief)

- 213 N Main St, Bellevue, ID 83313 · (208) 788-0014 · buildingmaterialthrift.org
- Hours: Sun 10–4, Mon–Fri 10–6, Sat 10–4. Closed major holidays.
- Categories: cabinets, furniture, appliances, doors, windows, lighting, fixtures, hardware,
  lumber/building materials, tools, household goods.
- ~1,000 items/month repurposed (use carefully). Proceeds support local community programs
  connected to crisis response & emotional health (phrase carefully).

## Caveats (verify before real launch)

Exact legal name, crisis-hotline connection / fund allocation, current accepted-donation list,
pickup/delivery rules, current hours, whether live inventory is wanted, domain/admin access,
availability of real storefront/inventory photos.
