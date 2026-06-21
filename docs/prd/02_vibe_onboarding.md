# PRD 02: Vibe-First Onboarding & Vibe Vector

> **Feature Owner:** Product Lead
> **Version:** 1.0 | **Status:** Draft
> **Platform:** Responsive Web App (Mobile, Tablet, Desktop)
> **Launch:** V1 — Global

---

## 1. Feature Overview

### What
A visual, tap-based onboarding experience that replaces traditional "where do you want to go?" with emotionally evocative imagery. Users tap images that pull them aesthetically. The system transforms selections into a **Vibe Vector** — a latent representation of aesthetic and emotional travel taste mapped across 6 axes. No forms, no dropdowns, no destination input required.

### Why
- Traditional onboarding (dropdowns, forms, destination input) assumes rational intent. SONDER's users think in vibes, not destinations.
- Visual selection is lower cognitive load than text input
- 5 taps generate enough signal to serve a personalized feed immediately
- The onboarding itself IS the product — the first emotional resonance moment

### Success Metrics

| Metric | Target | Measurement |
|---|---|---|
| Onboarding completion rate | > 70% of users who start | Funnel analytics |
| Average selections per user | 6–8 (above 5 minimum) | Event count |
| Time to complete onboarding | 45–90 seconds | Session analytics |
| Skip rate | < 20% | Event analytics |
| "Felt understood" (post-onboarding micro-survey) | > 60% positive | Optional 1-tap reaction |
| Home feed engagement post-onboarding | > 3 card interactions in first session | Event analytics |

---

## 2. User Stories

| ID | As a… | I want to… | So that… |
|---|---|---|---|
| US-2.1 | New user | See beautiful, emotionally evocative images instead of a form | I'm excited, not bored, in my first 10 seconds |
| US-2.2 | New user | Tap images that make me feel something | My selections reflect who I am, not what I think I should pick |
| US-2.3 | New user | See how many vibes I've selected and how close I am to unlocking results | I'm motivated to continue selecting |
| US-2.4 | New user | Deselect a vibe if I change my mind | I feel in control, not locked in |
| US-2.5 | New user | Skip the onboarding if I'm impatient | I can still use the app (with cohort-matched defaults) |
| US-2.6 | New user | See the AI "processing my vibe" in a visually exciting way | The moment between selection and results feels magical, not empty |
| US-2.7 | New user | Get a personalized home feed immediately after onboarding | My 5+ taps weren't wasted — the app clearly used them |
| US-2.8 | Returning user | Redo my vibe onboarding if my tastes have changed | My Taste Graph evolves with me |
| US-2.9 | User with motor impairment | Navigate the vibe grid via keyboard or assistive tech | The onboarding is accessible to me |
| US-2.10 | Editorial team member | Add, remove, reorder, or tag vibe cards in a CMS | The onboarding content stays fresh and relevant |
| US-2.11 | New user | Select my travel style (budget preference) | My recommendations match what I can afford |

---

## 3. Detailed User Flow

### 3.1 Onboarding Entry

```
Auth Complete (PRD 01)
  │
  └─ First-time user detected (no Vibe Vector exists)
       │
       └─ Redirect to Vibe Onboarding Screen
```

### 3.2 Vibe Selection Screen

```
Screen Layout:
┌─────────────────────────────────────────────┐
│ [sonder]                [●●○] [Skip →]      │  ← Header: logo, progress dots, skip
│                                             │
│    What pulls you                           │
│    emotionally?                             │
│    Tap everything that makes you feel       │
│    something. No wrong answers.             │
│                                             │
│  ┌────┐ ┌────┐ ┌────┐ ┌────┐               │
│  │ ⛩️ │ │ 🏮 │ │ 🌅 │ │ 🏔️ │               │  ← Vibe Grid (responsive)
│  │    │ │    │ │    │ │    │               │     Mobile: 2 cols
│  └────┘ └────┘ └────┘ └────┘               │     Tablet: 3 cols
│  ┌────┐ ┌────┐ ┌────┐ ┌────┐               │     Desktop: 4 cols
│  │ 🌊 │ │ 🎭 │ │ 🏛️ │ │ 🌿 │               │
│  │    │ │    │ │    │ │    │               │
│  └────┘ └────┘ └────┘ └────┘               │
│  ... (16 cards total)                       │
│                                             │
│ ━━━━━━━━━━━━━━━░░░░░  Vibe Vector bar      │  ← Progress bar
│                                             │
│  3 vibes selected        [Build my vibe →]  │  ← Footer: count + CTA
└─────────────────────────────────────────────┘
```

