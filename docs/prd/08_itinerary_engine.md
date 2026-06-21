# PRD 08: Itinerary Engine & Trip Builder

> **Feature Owner:** Product Lead
> **Version:** 1.0 | **Status:** Draft
> **Platform:** Responsive Web App (Mobile, Tablet, Desktop)
> **Launch:** V1 — Global

---

## 1. Feature Overview

### What
The itinerary generation system that powers all trip creation in SONDER — whether triggered by a TikTok link, a "Build a trip" CTA on a destination card, or the Surprise Me feature. It generates personalized multi-day plans using AI (LLM-structured output) verified against Google Places API for live data accuracy. Users can view, edit, save, and share trips.

### Why
- The itinerary is where SONDER's intelligence becomes tangible — a 5-day plan that feels *made for you*
- Logistical accuracy is the #1 user complaint across all AI travel tools (MIT: ~4% viability rate for standalone LLMs)
- Live data verification is the trust claim no competitor makes credibly
- Travel style (budget) integration ensures the itinerary is financially realistic, not aspirational

### Success Metrics

| Metric | Target | Measurement |
|---|---|---|
| Itinerary generation success rate | > 95% | Backend monitoring |
| Itinerary generation time | < 30 seconds (p50) | Backend timing |
| Itineraries saved | > 40% of generated | Event analytics |
| Items edited by user (swapped/removed) | < 30% of items | Edit tracking |
| Post-trip accuracy feedback ("Was this still open?") | > 75% "Yes" | In-app feedback |
| Itineraries shared | > 10% of saved | Share event tracking |

---

## 2. User Stories

| ID | As a… | I want to… | So that… |
|---|---|---|---|
| US-8.1 | User | Get a multi-day itinerary personalized to my Taste Graph | The trip feels like it was planned by a friend who knows me |
| US-8.2 | User | See estimated costs in my local currency per item | I can judge affordability at a glance |
| US-8.3 | User | Know which items are verified (real hours, real locations) | I don't show up to a closed restaurant |
| US-8.4 | User | Edit the itinerary — swap, remove, or reorder items | I'm in control; the AI is a starting point, not a prison |
| US-8.5 | User | See the itinerary organized by day with time slots | I can follow it like a schedule |
| US-8.6 | User | Save a trip to my profile | I can return to it later |
| US-8.7 | User | Share a trip with a friend | I can plan collaboratively (even if just viewing in V1) |
| US-8.8 | User | See the trip's vibe match to my Taste Graph | I understand WHY these activities were chosen |
| US-8.9 | User | Get budget-appropriate recommendations based on my travel style | Backpacker me doesn't get recommended a $500/night hotel |
| US-8.10 | User | Report that a place was closed or wrong | I help SONDER get better for everyone |

---

## 3. Detailed User Flow

### 3.1 Trip Generation Entry Points

```
Entry Point 1: TikTok → Trip (PRD 07)
  └─ Location confirmed → Generate itinerary

Entry Point 2: Destination detail (PRD 05)
  └─ User taps "Build a trip →" → Generate itinerary

Entry Point 3: Surprise Me card (PRD 05)
  └─ User taps "Build a trip →" → Generate itinerary

All entry points pass to the Itinerary Engine:
  - destination_id
  - user_id (for Taste Graph)
  - travel_style (Backpacker / Mid-range / Splurge)
  - source (tiktok / feed / surprise)
```

### 3.2 Pre-Generation: Trip Configuration (Optional)

```
Before itinerary generates, a quick config bottom sheet:

┌────────────────────────────────────────────┐
│ Your trip to Tbilisi                       │
│                                            │
│ How many days?                             │
│ [3] [4] [5] [7] [Custom ___]              │  ← Default: 5
│                                            │
│ Travel style                               │
│ [🎒 Backpacker] [✈️ Mid-range ✓] [💎 Splurge]│  ← Pre-filled from profile
│                                            │
│ [Generate my trip →]                       │
│                                            │
│ [Skip — use defaults]                      │
└────────────────────────────────────────────┘

Skip → uses defaults (5 days, profile travel style)
```

### 3.3 Itinerary Generation Loading

