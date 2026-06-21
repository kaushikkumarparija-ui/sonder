# PRD 05: Home / Discover Feed

> **Feature Owner:** Product Lead
> **Version:** 1.0 | **Status:** Draft
> **Platform:** Responsive Web App (Mobile, Tablet, Desktop)
> **Launch:** V1 — Global

---

## 1. Feature Overview

### What
The Home Feed is SONDER's primary discovery surface — a personalized, vibe-matched stream of destinations, crowd warnings, surprise picks, and the TikTok drop zone. It adapts to the user's Taste Graph in real time and is the screen users return to most often.

### Why
- This is where SONDER proves its thesis: "this app gets me"
- Every destination shown is a test of recommendation quality — if users scroll past everything, SONDER has failed
- The feed must balance personalization with surprise — too predictable and it's boring, too random and it's useless

### Success Metrics

| Metric | Target | Measurement |
|---|---|---|
| Cards interacted with (tap/save/hover) per session | > 4 | Event analytics |
| Save rate (saves / impressions) | > 5% by session 3 | Event analytics |
| Scroll depth per session | > 70% of feed length | Scroll tracking |
| TikTok drop zone usage | > 10% of sessions | Event analytics |
| "Surprise Me" engagement | > 20% tap-through rate | Event analytics |
| Session return rate (D7) | > 40% | Cohort analytics |

---

## 2. User Stories

| ID | As a… | I want to… | So that… |
|---|---|---|---|
| US-5.1 | User | See destinations matched to my vibe | I feel like the app understands me |
| US-5.2 | User | Filter by vibe tags (e.g., "golden hour", "street food") | I can explore specific moods |
| US-5.3 | User | See why a destination was recommended to me | I trust the recommendation, not just accept it |
| US-5.4 | User | Get surprised by an unexpected destination | I discover places I'd never search for |
| US-5.5 | User | See crowd warnings on destinations that are overrun | I avoid disappointment before I fall in love with a place |
| US-5.6 | User | Drop a TikTok/Reel link directly from the home feed | I can act on inspiration immediately |
| US-5.7 | User | Save a destination for later | I can build a wishlist without committing to a trip |
| US-5.8 | User | See each destination's vibe match percentage | I know how well it fits me quantitatively |
| US-5.9 | User | See estimated trip cost in my local currency | I can gauge affordability at a glance |
| US-5.10 | User | Navigate between Home, My Graph, and Saved | I can access the app's core sections easily |
| US-5.11 | New user (session 1) | See good recommendations even with minimal data | I'm not staring at an empty or generic feed |

---

## 3. Detailed User Flow

### 3.1 Home Feed — Layout Structure

```
┌────────────────────────────────────────────────┐
│ [sonder]          🔍    🔔                      │  ← Top bar: logo, search, notifications
│                                                │
│ Good evening, Ananya.                          │
│ Quiet chaos & golden hour light.               │  ← Personalized greeting
│                                                │
│ ┌──┐ ┌──────────┐ ┌──────────┐ ┌──────────┐   │
│ │All │ │Golden hr │ │Street fd │ │Hidden gem│   │  ← Vibe tag chips (horizontal scroll)
│ └──┘ └──────────┘ └──────────┘ └──────────┘   │
│                                                │
│ ═══ For You ═══                                │
│ ┌────────┐ ┌────────┐ ┌────────┐               │
│ │ 🇬🇪     │ │ 🇲🇦     │ │ 🇬🇷     │               │  ← Destination card carousel
│ │Tbilisi │ │Chefch. │ │Milos   │               │     (horizontal scroll)
│ │92% ✨  │ │88% 🍜  │ │85% 🌊  │               │
│ │₹32k    │ │₹28k    │ │₹45k    │               │
│ └────────┘ └────────┘ └────────┘               │
│                                                │
│ ═══ Drop a Reel ═══                            │
│ ┌──────────────────────────────────────────┐   │
│ │  📎 Paste a TikTok, Reel, or Short       │   │  ← TikTok drop zone
│ │  Turn any save into a full trip           │   │
│ └──────────────────────────────────────────┘   │
│                                                │
│ ═══ Surprise Me ═══                            │
│ ┌──────────────────────────────────────────┐   │
│ │  🎲                                      │   │
│ │  SONDER thinks you'd love                │   │  ← Surprise card (single)
│ │  Luang Prabang, Laos                     │   │     (unexpected match)
│ │  91% vibe match · ₹18k · 5 days         │   │
│ │  "Monks, mist, and Mekong sunsets"       │   │
│ │  [See why →]        [Save ♡]             │   │
│ └──────────────────────────────────────────┘   │
│                                                │
│ ═══ ⚠️ Crowd Alert ═══                         │
│ ┌──────────────────────────────────────────┐   │
│ │ 😮‍💨 Santorini is overrun right now        │   │
│ │ ━━━━━━━━━━━━━━━━━━━━━░░░ 82%             │   │  ← Crowd warning
│ │ 📱 +420% TikTok mentions this week       │   │
│ │                                          │   │
│ │ Try Milos instead                        │   │
│ │ Same vibe · 85% match · 60% less crowded │   │
│ │ [See Milos →]                            │   │
│ └──────────────────────────────────────────┘   │
│                                                │
│ ═══ Trending Near Your Vibe ═══                │
│ ┌────────┐ ┌────────┐ ┌────────┐               │
│ │ 🇻🇳     │ │ 🇵🇹     │ │ 🇯🇵     │               │  ← Second carousel
│ │Hoi An  │ │Porto   │ │Kanazawa│               │
│ │87%     │ │84%     │ │91%     │               │
│ └────────┘ └────────┘ └────────┘               │
│                                                │
│ ... (feed continues with more sections)        │
│                                                │
│ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐           │
│ │ 🏠   │ │ 🔍   │ │ ⭐   │ │ 🌀   │           │  ← Bottom navigation
│ │ Home │ │Search│ │Saved │ │Graph │           │
│ └──────┘ └──────┘ └──────┘ └──────┘           │
└────────────────────────────────────────────────┘
```