### 3.3 Selection Mechanics

```
User taps a vibe card:
  ├─ Card shows selection state:
  │     • Violet outline (3px)
  │     • Check mark appears (top-right, spring animation)
  │     • Subtle scale-up (1.03x)
  │     • Haptic feedback (on supported devices)
  │
  ├─ Selection counter increments
  │
  ├─ Vibe Vector bar fills:
  │     • 0 selections: 0%
  │     • 1 selection: 10%
  │     • 2 selections: 25%
  │     • 3 selections: 45%
  │     • 4 selections: 70%
  │     • 5 selections: 100% (non-linear, accelerating)
  │     • 6+ selections: bar glows + pulsates (richness indicator)
  │
  ├─ At 3 selections:
  │     CTA text changes: "2 more to unlock your vibe"
  │
  ├─ At 5 selections:
  │     CTA becomes active: "Build my vibe →" (full opacity, clickable)
  │     Subtle celebratory animation (bar shimmers)
  │
  └─ Beyond 5: each additional tap enriches the Vector (communicated subtly)

User taps a selected card again:
  ├─ Deselects the card (toggle behavior)
  ├─ Counter decrements
  ├─ Bar adjusts
  └─ If below 5, CTA deactivates
```

### 3.4 Travel Style Selection (Integrated)

```
After 5+ vibes selected and CTA tapped:
  │
  └─ Travel Style Overlay (bottom sheet, not a new screen):
       ┌────────────────────────────────────┐
       │  One more thing —                  │
       │  How do you travel?                │
       │                                    │
       │  [🎒 Backpacker]   Under $50/day   │
       │  [✈️ Mid-range]    $50–200/day     │
       │  [💎 Splurge]      $200+/day       │
       │                                    │
       │  Shown in your local currency      │
       │                                    │
       │  [Continue →]     [Skip for now]   │
       └────────────────────────────────────┘

  ├─ Single select (one of three)
  ├─ Dollar amounts auto-converted to user's local currency
  ├─ Skip defaults to "Mid-range"
  └─ Selection feeds into Taste Graph "Comfort" axis
```

### 3.5 AI Processing Screen ("Magic Moment")

```
Trigger: User taps "Build my vibe →" (+ optional travel style)
  │
  └─ Full-screen processing animation:

       ┌────────────────────────────────────┐
       │                                    │
       │         ◉ ← Animated orb           │
       │       ╱   ╲   (pulsing rings,      │
       │      ╱     ╲   color-shifting      │
       │     ◉───────◉  based on user's     │
       │      ╲     ╱   selections)         │
       │       ╲   ╱                        │
       │         ◉                          │
       │                                    │
       │   Reading your aesthetic soul.      │
       │   Building your Vibe Vector…        │
       │                                    │
       │   [🎨] Mapping aesthetic clusters  │ ← Step 1 (active at 0s)
       │   [🌡️] Calibrating emotional axes │ ← Step 2 (active at 1.2s)
       │   [🔮] Generating Taste Graph     │ ← Step 3 (active at 2.4s)
       │   [✨] Surfacing destinations     │ ← Step 4 (active at 3.6s)
       │                                    │
       └────────────────────────────────────┘

  Timeline:
    0.0s — Screen loads, orb appears, Step 1 activates
    1.2s — Step 1 completes (checkmark), Step 2 activates
    2.4s — Step 2 completes, Step 3 activates
    3.6s — Step 3 completes, Step 4 activates
    4.8s — Step 4 completes
    5.4s — Auto-transition to Home Feed

  Total duration: ~5.5 seconds (fixed, not dependent on actual computation)
  Actual Vibe Vector computation happens in parallel (< 500ms on backend)
```

### 3.6 Skip Flow

```
User taps "Skip →" at any point:
  │
  ├─ If 0 selections:
  │     └─ Confirm: "Are you sure? We'll show you popular picks instead."
  │           ├─ [Skip anyway] → Home Feed (cohort: "global popular")
  │           └─ [Go back] → Return to grid
  │
  ├─ If 1–4 selections:
  │     └─ "You're almost there! Just [N] more taps."
  │           ├─ [Skip anyway] → Home Feed (partial vector + cohort fill)
  │           └─ [Keep going] → Return to grid
  │
  └─ Skip is ALWAYS available — never force completion
```

### 3.7 Re-Onboarding Flow

