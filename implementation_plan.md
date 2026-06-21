# SONDER V1 — Implementation Plan

> **Scope:** Full V1 build — 8 PRDs → working responsive web app
> **Current State:** Single-file prototype (`index.html`). Starting fresh with production architecture.

---

## User Review Required

> [!IMPORTANT]
> **Tech stack confirmation needed.** The proposed stack below is optimized for SONDER's requirements (responsive PWA, real-time data, global CDN, fast iteration). Review and approve before Phase 1 begins.

> [!WARNING]
> **The existing `index.html` prototype will be preserved but NOT migrated.** The production app will be built from scratch using proper architecture. The prototype served its purpose for ideation validation.

## Open Questions

> [!IMPORTANT]
> 1. **Hosting preference:** Vercel (recommended — best Next.js support, global edge network) vs. Netlify vs. self-hosted? This affects deployment pipeline.
> 2. **Backend preference:** Supabase (recommended — Postgres + Auth + Realtime + Storage, generous free tier) vs. Firebase vs. custom backend (Express/Fastify)? This affects auth, database, and real-time features.
> 3. **LLM provider for itinerary generation:** Google Gemini API (recommended — cost-effective, structured output) vs. OpenAI GPT-4o vs. Anthropic Claude? This affects PRDs 07 & 08.
> 4. **SMS OTP provider:** Twilio (recommended — global coverage) vs. MSG91 (India-focused, cheaper) vs. Supabase Auth (built-in phone auth)?
> 5. **Should we build the admin CMS for vibe card management in V1, or use a JSON config file initially?** CMS adds 2-3 days; JSON is faster but requires deploys for content changes.

---

## Proposed Tech Stack

| Layer | Technology | Why |
|---|---|---|
| **Framework** | Next.js 14+ (App Router) | SSR for SEO, API routes for backend, React for components, PWA-capable |
| **Language** | TypeScript | Type safety across frontend + backend |
| **Styling** | Vanilla CSS + CSS Modules | Per user preference; maximum control, no framework overhead |
| **Database** | Supabase (PostgreSQL) | Auth (phone OTP built-in), real-time subscriptions, Row Level Security, free tier |
| **ORM** | Drizzle ORM | Lightweight, type-safe, works great with Supabase/Postgres |
| **State Management** | Zustand | Minimal, fast, no boilerplate — perfect for Taste Graph client state |
| **Animations** | Framer Motion | Spring physics, gesture support, reduced-motion respect |
| **Visualization** | Canvas API (constellation map) | 60fps rendering for the Taste Graph visualization |
| **Maps/Places** | Google Places API (New) | Live verification, hours, price levels, photos |
| **LLM** | Google Gemini API | Structured JSON output, cost-effective, fast |
| **Image CDN** | Vercel Image Optimization | WebP auto-conversion, srcset, lazy loading |
| **Hosting** | Vercel | Edge network, instant deploys, Next.js-native |
| **Analytics** | PostHog (self-hosted or cloud) | Privacy-respecting, event tracking, consent-based |
| **i18n** | next-intl | Built for Next.js App Router, 10+ language support |
| **Currency** | Open Exchange Rates API | Real-time conversion, 170+ currencies |

---

## Project Architecture

