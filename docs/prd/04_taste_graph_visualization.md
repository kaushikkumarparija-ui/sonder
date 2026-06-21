# PRD 04: Taste Graph Visualization & Travel Identity

> **Feature Owner:** Product Lead
> **Version:** 1.0 | **Status:** Draft
> **Platform:** Responsive Web App (Mobile, Tablet, Desktop)
> **Launch:** V1 — Global

---

## 1. Feature Overview

### What
The user-facing Taste Graph experience — the constellation map visualization, 6-axis personality sliders, travel identity archetype system, data import flows, and shareable identity cards. This is where the silent learning engine (PRD 03) becomes visible and personal.

### Why
- The Taste Graph visualization IS the "wow" moment — it's what users screenshot and share
- Identity naming ("The Quiet Wanderer") creates emotional attachment to the product
- Data import unlocks the richest personalization — but only works if users trust the process
- Transparency (showing what the graph knows) is what separates SONDER from surveillance

### Success Metrics

| Metric | Target | Measurement |
|---|---|---|
| Taste Graph page visits per user/month | > 3 | Page view analytics |
| Identity card share rate | > 15% of users who see it | Share event tracking |
| Data import initiation rate | > 30% by session 5 | Funnel analytics |
| Data import completion rate | > 60% of those who start | Funnel analytics |
| "My graph feels accurate" | > 60% | Periodic micro-survey |

---

## 2. User Stories

| ID | As a… | I want to… | So that… |
|---|---|---|---|
| US-4.1 | User | See my Taste Graph as a beautiful constellation map | My travel identity feels personal and visual, not like a data table |
| US-4.2 | User | See my 6 personality axes as sliders | I understand what each dimension means and where I fall |
| US-4.3 | User | Be assigned a named travel identity archetype | I have a shareable label that captures who I am as a traveler |
| US-4.4 | User | NOT see my identity until it's earned (after enough data) | It feels specific and accurate, not a generic guess |
| US-4.5 | User | See my identity update as I use the app more | The app evolves with me, not just remembers my first session |
| US-4.6 | User | Import my Google Maps Timeline | My Taste Graph reflects years of real travel, not just 5 taps |
| US-4.7 | User | See exactly what SONDER learned from my import | I trust the import because I can see the output |
| US-4.8 | User | Share my identity card on Instagram/WhatsApp | I can show my friends my "travel personality" |
| US-4.9 | User | See my "top vibes" ranked list | I know what aesthetics define me as a traveler |
| US-4.10 | User | Delete my imported data at any time | I have full control and can undo the import |

---

## 3. Detailed User Flow

### 3.1 Taste Graph Screen — Main View

```
Navigation: Bottom nav → "My Graph" tab (constellation icon)

┌─────────────────────────────────────────────┐
│ Your Taste Graph                    ⚙️       │
│                                             │
│  ┌─────────────────────────────────────┐    │
│  │          ◉ Climate                  │    │
│  │         ╱   ╲                       │    │  ← Constellation Map
│  │   Energy◉────◉Food                 │    │     (interactive, animated)
│  │        │╲   ╱│                      │    │
│  │        │ ◉Social                    │    │
│  │   Comfort◉──◉Familiarity           │    │
│  │                                     │    │
│  │  Your map is forming…               │    │  ← OR identity name
│  │  14 of 20 signals needed            │    │     if unlocked
│  └─────────────────────────────────────┘    │
│                                             │
│  Your Axes                                  │
│  ┌─────────────────────────────────────┐    │
│  │ Energy     Still ████░░░░░░ Chaotic │    │
│  │ Familiarity Safe ███████░░░ Unknown │    │
│  │ Social     Solo  ██░░░░░░░░ Social  │    │
│  │ Comfort    Rough █████░░░░░ Luxury  │    │
│  │ Climate    Cold  ████████░░ Tropical│    │
│  │ Food       Safe  █████████░ Wild    │    │
│  └─────────────────────────────────────┘    │
│                                             │
│  Top Vibes                                  │
│  🌅 Golden hour seeker ··········· 92%      │
│  🏚️ Beauty in decay ·············· 87%      │
│  🍜 Street food adventurer ······· 83%      │
│  🌿 Soft solitude ················ 79%      │
│                                             │
│  ┌─────────────────────────────────────┐    │
│  │ 🗺️  Deepen your graph               │    │
│  │  Connect travel history to unlock   │    │
│  │  your full travel identity          │    │
│  │  [Connect Google Maps →]            │    │
│  └─────────────────────────────────────┘    │
│                                             │
│  [Redo your vibes]  [Delete graph data]     │
└─────────────────────────────────────────────┘
```