### 3.2 Feed Section Order

| Position | Section | Content Logic |
|---|---|---|
| 1 | Personalized greeting | Display name + top 2 vibe descriptors |
| 2 | Vibe tag chips | User's top vibes + curated set; "All" default |
| 3 | "For You" carousel | Top 8 Taste Graph-matched destinations |
| 4 | TikTok drop zone | Static input card — always visible |
| 5 | Surprise Me | 1 destination from low-confidence axis (exploratory) |
| 6 | Crowd Alert | 1 most-relevant overrun destination (if any) + alternative |
| 7 | "Trending Near Your Vibe" carousel | Destinations rising in social velocity that match user's graph |
| 8 | "Before It Blows Up" | 3 destinations with high social velocity but low crowd score (V1.5, placeholder in V1) |

### 3.3 Destination Card — Anatomy

```
┌──────────────────────┐
│                      │
│  [Image — 3:4]       │
│                      │
│  ♡ (save button,     │  ← Top-right overlay
│     top-right)       │
│                      │
│  [Badge]             │  ← Top-left: one badge only
│                      │
├──────────────────────┤
│  Tbilisi, Georgia    │  ← City, Country
│  92% match           │  ← Vibe match % (violet)
│  ₹32,000 · 5 days   │  ← Est. cost (local currency) · suggested duration
│  🌅 Golden hour ·    │
│  🍜 Street food      │  ← Top 2 vibe tags
│  Best: Sep–Nov       │  ← Best time to visit
└──────────────────────┘

Badge types (one per card, priority order):
  1. ⚠️ Overrun (crowd > 75%) — rose/red
  2. 🔥 Trending (social velocity > 200%) — amber
  3. 💎 Hidden Gem (crowd < 25%, low social mentions) — teal
  4. ✨ Your Match (vibe match > 90%) — violet
  5. No badge (if none apply)
```

### 3.4 Destination Card Tap → Detail View

```
User taps a destination card:

  Bottom sheet slides up (mobile) / side panel (desktop):

  ┌──────────────────────────────────────────┐
  │ [Hero image — 16:9]                      │
  │                                          │
  │ Tbilisi, Georgia                         │
  │ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━           │
  │ 92% vibe match                           │
  │                                          │
  │ Why SONDER picked this for you:          │
  │ · Golden hour light over Narikala        │
  │ · Street food scene matches your taste   │
  │ · Solo-friendly walkable old town        │
  │ · Budget matches your travel style       │
  │                                          │
  │ ┌──────┐ ┌──────┐ ┌──────┐              │
  │ │ 📊   │ │ ☀️   │ │ 💰   │              │
  │ │Crowd │ │Best  │ │Cost  │              │
  │ │ 34%  │ │Sep–  │ │₹32k  │              │
  │ │ 😊   │ │Nov   │ │5 days│              │
  │ └──────┘ └──────┘ └──────┘              │
  │                                          │
  │ Crowd details:                           │
  │ 📊 Google: Low · 📱 TikTok: +45%        │
  │ 📅 No major events nearby               │
  │                                          │
  │ Vibe tags:                               │
  │ [🌅 Golden hour] [🍜 Street food]       │
  │ [🏛️ Ancient ruins] [🎭 Cultural]        │
  │                                          │
  │ [Build a trip →]    [Save ♡]             │
  └──────────────────────────────────────────┘
```

### 3.5 Vibe Tag Filtering