```
e:\Sonder\
├── public/
│   ├── fonts/                  # Playfair Display + Outfit (self-hosted)
│   ├── images/
│   │   ├── vibes/              # Vibe card images (editorial set)
│   │   ├── destinations/       # Destination hero images
│   │   └── brand/              # Logo, icons, OG images
│   ├── manifest.json           # PWA manifest
│   └── sw.js                   # Service worker (offline basics)
│
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx          # Root layout (fonts, theme, analytics)
│   │   ├── page.tsx            # Landing page
│   │   ├── globals.css         # Global styles + CSS custom properties
│   │   │
│   │   ├── (auth)/
│   │   │   ├── login/page.tsx          # Phone OTP login
│   │   │   └── layout.tsx              # Auth layout (minimal chrome)
│   │   │
│   │   ├── onboarding/
│   │   │   ├── vibes/page.tsx          # Vibe grid selection
│   │   │   ├── processing/page.tsx     # AI processing animation
│   │   │   └── layout.tsx              # Onboarding layout
│   │   │
│   │   ├── (main)/                     # Main app (authenticated)
│   │   │   ├── layout.tsx              # Main layout (nav bar)
│   │   │   ├── home/page.tsx           # Home / Discover feed
│   │   │   ├── search/page.tsx         # Search page
│   │   │   ├── saved/page.tsx          # Saved destinations & trips
│   │   │   ├── graph/page.tsx          # Taste Graph visualization
│   │   │   └── destination/
│   │   │       └── [id]/page.tsx       # Destination detail
│   │   │
│   │   ├── trip/
│   │   │   ├── new/page.tsx            # TikTok drop zone + link input
│   │   │   ├── [id]/page.tsx           # Trip view (itinerary)
│   │   │   └── [id]/share/page.tsx     # Public shareable trip view
│   │   │
│   │   ├── settings/
│   │   │   └── page.tsx                # Settings (language, travel style, account)
│   │   │
│   │   └── api/                        # API routes (serverless)
│   │       ├── auth/
│   │       │   ├── send-otp/route.ts
│   │       │   ├── verify-otp/route.ts
│   │       │   └── session/route.ts
│   │       ├── taste-graph/
│   │       │   ├── route.ts            # GET/PUT user's taste graph
│   │       │   └── signals/route.ts    # POST signal batch
│   │       ├── recommendations/
│   │       │   └── route.ts            # GET personalized destinations
│   │       ├── destinations/
│   │       │   ├── route.ts            # GET destination list
│   │       │   ├── [id]/route.ts       # GET destination detail
│   │       │   └── [id]/crowd/route.ts # GET crowd score
│   │       ├── trips/
│   │       │   ├── route.ts            # POST create trip, GET saved trips
│   │       │   ├── [id]/route.ts       # GET/PUT/DELETE trip
│   │       │   └── generate/route.ts   # POST generate itinerary
│   │       ├── detect/
│   │       │   └── route.ts            # POST TikTok link → location detection
│   │       ├── feedback/
│   │       │   └── route.ts            # POST post-trip feedback
│   │       └── exchange-rates/
│   │           └── route.ts            # GET currency conversion
│   │
│   ├── components/
│   │   ├── ui/                         # Primitives
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Chip.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── BottomSheet.tsx
│   │   │   ├── Toast.tsx
│   │   │   ├── Skeleton.tsx
│   │   │   ├── ProgressBar.tsx
│   │   │   └── Badge.tsx
│   │   ├── auth/
│   │   │   ├── PhoneInput.tsx
│   │   │   ├── OTPInput.tsx
│   │   │   └── CountrySelector.tsx
│   │   ├── onboarding/
│   │   │   ├── VibeGrid.tsx
│   │   │   ├── VibeCard.tsx
│   │   │   ├── VibeProgressBar.tsx
│   │   │   ├── TravelStyleSelector.tsx
│   │   │   └── ProcessingOrb.tsx
│   │   ├── feed/
│   │   │   ├── DestinationCard.tsx
│   │   │   ├── DestinationCarousel.tsx
│   │   │   ├── VibeChips.tsx
│   │   │   ├── SurpriseCard.tsx
│   │   │   ├── CrowdAlert.tsx
│   │   │   ├── TikTokDropZone.tsx
│   │   │   └── PersonalizedGreeting.tsx
│   │   ├── destination/
│   │   │   ├── DestinationDetail.tsx
│   │   │   ├── CrowdScoreBar.tsx
│   │   │   ├── WhyPicked.tsx
│   │   │   └── DestinationStats.tsx
│   │   ├── graph/
│   │   │   ├── ConstellationMap.tsx
│   │   │   ├── AxisSliders.tsx
│   │   │   ├── TopVibes.tsx
│   │   │   ├── IdentityReveal.tsx
│   │   │   ├── DataImportCard.tsx
│   │   │   ├── TrustCard.tsx
│   │   │   └── ShareableIdentity.tsx
│   │   ├── trip/
│   │   │   ├── TripView.tsx
│   │   │   ├── DayTabs.tsx
│   │   │   ├── ItineraryItem.tsx
│   │   │   ├── SwapSheet.tsx
│   │   │   ├── TripConfig.tsx
│   │   │   └── PostTripFeedback.tsx
│   │   └── layout/
│   │       ├── BottomNav.tsx
│   │       ├── TopBar.tsx
│   │       ├── SideNav.tsx              # Desktop only
│   │       └── AmbientBackground.tsx    # Floating orb gradients
│   │
│   ├── lib/
│   │   ├── supabase/
│   │   │   ├── client.ts               # Browser Supabase client
│   │   │   ├── server.ts               # Server Supabase client
│   │   │   └── middleware.ts           # Auth middleware
│   │   ├── taste-graph/
│   │   │   ├── compute.ts             # Vibe Vector computation
│   │   │   ├── cohorts.ts             # Cohort matching algorithm
│   │   │   ├── archetypes.ts          # 12 archetype definitions + matching
│   │   │   └── signals.ts            # Signal collection + batching
│   │   ├── crowd/
│   │   │   ├── score.ts               # 3-layer crowd score computation
│   │   │   ├── alternatives.ts        # Alternative destination matching
│   │   │   └── velocity.ts            # Social mention velocity tracking
│   │   ├── detection/
│   │   │   ├── pipeline.ts            # TikTok AI detection orchestrator
│   │   │   ├── caption-nlp.ts         # Caption + hashtag NER
│   │   │   ├── landmark.ts            # Landmark recognition wrapper
│   │   │   └── confidence.ts          # Confidence scoring
│   │   ├── itinerary/
│   │   │   ├── generate.ts            # LLM itinerary generation
│   │   │   ├── verify.ts              # Google Places verification
│   │   │   ├── cost.ts                # Cost estimation + currency conversion
│   │   │   └── swap.ts               # Alternative activity generation
│   │   ├── currency.ts                # Exchange rate caching + conversion
│   │   ├── analytics.ts               # PostHog wrapper with consent
│   │   └── i18n.ts                    # Internationalization config
│   │
│   ├── stores/
│   │   ├── auth.ts                    # Auth state (Zustand)
│   │   ├── taste-graph.ts             # Client-side taste graph state
│   │   ├── feed.ts                    # Feed state + filters
│   │   └── trip.ts                    # Active trip state
│   │
│   ├── data/
│   │   ├── vibe-cards.json            # 16 vibe card definitions (editorial)
│   │   ├── archetypes.json            # 12 archetype definitions
│   │   ├── destinations.json          # Seed destination data (500+)
│   │   ├── vibe-tags.json             # 30+ vibe tag definitions
│   │   └── countries.json             # Country codes + dial codes
│   │
│   ├── hooks/
│   │   ├── useSignalCollector.ts      # Implicit signal tracking hook
│   │   ├── useIntersectionObserver.ts  # Card impression tracking
│   │   ├── useCurrency.ts             # Currency conversion hook
│   │   ├── useMediaQuery.ts           # Responsive breakpoint hook
│   │   └── useReducedMotion.ts        # prefers-reduced-motion detection
│   │
│   ├── types/
│   │   ├── taste-graph.ts             # TasteGraph, VibeVector, Archetype types
│   │   ├── destination.ts             # Destination, CrowdScore types
│   │   ├── trip.ts                    # Trip, ItineraryItem types
│   │   └── user.ts                    # User, Session types
│   │
│   └── styles/
│       ├── tokens.css                 # Design tokens (colors, spacing, typography)
│       ├── animations.css             # Keyframe animations
│       └── components/                # Per-component CSS modules
│           ├── VibeCard.module.css
│           ├── DestinationCard.module.css
│           ├── ConstellationMap.module.css
│           └── ...
│
├── supabase/
│   └── migrations/
│       └── 001_initial_schema.sql     # Database schema
│
├── docs/
│   └── prd/                           # 8 PRDs (already written)
│
├── next.config.ts
├── tsconfig.json
├── package.json
└── .env.local                         # API keys (not committed)
```

