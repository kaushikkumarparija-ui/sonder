# PRD 06: Crowd Intelligence System

> **Feature Owner:** Product Lead
> **Version:** 1.0 | **Status:** Draft
> **Platform:** Responsive Web App (Mobile, Tablet, Desktop)
> **Launch:** V1 — Global

---

## 1. Feature Overview

### What
A 3-layer crowd intelligence engine that scores destinations by current and predicted crowdedness. Layer 1 (Google Popular Times) provides historical baselines, Layer 2 (social media mention velocity) detects rising trends before crowds arrive, and Layer 3 (local event calendars) predicts spikes from festivals, holidays, and conferences. The system powers crowd warnings, alternative destination redirects, and the "Before It Blows Up" feed.

### Why
- Crowd warnings before emotional attachment is SONDER's highest-trust moment
- No competitor currently combines all 3 layers with user-facing warnings + redirects
- Layer 2 (social velocity) is the competitive moat — predicting crowds before they exist
- This is the feature that makes SONDER feel like "a friend who's been everywhere"

### Success Metrics

| Metric | Target | Measurement |
|---|---|---|
| Crowd score coverage (% of recommended destinations with data) | > 80% | Data pipeline monitoring |
| Alternative destination click-through rate | > 25% when shown | Event analytics |
| User trust signal ("Useful warning" micro-feedback) | > 70% positive | In-card feedback |
| "Before It Blows Up" destinations that become crowded within 3 months | > 40% | Retrospective analysis |
| Crowd score accuracy vs. ground truth (user post-trip feedback) | > 70% correlation | Post-trip surveys |

---

## 2. User Stories

| ID | As a… | I want to… | So that… |
|---|---|---|---|
| US-6.1 | User | See a crowd score on every destination card | I know what to expect before I commit |
| US-6.2 | User | Understand WHY a place is crowded (what source says so) | I trust the data, not just a number |
| US-6.3 | User | Be warned if a saved destination gets overrun | I can adjust my plans before booking |
| US-6.4 | User | See a vibe-matched alternative when a destination is crowded | I'm redirected to something I'll love, not a random second choice |
| US-6.5 | User | Discover destinations that are about to blow up | I can visit before the crowds arrive |
| US-6.6 | System | Detect when a destination's social mentions spike | I can warn users and surface alternatives proactively |
| US-6.7 | System | Predict crowd spikes from local events | I can forecast crowding before it shows up in real-time data |
| US-6.8 | User | See crowd data broken down by time of year | I can plan my visit for the least crowded window |

---

## 3. Three-Layer Architecture

### 3.1 Layer 1: Google Popular Times (Baseline)

```
Source:        Google Places API — Popular Times data
What it tells: Historical average crowd levels by day of week and hour
Latency:       Static/near-static (updated weekly by Google)
Coverage:      High for popular tourist destinations; low for off-grid
Signal type:   LAGGING — tells you what IS happening based on patterns

Data model per destination:
{
  "destination_id": "dest_tbilisi",
  "google_popular_times": {
    "monday":    [0, 0, 0, 5, 10, 15, 25, 40, 55, 65, 60, 50, ...], // hourly 0-100
    "tuesday":   [...],
    ...
    "monthly_averages": {
      "january": 25,    // avg crowd % for month
      "february": 30,
      ...
      "july": 85,       // peak season
      ...
    }
  }
}

Weight in composite score: 0.40
```

### 3.2 Layer 2: Social Media Mention Velocity (Trend Signal)