### 3.2 Constellation Map — States

```
State 1: Forming (< 20 total signals)
  ├─ Nodes are dim, partially transparent
  ├─ Connection lines are dashed
  ├─ Label: "Your map is forming… [N] of 20 signals needed"
  ├─ Animations: slow, gentle pulse
  └─ Interaction: tap a node → tooltip showing axis name + current value

State 2: Active (>= 20 signals, < identity threshold)
  ├─ Nodes are bright, sized by confidence (larger = more certain)
  ├─ Connection lines are solid, colored by axis
  ├─ No identity name yet
  ├─ Label: "Keep exploring. Your identity is emerging."
  └─ Interaction: tap a node → axis detail with contributing signals

State 3: Identity Revealed (all axes > 0.5 confidence, >= 3 sessions OR data import)
  ├─ Full constellation, vibrant colors
  ├─ Identity name displayed prominently: "The Quiet Wanderer"
  ├─ Nodes glow and orbit subtly
  └─ Share button appears: [Share your identity →]
```

### 3.3 Identity Reveal — Milestone Moment

```
Trigger conditions (ANY of):
  ├─ User has completed 3+ sessions AND all axes have confidence > 0.5
  ├─ User completes first data import (Google Maps, Zomato, or Booking)
  └─ User has 50+ total signals across all axes

Reveal Flow:
  ├─ Next time user opens "My Graph" tab after trigger:
  │
  │   Full-screen takeover animation:
  │   ┌────────────────────────────────────┐
  │   │                                    │
  │   │         ◉                          │
  │   │        ╱ ╲  ← Constellation        │
  │   │       ◉───◉    builds itself       │
  │   │        ╲ ╱     node by node        │
  │   │         ◉                          │
  │   │                                    │
  │   │   Your travel identity is:         │
  │   │                                    │
  │   │     The Quiet Wanderer             │  ← Playfair Display, large
  │   │                                    │
  │   │   "You seek solitude in dense      │
  │   │    cities. You're drawn to         │
  │   │    golden hour light and           │
  │   │    food you can't pronounce."      │
  │   │                                    │
  │   │   Top vibes:                       │
  │   │   🌅 Golden hour · 🍜 Street food  │
  │   │   🌿 Soft solitude                 │
  │   │                                    │
  │   │   [Share →]        [Explore →]     │
  │   └────────────────────────────────────┘
  │
  ├─ Animation duration: ~4 seconds
  ├─ Only shown ONCE (subsequent visits show integrated identity in graph)
  └─ If user dismisses, they can replay from Settings → "See identity reveal again"
```

### 3.4 Archetype System

**12 Pre-Defined Archetypes:**

| # | Archetype Name | Primary Axes | Description |
|---|---|---|---|
| 1 | The Quiet Wanderer | Energy: Low, Social: Low | Seeks solitude in unexpected places |
| 2 | The Golden Hour Chaser | Climate: Warm, Energy: Low | Lives for light, warmth, and slow moments |
| 3 | The Chaos Tourist | Energy: High, Familiarity: High | Thrives in sensory overload — markets, clubs, festivals |
| 4 | The Anti-Itinerary | Familiarity: High, Comfort: Mid | Maximizes serendipity, refuses over-planning |
| 5 | The Rooftop Romantic | Social: Mid-High, Comfort: High | Curated experiences with someone special |
| 6 | The Street Food Pilgrim | Food: Very High, Comfort: Low | Travels specifically to eat — the weirder, the better |
| 7 | The Heritage Walker | Energy: Low, Familiarity: Mid | Museums, ruins, history — in silence |
| 8 | The Arctic Introvert | Climate: Cold, Social: Low | Fjords, cabins, northern lights — alone |
| 9 | The Festival Moth | Energy: High, Social: High | Lives for live music, cultural festivals, crowds |
| 10 | The Luxury Minimalist | Comfort: High, Energy: Low | Fewer experiences, exquisite quality |
| 11 | The Jungle Drifter | Climate: Tropical, Familiarity: High | Rainforests, wildlife, off-grid |
| 12 | The Culture Sponge | Familiarity: High, Food: High | Immersive cultural experiences + local cuisine |

