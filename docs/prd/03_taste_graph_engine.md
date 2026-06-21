# PRD 03: Taste Graph Engine & Silent Learning

> **Feature Owner:** Product Lead
> **Version:** 1.0 | **Status:** Draft
> **Platform:** Responsive Web App (Mobile, Tablet, Desktop)
> **Launch:** V1 — Global

---

## 1. Feature Overview

### What
The Taste Graph is SONDER's core intelligence layer — a persistent, evolving model of who a user is as a traveler. It collects implicit signals (hover, scroll, skip, time-of-day), explicit signals (save, share, trip completion), and historical data imports (Google Maps, Zomato, Booking.com). These signals are mapped to 6 personality axes and used to rank every destination, activity, and itinerary item in the system.

### Why
- Every competitor resets recommendations per session. SONDER's Taste Graph is **persistent and cumulative**.
- The graph is what makes the product feel like it "knows" you — the emotional resonance depends entirely on recommendation quality.
- It's the moat — the longer a user stays, the harder it is to leave.

### Success Metrics

| Metric | Target | Measurement |
|---|---|---|
| Recommendation acceptance rate (saves / impressions) | > 8% by session 5 | Event analytics |
| Taste Graph completeness score (% of axes with signal) | 100% by session 3 | Backend computation |
| Cohort-to-personal transition | By session 6 (95% personal) | Algorithm tracking |
| User reports "recommendations feel personal" | > 65% | Periodic micro-survey |
| Data import completion rate (of those who start) | > 60% | Funnel analytics |

---

## 2. User Stories

| ID | As a… | I want to… | So that… |
|---|---|---|---|
| US-3.1 | System | Collect hover time on destination cards | I can infer interest even when users don't explicitly save |
| US-3.2 | System | Detect skip patterns (cards scrolled past quickly) | I can learn what a user does NOT want |
| US-3.3 | System | Track time-of-day browsing patterns | I can identify whether a user is a planner (morning) or dreamer (midnight) |
| US-3.4 | System | Weight saves/bookmarks higher than hovers | Explicit signals are more reliable than implicit ones |
| US-3.5 | System | Decay old signals over time | A user's taste from 2 years ago matters less than yesterday's |
| US-3.6 | System | Match cold-start users to behavioral cohorts | New users get reasonable recommendations immediately |
| US-3.7 | User | Know that my data is used to improve MY experience, not sold | I trust the app with my behavioral data |
| US-3.8 | User | Delete all my Taste Graph data | I have full control over what the system knows about me |
| US-3.9 | User | See exactly what the Taste Graph knows about me | Transparency builds trust, not suspicion |

---

## 3. Taste Graph Data Model

### 3.1 The 6 Axes

| Axis | Range | Low End (0.0) | High End (1.0) | Signals That Move It |
|---|---|---|---|---|
| **Energy** | 0.0 – 1.0 | Still / contemplative | Chaotic / high-energy | Card vibes, skip patterns on calm vs. lively cards |
| **Familiarity** | 0.0 – 1.0 | Safe / known | Unknown / adventurous | Saves on mainstream vs. obscure destinations |
| **Social** | 0.0 – 1.0 | Solo | Group / social | Activity types saved, group trip features used |
| **Comfort** | 0.0 – 1.0 | Roughing it / budget | Luxury / splurge | Travel style selection, accommodation types from imports |
| **Climate** | 0.0 – 1.0 | Cold / alpine | Hot / tropical | Destination climate zones in saved/viewed cards |
| **Food** | 0.0 – 1.0 | Conservative / familiar | Adventurous / street food | Itinerary food types, Zomato import data |

### 3.2 Graph Data Structure

```json
{
  "user_id": "usr_abc123",
  "vibe_vector": {
    "energy": 0.28,
    "familiarity": 0.75,
    "social": 0.20,
    "comfort": 0.55,
    "climate": 0.40,
    "food": 0.83
  },
  "confidence": {
    "energy": 0.85,
    "familiarity": 0.72,
    "social": 0.60,
    "comfort": 0.90,
    "climate": 0.45,
    "food": 0.88
  },
  "archetype_id": "quiet_wanderer",
  "archetype_confidence": 0.82,
  "signal_count": 247,
  "last_updated": "2026-06-18T12:00:00Z",
  "created_at": "2026-05-01T09:30:00Z",
  "data_sources": ["onboarding", "implicit", "explicit", "google_maps"],
  "cohort_ids": ["cohort_solo_aesthetic", "cohort_food_adventurer"]
}
```

---

## 4. Signal Collection

### 4.1 Implicit Signals