```
Source:        TikTok, Instagram, YouTube mention tracking
               (via social listening APIs: Brandwatch, Meltwater, or custom scraper)
What it tells: Rate of change in social mentions over time
Latency:       Near-real-time (updated every 6 hours)
Coverage:      High for "Instagrammable" destinations; low for under-the-radar spots
Signal type:   LEADING — tells you what IS ABOUT TO happen

Data model per destination:
{
  "destination_id": "dest_santorini",
  "social_velocity": {
    "tiktok_mentions_7d": 12400,
    "tiktok_mentions_prev_7d": 2900,
    "tiktok_velocity": "+327%",        // 7d over 7d change
    "instagram_mentions_7d": 8200,
    "instagram_velocity": "+180%",
    "youtube_mentions_7d": 340,
    "youtube_velocity": "+95%",
    "composite_velocity": "+245%",     // weighted average
    "velocity_trend": "RISING",        // RISING / STABLE / DECLINING
    "first_spike_date": "2026-06-10"
  }
}

Weight in composite score: 0.35
```

### 3.3 Layer 3: Local Event Calendars (Prediction)

```
Source:        Public event APIs (Eventbrite, PredictHQ), 
               tourism board calendars, religious/national holiday databases
What it tells: Known future events that will cause crowd spikes
Latency:       Scheduled data (events known weeks/months in advance)
Coverage:      Moderate — good for major events, poor for ad-hoc/local
Signal type:   PREDICTIVE — tells you what WILL happen

Data model per destination:
{
  "destination_id": "dest_bali",
  "upcoming_events": [
    {
      "name": "Nyepi (Day of Silence)",
      "date_start": "2027-03-29",
      "date_end": "2027-03-30",
      "type": "religious_festival",
      "crowd_impact": "HIGH",     // LOW / MEDIUM / HIGH
      "description": "Bali shuts down entirely — flights affected"
    },
    {
      "name": "Bali Spirit Festival",
      "date_start": "2027-04-15",
      "date_end": "2027-04-20",
      "type": "cultural_festival",
      "crowd_impact": "MEDIUM"
    }
  ]
}

Weight in composite score: 0.25
```

---

## 4. Composite Crowd Score

### 4.1 Calculation

```
crowd_score = (
  (google_monthly_avg × 0.40) +
  (social_velocity_normalized × 0.35) +
  (event_impact_score × 0.25)
)

Where:
  google_monthly_avg:       0–100 (direct from Google for current month)
  social_velocity_normalized: 0–100 (mapped from velocity %):
    0–50%:    10–30
    50–150%:  30–55
    150–300%: 55–80
    300%+:    80–100
  event_impact_score:       0–100 (based on event proximity + impact level):
    No event within 30 days:  0
    LOW event within 14 days: 25
    MED event within 14 days: 50
    HIGH event within 14 days: 75
    HIGH event within 7 days:  100
```

### 4.2 Score Bands