**Matching Algorithm:**
```
For each archetype A:
  match_score[A] = cosine_similarity(user.vibe_vector, A.centroid_vector)

User archetype = argmax(match_score)
Archetype confidence = max(match_score)

Minimum confidence for reveal: 0.65
If no archetype exceeds 0.65, system waits for more data.
```

### 3.5 Data Import Flow

```
Taste Graph Screen → "Deepen your graph" card → Tap

  ┌────────────────────────────────────────┐
  │ Connect your history                    │
  │                                         │
  │ The more SONDER knows, the better      │
  │ it understands you.                     │
  │                                         │
  │ ┌─────────────────────────────────┐     │
  │ │ 🗺️  Google Maps Timeline         │     │
  │ │ Cities visited, travel patterns  │     │  ← Highest value, shown first
  │ │ [Connect →]                      │     │
  │ └─────────────────────────────────┘     │
  │                                         │
  │ ┌─────────────────────────────────┐     │
  │ │ 🍽️  Zomato / Swiggy              │     │
  │ │ Dining personality, cuisine pref │     │
  │ │ [Connect →]                      │     │
  │ └─────────────────────────────────┘     │
  │                                         │
  │ ┌─────────────────────────────────┐     │
  │ │ 🏨  Booking.com / MakeMyTrip     │     │
  │ │ Accommodation style, price range │     │
  │ │ [Connect →]                      │     │
  │ └─────────────────────────────────┘     │
  │                                         │
  │ Your data is never sold. Ever.          │
  │ You can disconnect at any time.         │
  └────────────────────────────────────────┘
```

### 3.6 Trust Card UX (Pre-Import)

```
User taps [Connect →] on Google Maps:

  ┌────────────────────────────────────────┐
  │ 🗺️  Connect Google Maps Timeline        │
  │                                         │
  │  We'll learn:                           │
  │  · Your most-visited cities             │
  │  · Whether you return or explore        │
  │  · When you actually travel             │
  │  · Your dining neighborhood patterns    │
  │                                         │
  │  We won't access:                       │
  │  · Your real-time location              │
  │  · Your contacts or emails              │
  │  · Any data outside Maps Timeline       │
  │                                         │
  │  Your data is never sold. Ever.         │
  │  You can delete it at any time.         │
  │                                         │
  │  [Connect Google Maps]  [Maybe later]   │
  └────────────────────────────────────────┘

  ├─ [Connect] → OAuth flow with Google (Maps Timeline read-only scope)
  ├─ On success → Import processing screen (animated)
  ├─ On failure → "Connection failed. Try again?" with retry button
  └─ [Maybe later] → Dismiss, show again after 2 more sessions
```

### 3.7 Post-Import Payoff

```
After successful import:

  ┌────────────────────────────────────────┐
  │                                         │
  │  ✨ Your graph just got richer          │
  │                                         │
  │  247 places visited                     │
  │  14 countries                           │
  │  42 cuisines explored                   │
  │                                         │
  │  [Watch constellation animation]        │
  │     → Nodes light up, connections form  │
  │     → New axes shift visibly            │
  │     → Duration: 3 seconds               │
  │                                         │
  │  Your axes updated:                     │
  │  Food    ▲ +0.15 (more adventurous)     │
  │  Comfort ▼ -0.08 (you're scrappier)     │
  │  Climate ▲ +0.22 (you love the heat)    │
  │                                         │
  │  [See your graph →]                     │
  └────────────────────────────────────────┘
```

### 3.8 Shareable Identity Card

```
Format: 1080×1920px (Instagram Story / WhatsApp status compatible)

  ┌────────────────────────────────────────┐
  │                                         │
  │  [sonder]                               │
  │                                         │
  │         ◉                               │
  │        ╱ ╲    constellation              │
  │       ◉───◉   fragment                  │
  │        ╲ ╱                              │
  │         ◉                               │
  │                                         │
  │     The Quiet Wanderer                  │
  │                                         │
  │  🌅 Golden hour  🍜 Street food          │
  │  🌿 Soft solitude                       │
  │                                         │
  │  Energy    ████░░░░░░                   │
  │  Food      █████████░                   │
  │                                         │
  │  sonder.app/identity                    │
  │                                         │
  └────────────────────────────────────────┘

  Colors: dark background (#080810), violet accent, amber highlights
  Font: Playfair Display for name, Outfit for axes
  Export formats: PNG (default), shareable link
```