```
Settings → Taste Graph → "Redo your vibes"
  │
  ├─ Opens the same Vibe Grid screen
  ├─ Previous selections are NOT pre-selected (fresh start)
  ├─ New selections REPLACE the old Vibe Vector (not merge)
  ├─ Processing screen runs again
  └─ Home Feed refreshes with new recommendations
```

---

## 4. Vibe Card Content Specification

### 4.1 Card Set (V1 — 16 Cards)

Each card represents an emotional/aesthetic travel archetype, NOT a destination.

| # | Label | Emoji | Emotional Axis | Primary Taste Graph Signal |
|---|---|---|---|---|
| 1 | Misty temples at dawn | ⛩️ | Spiritual solitude | Energy: Still, Familiarity: Unknown |
| 2 | Neon night markets | 🏮 | Sensory chaos | Energy: Chaotic, Food: Adventurous |
| 3 | Sahara dunes at golden hour | 🌅 | Expansive stillness | Climate: Hot/Dry, Social: Solo |
| 4 | Cozy mountain cabin | 🏔️ | Warm refuge | Climate: Cold, Energy: Still |
| 5 | Crystal water bungalows | 🌊 | Luxury escape | Comfort: Luxury, Climate: Tropical |
| 6 | Tango-lit cobblestones | 🎭 | Romantic energy | Energy: Mid, Social: Social |
| 7 | Ancient ruins at dusk | 🏛️ | Historical gravitas | Familiarity: Unknown, Food: Conservative |
| 8 | Dense rainforest canopy | 🌿 | Wild immersion | Climate: Tropical, Familiarity: Unknown |
| 9 | Minimalist fjord silence | 🗻 | Arctic solitude | Climate: Cold, Social: Solo |
| 10 | Cherry blossom alley | 🌸 | Transient beauty | Energy: Still, Climate: Temperate |
| 11 | Riad courtyard at noon | 🏡 | Hidden luxury | Comfort: Luxury, Food: Adventurous |
| 12 | Underground club energy | 🎶 | Nocturnal chaos | Energy: Chaotic, Social: Social |
| 13 | Street food at midnight | 🍜 | Culinary adventure | Food: Very Adventurous, Comfort: Backpacker |
| 14 | Cliffside infinity pool | 🏖️ | Curated stillness | Comfort: Splurge, Energy: Still |
| 15 | Bustling medina alley | 🧵 | Sensory overload | Energy: Chaotic, Familiarity: Unknown |
| 16 | Snow cabin with fireplace | 🔥 | Hygge warmth | Climate: Cold, Comfort: Mid-range |

### 4.2 Card Content Requirements

| Property | Requirement |
|---|---|
| Image | High-quality editorial photography, 3:4 aspect ratio, min 800×1067px |
| Label | Max 30 characters, lowercase, emotionally descriptive (not a place name) |
| Emoji | Single emoji that reinforces the mood |
| Tags | Internal only: 2–4 Taste Graph axis signals (not shown to user) |
| Alt text | Descriptive for screen readers (e.g., "A misty Japanese temple surrounded by fog at dawn") |

### 4.3 Content Management

| Requirement | Detail |
|---|---|
| CMS interface | Admin panel where editors can add/edit/reorder/disable vibe cards |
| Card minimum | System requires minimum 12 active cards at all times |
| Card maximum | No hard limit, but grid becomes less scannable beyond 20 |
| A/B testing | Support showing different card sets to different user cohorts |
| Seasonal rotation | Editors can schedule card sets (e.g., "winter vibes" set Dec–Feb) |
| Analytics per card | Track selection rate, skip rate, and deselection rate per card |

---

## 5. Vibe Vector Computation

### 5.1 How Selections Map to Axes

Each vibe card carries pre-assigned weights across all 6 Taste Graph axes:

```
Axis Range: 0.0 (low) to 1.0 (high)

Example: "Neon night markets" card weights:
  Energy:          0.85   (Chaotic)
  Familiarity:     0.70   (Leans Unknown)
  Social:          0.75   (Social)
  Comfort:         0.30   (Budget/Mid)
  Climate:         0.60   (Warm)
  Food:            0.90   (Very Adventurous)
```

### 5.2 Vector Calculation

```
For each axis A:
  Vibe_Vector[A] = weighted_average(
    selected_card_weights[A]
  )

  Where weight = 1.0 for all cards (equal weight in V1)

  If user selected 6 cards:
    Vibe_Vector[Energy] = avg(card1.energy, card2.energy, ..., card6.energy)
```

### 5.3 Cold Start Cohort Assignment