```
┌────────────────────────────────────────────┐
│                                            │
│  Building your trip to Tbilisi…            │
│                                            │
│  [━━━━━━━━━━━━━━━━━━━░░░░░] 72%           │
│                                            │
│  Finding hidden restaurants…               │  ← Rotating status messages
│  Checking what's still open…               │
│  Matching your vibe…                       │
│                                            │
└────────────────────────────────────────────┘

Duration: 15–30 seconds
Bar: determinate, based on backend pipeline steps
Messages: rotate every 3 seconds
```

### 3.4 Trip View — Full Itinerary

```
┌────────────────────────────────────────────┐
│ ← Back                    [Save] [Share]   │
│                                            │
│ Tbilisi, Georgia                           │
│ 5 days · ₹32,000 est. · 92% vibe match    │
│ 🎒 Mid-range                               │
│                                            │
│ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐        │
│ │Day1│ │Day2│ │Day3│ │Day4│ │Day5│        │  ← Day tabs
│ │ ✓  │ │    │ │    │ │    │ │    │        │
│ └────┘ └────┘ └────┘ └────┘ └────┘        │
│                                            │
│ ═══ Day 1 — Old Town & First Bites ═══     │
│                                            │
│ 🌅 09:00  Morning                          │
│ ┌──────────────────────────────────────┐   │
│ │ Narikala Fortress viewpoint          │   │
│ │ Ancient fortress with panoramic city │   │
│ │ views at golden hour                 │   │
│ │ ⏱️ 1.5 hrs · 💰 Free · 📍 Old Town   │   │
│ │ ✅ Verified · Open 24hrs             │   │
│ │ 🌅 Golden hour · 🏛️ Heritage         │   │
│ │ [Swap ↻]  [Remove ✕]                │   │
│ └──────────────────────────────────────┘   │
│                                            │
│ 🍽️ 11:00  Lunch                            │
│ ┌──────────────────────────────────────┐   │
│ │ Shavi Lomi                           │   │
│ │ Modern Georgian with a twist —       │   │
│ │ try the walnut-stuffed aubergine     │   │
│ │ ⏱️ 1 hr · 💰 ₹800 · 📍 Vera district │   │
│ │ ✅ Verified · Open 10am–11pm         │   │
│ │ 🍜 Street food · 🎭 Cultural         │   │
│ │ [Swap ↻]  [Remove ✕]                │   │
│ └──────────────────────────────────────┘   │
│                                            │
│ 🚶 14:00  Afternoon                        │
│ ┌──────────────────────────────────────┐   │
│ │ Abanotubani Sulphur Baths            │   │
│ │ Historic bathhouse district —        │   │
│ │ book the private room                │   │
│ │ ⏱️ 2 hrs · 💰 ₹1,200 · 📍 Old Town   │   │
│ │ ✅ Verified · Open 7am–10pm          │   │
│ │ 💎 Hidden gem                         │   │
│ │ [Swap ↻]  [Remove ✕]                │   │
│ └──────────────────────────────────────┘   │
│                                            │
│ 🌙 18:00  Evening                          │
│ ┌──────────────────────────────────────┐   │
│ │ Wine Underground bar                 │   │
│ │ Natural Georgian wines in a          │   │
│ │ converted cellar — live jazz some    │   │
│ │ nights                               │   │
│ │ ⏱️ 2.5 hrs · 💰 ₹1,500 · 📍 Sololaki │   │
│ │ ⚠️ Unverified · Check hours          │   │
│ │ 🎶 Nightlife · 🍷 Wine               │   │
│ │ [Swap ↻]  [Remove ✕]                │   │
│ └──────────────────────────────────────┘   │
│                                            │
│ Day total: ₹3,500                          │
│                                            │
│ [+ Add an activity]                        │
│                                            │
│ ─── Day 1 Summary ───                      │
│ 4 activities · 7 hours · ₹3,500            │
│                                            │
└────────────────────────────────────────────┘
```

### 3.5 Itinerary Item — Anatomy

```
Each item contains:
┌──────────────────────────────────────────┐
│ [Name]                                   │  ← Place name
│ [Description — 1–2 lines, personalized]  │  ← Why this fits YOUR taste
│ ⏱️ [Duration] · 💰 [Cost] · 📍 [Area]    │  ← Logistics
│ ✅ Verified · [Hours]                    │  ← OR ⚠️ Unverified
│ [Vibe tags — 1–2 chips]                  │  ← Visual connection to Taste Graph
│ [Swap ↻]  [Remove ✕]                    │  ← Edit actions
└──────────────────────────────────────────┘
```