---

## 4. Functional Requirements

### Constellation Visualization

| ID | Requirement |
|---|---|
| FR-4.01 | System SHALL render a constellation map with 6 nodes (one per axis) |
| FR-4.02 | Node size SHALL be proportional to confidence score (0.0–1.0) |
| FR-4.03 | Node color SHALL correspond to axis identity (unique color per axis) |
| FR-4.04 | Connection lines SHALL be solid when both connected nodes have confidence > 0.5 |
| FR-4.05 | Connection lines SHALL be dashed when either node has confidence < 0.5 |
| FR-4.06 | Map SHALL have a "forming" state when total signals < 20 |
| FR-4.07 | Map SHALL animate subtly (slow orbital motion) in active/identity states |
| FR-4.08 | Map SHALL be interactive: tap node → tooltip with axis name, value, and top contributing signal |
| FR-4.09 | Map SHALL use Canvas or WebGL for rendering (not DOM nodes) for performance |
| FR-4.10 | Map SHALL support reduced-motion mode (static nodes, no orbital animation) |

### Personality Axes

| ID | Requirement |
|---|---|
| FR-4.11 | System SHALL display all 6 axes as horizontal slider bars |
| FR-4.12 | Each slider SHALL show the axis name, low-end label, high-end label, and filled percentage |
| FR-4.13 | Sliders SHALL be read-only (user cannot manually adjust) |
| FR-4.14 | Sliders SHALL animate on first render (fill from left to current position) |
| FR-4.15 | Slider color SHALL match the corresponding constellation node |

### Identity Archetype

| ID | Requirement |
|---|---|
| FR-4.16 | System SHALL support 12 pre-defined archetypes with name, description, and centroid vector |
| FR-4.17 | System SHALL match user to archetype using cosine similarity (threshold: 0.65) |
| FR-4.18 | System SHALL NOT reveal identity until trigger conditions are met (see 3.3) |
| FR-4.19 | System SHALL display a full-screen reveal animation on first identity assignment |
| FR-4.20 | Reveal animation SHALL play only once per identity assignment |
| FR-4.21 | System SHALL update archetype if user's Vibe Vector shifts enough to change the closest match |
| FR-4.22 | On archetype change, system SHALL send a notification: "Your travel identity evolved" |
| FR-4.23 | System SHALL provide "See identity reveal again" in Settings |

### Top Vibes

| ID | Requirement |
|---|---|
| FR-4.24 | System SHALL compute top 4 vibe labels from the user's highest-signal implicit clusters |
| FR-4.25 | Each vibe SHALL show a label, emoji, and percentage score |
| FR-4.26 | Vibe labels SHALL be drawn from a predefined set of 30+ vibe descriptors |
| FR-4.27 | Vibes SHALL update in real-time as the Taste Graph updates |

### Data Import

| ID | Requirement |
|---|---|
| FR-4.28 | System SHALL support OAuth-based import from Google Maps Timeline |
| FR-4.29 | System SHALL support OAuth-based import from Zomato (if API available) or manual upload |
| FR-4.30 | System SHALL support OAuth-based import from Booking.com (if API available) or manual upload |
| FR-4.31 | Pre-import Trust Card SHALL display: what will be learned, what won't be accessed, privacy promise |
| FR-4.32 | Import SHALL process in background and show animated progress |
| FR-4.33 | Post-import payoff screen SHALL show: places count, countries, cuisines, axis changes |
| FR-4.34 | System SHALL allow users to disconnect an import source and delete imported data at any time |
| FR-4.35 | "Deepen your graph" card SHALL NOT appear until the partial graph has been shown for 2+ sessions |

### Shareable Identity Card