```
After Vibe Vector computation:
  1. Find the 3 nearest-neighbor user cohorts (by cosine similarity)
  2. Blend: 70% Vibe Vector recommendations + 30% cohort popular destinations
  3. As implicit signals accumulate (session 2+), cohort weight decreases:
     Session 1: 70/30 (vector/cohort)
     Session 3: 85/15
     Session 6+: 95/5
     Post-import: 100/0
```

---

## 6. Functional Requirements

### Vibe Grid

| ID | Requirement |
|---|---|
| FR-2.01 | System SHALL display a grid of vibe cards on the onboarding screen |
| FR-2.02 | System SHALL display a minimum of 12 and maximum of 20 vibe cards |
| FR-2.03 | Each vibe card SHALL display: an image, emoji overlay, and text label |
| FR-2.04 | System SHALL support tap-to-select and tap-to-deselect (toggle) on each card |
| FR-2.05 | System SHALL display a visual selection indicator (outline + checkmark) on selected cards |
| FR-2.06 | System SHALL display a selection counter showing current selections |
| FR-2.07 | System SHALL display a Vibe Vector progress bar that fills non-linearly with selections |
| FR-2.08 | System SHALL disable the primary CTA until 5 or more cards are selected |
| FR-2.09 | System SHALL enable the primary CTA with a visual celebration when 5 cards are selected |
| FR-2.10 | System SHALL communicate "richness" for selections beyond 5 (bar glow/pulse) |
| FR-2.11 | System SHALL display a motivational message at 3 selections: "2 more to unlock your vibe" |
| FR-2.12 | Grid layout SHALL be responsive: 2 columns (mobile), 3 columns (tablet), 4 columns (desktop) |
| FR-2.13 | Cards SHALL have 3:4 aspect ratio |
| FR-2.14 | System SHALL trigger haptic feedback on card selection (on supported devices) |

### Travel Style

| ID | Requirement |
|---|---|
| FR-2.15 | System SHALL display a travel style selector after vibe selection is complete |
| FR-2.16 | Travel style options SHALL be: Backpacker, Mid-range, Splurge |
| FR-2.17 | Dollar thresholds SHALL be auto-converted to the user's local currency |
| FR-2.18 | System SHALL default to "Mid-range" if the user skips travel style selection |
| FR-2.19 | System SHALL allow single-selection only (one of three options) |
| FR-2.20 | Travel style SHALL be editable from Settings at any time |

### Processing Screen

| ID | Requirement |
|---|---|
| FR-2.21 | System SHALL display an animated processing screen after onboarding completion |
| FR-2.22 | Processing screen SHALL display 4 sequential steps with progress animation |
| FR-2.23 | Each step SHALL activate at fixed intervals (1.2s per step) |
| FR-2.24 | Total processing screen duration SHALL be 5–6 seconds |
| FR-2.25 | Actual Vibe Vector computation SHALL complete in < 500ms (parallel to animation) |
| FR-2.26 | System SHALL auto-transition to Home Feed when processing completes |
| FR-2.27 | Orb animation colors SHALL reflect the user's vibe selections (dominant axis colors) |

### Skip & Re-onboarding

| ID | Requirement |
|---|---|
| FR-2.28 | System SHALL allow users to skip onboarding at any point |
| FR-2.29 | System SHALL show a confirmation dialog if skip is tapped with 0 selections |
| FR-2.30 | System SHALL show a nudge ("Almost there!") if skip is tapped with 1–4 selections |
| FR-2.31 | Skipped users SHALL receive cohort-matched recommendations (global popular) |
| FR-2.32 | System SHALL provide a "Redo your vibes" option in Settings → Taste Graph |
| FR-2.33 | Re-onboarding SHALL NOT pre-select previous choices (fresh start) |
| FR-2.34 | Re-onboarding SHALL replace the existing Vibe Vector entirely |

### Content Management

| ID | Requirement |
|---|---|
| FR-2.35 | System SHALL provide an admin CMS for managing vibe cards |
| FR-2.36 | CMS SHALL support: add, edit, disable, reorder, and delete vibe cards |
| FR-2.37 | CMS SHALL enforce a minimum of 12 active cards |
| FR-2.38 | CMS SHALL support scheduling card sets for seasonal rotation |
| FR-2.39 | CMS SHALL display per-card analytics: selection rate, skip rate, deselection rate |
| FR-2.40 | CMS SHALL support A/B testing different card sets across user cohorts |

---

## 7. Non-Functional Requirements