---

## Database Schema

```sql
-- Users
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  phone_hash TEXT UNIQUE NOT NULL,        -- Hashed for lookup
  phone_encrypted TEXT NOT NULL,           -- Encrypted for display
  display_name TEXT DEFAULT 'Traveler',
  language TEXT DEFAULT 'en',
  travel_style TEXT DEFAULT 'mid_range',   -- backpacker | mid_range | splurge
  onboarding_completed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Taste Graph
CREATE TABLE taste_graphs (
  user_id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  energy FLOAT DEFAULT 0.5,
  familiarity FLOAT DEFAULT 0.5,
  social FLOAT DEFAULT 0.5,
  comfort FLOAT DEFAULT 0.5,
  climate FLOAT DEFAULT 0.5,
  food FLOAT DEFAULT 0.5,
  confidence_energy FLOAT DEFAULT 0.0,
  confidence_familiarity FLOAT DEFAULT 0.0,
  confidence_social FLOAT DEFAULT 0.0,
  confidence_comfort FLOAT DEFAULT 0.0,
  confidence_climate FLOAT DEFAULT 0.0,
  confidence_food FLOAT DEFAULT 0.0,
  archetype_id TEXT,
  archetype_confidence FLOAT DEFAULT 0.0,
  signal_count INT DEFAULT 0,
  identity_revealed BOOLEAN DEFAULT FALSE,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Signals (partitioned by month for performance)
CREATE TABLE signals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  signal_type TEXT NOT NULL,               -- hover | scroll | save | unsave | share | vibe_select | trip_complete
  target_type TEXT NOT NULL,               -- destination | vibe_card | itinerary_item
  target_id TEXT NOT NULL,
  value JSONB,                             -- signal-specific payload
  weight FLOAT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Vibe Selections (onboarding)
CREATE TABLE vibe_selections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  card_id TEXT NOT NULL,
  selected_at TIMESTAMPTZ DEFAULT NOW()
);

-- Destinations
CREATE TABLE destinations (
  id TEXT PRIMARY KEY,                     -- dest_tbilisi
  name TEXT NOT NULL,
  country TEXT NOT NULL,
  country_code TEXT NOT NULL,
  description TEXT,
  hero_image_url TEXT,
  vibe_tags TEXT[] DEFAULT '{}',
  best_months INT[] DEFAULT '{}',         -- [9, 10, 11] for Sep-Nov
  estimated_cost_usd FLOAT,              -- base cost per day
  suggested_days INT DEFAULT 5,
  latitude FLOAT,
  longitude FLOAT,
  vibe_vector JSONB,                      -- destination's own vibe profile
  crowd_score FLOAT DEFAULT 0.0,
  crowd_data JSONB,                       -- full 3-layer breakdown
  crowd_updated_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Saved Destinations
CREATE TABLE saved_destinations (
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  destination_id TEXT REFERENCES destinations(id),
  saved_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (user_id, destination_id)
);

-- Trips
CREATE TABLE trips (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  destination_id TEXT REFERENCES destinations(id),
  title TEXT NOT NULL,
  num_days INT NOT NULL,
  travel_style TEXT NOT NULL,
  vibe_match FLOAT,
  estimated_cost_usd FLOAT,
  itinerary JSONB NOT NULL,               -- full structured itinerary
  source TEXT NOT NULL,                   -- tiktok | feed | surprise
  source_url TEXT,                        -- original TikTok URL if applicable
  share_token TEXT UNIQUE,                -- for shareable links
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Post-Trip Feedback
CREATE TABLE trip_feedback (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  trip_id UUID REFERENCES trips(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  overall_rating TEXT,                    -- amazing | good | meh
  item_feedback JSONB,                    -- { "item_id": "yes" | "no" }
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

---

## Design System Tokens

```css
/* tokens.css */