| Signal | What We Measure | How | Weight |
|---|---|---|---|
| **Hover/dwell time** | Time a cursor/finger stays on a destination card (desktop: mouse; mobile: scroll pause) | IntersectionObserver + timer | 0.3 |
| **Scroll velocity** | Speed of scrolling past a card (fast = skip, slow = interest) | Scroll event delta calculation | 0.2 |
| **Card impression without action** | Card shown but not tapped, saved, or hovered | Impression tracking | 0.1 (as negative signal) |
| **Session frequency** | How often the user returns | Login/session timestamps | 0.1 |
| **Time-of-day patterns** | When users browse (morning planner vs. midnight dreamer) | Session start timestamps | 0.1 |
| **Search queries** | Text entered in search/explore (V2) | Search event logging | 0.4 |

### 4.2 Explicit Signals

| Signal | What We Measure | Weight |
|---|---|---|
| **Save/bookmark** | User explicitly saves a destination | 0.8 |
| **Share** | User shares a destination or trip | 0.9 |
| **TikTok link drop** | User pastes a reel link (indicates interest in that aesthetic) | 0.7 |
| **Trip completion** | User builds and saves a full itinerary | 1.0 |
| **Unsave/remove** | User removes a previously saved item | -0.6 |
| **Vibe card selection** | Initial onboarding selections | 0.5 |
| **Travel style selection** | Budget preference | 0.9 (for Comfort axis) |
| **Post-trip feedback** | "Was this still open?" / accuracy feedback | 0.4 |

### 4.3 Historical Import Signals

| Source | What We Extract | Axes Affected |
|---|---|---|
| **Google Maps Timeline** | Cities visited, frequency, travel patterns, cuisine types visited | All 6 axes |
| **Zomato / Swiggy** | Restaurant types, price range, cuisine diversity, frequency | Food, Comfort |
| **Booking.com / MakeMyTrip** | Accommodation type, star rating, price paid, location type | Comfort, Social, Familiarity |
| **Airbnb** | Property type, neighborhood, unique stays vs. standard | Comfort, Familiarity, Energy |

---

## 5. Axis Computation Algorithm

### 5.1 Weighted Moving Average

```
For each axis A:

  new_value[A] = (
    (current_value[A] × current_weight) +
    (new_signal_value[A] × signal_weight × recency_factor)
  ) / (current_weight + signal_weight × recency_factor)

  Where:
    current_weight = signal_count (cumulative signals so far)
    signal_weight = defined per signal type (see tables above)
    recency_factor = e^(-λ × days_since_signal)
    λ = 0.01 (half-life ≈ 70 days)
```

### 5.2 Confidence Score

```
confidence[A] = min(1.0, signal_count[A] / CONFIDENCE_THRESHOLD)

Where CONFIDENCE_THRESHOLD = 20 signals per axis

Confidence is used to:
  - Determine when to show identity reveal (all axes > 0.5 confidence)
  - Weight cohort vs. personal recommendations
  - Show "forming" vs. "complete" graph states in UI
```

### 5.3 Decay Function

```
Every 24 hours, a background job runs:
  For each signal older than 30 days:
    effective_weight *= e^(-0.01 × days_old)

  Signals older than 365 days are archived (not deleted, but weight → ~0.03)
  Imported historical data has a floor weight of 0.1 (never decays below)
```

### 5.4 Cohort Matching

```
Cohort Assignment Algorithm:
  1. Compute cosine similarity between user's Vibe Vector and each cohort centroid
  2. Assign user to top 3 cohorts
  3. Cohort recommendations are blended with personal:
     blend_ratio = max(0.05, 0.30 × e^(-0.15 × session_count))

  Pre-defined cohorts (V1):
    - Solo Aesthetic Seeker
    - Group Adventure Maximizer
    - Budget Culture Explorer
    - Luxury Escape Artist
    - Food-First Traveler
    - Nature Introvert
    - Urban Night Owl
    - Heritage Slow Traveler
```

---

## 6. Functional Requirements

### Signal Collection

| ID | Requirement |
|---|---|
| FR-3.01 | System SHALL track hover/dwell time on destination cards (threshold: > 1.5 seconds = signal) |
| FR-3.02 | System SHALL track scroll velocity past destination cards |
| FR-3.03 | System SHALL track card impressions (card entered viewport for > 500ms) |
| FR-3.04 | System SHALL track save, unsave, and share events with destination ID and timestamp |
| FR-3.05 | System SHALL track TikTok link paste events |
| FR-3.06 | System SHALL track trip creation and completion events |
| FR-3.07 | System SHALL track session start time and duration |
| FR-3.08 | System SHALL batch implicit signals and send to backend every 30 seconds (not per-event) |
| FR-3.09 | System SHALL NOT collect any signals before the user has consented to analytics |

### Axis Computation

| ID | Requirement |
|---|---|
| FR-3.10 | System SHALL compute Vibe Vector across all 6 axes after each signal batch |
| FR-3.11 | System SHALL use weighted moving average with recency decay (λ = 0.01) |
| FR-3.12 | System SHALL compute confidence score per axis (threshold: 20 signals) |
| FR-3.13 | System SHALL assign user to top 3 behavioral cohorts based on cosine similarity |
| FR-3.14 | System SHALL blend cohort and personal recommendations using session-based decay |
| FR-3.15 | System SHALL re-compute cohort assignments when Vibe Vector changes by > 0.1 on any axis |

