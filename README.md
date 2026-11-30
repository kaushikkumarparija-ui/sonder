# SONDER — Travel That Understands You

**A vibe-first travel discovery app.** Instead of asking *where* you want to go, SONDER asks how you want to *feel*. It builds a personal "Taste Graph" from a few taps, ranks hundreds of destinations against it, and turns them, or a travel reel you saw online, into a day-by-day itinerary you can save as a PDF.

**Live demo:** https://sonder-sandy.vercel.app
**Pitch deck:** [`deck/index.html`](deck/index.html)

---

## Features

- **Vibe onboarding:** pick the aesthetic cards that pull you. Five taps are enough to build your starting profile.
- **Taste Graph engine:** every destination has a 6-axis vector, and your match percentage is *computed live* from the distance between your taste and the place. Changing your picks, dragging a slider or saving a place re-ranks the whole feed instantly (`js/taste.js`).
- **Discover feed and catalogue:** 256 destinations across the world and India, imported from open datasets (`Worldwide.csv`, `India.csv`), with vibe filters.
- **Reel → trip:** paste a TikTok or Instagram link or caption. SONDER extracts place names from slugs, map URLs, hashtags and caption text, then matches them against its catalogue. It works offline, and if it doesn't recognise a place it says so rather than guessing (`js/reel-extract.js`).
- **Itinerary engine:** hand-written, landmark-based 3-day plans for 170 of the 256 destinations, with local dishes to try, plus generated plans for the rest.
- **PDF export:** a styled itinerary handed to the browser's "Save as PDF" flow, with no library and no server (`js/itinerary-pdf.js`).
- **Interactive globe:** a rotating SVG globe written from scratch, with one dot per destination. Your matches glow.
- **Day/night world map:** countries are lit or dimmed using the sun's real position right now, worked out from solar geometry.
- **Cloud sync (optional):** works fully offline with `localStorage`. When Supabase is configured, signed-in users' state syncs to their row, with debounced writes.

## Engineering highlights

- **No framework, no build step.** Vanilla JavaScript, HTML and CSS (about 14k lines), split into modules: router, state, taste engine, screens and sync. Open it from any static server and it runs.
- **No dependencies for visuals.** The globe, world map and PDF export are written by hand in SVG and the browser's print pipeline. No map tiles and no charting libraries.
- **Offline first.** Every network feature degrades to a safe no-op, so the app behaves the same without a backend.
- **Product thinking first.** The `docs/prd/` folder holds 8 PRDs (onboarding, Taste Graph, crowd intelligence, reel → trip, itinerary engine and more) written before the build.

## Tech stack

Vanilla JS · HTML · CSS (design tokens) · SVG · Supabase (Postgres and Auth, optional) · Vercel

## Run locally

Use any static file server from the repository root:

```bash
npx serve .            # or: python -m http.server 8080
```

On Windows you can use the included dependency-free server instead:

```powershell
powershell -ExecutionPolicy Bypass -File serve.ps1 8080
```

To turn on cloud sync, create a Supabase project, run `supabase/schema.sql`, and put your project URL and **anon** key in `js/supabase-config.js`.

## Project structure

```
index.html                  app shell
css/                        tokens, components, screens
js/
├── router.js, state.js     navigation and single source of truth
├── taste.js                6-axis Taste Graph and match scoring
├── screens.js              screen controllers
├── reel-extract.js         reel/link → destination matching
├── itinerary-pdf.js        PDF export
├── globe.js, worldmap.js   SVG globe and day/night map
├── sync.js                 Supabase ⇄ local state
└── data-*.js, content.js   destination and itinerary data
scripts/                    CSV → data import scripts
docs/prd/                   product requirement docs
deck/                       pitch deck (HTML slides)
```