### 3.6 Editing Flow

#### Swap an Item

```
User taps [Swap ↻]:
  │
  ├─ Bottom sheet opens with 3 alternatives:
  │   ┌────────────────────────────────────────┐
  │   │ Swap "Shavi Lomi" for:                 │
  │   │                                        │
  │   │ ┌──────────────────────────────────┐   │
  │   │ │ Kakhelebi · Georgian BBQ         │   │
  │   │ │ ₹600 · 🍜 Street food             │   │
  │   │ │ ✅ Verified · 11am–midnight       │   │
  │   │ │ [Select this →]                  │   │
  │   │ └──────────────────────────────────┘   │
  │   │                                        │
  │   │ ┌──────────────────────────────────┐   │
  │   │ │ Café Littera · Fine dining       │   │
  │   │ │ ₹2,500 · 💎 Upscale              │   │
  │   │ │ ✅ Verified · 12pm–11pm          │   │
  │   │ │ [Select this →]                  │   │
  │   │ └──────────────────────────────────┘   │
  │   │                                        │
  │   │ ┌──────────────────────────────────┐   │
  │   │ │ Machakhela · Traditional         │   │
  │   │ │ ₹400 · 🏛️ Heritage                │   │
  │   │ │ ✅ Verified · 10am–10pm          │   │
  │   │ │ [Select this →]                  │   │
  │   │ └──────────────────────────────────┘   │
  │   │                                        │
  │   │ [Cancel]                               │
  │   └────────────────────────────────────────┘
  │
  ├─ Alternatives are:
  │   • Same category (restaurant → restaurant)
  │   • Same time slot
  │   • Budget-matched to travel style
  │   • Vibe-matched to user's Taste Graph
  │
  └─ On select: item swaps with animation, day total recalculates
```

#### Remove an Item

```
User taps [Remove ✕]:
  ├─ Item fades out with animation
  ├─ Gap is closed (next item shifts up)
  ├─ Day total recalculates
  ├─ Toast: "Removed. [Undo]" (5-second undo window)
  └─ Negative signal sent to Taste Graph (weight: -0.3)
```

#### Add an Activity

```
User taps [+ Add an activity]:
  ├─ Bottom sheet with:
  │   • Time slot selector (morning / afternoon / evening / night)
  │   • Category: Food / Activity / Shopping / Relaxation / Nightlife
  │   • 3 AI-suggested additions based on time + category + Taste Graph
  │   • Free text search (type a place name)
  └─ Selected item inserts at the correct time position
```

### 3.7 Save & Share

```
Save:
  ├─ User taps [Save] → Trip saved to "Saved" tab
  ├─ Confirmation: "Trip saved! Find it in your Saved tab."
  ├─ Saved trips persist across sessions
  └─ Saving triggers Taste Graph signal (weight: 1.0)

Share:
  ├─ User taps [Share] → generates shareable link
  ├─ Link opens a read-only trip view (no login required for viewing)
  ├─ Share via native share sheet (WhatsApp, Instagram, copy link)
  └─ Read-only view shows itinerary without editing capabilities
```

### 3.8 Post-Trip Feedback

```
Trigger: 1 day after the user's trip end date (if dates were specified)
         OR 30 days after trip save (if no dates)

Notification: "Back from Tbilisi? Quick question —"

┌────────────────────────────────────────────┐
│ How was your trip?                         │
│                                            │
│ [😍 Amazing]  [🙂 Good]  [😐 Meh]          │
│                                            │
│ Were these still open when you visited?    │
│                                            │
│ Shavi Lomi         [👍 Yes] [👎 No]        │
│ Sulphur Baths      [👍 Yes] [👎 No]        │
│ Wine Underground   [👍 Yes] [👎 No]        │
│ Narikala Fortress  [👍 Yes] [👎 No]        │
│                                            │
│ [Submit]  [Skip]                           │
└────────────────────────────────────────────┘

Feedback usage:
  • 👎 responses flag items for re-verification
  • Accumulated 👎s on an item → mark as "Potentially closed" in future itineraries
  • Trip rating feeds into Taste Graph accuracy metrics
  • 😍 on trip → boost that destination's weight in user's graph
```

---

## 4. AI Itinerary Generation Architecture

### 4.1 Pipeline