| Score Range | Label | Color | Icon | Behavior |
|---|---|---|---|---|
| 0–25 | Peaceful | Teal (#00d4b8) | 😊 | No special treatment |
| 26–50 | Comfortable | Green | 🙂 | No special treatment |
| 51–75 | Buzzing | Amber (#f5a623) | 😐 | Show score on card |
| 76–90 | Crowded | Orange | 😮‍💨 | Show warning + alternative |
| 91–100 | Overrun | Rose (#ff6b9d) | 🚫 | Prominent warning + redirect |

### 4.3 Crowd Warning Trigger

```
IF crowd_score >= 76:
  1. Add ⚠️ badge to destination card (PRD 05)
  2. Show Crowd Alert section in feed
  3. Find alternative destination:
     a. Query destinations with vibe_similarity >= 0.80 to original
     b. Filter for crowd_score <= (original_crowd_score - 30)
     c. Rank by vibe_match to user's Taste Graph
     d. Return top result as alternative
  4. If user has the overrun destination saved: push wishlist alert notification
```

### 4.4 "Before It Blows Up" Logic

```
A destination qualifies for "Before It Blows Up" when:
  1. social_velocity > 150% (mentions accelerating)
  2. crowd_score < 50 (not yet crowded)
  3. google_monthly_avg < 40 (historically quiet)

This means: social media is buzzing about it, but the crowds haven't arrived yet.
Window of opportunity = typically 4–12 weeks after first spike.

Feed ranking:
  Sort qualifying destinations by:
    1. social_velocity (descending) — most rapidly rising first
    2. crowd_score (ascending) — least crowded first
    3. vibe_match to user's Taste Graph (descending)
```

---

## 5. Functional Requirements

### Score Computation

| ID | Requirement |
|---|---|
| FR-6.01 | System SHALL compute a composite crowd score (0–100) for each destination |
| FR-6.02 | Score SHALL combine 3 layers: Google Popular Times (40%), social velocity (35%), event calendar (25%) |
| FR-6.03 | System SHALL update Layer 1 (Google) data weekly |
| FR-6.04 | System SHALL update Layer 2 (social velocity) data every 6 hours |
| FR-6.05 | System SHALL update Layer 3 (events) data daily |
| FR-6.06 | System SHALL normalize all layer inputs to a 0–100 scale before combining |
| FR-6.07 | System SHALL assign crowd labels: Peaceful (0–25), Comfortable (26–50), Buzzing (51–75), Crowded (76–90), Overrun (91–100) |

### Display

| ID | Requirement |
|---|---|
| FR-6.08 | Destination detail view SHALL show crowd score as a horizontal bar with percentage |
| FR-6.09 | Bar color SHALL correspond to score band (teal → green → amber → orange → rose) |
| FR-6.10 | Detail view SHALL show source attribution: which layer(s) are driving the score |
| FR-6.11 | Source attribution format: "[icon] [Source]: [detail]" (e.g., "📱 +420% TikTok mentions this week") |
| FR-6.12 | Destination cards (feed) SHALL show crowd badge for scores ≥ 51 |
| FR-6.13 | System SHALL show a "Best time to visit" recommendation based on lowest monthly crowd score |

### Warnings & Alternatives

| ID | Requirement |
|---|---|
| FR-6.14 | System SHALL trigger a crowd warning when a destination's crowd score ≥ 76 |
| FR-6.15 | Warning SHALL appear in the home feed Crowd Alert section |
| FR-6.16 | Warning SHALL show: destination name, score bar, primary contributing source, one-line explanation |
| FR-6.17 | System SHALL find an alternative destination with vibe_similarity ≥ 0.80 and crowd_score ≤ (original - 30) |
| FR-6.18 | Alternative SHALL display: destination name, vibe match %, "X% less crowded" comparison |
| FR-6.19 | If no suitable alternative exists, warning SHALL omit the alternative section (warning-only) |
| FR-6.20 | If user has the overrun destination in their saves, system SHALL send a push notification |

### Before It Blows Up

| ID | Requirement |
|---|---|
| FR-6.21 | System SHALL identify "Before It Blows Up" destinations: social velocity > 150%, crowd score < 50, Google avg < 40 |
| FR-6.22 | System SHALL rank BIBU destinations by social velocity (desc), crowd score (asc), user vibe match (desc) |
| FR-6.23 | System SHALL display up to 5 BIBU destinations in a dedicated feed section (V1.5; placeholder in V1) |
| FR-6.24 | Each BIBU card SHALL show: destination, velocity %, current crowd score, user match %, estimated window |

### Data Pipeline

| ID | Requirement |
|---|---|
| FR-6.25 | System SHALL maintain a destination database with crowd data for a minimum of 500 global destinations at V1 launch |
| FR-6.26 | System SHALL support adding new destinations to the crowd pipeline without code changes |
| FR-6.27 | System SHALL flag destinations with missing crowd data (< 2 layers available) as "Data limited" |
| FR-6.28 | System SHALL NOT show crowd scores for destinations with only 1 layer of data |

---

## 6. Non-Functional Requirements

| ID | Category | Requirement |
|---|---|---|
| NFR-6.01 | Performance | Crowd score API SHALL respond in < 100ms per destination |
| NFR-6.02 | Performance | Batch crowd scores for feed SHALL respond in < 500ms (up to 20 destinations) |
| NFR-6.03 | Freshness | Social velocity data SHALL be no more than 6 hours stale |
| NFR-6.04 | Freshness | Event calendar data SHALL be no more than 24 hours stale |
| NFR-6.05 | Coverage | System SHALL have crowd data for ≥ 80% of recommended destinations |
| NFR-6.06 | Accuracy | Crowd predictions SHALL correlate with post-trip user feedback at ≥ 70% |
| NFR-6.07 | Reliability | Data pipeline SHALL have < 1% failure rate per refresh cycle |
| NFR-6.08 | Scalability | Pipeline SHALL support scaling from 500 to 5,000 destinations without architecture changes |

---

## 7. Acceptance Criteria

| ID | Given | When | Then |
|---|---|---|---|
| AC-6.01 | Santorini has Google avg 80, TikTok velocity +420%, no events | Score is computed | Crowd score = (80×0.4) + (95×0.35) + (0×0.25) = 65.25 → "Buzzing" |
| AC-6.02 | A destination has crowd score 82 | User views it in feed | Card shows ⚠️ "Crowded" badge |
| AC-6.03 | A destination has crowd score 85 and Milos has similar vibes with score 40 | Feed loads | Crowd Alert section shows warning + "Try Milos instead" |
| AC-6.04 | A destination has social velocity +280% but crowd score 30 | BIBU query runs | Destination appears in "Before It Blows Up" list |
| AC-6.05 | A destination has no social data and no event data (Google only) | Score is requested | System returns "Data limited" — no score shown |
| AC-6.06 | User has Santorini saved and its score crosses 76 | Next session load | Push notification: "Heads up — Santorini is getting crowded. See alternatives." |
| AC-6.07 | No destination matching user's vibes has crowd score ≥ 76 | Feed loads | Crowd Alert section is hidden entirely |
| AC-6.08 | A destination's crowd score drops from 80 to 45 over 4 weeks | Score refreshes | Badge changes from ⚠️ "Crowded" to none; warning removed from feed |

---

## 8. Out of Scope (V1)

- Real-time crowd data (minute-by-minute from cell tower density or GPS)
- User-contributed crowd reports ("I was just there, it was packed")
- Historical crowd trend graphs (show score over past 12 months)
- Crowd predictions beyond 30 days (event calendars only look 30 days forward in V1)
- Crowd-based pricing correlation (showing that flights/hotels are also expensive when crowded)

---

## 9. Dependencies & Risks

| Dependency | Risk | Mitigation |
|---|---|---|
| Google Places API | Popular Times data may not be available for all destinations globally | Gracefully degrade — show only available layers; flag as "Data limited" |
| Social listening tool (Brandwatch/custom) | Cost and rate limits on social API access | Start with TikTok hashtag monitoring (most relevant); add IG/YT later |
| Event data (PredictHQ / Eventbrite) | Event databases may have gaps in non-Western markets | Supplement with manual editorial calendar for top 50 destinations |
| Social velocity normalization | Raw mention counts vary wildly by destination | Normalize velocity as % change, not absolute count |
| False positives | Social spike may be from a viral meme, not actual travel intent | Use velocity + engagement quality (comments about "visiting" vs. "watching") — V2 refinement |

---

## 10. Open Questions

| # | Question | Impact | Proposed Resolution |
|---|---|---|---|
| OQ-6.1 | Should crowd score factor in the user's planned travel dates, or always show "current month"? | Relevance | Recommend: show current month by default; if user has a trip saved with dates, show that month's score |
| OQ-6.2 | Should we show crowd data on the card itself (feed level) or only in the detail view? | Information density | Recommend: badge on card, full data in detail view (keeps cards clean) |
| OQ-6.3 | How do we handle seasonal destinations that are "naturally" quiet in off-season? (e.g., Swiss Alps in summer vs. winter) | Score accuracy | Recommend: show monthly score, not annual average; add "Best time" recommendation based on monthly breakdown |