### Decay & Maintenance

| ID | Requirement |
|---|---|
| FR-3.16 | System SHALL run a daily background job to apply signal decay |
| FR-3.17 | System SHALL archive signals older than 365 days (retain for analytics, remove from active computation) |
| FR-3.18 | System SHALL apply a floor weight of 0.1 to imported historical data (slower decay) |

### API Contracts

| ID | Requirement |
|---|---|
| FR-3.19 | System SHALL expose GET /api/taste-graph/{user_id} returning the full graph object |
| FR-3.20 | System SHALL expose POST /api/signals/batch for frontend signal submission |
| FR-3.21 | System SHALL expose GET /api/recommendations/{user_id} returning ranked destinations |
| FR-3.22 | Recommendations endpoint SHALL accept filters: climate, budget, crowd_level, vibe_tags |
| FR-3.23 | Recommendations endpoint SHALL return results in < 200ms (p95) |

### Privacy & Data Control

| ID | Requirement |
|---|---|
| FR-3.24 | System SHALL NOT begin signal collection until user consents to analytics (consent banner) |
| FR-3.25 | System SHALL store all signals associated with user_id (not anonymized, for personalization) |
| FR-3.26 | System SHALL provide GET /api/taste-graph/{user_id}/export for full data export (GDPR) |
| FR-3.27 | System SHALL provide DELETE /api/taste-graph/{user_id} for complete graph deletion |
| FR-3.28 | Graph deletion SHALL remove all signals, axis values, cohort assignments, and archetype |
| FR-3.29 | System SHALL retain anonymized, aggregated signal data after individual deletion |
| FR-3.30 | System SHALL display a privacy notice: "Your data is never sold. Ever." on all import screens |

---

## 7. Non-Functional Requirements

| ID | Category | Requirement |
|---|---|---|
| NFR-3.01 | Performance | Vibe Vector recomputation SHALL complete in < 100ms per signal batch |
| NFR-3.02 | Performance | Recommendation API SHALL respond in < 200ms (p95) |
| NFR-3.03 | Scalability | Signal ingestion pipeline SHALL handle 10,000 events/second |
| NFR-3.04 | Reliability | Daily decay job SHALL have < 0.1% failure rate |
| NFR-3.05 | Data integrity | Vibe Vector SHALL be eventually consistent (< 5 second propagation) |
| NFR-3.06 | Privacy | All signal data SHALL be encrypted at rest (AES-256) |
| NFR-3.07 | Privacy | Signal transmission SHALL use HTTPS/TLS 1.3 |
| NFR-3.08 | Observability | System SHALL log signal processing errors with full context for debugging |

---

## 8. Acceptance Criteria

| ID | Given | When | Then |
|---|---|---|---|
| AC-3.01 | A new user completes vibe onboarding with 6 selections | Vibe Vector is computed | All 6 axes have values between 0.0 and 1.0 |
| AC-3.02 | A user hovers on a destination card for 3 seconds | Signal is collected | The destination's axes influence the user's Vibe Vector |
| AC-3.03 | A user saves a "Tropical luxury beach" destination | Save signal is processed | Comfort axis increases, Climate axis shifts toward hot |
| AC-3.04 | A user skips past 5 "chaotic city" cards in quick succession | Skip signals are collected | Energy axis shifts toward "Still" |
| AC-3.05 | A user's oldest signal is 90 days old | Decay job runs | That signal's effective weight is ~40% of original |
| AC-3.06 | A new user with 0 sessions | Recommendations are requested | Results are 70% cohort-matched, 30% Vibe Vector |
| AC-3.07 | A user with 8 sessions | Recommendations are requested | Results are 95% personal, 5% cohort |
| AC-3.08 | A user deletes their Taste Graph | They check their graph | All axes reset, archetype is removed, graph shows "forming" state |
| AC-3.09 | A user has not consented to analytics | They browse the feed | No implicit signals are collected |

---

## 9. Out of Scope (V1)

- Real-time collaborative Taste Graph (group graph blending is V1.5)
- ML model training on user signals (V1 uses heuristic weights; ML in V2)
- Third-party recommendation engine integration
- Location-aware signals (GPS-based, what places user is physically near)
- Predictive travel timing (when user is likely to book next)

---

## 10. Dependencies & Risks

| Dependency | Risk | Mitigation |
|---|---|---|
| IntersectionObserver API | Not fully supported on all browsers | Polyfill for older browsers; degrade gracefully to click-only tracking |
| Signal batching reliability | Network failures may lose implicit signals | Store in localStorage, retry on next batch |
| Cohort cold-start quality | Cohorts may not represent real user clusters initially | Seed with editorial "synthetic cohorts" based on travel archetypes; refine with real data |
| Decay parameter tuning | λ = 0.01 may be too aggressive or too slow | Monitor recommendation quality metrics; A/B test λ values |