```
Input: destination_id, user_taste_graph, travel_style, num_days

Step 1: Destination Data Assembly (< 2s)
  ├─ Fetch destination metadata (climate, language, currency, timezone)
  ├─ Fetch top attractions, restaurants, activities from content DB
  └─ Fetch crowd data (PRD 06)

Step 2: Activity Selection & Filtering (< 5s)
  ├─ Query Google Places API for:
  │   • Top restaurants (by cuisine type matching Food axis)
  │   • Activities/attractions (matching Energy, Familiarity axes)
  │   • Accommodations (matching Comfort axis)
  ├─ Filter by travel_style budget:
  │   Backpacker: Google Places price_level 1–2
  │   Mid-range: price_level 2–3
  │   Splurge: price_level 3–4
  └─ Rank by vibe_match to user's Taste Graph

Step 3: LLM Itinerary Structuring (< 15s)
  ├─ Prompt includes: destination context, selected activities,
  │   user's top vibes, travel style, number of days
  ├─ LLM generates:
  │   • Day themes ("Old Town & First Bites")
  │   • Time allocation per activity
  │   • Activity descriptions (personalized, 1–2 sentences)
  │   • Logical ordering (geography-aware — minimize travel between spots)
  │   • Transition suggestions ("15-min walk through Vera district")
  └─ Output: structured JSON with day → time_slot → activity

Step 4: Live Verification (< 5s)
  ├─ For each activity/restaurant:
  │   • Check Google Places API for current status (open/closed/temp_closed)
  │   • Fetch opening hours
  │   • Fetch price level
  │   • Flag any discrepancies
  ├─ Mark each item as:
  │   ✅ Verified (Google Places confirmed open, hours match)
  │   ⚠️ Unverified (not in Google Places, or data outdated)
  └─ Replace any closed items with alternatives

Step 5: Cost Estimation (< 2s)
  ├─ Per item: estimate cost from Google price_level + destination cost index
  ├─ Convert to user's local currency (via exchange rate API)
  ├─ Aggregate per day and per trip
  └─ Total is an estimate with ±20% disclaimer
```

### 4.2 Content Structure

```
Itinerary JSON schema:

{
  "trip_id": "trip_abc123",
  "destination": {
    "id": "dest_tbilisi",
    "name": "Tbilisi",
    "country": "Georgia",
    "currency": "GEL"
  },
  "user_id": "usr_abc123",
  "travel_style": "mid_range",
  "vibe_match": 0.92,
  "total_days": 5,
  "estimated_cost": {
    "amount": 32000,
    "currency": "INR",
    "confidence": "medium"
  },
  "days": [
    {
      "day_number": 1,
      "theme": "Old Town & First Bites",
      "items": [
        {
          "item_id": "item_001",
          "time_slot": "09:00",
          "period": "morning",
          "name": "Narikala Fortress",
          "description": "Ancient fortress with panoramic views...",
          "duration_hours": 1.5,
          "cost": { "amount": 0, "currency": "INR" },
          "area": "Old Town",
          "vibe_tags": ["golden_hour", "heritage"],
          "verification_status": "verified",
          "google_place_id": "ChIJ...",
          "opening_hours": "Open 24 hours",
          "category": "activity",
          "swap_available": true
        }
      ],
      "day_total": { "amount": 3500, "currency": "INR" }
    }
  ],
  "source": "tiktok",
  "created_at": "2026-06-18T12:00:00Z"
}
```

---

## 5. Functional Requirements

### Itinerary Generation

| ID | Requirement |
|---|---|
| FR-8.01 | System SHALL generate multi-day itineraries for 3–7 day trips (user-configurable) |
| FR-8.02 | System SHALL support trip configuration: number of days + travel style selection before generation |
| FR-8.03 | System SHALL default to 5 days and user's profile travel style if configuration is skipped |
| FR-8.04 | System SHALL generate itineraries using AI (LLM) with structured JSON output |
| FR-8.05 | System SHALL include 3–5 activities per day across morning, afternoon, evening, and night time slots |
| FR-8.06 | System SHALL personalize activity selection based on user's 6 Taste Graph axes |
| FR-8.07 | System SHALL filter activities by travel style budget level |
| FR-8.08 | System SHALL order activities within a day to minimize geographic travel distance |
| FR-8.09 | System SHALL generate a unique day theme for each day (e.g., "Old Town & First Bites") |