| ID | Category | Requirement |
|---|---|---|
| NFR-2.01 | Performance | Vibe grid SHALL load within 2 seconds on 3G connection |
| NFR-2.02 | Performance | Card images SHALL use lazy loading with low-quality placeholders |
| NFR-2.03 | Performance | Card images SHALL be served in WebP format with srcset for responsive sizes |
| NFR-2.04 | Performance | Selection/deselection SHALL respond within 50ms (no perceptible lag) |
| NFR-2.05 | Accessibility | All vibe cards SHALL have descriptive alt text for screen readers |
| NFR-2.06 | Accessibility | Grid SHALL be navigable via keyboard (Tab + Enter to select) |
| NFR-2.07 | Accessibility | Selection state SHALL be communicated via ARIA attributes |
| NFR-2.08 | Accessibility | Processing screen SHALL offer a reduced-motion variant (prefers-reduced-motion) |
| NFR-2.09 | Accessibility | Color contrast on labels over images SHALL meet WCAG AA (4.5:1 minimum) |
| NFR-2.10 | Localization | All UI text SHALL be translatable (card labels, CTA, counter, step labels) |
| NFR-2.11 | Analytics | System SHALL track: onboarding_started, card_selected, card_deselected, onboarding_completed, onboarding_skipped, travel_style_selected |

---

## 8. Acceptance Criteria

| ID | Given | When | Then |
|---|---|---|---|
| AC-2.01 | A new user completes auth | They land on the onboarding screen | They see 16 vibe cards in a responsive grid with 0 selections |
| AC-2.02 | A user taps a vibe card | The card is not selected | The card shows a selection indicator, counter increments to 1 |
| AC-2.03 | A user taps a selected card | The card is selected | The selection is removed, counter decrements |
| AC-2.04 | A user has selected 4 cards | They look at the CTA | CTA is disabled (greyed out) with text "1 more to unlock your vibe" |
| AC-2.05 | A user selects their 5th card | The 5th tap registers | CTA becomes active, bar fills to 100%, celebration animation plays |
| AC-2.06 | A user selects 7 cards | They look at the bar | Bar glows/pulsates to indicate richer vector |
| AC-2.07 | A user taps "Build my vibe" with 5+ selections | Processing starts | 4-step animation plays over ~5.5s, then auto-redirects to Home Feed |
| AC-2.08 | A user skips with 0 selections | They confirm skip | They land on Home Feed with globally popular destinations |
| AC-2.09 | A user skips with 3 selections | They confirm skip | They land on Home Feed with partial-vector + cohort-matched results |
| AC-2.10 | A user visits Settings → Taste Graph | They tap "Redo your vibes" | Vibe grid opens with no pre-selections |
| AC-2.11 | A user completes re-onboarding with new selections | Processing completes | Home Feed updates to reflect new Vibe Vector |
| AC-2.12 | A user on a screen reader | They navigate the grid | Each card announces its label and selection state |
| AC-2.13 | A user in Brazil | Travel style shows | Budget thresholds are displayed in BRL (R$) |

---

## 9. Out of Scope (V1)

- AI-generated vibe card images (V2)
- User-uploaded vibe images (V2)
- Multi-round onboarding (e.g., "pick vibes, then pick activities")
- Explicit destination preference input ("where have you been?")
- Video-based vibe cards
- Swiping interaction (Tinder-style)
- Collaborative onboarding ("do this with a friend")

---

## 10. Dependencies & Risks

| Dependency | Risk | Mitigation |
|---|---|---|
| Editorial photography | 16 high-quality images needed before launch | Commission photographer or license from Unsplash/Getty with commercial rights |
| Vibe-to-axis mapping accuracy | Card weights may not reflect real user preferences | A/B test card sets; track whether onboarding selections correlate with later saves |
| Image CDN | Large images on slow connections may cause drop-off | WebP, lazy loading, progressive JPEG fallback, skeleton screens |
| Reduced motion preference | Processing animation may cause discomfort | Detect prefers-reduced-motion, show static progress instead |

---

## 11. Open Questions

| # | Question | Impact | Proposed Resolution |
|---|---|---|---|
| OQ-2.1 | Should the vibe grid order be randomized per user to prevent positional bias? | Selection quality | Recommend YES — randomize order, track if it affects completion rate |
| OQ-2.2 | Should we show a micro-survey after onboarding ("Did this feel like you?") | Product signal | Recommend YES — single emoji reaction (😍 / 😐 / 😕), optional, non-blocking |
| OQ-2.3 | If a user selects all 16 cards, is the vector meaningful? | Edge case | Mathematically: vector averages to center (low signal). Recommend: cap at 12 selections with message "That's plenty! Let's build your vibe." |