| ID | Requirement |
|---|---|
| FR-4.36 | System SHALL generate a shareable identity card image (1080×1920px PNG) |
| FR-4.37 | Card SHALL include: SONDER logo, constellation fragment, archetype name, top 3 vibes, 2 most distinctive axes |
| FR-4.38 | System SHALL provide a "Share" button that triggers the device's native share sheet |
| FR-4.39 | System SHALL generate a shareable link (sonder.app/identity/[hash]) that shows a read-only identity view |
| FR-4.40 | Shareable link SHALL NOT expose the user's phone number or raw data |

---

## 5. Non-Functional Requirements

| ID | Category | Requirement |
|---|---|---|
| NFR-4.01 | Performance | Constellation map SHALL render at 60fps on mid-range devices (Snapdragon 6-series equivalent) |
| NFR-4.02 | Performance | Taste Graph page SHALL load within 1.5 seconds |
| NFR-4.03 | Performance | Identity card image generation SHALL complete in < 2 seconds |
| NFR-4.04 | Accessibility | Constellation map SHALL have a text-only alternative view (list of axes + values) |
| NFR-4.05 | Accessibility | All axis labels SHALL be screen-reader compatible |
| NFR-4.06 | Accessibility | Identity reveal animation SHALL respect prefers-reduced-motion |
| NFR-4.07 | Localization | All archetype names SHALL be translated into all 10+ supported languages |
| NFR-4.08 | Localization | Archetype descriptions SHALL be culturally appropriate across markets |

---

## 6. Acceptance Criteria

| ID | Given | When | Then |
|---|---|---|---|
| AC-4.01 | A new user with 5 vibe selections (session 1) | They open My Graph tab | They see a "forming" constellation with dim nodes and dashed lines |
| AC-4.02 | A user with 25 signals across 4 sessions | They open My Graph tab | They see bright nodes for confident axes, dim for uncertain |
| AC-4.03 | A user hits the identity trigger conditions | They open My Graph tab | Full-screen identity reveal plays with their archetype name |
| AC-4.04 | A user sees identity reveal | They open My Graph again | They see the integrated identity view (not the reveal animation) |
| AC-4.05 | A user taps "Share" on their identity | The share sheet appears | An image card (1080×1920) with their identity is available to share |
| AC-4.06 | A user taps "Connect Google Maps" | Trust Card appears | It shows exactly what will and won't be accessed |
| AC-4.07 | A user completes Google Maps import | Post-import screen shows | They see place count, countries, and which axes changed |
| AC-4.08 | A user disconnects Google Maps import | They check their graph | Imported signals are removed, axes recalculated without them |
| AC-4.09 | A user's Vibe Vector shifts significantly | Archetype re-evaluates | They receive a notification that their identity evolved |
| AC-4.10 | A user on a screen reader | They open My Graph | All axis values, archetype name, and vibes are announced as text |

---

## 7. Out of Scope (V1)

- AI-generated archetype names (V2)
- Archetype comparison with friends ("How similar are your travel vibes?")
- Taste Graph evolution timeline ("How your identity changed over 6 months")
- Spotify Wrapped-style annual summary
- Archetype leaderboards or community features
- Exporting constellation as animated GIF

---

## 8. Dependencies & Risks

| Dependency | Risk | Mitigation |
|---|---|---|
| Google Maps Timeline OAuth | Google may restrict API access or change scopes | Build import as modular — swap data source without UI changes |
| Zomato API | Zomato may not offer a public API for order history | Fallback: manual CSV upload or Swiggy integration |
| Booking.com API | Partner API access may require a business agreement | Fallback: manual booking confirmation upload |
| Canvas/WebGL rendering | Constellation may not render on very old browsers | SVG fallback for non-WebGL browsers |
| Archetype cultural sensitivity | Some names may not translate well across cultures | Review archetype names with localization team for all 10+ markets |

---

## 9. Open Questions

| # | Question | Impact | Proposed Resolution |
|---|---|---|---|
| OQ-4.1 | Should the constellation map have a fixed or dynamic layout? | Visual consistency vs. uniqueness | Fixed layout (same positions always) — ensures users can track changes over time |
| OQ-4.2 | Can a user have a secondary archetype displayed? | Depth of identity | Recommend YES in V1.5 — show primary + secondary ("The Quiet Wanderer, with a streak of Festival Moth") |
| OQ-4.3 | Should Zomato/Booking imports use OAuth or manual file upload? | Technical feasibility | Start with manual upload (JSON/CSV), migrate to OAuth when partnerships are secured |