### Live Verification

| ID | Requirement |
|---|---|
| FR-8.10 | System SHALL verify each itinerary item against Google Places API |
| FR-8.11 | System SHALL check: business status (open/closed/temp_closed), opening hours, price level |
| FR-8.12 | System SHALL mark items as ✅ Verified or ⚠️ Unverified |
| FR-8.13 | System SHALL replace any item marked as permanently closed with an alternative |
| FR-8.14 | Unverified items SHALL display: "⚠️ Unverified · Check hours before visiting" |
| FR-8.15 | System SHALL NOT include items that are confirmed permanently closed |

### Cost Estimation

| ID | Requirement |
|---|---|
| FR-8.16 | System SHALL estimate cost per itinerary item based on Google price_level + destination cost index |
| FR-8.17 | System SHALL convert all costs to user's auto-detected local currency |
| FR-8.18 | System SHALL show per-item cost, per-day total, and total trip estimate |
| FR-8.19 | System SHALL display a disclaimer: "Costs are estimates and may vary ±20%" |
| FR-8.20 | System SHALL update exchange rates daily |

### Item Display

| ID | Requirement |
|---|---|
| FR-8.21 | Each itinerary item SHALL display: name, description, duration, cost, area, verification status, opening hours, vibe tags |
| FR-8.22 | Descriptions SHALL be personalized (1–2 sentences explaining why this fits the user's taste) |
| FR-8.23 | Items SHALL be grouped by day with tabbed navigation |
| FR-8.24 | Within each day, items SHALL be ordered chronologically with time slot labels |
| FR-8.25 | Each day SHALL show a total estimated cost |

### Editing

| ID | Requirement |
|---|---|
| FR-8.26 | System SHALL allow users to swap any item for 3 alternatives |
| FR-8.27 | Swap alternatives SHALL be same category, same time slot, budget-matched, and vibe-matched |
| FR-8.28 | System SHALL allow users to remove any item with a 5-second undo window |
| FR-8.29 | System SHALL allow users to add activities via category picker + AI suggestions |
| FR-8.30 | All edits SHALL recalculate day and trip cost totals |
| FR-8.31 | System SHALL NOT allow reordering items across days (V1 limitation) |

### Save & Share

| ID | Requirement |
|---|---|
| FR-8.32 | System SHALL allow users to save trips to their profile |
| FR-8.33 | Saved trips SHALL persist and be accessible from the "Saved" tab |
| FR-8.34 | System SHALL allow users to delete saved trips |
| FR-8.35 | System SHALL generate a shareable link for any trip |
| FR-8.36 | Shareable link SHALL open a read-only trip view (no login required) |
| FR-8.37 | System SHALL support sharing via native share sheet |
| FR-8.38 | System SHALL allow a user to have multiple saved trips (no limit in V1) |

### Post-Trip Feedback

| ID | Requirement |
|---|---|
| FR-8.39 | System SHALL prompt post-trip feedback 1 day after trip end date (or 30 days after save) |
| FR-8.40 | Feedback SHALL include: overall trip rating (3 emoji scale) + per-item "still open?" check |
| FR-8.41 | "No" responses SHALL flag items for re-verification in the backend |
| FR-8.42 | Items with 3+ "No" responses SHALL be marked as "Potentially closed" in future itineraries |
| FR-8.43 | Feedback SHALL be optional (skippable) |

---

## 6. Non-Functional Requirements

| ID | Category | Requirement |
|---|---|---|
| NFR-8.01 | Performance | Itinerary generation SHALL complete in < 30 seconds (p50) |
| NFR-8.02 | Performance | Trip view SHALL load in < 1.5 seconds |
| NFR-8.03 | Performance | Item swap (3 alternatives) SHALL load in < 2 seconds |
| NFR-8.04 | Accuracy | > 90% of Verified items SHALL be confirmed open on user visit |
| NFR-8.05 | Scalability | System SHALL support generating 1,000 concurrent itineraries |
| NFR-8.06 | Reliability | LLM generation failure rate SHALL be < 1% |
| NFR-8.07 | Accessibility | Trip view SHALL be fully navigable via keyboard |
| NFR-8.08 | Accessibility | Day tabs SHALL be accessible via ARIA tablist pattern |
| NFR-8.09 | Accessibility | All costs SHALL include currency symbol and be screen-reader compatible |
| NFR-8.10 | Localization | Day themes and item descriptions SHALL be generated in the user's selected language |
| NFR-8.11 | Localization | Currency conversion SHALL support all major currencies (50+) |

---

## 7. Acceptance Criteria

| ID | Given | When | Then |
|---|---|---|---|
| AC-8.01 | A user taps "Build a trip" for Tbilisi with Mid-range travel style | Itinerary generates | A 5-day plan with 3–5 activities per day appears in < 30 seconds |
| AC-8.02 | A user's Food axis is 0.85 (adventurous) | Itinerary generates for Tbilisi | Restaurants include street food and local specialties (not international chains) |
| AC-8.03 | A user's Comfort axis is 0.2 (Backpacker) | Itinerary generates | No activities with price_level 4; restaurants are price_level 1–2 |
| AC-8.04 | Google Places shows "Shavi Lomi" as permanently closed | Itinerary generates | Shavi Lomi is NOT included; an alternative restaurant is substituted |
| AC-8.05 | An item has no Google Places match | Itinerary shows | Item is marked ⚠️ Unverified with "Check hours before visiting" |
| AC-8.06 | A user in Japan views a Tbilisi trip | Costs are displayed | All amounts are in ¥ (JPY) |
| AC-8.07 | A user taps [Swap] on a lunch item | 3 alternatives appear | All alternatives are restaurants, same time slot, budget-matched |
| AC-8.08 | A user removes an item and taps [Undo] within 5 seconds | Undo triggers | Item is restored to its original position |
| AC-8.09 | A user saves a trip | They navigate to Saved tab | The trip appears with destination, dates, and cost |
| AC-8.10 | A user shares a trip link | Friend opens the link (not logged in) | Friend sees the full itinerary in read-only mode |
| AC-8.11 | 3 users report "Shavi Lomi" as closed in post-trip feedback | System processes feedback | Shavi Lomi is flagged as "Potentially closed" and excluded from future itineraries |

---

## 8. Out of Scope (V1)

- Hotel/flight booking integration (SONDER generates itinerary; booking happens on partner sites)
- Reorder items across days (drag-and-drop)
- Map view of itinerary with route visualization
- Collaborative trip editing (multiple users editing the same trip)
- Offline itinerary download
- Calendar export (Google Calendar, Apple Calendar)
- Multi-city trip generation
- Dynamic re-routing when plans change mid-trip
- Accommodation recommendations within itinerary

---

## 9. Dependencies & Risks

| Dependency | Risk | Mitigation |
|---|---|---|
| Google Places API | Rate limits, cost at scale, coverage gaps in non-Western destinations | Cache responses (24h TTL); budget alerts on API spend; fallback to editorial data for low-coverage destinations |
| LLM (GPT-4 / Gemini) | Hallucinated venues, illogical sequencing, irrelevant recommendations | Structured output schema enforcement; post-generation verification step; discard and retry on schema violation |
| Exchange rate API | Stale rates could show inaccurate costs | Daily refresh; show "Rates as of [date]" disclaimer |
| Destination content coverage | Some destinations may have insufficient activity data for 5 days | For low-data destinations: generate 3-day trips with "Add your own" slots; surface "limited data" notice |
| LLM latency | 15-second LLM step may cause timeout on slow connections | Show progress bar with status messages; pre-generate popular destination templates |

---

## 10. Open Questions

| # | Question | Impact | Proposed Resolution |
|---|---|---|---|
| OQ-8.1 | Should itineraries include accommodation recommendations? | User expectation | Recommend NO for V1 — itinerary = activities only. Accommodation is a separate decision. Add in V2 with partner integration. |
| OQ-8.2 | Should we pre-generate "template" itineraries for the top 50 destinations? | Performance + quality | Recommend YES — pre-generate and personalize on-the-fly by swapping items. Reduces latency from 30s to 5s for popular destinations. |
| OQ-8.3 | How do we handle multi-city trips (e.g., "5 days in Japan" spanning Tokyo + Kyoto)? | Feature scope | Out of scope for V1. Surface this as a V2 feature: "Multi-city trip builder." |
| OQ-8.4 | Should editing an itinerary create a new version or modify in place? | Data integrity | Recommend: modify in place with undo per action. No version history in V1. |
