# Building Material Thrift Store — Website Mockup

A high-craft, mobile-first marketing site for **Building Material Thrift Store (BMTS)**, a
nonprofit reuse store in Bellevue, Idaho. Built to instantly route visitors into three paths —
**Donate · Shop · Request Pickup** — and answer the practical questions each group has.

> **"Workshop Wall" design direction.** Every section is rendered as a real object from the
> store (reclaimed-wood hero, hanging price tags, manila donation checklist, pegboard inventory
> wall, receipt-style pickup flow, shop-door hours placard) — tactile and warm, but clean and
> clearly *designed*. All texture is pure CSS, so there are **no image dependencies**.

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Homepage — hero, three paths, what we take, what you'll find, impact, pickup flow, hours/location, volunteer, FAQ |
| `about.html` | Mission, what we do, the reuse cycle, where the money goes |
| `contact.html` | Hours, location, map, and a Request-a-Pickup work-order form |

## Project structure

```
index.html · about.html · contact.html
assets/
  css/styles.css     One design system (CSS custom properties for palette, type, spacing)
  js/main.js         Live open/closed hours, scroll reveals, count-up, mobile nav, form
  favicon.svg        Self-contained stamped BMTS mark
docs/superpowers/specs/2026-06-15-bmts-website-design.md   Design rationale
```

## Previewing it

No build step. Either open `index.html` directly, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

Fonts (Fraunces, Work Sans, Spline Sans Mono) load from Google Fonts, with full system-font
fallbacks if offline.

## What's interactive

- **Live hours badge** — "Open now / Closed" and today's row are computed from the visitor's
  clock against the store schedule in `assets/js/main.js` (`HOURS`).
- **Scroll reveals, hero stamp, count-up, hover motion** — all respect `prefers-reduced-motion`.
- **Mobile** — hamburger menu + a sticky "Call" bar pinned to the bottom on phones.
- **Pickup form** — client-side validation and a success state. It's a **demo** (no backend);
  wiring it to email/a form service is a quick follow-up.

## Easy edits (care-plan friendly)

- **Hours:** edit the `HOURS` map in `assets/js/main.js` *and* the `<li data-day>` rows in the
  hours lists. Everything else (open/closed status, "today" highlight) updates automatically.
- **Phone / address:** search the project for `(208) 788-0014` and `213 N Main St`.
- **Colors / fonts:** the `:root` block at the top of `assets/css/styles.css`.
- **Accepted items, categories, FAQ, copy:** plain HTML in the page files.

## ⚠️ Verify before going live

This is a mockup. Confirm with the client before launch:

- Exact nonprofit/legal name and the connection to the Crisis Hotline / where proceeds go
- Current accepted-donation list and pickup/delivery rules
- Current hours (used here: Sun & Sat 10–4, Mon–Fri 10–6; closed major holidays)
- The "~1,000 items/month" figure
- Whether they want live inventory or category examples (this uses category examples)
- Domain/admin access and any real storefront/inventory photos to swap in