:root {
  /* === Colors === */
  --color-void:          #080810;
  --color-surface:       rgba(255, 255, 255, 0.04);
  --color-surface-hover: rgba(255, 255, 255, 0.08);
  --color-surface-card:  rgba(255, 255, 255, 0.06);
  --color-border:        rgba(255, 255, 255, 0.10);
  --color-text-primary:  #f0f0f5;
  --color-text-secondary:#a0a0b0;
  --color-text-muted:    #606070;

  /* Accent colors */
  --color-violet:        #9b6dff;
  --color-violet-dim:    rgba(155, 109, 255, 0.15);
  --color-amber:         #f5a623;
  --color-amber-dim:     rgba(245, 166, 35, 0.15);
  --color-teal:          #00d4b8;
  --color-teal-dim:      rgba(0, 212, 184, 0.15);
  --color-rose:          #ff6b9d;
  --color-rose-dim:      rgba(255, 107, 157, 0.15);
  --color-sky:           #38bdf8;

  /* Crowd score colors */
  --crowd-peaceful:      var(--color-teal);
  --crowd-comfortable:   #4ade80;
  --crowd-buzzing:       var(--color-amber);
  --crowd-crowded:       #f97316;
  --crowd-overrun:       var(--color-rose);

  /* === Typography === */
  --font-display:        'Playfair Display', Georgia, serif;
  --font-body:           'Outfit', system-ui, sans-serif;

  --text-xs:   0.75rem;    /* 12px */
  --text-sm:   0.875rem;   /* 14px */
  --text-base: 1rem;       /* 16px */
  --text-lg:   1.125rem;   /* 18px */
  --text-xl:   1.25rem;    /* 20px */
  --text-2xl:  1.5rem;     /* 24px */
  --text-3xl:  1.875rem;   /* 30px */
  --text-4xl:  2.25rem;    /* 36px */
  --text-hero: 3.5rem;     /* 56px */

  /* === Spacing === */
  --space-1:  0.25rem;   /* 4px */
  --space-2:  0.5rem;    /* 8px */
  --space-3:  0.75rem;   /* 12px */
  --space-4:  1rem;      /* 16px */
  --space-5:  1.25rem;   /* 20px */
  --space-6:  1.5rem;    /* 24px */
  --space-8:  2rem;      /* 32px */
  --space-10: 2.5rem;    /* 40px */
  --space-12: 3rem;      /* 48px */
  --space-16: 4rem;      /* 64px */

  /* === Radius === */
  --radius-sm:  0.5rem;   /* 8px */
  --radius-md:  0.75rem;  /* 12px */
  --radius-lg:  1rem;     /* 16px */
  --radius-xl:  1.5rem;   /* 24px */
  --radius-full: 9999px;

  /* === Shadows === */
  --shadow-card: 0 2px 20px rgba(0, 0, 0, 0.3);
  --shadow-glow-violet: 0 0 40px rgba(155, 109, 255, 0.2);
  --shadow-glow-amber:  0 0 40px rgba(245, 166, 35, 0.2);

  /* === Glass === */
  --glass-bg:      rgba(255, 255, 255, 0.04);
  --glass-border:  rgba(255, 255, 255, 0.08);
  --glass-blur:    12px;

  /* === Motion === */
  --ease-spring:   cubic-bezier(0.34, 1.56, 0.64, 1);
  --ease-smooth:   cubic-bezier(0.4, 0, 0.2, 1);
  --duration-fast:  150ms;
  --duration-normal: 300ms;
  --duration-slow:   500ms;

  /* === Breakpoints (for reference) === */
  /* Mobile:  < 768px  (1 column)  */
  /* Tablet:  768–1024px (2 columns) */
  /* Desktop: > 1024px (3 columns, side nav) */
}
```

---

## Phased Build Plan

### Phase 1: Foundation (Days 1–3)

> Project setup, design system, layout shell, ambient background.

#### Files to Create/Modify

| Action | File | Description |
|---|---|---|
| [NEW] | `package.json` | Next.js + all dependencies |
| [NEW] | `next.config.ts` | Image optimization, i18n, PWA |
| [NEW] | `tsconfig.json` | Strict TypeScript config |
| [NEW] | `.env.local` | API keys template |
| [NEW] | `src/app/layout.tsx` | Root layout: fonts, theme provider, analytics |
| [NEW] | `src/app/globals.css` | Reset, base styles, ambient background |
| [NEW] | `src/styles/tokens.css` | Full design token system |
| [NEW] | `src/styles/animations.css` | Shared keyframe animations |
| [NEW] | `src/app/page.tsx` | Landing page (hero, CTA) |
| [NEW] | `public/fonts/` | Self-hosted Playfair Display + Outfit |
| [NEW] | `public/manifest.json` | PWA manifest |
| [NEW] | `src/components/layout/BottomNav.tsx` | Mobile bottom navigation |
| [NEW] | `src/components/layout/TopBar.tsx` | Top bar (logo, search, notifications) |
| [NEW] | `src/components/layout/SideNav.tsx` | Desktop side navigation |
| [NEW] | `src/components/layout/AmbientBackground.tsx` | Floating gradient orbs |
| [NEW] | `src/components/ui/Button.tsx` | Button primitive |
| [NEW] | `src/components/ui/Card.tsx` | Card primitive (glass style) |
| [NEW] | `src/components/ui/Input.tsx` | Input primitive |
| [NEW] | `src/components/ui/Skeleton.tsx` | Loading skeleton |
| [NEW] | `src/components/ui/Toast.tsx` | Toast notification system |
| [NEW] | `src/hooks/useMediaQuery.ts` | Responsive breakpoint hook |
| [NEW] | `src/hooks/useReducedMotion.ts` | Motion preference detection |

**Verification:** `npm run dev` serves the landing page with ambient background, correct fonts, responsive nav shell.

---

### Phase 2: Authentication (Days 4–5)

> Phone OTP flow, session management, guest mode.

| Action | File | Description |
|---|---|---|
| [NEW] | `supabase/migrations/001_initial_schema.sql` | Full database schema |
| [NEW] | `src/lib/supabase/client.ts` | Browser Supabase client |
| [NEW] | `src/lib/supabase/server.ts` | Server Supabase client |
| [NEW] | `src/lib/supabase/middleware.ts` | Auth middleware (session check) |
| [NEW] | `src/app/(auth)/login/page.tsx` | Phone input + OTP verification |
| [NEW] | `src/app/(auth)/layout.tsx` | Auth layout (minimal, centered) |
| [NEW] | `src/components/auth/PhoneInput.tsx` | Phone number input with country selector |
| [NEW] | `src/components/auth/OTPInput.tsx` | 6-digit OTP input with auto-read |
| [NEW] | `src/components/auth/CountrySelector.tsx` | Searchable country code picker |
| [NEW] | `src/data/countries.json` | Country codes + flags + dial codes |
| [NEW] | `src/stores/auth.ts` | Auth state (Zustand) |
| [NEW] | `src/types/user.ts` | User, Session types |
| [MODIFY] | `src/app/layout.tsx` | Add auth provider, middleware |
| [MODIFY] | `next.config.ts` | Add auth redirect rules |

**Verification:** Full auth flow works — phone input → OTP → logged in → session persists on refresh → logout works.

---

### Phase 3: Vibe Onboarding (Days 6–9)

> Vibe grid, selection mechanics, Vibe Vector, processing animation, travel style.

| Action | File | Description |
|---|---|---|
| [NEW] | `src/app/onboarding/vibes/page.tsx` | Vibe selection page |
| [NEW] | `src/app/onboarding/processing/page.tsx` | AI processing animation page |
| [NEW] | `src/app/onboarding/layout.tsx` | Onboarding layout |
| [NEW] | `src/components/onboarding/VibeGrid.tsx` | Responsive vibe card grid |
| [NEW] | `src/components/onboarding/VibeCard.tsx` | Individual vibe card (tap, select, deselect) |
| [NEW] | `src/components/onboarding/VibeProgressBar.tsx` | Non-linear progress bar |
| [NEW] | `src/components/onboarding/TravelStyleSelector.tsx` | Backpacker/Mid-range/Splurge selector |
| [NEW] | `src/components/onboarding/ProcessingOrb.tsx` | Animated orb + sequential steps |
| [NEW] | `src/styles/components/VibeCard.module.css` | Vibe card styles + spring animations |
| [NEW] | `src/data/vibe-cards.json` | 16 vibe card definitions |
| [NEW] | `src/lib/taste-graph/compute.ts` | Vibe Vector computation algorithm |
| [NEW] | `src/types/taste-graph.ts` | TasteGraph, VibeVector, Archetype types |
| [NEW] | `src/app/api/taste-graph/route.ts` | Taste Graph API |
| [NEW] | `public/images/vibes/` | 16 editorial vibe images |

**Verification:** Full onboarding flow — 5 taps → bar fills → travel style → processing animation → redirect to home. Vibe Vector computed and stored in DB.

---

### Phase 4: Home Feed & Discovery (Days 10–15)

> Home feed, destination cards, vibe chips, crowd alerts, TikTok drop zone, destination detail.

| Action | File | Description |
|---|---|---|
| [NEW] | `src/app/(main)/layout.tsx` | Main app layout (bottom nav, top bar) |
| [NEW] | `src/app/(main)/home/page.tsx` | Home feed page |
| [NEW] | `src/app/(main)/saved/page.tsx` | Saved destinations page |
| [NEW] | `src/app/(main)/search/page.tsx` | Search page (basic) |
| [NEW] | `src/components/feed/PersonalizedGreeting.tsx` | Greeting with vibe descriptors |
| [NEW] | `src/components/feed/VibeChips.tsx` | Horizontal scrolling vibe tag chips |
| [NEW] | `src/components/feed/DestinationCard.tsx` | Destination card (image, match%, cost, vibes) |
| [NEW] | `src/components/feed/DestinationCarousel.tsx` | Horizontal scrolling card carousel |
| [NEW] | `src/components/feed/SurpriseCard.tsx` | Surprise Me section |
| [NEW] | `src/components/feed/CrowdAlert.tsx` | Crowd warning + alternative |
| [NEW] | `src/components/feed/TikTokDropZone.tsx` | Link paste input card |
| [NEW] | `src/components/destination/DestinationDetail.tsx` | Detail bottom sheet / side panel |
| [NEW] | `src/components/destination/CrowdScoreBar.tsx` | Crowd score horizontal bar |
| [NEW] | `src/components/destination/WhyPicked.tsx` | "Why SONDER picked this" |
| [NEW] | `src/components/destination/DestinationStats.tsx` | Crowd/weather/cost stat cards |
| [NEW] | `src/components/ui/BottomSheet.tsx` | Bottom sheet component |
| [NEW] | `src/components/ui/Chip.tsx` | Tag chip component |
| [NEW] | `src/components/ui/Badge.tsx` | Card badge (trending, hidden gem, etc.) |
| [NEW] | `src/styles/components/DestinationCard.module.css` | Card styles |
| [NEW] | `src/data/destinations.json` | Seed: 50 destinations with vibe vectors |
| [NEW] | `src/data/vibe-tags.json` | 30+ vibe tag definitions |
| [NEW] | `src/lib/crowd/score.ts` | Crowd score computation |
| [NEW] | `src/lib/crowd/alternatives.ts` | Alternative destination matching |
| [NEW] | `src/lib/currency.ts` | Exchange rate API + conversion |
| [NEW] | `src/app/api/recommendations/route.ts` | Recommendations API |
| [NEW] | `src/app/api/destinations/route.ts` | Destinations API |
| [NEW] | `src/app/api/destinations/[id]/route.ts` | Destination detail API |
| [NEW] | `src/app/api/destinations/[id]/crowd/route.ts` | Crowd score API |
| [NEW] | `src/app/api/exchange-rates/route.ts` | Currency conversion API |
| [NEW] | `src/stores/feed.ts` | Feed state (filters, destinations) |
| [NEW] | `src/hooks/useSignalCollector.ts` | Implicit signal tracking |
| [NEW] | `src/hooks/useIntersectionObserver.ts` | Card impression tracking |
| [NEW] | `src/hooks/useCurrency.ts` | Currency conversion hook |
| [NEW] | `src/lib/analytics.ts` | PostHog event tracking wrapper |
| [NEW] | `src/types/destination.ts` | Destination, CrowdScore types |

**Verification:** Personalized home feed renders with matching destinations, vibe chips filter correctly, destination detail opens with crowd data, saves work, TikTok drop zone accepts valid URLs.

---

### Phase 5: Taste Graph Visualization (Days 16–19)

> Constellation map, axis sliders, identity reveal, data import, shareable cards.

| Action | File | Description |
|---|---|---|
| [NEW] | `src/app/(main)/graph/page.tsx` | Taste Graph page |
| [NEW] | `src/components/graph/ConstellationMap.tsx` | Canvas-based constellation visualization |
| [NEW] | `src/components/graph/AxisSliders.tsx` | 6-axis personality slider bars |
| [NEW] | `src/components/graph/TopVibes.tsx` | Top 4 vibe descriptors with percentages |
| [NEW] | `src/components/graph/IdentityReveal.tsx` | Full-screen identity reveal animation |
| [NEW] | `src/components/graph/DataImportCard.tsx` | "Deepen your graph" import cards |
| [NEW] | `src/components/graph/TrustCard.tsx` | Pre-import trust/permission card |
| [NEW] | `src/components/graph/ShareableIdentity.tsx` | Identity card image generator |
| [NEW] | `src/styles/components/ConstellationMap.module.css` | Constellation styles |
| [NEW] | `src/data/archetypes.json` | 12 archetype definitions |
| [NEW] | `src/lib/taste-graph/archetypes.ts` | Archetype matching algorithm |
| [NEW] | `src/lib/taste-graph/cohorts.ts` | Cohort matching algorithm |
| [NEW] | `src/lib/taste-graph/signals.ts` | Signal batching + submission |
| [NEW] | `src/app/api/taste-graph/signals/route.ts` | Signal batch API |
| [NEW] | `src/stores/taste-graph.ts` | Client-side taste graph state |

**Verification:** Graph page renders with forming/active/identity states. Constellation animates. Identity reveals after enough signals. Axis sliders reflect actual data. Share generates a card image.

---

### Phase 6: TikTok → Trip & Itinerary Engine (Days 20–27)

> Link detection, itinerary generation, trip view, editing, save/share.

| Action | File | Description |
|---|---|---|
| [NEW] | `src/app/trip/new/page.tsx` | TikTok link input + detection UI |
| [NEW] | `src/app/trip/[id]/page.tsx` | Trip view (full itinerary) |
| [NEW] | `src/app/trip/[id]/share/page.tsx` | Public shareable trip view |
| [NEW] | `src/components/trip/TripView.tsx` | Main trip view layout |
| [NEW] | `src/components/trip/DayTabs.tsx` | Day tab navigation |
| [NEW] | `src/components/trip/ItineraryItem.tsx` | Individual itinerary item |
| [NEW] | `src/components/trip/SwapSheet.tsx` | Swap alternatives bottom sheet |
| [NEW] | `src/components/trip/TripConfig.tsx` | Pre-generation config (days, style) |
| [NEW] | `src/components/trip/PostTripFeedback.tsx` | Post-trip feedback modal |
| [NEW] | `src/components/ui/ProgressBar.tsx` | Determinate progress bar |
| [NEW] | `src/lib/detection/pipeline.ts` | AI detection orchestrator |
| [NEW] | `src/lib/detection/caption-nlp.ts` | Caption + hashtag NER |
| [NEW] | `src/lib/detection/landmark.ts` | Landmark recognition wrapper |
| [NEW] | `src/lib/detection/confidence.ts` | Confidence score computation |
| [NEW] | `src/lib/itinerary/generate.ts` | LLM itinerary generation |
| [NEW] | `src/lib/itinerary/verify.ts` | Google Places verification |
| [NEW] | `src/lib/itinerary/cost.ts` | Cost estimation + conversion |
| [NEW] | `src/lib/itinerary/swap.ts` | Alternative activity generation |
| [NEW] | `src/app/api/detect/route.ts` | TikTok detection API |
| [NEW] | `src/app/api/trips/route.ts` | Create/list trips API |
| [NEW] | `src/app/api/trips/[id]/route.ts` | Get/update/delete trip API |
| [NEW] | `src/app/api/trips/generate/route.ts` | Itinerary generation API |
| [NEW] | `src/app/api/feedback/route.ts` | Post-trip feedback API |
| [NEW] | `src/stores/trip.ts` | Active trip state |
| [NEW] | `src/types/trip.ts` | Trip, ItineraryItem types |

**Verification:** Full flow — paste TikTok link → AI detects location (all 3 confidence states) → crowd check → itinerary generates → day view with items → swap/remove works → save + share generates working link.

---

## Verification Plan

### Automated Tests
```bash
# Unit tests (Vitest)
npm run test           # Taste Graph computation, crowd score, currency conversion

# Component tests (React Testing Library)
npm run test:components  # VibeCard selection, OTP input, DestinationCard rendering

# E2E tests (Playwright)
npm run test:e2e       # Full flows: auth → onboarding → feed → trip generation
```

### Manual Verification
- [ ] Auth flow works on mobile Chrome, Safari, desktop Chrome, Firefox
- [ ] Vibe onboarding is keyboard-navigable
- [ ] Processing animation respects prefers-reduced-motion
- [ ] Home feed renders personalized content based on vibe selections
- [ ] Destination cards show correct local currency
- [ ] Crowd alerts show alternatives
- [ ] TikTok link detection handles all 3 confidence states
- [ ] Itinerary items show ✅ Verified or ⚠️ Unverified correctly
- [ ] Trip sharing generates a working public link
- [ ] App works on 3G connection (performance budget check)
- [ ] RTL layout works for Arabic
