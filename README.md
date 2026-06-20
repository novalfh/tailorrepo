# Maison à Domicile — Home Visit Tailor

A marketing site for a home-visit tailoring business, built with
[Next.js](https://nextjs.org) (App Router) and [Tailwind CSS v4](https://tailwindcss.com).

A master tailor comes to the client's home for measurements, fittings and
delivery. The site presents services, process, work gallery, pricing,
testimonials and a booking request form.

## Tech stack

- Next.js 16 (App Router, Turbopack)
- React 19 + TypeScript
- Tailwind CSS v4
- `next/font` (Geist + Playfair Display)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — production build
- `npm run start` — serve the production build
- `npm run lint` — run ESLint

## Project structure

```
src/
  app/
    layout.tsx          # Root layout, fonts, metadata
    page.tsx            # Landing page (composes the sections)
    globals.css         # Tailwind import + theme tokens
    api/booking/route.ts# POST handler for the booking form
  components/
    Navbar.tsx          # Sticky nav with mobile menu
    Hero.tsx
    Services.tsx
    HowItWorks.tsx
    Gallery.tsx
    Pricing.tsx
    Testimonials.tsx
    BookingForm.tsx     # Client form -> /api/booking
    Footer.tsx
    Section.tsx         # Shared section header
```

## Images

Photos in `public/images/` are from [Unsplash](https://unsplash.com) (free to
use under the Unsplash License). Swap them for your own client/garment photos
by replacing the files of the same name.

## Booking form

The form posts JSON to `POST /api/booking`, which validates the required
fields and returns `201` on success. The handler currently logs the request;
wire it to a CRM, database or email/notification service for production.
