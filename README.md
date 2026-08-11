# Shahana & Rashid — Wedding Invitation

A single-page, luxury Islamic wedding invitation built with Next.js 14 (App
Router), TypeScript and Tailwind CSS, matching the attached emerald/gold
reference design.

## 1. Install & run

```bash
npm install
npm run dev
```

Open http://localhost:3000. The font files are pulled from Google Fonts at
build time, so an internet connection is required for `npm run dev` /
`npm run build`.

Production build:

```bash
npm run build
npm start
```

## 2. Folder structure

```
app/
  layout.tsx        Root layout — loads fonts (Great Vibes, Cormorant
                     Garamond, Amiri) and global styles
  page.tsx           Assembles all sections on top of the background layer
  globals.css        Base styles + ornamental border / divider / particle
                     utility classes

components/
  BackgroundLayer.tsx  The single decorative artwork layer (flowers,
                        lanterns, gold border) that sits behind everything
  GoldParticles.tsx    A handful of tiny drifting gold sparkles
  SectionHeading.tsx   Small eyebrow label + large script section title
  OrnateCard.tsx       Thin gold-bordered card with corner flourishes,
                        reused by the couple/event/venue cards
  WeddingHero.tsx      Bismillah, "Wedding Invitation", couple names, date,
                        invitation message
  CoupleSection.tsx    Bride & groom cards (data-driven from an array)
  EventsSection.tsx    Nikah & Marriage Function cards (data-driven)
  CountdownSection.tsx Live countdown to 6 September 2026 (client component)
  VenueSection.tsx     Venue details, Google Maps embed, "Open Google Maps"
                        button
  FooterSection.tsx    Thank-you closing section — renders GuestWishes,
                        then the WishingWell gift box, then the closing
                        message
  GuestWishes.tsx       "Guest Wishes" form + list (client component) —
                        fetches from and posts to /api/wishes
  WishingWell.tsx       Tap-to-open gift box

app/api/
  wishes/route.ts       GET/POST API route backing the guest wishes wall

lib/
  wishesStore.ts         Tiny JSON-file "database" the API route reads
                          from / writes to (see section 8 below)

public/
  images/
    wedding-background.png   <-- the decorative background artwork

data/
  wishes.json             Generated at runtime — holds all submitted
                           wishes. Not committed to git (see .gitignore);
                           data/wishes.json.example shows the empty shape.
```

## 3. Background image

The artwork lives at `public/images/wedding-background.png` and is already
in place. It is rendered as a single image (not re-created with CSS) by
`components/BackgroundLayer.tsx`: `position: fixed` + `background-size:
cover`, so it always fills the full screen at the device's own aspect
ratio, stays pinned in place, and the page content scrolls over it. It is
a single copy — never tiled or repeated.

To swap the artwork later, just replace that file (keep the same filename,
or update the inline `backgroundImage` URL in `BackgroundLayer.tsx`).

## 4. Editing the wedding details

All copy lives directly in the section components as plain text or small
typed arrays — nothing is baked into the background image:

- Couple names, date, message → `components/WeddingHero.tsx`
- Bride/groom family details → the `couple` array in `components/CoupleSection.tsx`
- Nikah / Marriage Function details → the `events` array in `components/EventsSection.tsx`
- Countdown target date → `WEDDING_DATE` in `components/CountdownSection.tsx`
- Venue name/address, map query and Google Maps link → `VENUE_QUERY` in
  `components/VenueSection.tsx`
- Closing message → `components/FooterSection.tsx`

## 5. Map

`VenueSection.tsx` uses a live Google Maps `output=embed` iframe built from
a text query (`VENUE_QUERY`), plus a button linking to the full Google Maps
search. Once you have the real venue's Google Maps listing, you can either:

- keep the text-query approach and just update `VENUE_QUERY`, or
- replace `GOOGLE_MAPS_EMBED_SRC` with the exact `<iframe>` embed src Google
  Maps gives you under Share → Embed a map, and `GOOGLE_MAPS_LINK` with the
  "Share" link.

## 6. Packages used

- `next`, `react`, `react-dom` — framework
- `typescript`, `@types/*` — typing
- `tailwindcss`, `postcss`, `autoprefixer` — styling
- `lucide-react` — the small gold calendar/clock/pin icons

No other dependencies are required.

## 7a. Guest Wishes wall

Guests can leave a name + a wish in the "Guest Wishes" card in the footer.
Submissions are saved and shown to every visitor, newest first, with an
empty-state message ("No wishes yet — be the first to send your
blessings!") when the list is empty.

- **UI**: `components/GuestWishes.tsx` — a client component that loads
  existing wishes on mount (`GET /api/wishes`) and posts new ones
  (`POST /api/wishes`), with loading, error/retry, and empty states.
- **API**: `app/api/wishes/route.ts` — validates the name/message (both
  required, with max lengths), then reads/writes through `lib/wishesStore.ts`.
- **Storage**: `lib/wishesStore.ts` is a small file-based JSON "database" —
  it keeps every wish in `data/wishes.json` on the server's disk, with an
  in-process write queue so two guests submitting at the same moment can't
  overwrite each other's entry. This needs zero setup (no external DB, no
  connection string), which fits a low-traffic, single-event invitation
  site.

  **Important if you deploy to a serverless platform** (e.g. a default
  Vercel deployment): serverless filesystems are ephemeral, so
  `data/wishes.json` can reset on redeploys or cold starts. That's fine for
  a normal Node server / VPS / Docker container, but if you deploy
  serverless and want wishes to persist long-term, swap `lib/wishesStore.ts`
  for a hosted store (Vercel KV, Turso/SQLite, Supabase, etc.) — the
  `getWishes` / `addWish` functions are the only two things `route.ts`
  calls, so only this one file needs to change.

## 7. Notes

- Colors, type scale and the ornamental gold corner/border treatment are
  centralized in `tailwind.config.ts` and `app/globals.css` — adjust the
  `emerald` / `gold` palettes there to retune the whole site at once.
- Animations are intentionally minimal: a slow fade-up on load and a very
  subtle sparkle drift, no bouncing or large motion.
- The countdown renders as `00` on the server and fills in the live value
  immediately after mount, so there is no hydration mismatch.