```
User taps a vibe tag chip (e.g., "Street food"):
  ├─ Chip toggles to active state (filled, violet background)
  ├─ Feed re-filters to show only destinations matching that vibe tag
  ├─ Multiple chips can be active (AND logic)
  ├─ "All" deselects all filters
  ├─ Filter applied to "For You" and "Trending" carousels
  ├─ "Surprise Me" and "Crowd Alert" are NOT filtered (always shown)
  └─ Animation: smooth card transition (fade out non-matching, reorder)
```

### 3.6 Save / Bookmark

```
User taps ♡ on a destination card:
  ├─ Heart fills (spring animation)
  ├─ Toast: "Saved to your wishlist"
  ├─ Saved to "Saved" tab (bottom nav)
  ├─ Signal sent to Taste Graph engine (weight: 0.8)
  └─ If user is guest → Auth prompt (PRD 01, FR-1.29)

User taps filled ♡:
  ├─ Heart unfills
  ├─ Toast: "Removed from wishlist"
  └─ Negative signal sent to Taste Graph (weight: -0.6)
```

---

## 4. Functional Requirements

### Feed Structure

| ID | Requirement |
|---|---|
| FR-5.01 | System SHALL display a personalized greeting using the user's display name |
| FR-5.02 | Greeting subtitle SHALL use the user's top 2 vibe descriptors from Taste Graph |
| FR-5.03 | System SHALL display horizontally scrollable vibe tag chips |
| FR-5.04 | "All" chip SHALL be selected by default |
| FR-5.05 | System SHALL support multi-select on vibe chips (AND filtering) |
| FR-5.06 | Feed SHALL contain the following sections in order: greeting, chips, For You, TikTok drop, Surprise Me, Crowd Alert, Trending |
| FR-5.07 | Feed SHALL be vertically scrollable with no pagination (continuous scroll) |
| FR-5.08 | System SHALL load 3 sections initially; remaining sections load on scroll (lazy) |

### Destination Cards

| ID | Requirement |
|---|---|
| FR-5.09 | Each destination card SHALL display: image, city, country, vibe match %, estimated cost (local currency), suggested duration, top 2 vibe tags, best time |
| FR-5.10 | Cost SHALL be displayed in user's auto-detected local currency |
| FR-5.11 | Vibe match % SHALL be computed from cosine similarity between destination vector and user's Vibe Vector |
| FR-5.12 | Each card SHALL display at most 1 badge (priority: Overrun > Trending > Hidden Gem > Your Match) |
| FR-5.13 | Cards SHALL have a save/bookmark button (heart icon, top-right overlay) |
| FR-5.14 | Card images SHALL be lazy-loaded with blur-up placeholder |
| FR-5.15 | Cards in "For You" SHALL be ranked by vibe match % (descending) |

### Destination Detail

| ID | Requirement |
|---|---|
| FR-5.16 | Tapping a card SHALL open a destination detail view (bottom sheet on mobile, side panel on desktop) |
| FR-5.17 | Detail view SHALL show: hero image, city/country, vibe match %, "Why SONDER picked this" explanation, crowd score with source breakdown, best time, estimated cost, vibe tags |
| FR-5.18 | "Why SONDER picked this" SHALL list 3–4 specific reasons tied to the user's Taste Graph axes |
| FR-5.19 | Detail view SHALL include a "Build a trip →" CTA linking to itinerary generation (PRD 08) |
| FR-5.20 | Detail view SHALL include a "Save ♡" button |

### TikTok Drop Zone

| ID | Requirement |
|---|---|
| FR-5.21 | System SHALL display a TikTok drop zone card in the feed (position 4) |
| FR-5.22 | Drop zone SHALL accept URL paste (tap to focus → paste from clipboard) |
| FR-5.23 | Drop zone SHALL validate URL format before submission |
| FR-5.24 | On valid URL, system SHALL navigate to the TikTok → Trip flow (PRD 07) |
| FR-5.25 | Drop zone SHALL display supported platforms: TikTok, Instagram Reels, YouTube Shorts |

### Surprise Me

| ID | Requirement |
|---|---|
| FR-5.26 | System SHALL display one "Surprise Me" destination per feed load |
| FR-5.27 | Surprise destination SHALL be selected from the user's low-confidence axes (exploratory) |
| FR-5.28 | Surprise card SHALL display: destination, match %, cost, duration, and a poetic one-line description |
| FR-5.29 | Surprise card SHALL include a "See why →" link explaining the exploratory match |
| FR-5.30 | Surprise destination SHALL NOT repeat within 7 days |

### Crowd Alert

| ID | Requirement |
|---|---|
| FR-5.31 | System SHALL display a crowd alert if any destination in the user's vibes/saves has crowd score > 75% |
| FR-5.32 | Alert SHALL show: destination name, crowd score bar, primary crowd source, and an alternative destination |
| FR-5.33 | Alternative SHALL match at least 80% of the original destination's vibe vector |
| FR-5.34 | Alternative SHALL have a crowd score at least 30% lower than the original |
| FR-5.35 | Alert SHALL NOT appear if no relevant destination is overrun |

### Navigation

| ID | Requirement |
|---|---|
| FR-5.36 | System SHALL display a bottom navigation bar with 4 tabs: Home, Search, Saved, Graph |
| FR-5.37 | Active tab SHALL be visually distinguished (filled icon + label) |
| FR-5.38 | Tab transitions SHALL use smooth animation (fade/slide, < 200ms) |
| FR-5.39 | Desktop layout SHALL replace bottom nav with side navigation |
| FR-5.40 | Top bar SHALL include SONDER logo (left), search icon (right), notification bell (right) |

---

## 5. Non-Functional Requirements

| ID | Category | Requirement |
|---|---|---|
| NFR-5.01 | Performance | Feed SHALL load initial content within 2 seconds on 4G connection |
| NFR-5.02 | Performance | Image lazy loading SHALL use IntersectionObserver; images load 200px before viewport |
| NFR-5.03 | Performance | Card images SHALL be served in WebP, with srcset for 1x/2x/3x densities |
| NFR-5.04 | Performance | Skeleton screens SHALL be shown for all loading states |
| NFR-5.05 | Responsiveness | Feed SHALL be responsive: 1 column (mobile ≤ 768px), 2 columns (tablet 768–1024px), 3 columns (desktop > 1024px) |
| NFR-5.06 | Accessibility | All destination cards SHALL have appropriate ARIA roles and labels |
| NFR-5.07 | Accessibility | Save button SHALL announce state change ("Saved" / "Removed") to screen readers |
| NFR-5.08 | Accessibility | Vibe chips SHALL be navigable via keyboard (arrow keys + Enter) |
| NFR-5.09 | Localization | All static text (section headers, badges, CTAs) SHALL be translatable |
| NFR-5.10 | Analytics | System SHALL track: feed_loaded, card_impression, card_tapped, card_saved, card_unsaved, chip_filtered, surprise_tapped, crowd_alert_shown, crowd_alternative_tapped, tiktok_zone_tapped |

---

## 6. Acceptance Criteria

| ID | Given | When | Then |
|---|---|---|---|
| AC-5.01 | A user completed vibe onboarding with "golden hour" and "street food" vibes | They see the home feed | Greeting shows their vibes; For You carousel contains matching destinations |
| AC-5.02 | A user taps the "Street food" vibe chip | The feed filters | Only destinations tagged "Street food" appear in For You and Trending |
| AC-5.03 | A user taps a destination card | Detail view opens | They see match %, "Why SONDER picked this", crowd data, and "Build a trip" CTA |
| AC-5.04 | A user taps ♡ on a destination card | Heart fills, toast appears | Destination appears in Saved tab; signal sent to Taste Graph |
| AC-5.05 | Santorini has a crowd score of 82% and the user's vibes include "island" | They scroll the feed | A crowd alert for Santorini appears with Milos as an alternative |
| AC-5.06 | A user pastes a TikTok URL in the drop zone | URL is valid | They are navigated to the TikTok → Trip flow |
| AC-5.07 | A user opens the Surprise Me card | They tap "See why" | An explanation shows which low-confidence axis drove the pick |
| AC-5.08 | A user in Japan | They view the feed | All prices are in ¥, all text in Japanese (if available) |
| AC-5.09 | A new user (session 1, cohort-matched) | They view the feed | For You carousel shows cohort-popular destinations (not empty) |

---

## 7. Out of Scope (V1)

- Infinite scroll with server-side pagination (V1 uses a curated feed of ~20 destinations, refreshed per session)
- User-generated content in the feed (community reviews, photos)
- Social features (following other users, seeing friends' saves)
- Map-based discovery view
- Filter by continent, country, or date
- "Before It Blows Up" as a full section (placeholder card links to V1.5)

---

## 8. Dependencies & Risks

| Dependency | Risk | Mitigation |
|---|---|---|
| Taste Graph API (PRD 03) | If graph computation is slow, feed personalization suffers | Cache latest Vibe Vector; serve from cache with < 50ms read |
| Crowd Intelligence (PRD 06) | If crowd data is unavailable, crowd alert section is empty | Hide section gracefully; don't show empty states |
| Destination image CDN | Slow image loading kills engagement | WebP, progressive loading, blur-up placeholders, CDN edge caching |
| Recommendation quality (cold start) | Session 1 feed may feel generic | Cohort matching + editorial "safe picks" blend for new users |
