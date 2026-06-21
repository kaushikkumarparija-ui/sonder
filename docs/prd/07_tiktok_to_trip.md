# PRD 07: TikTok / Reel → Full Trip

> **Feature Owner:** Product Lead
> **Version:** 1.0 | **Status:** Draft
> **Platform:** Responsive Web App (Mobile, Tablet, Desktop)
> **Launch:** V1 — Global

---

## 1. Feature Overview

### What
Users paste a TikTok, Instagram Reel, or YouTube Short URL. SONDER's in-house AI pipeline (caption NLP + landmark visual recognition + audio analysis) identifies the location with ~65–70% accuracy. The system then checks crowd data, warns if overrun, and generates a multi-day itinerary tuned to the user's Taste Graph — all in under 60 seconds.

### Why
- "Saved folder fatigue" is the #1 user pain point — hundreds of saved reels, zero trips
- This feature converts passive inspiration into an actionable trip in one interaction
- The failure-to-discovery UX (3 similar options when detection fails) turns a technical limitation into a product moment
- This is the feature most likely to drive word-of-mouth and viral loops

### Success Metrics

| Metric | Target | Measurement |
|---|---|---|
| Link → full trip completion rate | > 60% of valid links | Funnel analytics |
| Time from link paste to full itinerary | < 60 seconds (p50) | Backend timing |
| Location detection accuracy | > 65% (correct location identified) | Manual audit + user correction tracking |
| Failure-to-discovery engagement (option selected when detection fails) | > 50% | Event analytics |
| Trips saved after generation | > 40% | Event analytics |
| Links processed per active user per month | > 2 | Usage analytics |

---

## 2. User Stories

| ID | As a… | I want to… | So that… |
|---|---|---|---|
| US-7.1 | User | Paste a TikTok link and get a full trip | I can act on inspiration instantly, not just save it forever |
| US-7.2 | User | See where the video was filmed immediately | I know the exact spot, not just "Bali" |
| US-7.3 | User | See the crowd score for that location | I know if it's worth visiting or already overrun |
| US-7.4 | User | Get an alternative destination if it's overcrowded | I don't waste emotional energy on a place I shouldn't visit |
| US-7.5 | User | Get a multi-day itinerary that matches MY taste | The trip is personalized, not a generic "top 10 things to do" |
| US-7.6 | User | Choose from 3 options when the AI isn't sure about the location | A failed detection still feels useful and fun |
| US-7.7 | User | Paste an Instagram Reel or YouTube Short (not just TikTok) | I'm not limited to one platform |
| US-7.8 | User | See the original video referenced in my trip | I can remember why I was inspired |
| US-7.9 | User | Know if the AI is confident or uncertain about the location | I trust the system's honesty more than forced certainty |

---

## 3. Detailed User Flow

### 3.1 Link Input

```
Entry points:
  1. Home Feed → TikTok Drop Zone card (PRD 05)
  2. Top bar → Search icon → "Paste a link" tab
  3. Mobile share sheet → "Share to SONDER" (PWA deep link)

┌────────────────────────────────────────────┐
│                                            │
│  Drop a link, get a trip.                  │
│                                            │
│  ┌──────────────────────────────────────┐  │
│  │  📎 Paste a TikTok, Reel, or Short  │  │  ← Text input, auto-focused
│  │  https://...                        │  │
│  └──────────────────────────────────────┘  │
│                                            │
│  Supported: TikTok · Instagram · YouTube   │
│                                            │
│  [Analyze →]                               │
│                                            │
└────────────────────────────────────────────┘

Validation:
  ├─ Accept: tiktok.com, vm.tiktok.com, instagram.com/reel/,
  │          youtube.com/shorts/, youtu.be/
  ├─ Reject: all other URLs → "We don't support this link yet.
  │          Try a TikTok, Reel, or YouTube Short."
  ├─ Reject: empty input → "Paste a link to get started."
  └─ Reject: plain text (not a URL) → "That doesn't look like a link."
```

### 3.2 AI Processing Screen

```
User taps [Analyze →] with valid URL:

┌────────────────────────────────────────────┐
│                                            │
│         ◉ ← AI orb (from onboarding,      │
│       ╱   ╲   but with different colors)   │
│      ╱     ╲                               │
│     ◉───────◉                              │
│                                            │
│   Analyzing your reel…                     │
│                                            │
│   [📝] Reading captions & hashtags    ✓    │  ← Step 1 (0s)
│   [🏔️] Scanning for landmarks        ✓    │  ← Step 2 (2s)
│   [🎵] Listening to audio context     ✓    │  ← Step 3 (4s)
│   [📊] Checking crowd levels          …   │  ← Step 4 (6s)
│   [🗓️] Building your trip             …   │  ← Step 5 (8s)
│                                            │
│   This usually takes 30–45 seconds         │
│                                            │
└────────────────────────────────────────────┘

Backend pipeline (parallel with animation):
  1. Fetch video metadata (title, description, hashtags, geo-tags)
  2. Extract captions / on-screen text (OCR)
  3. Run landmark recognition on key frames
  4. Audio analysis (ambient classification, music genre)
  5. NLP on all text: extract place names, country references
  6. Combine signals → location confidence score
  7. Fetch crowd data for identified location
  8. Generate itinerary via itinerary engine (PRD 08)
```

### 3.3 Three Confidence States

#### State A: High Confidence (>80%)

```
┌────────────────────────────────────────────┐
│                                            │
│  ✨ Found it!                              │
│                                            │
│  ┌──────────────────────────────────┐      │
│  │ [Video thumbnail]               │      │
│  │ @traveler_vibes · TikTok        │      │
│  └──────────────────────────────────┘      │
│                                            │
│  📍 Tegalalang Rice Terraces               │
│     Ubud, Bali, Indonesia                  │
│     Confidence: High ●●●○                  │
│                                            │
│  🌡️ Best time: Apr–Oct                     │
│  💰 Est. cost: ₹45,000 · 5 days           │
│  🌅 92% vibe match                         │
│                                            │
│  📊 Crowd Score                            │
│  ━━━━━━━━━━━━━━━━━━━░░░░░ 78%             │
│  😮‍💨 Crowded                                │
│  📱 +340% TikTok mentions this week        │
│                                            │
│  ⚠️ This spot is overrun right now.        │
│  SONDER found a similar vibe:              │
│                                            │
│  ┌────────────────────────────────┐        │
│  │ Sidemen Valley, Bali · 88%    │        │
│  │ Same vibes · 60% less crowded │        │
│  │ [Build trip here →]           │        │
│  └────────────────────────────────┘        │
│                                            │
│  [Build trip at Tegalalang →]              │
│  [Save for later ♡]                        │
│                                            │
└────────────────────────────────────────────┘
```

#### State B: Medium Confidence (60–80%)

```
┌────────────────────────────────────────────┐
│                                            │
│  🤔 We're fairly sure this is…             │
│                                            │
│  [Video thumbnail — smaller]               │
│                                            │
│  📍 Chefchaouen, Morocco                   │
│     Confidence: Medium ●●○○                │
│                                            │
│  Does this look right?                     │
│  [✓ Yes, build my trip]                    │
│  [✗ No, that's not it]                     │
│                                            │
│  ← If "No" → opens search: "Where was     │
│     this? Type a destination"              │
│     → Manual input → proceeds to trip      │
│                                            │
└────────────────────────────────────────────┘
```

#### State C: Low Confidence (<60%) — The Discovery Moment

```
┌────────────────────────────────────────────┐
│                                            │
│  🔍 We couldn't pinpoint this exactly.     │
│     But it looks like one of these…        │
│                                            │
│  [Video thumbnail — smaller]               │
│                                            │
│  ┌────────┐  ┌────────┐  ┌────────┐       │
│  │ [img]  │  │ [img]  │  │ [img]  │       │
│  │        │  │        │  │        │       │
│  │ Ubud,  │  │Munduk, │  │Sidemen │       │
│  │ Bali   │  │ Bali   │  │Valley  │       │
│  │94% vibe│  │91% vibe│  │88% vibe│       │
│  └────────┘  └────────┘  └────────┘       │
│                                            │
│  Which feels right?                        │
│                                            │
│  [None of these — type a destination]      │
│                                            │
└────────────────────────────────────────────┘

Option selection:
  ├─ User taps one of the 3 options → proceeds to trip generation for that destination
  ├─ User taps "None of these" → manual text input → search → select → trip generation
  └─ The 3 options are ranked by vibe similarity to video aesthetic + user Taste Graph
```

### 3.4 Trip Generation (After Location Confirmed)

```
Location confirmed (from any confidence state):
  │
  ├─ System calls Itinerary Engine (PRD 08)
  ├─ While itinerary generates, show intermediate loading:
  │     "Building your trip to [Destination]…"
  │     Progress bar (determinate, based on backend steps)
  │
  └─ Itinerary ready → Navigate to Trip View (PRD 08)
```

### 3.5 Error States

```
Error 1: Invalid URL
  → "We don't support this link yet. Try a TikTok, Reel, or YouTube Short."
  → Show supported platform icons

Error 2: Private / deleted video
  → "This video is private or has been removed. Try a different link."
  → [Try another link]

Error 3: Non-travel content (video is clearly not travel-related)
  → "This doesn't look like a travel video. SONDER works best with
     travel, nature, or city content."
  → [Try another link]

Error 4: Processing timeout (> 90 seconds)
  → "This is taking longer than expected. We'll notify you when it's ready."
  → Background processing continues; push notification when done
  → [Go to Home Feed]

Error 5: Service unavailable
  → "Something went wrong on our end. Please try again."
  → [Retry]  [Go to Home Feed]
```

---

## 4. AI Detection Pipeline

### 4.1 Architecture

```
Input: Video URL
  │
  ├─ Step 1: Metadata Fetch (< 2s)
  │   ├─ Fetch video metadata via platform API / oembed
  │   ├─ Extract: title, description, hashtags, geo-tag (if available)
  │   ├─ If geo-tag exists → HIGH confidence immediately
  │   └─ If no geo-tag → proceed to Steps 2–4
  │
  ├─ Step 2: Caption & Text Analysis (< 5s)
  │   ├─ OCR on 5 key frames (evenly sampled)
  │   ├─ NLP on: title + description + hashtags + OCR text
  │   ├─ Named Entity Recognition (NER) for place names
  │   ├─ Output: list of candidate locations with NLP confidence
  │   └─ Signal weight: 0.40
  │
  ├─ Step 3: Landmark Recognition (< 10s)
  │   ├─ Extract 10 key frames
  │   ├─ Run landmark detection model (trained on 10,000+ global landmarks)
  │   ├─ Output: list of recognized landmarks with confidence
  │   └─ Signal weight: 0.35
  │
  ├─ Step 4: Audio Analysis (< 5s)
  │   ├─ Extract audio track
  │   ├─ Classify ambient sounds: ocean, city, forest, market, silence
  │   ├─ Music genre analysis (if music present)
  │   ├─ Output: environment type + regional music indicators
  │   └─ Signal weight: 0.15
  │
  ├─ Step 5: Aesthetic / Vibe Matching (< 3s)
  │   ├─ Color palette extraction from key frames
  │   ├─ Scene composition analysis (landscape/urban/indoor)
  │   ├─ Map to Taste Graph vibe tags
  │   └─ Signal weight: 0.10 (for vibe matching, not location)
  │
  └─ Step 6: Confidence Scoring (< 1s)
      ├─ Combine all signal weights
      ├─ Compute composite confidence:
      │   confidence = weighted_sum(NLP, landmark, audio, aesthetic)
      ├─ If confidence > 80% → State A (high)
      ├─ If 60–80% → State B (medium)
      ├─ If < 60% → State C (low) → find 3 similar destinations
      └─ Output: location, confidence, vibe tags, candidate alternatives
```

### 4.2 Fallback: 3 Similar Destinations (State C)

```
When confidence < 60%:
  1. Take the aesthetic/vibe vector extracted from the video
  2. Query destination database for top 3 by:
     a. Vibe similarity to video aesthetic (weight: 0.6)
     b. Vibe match to user's Taste Graph (weight: 0.4)
  3. Ensure destinations are geographically diverse (not all in same country)
  4. Return with images and match percentages
```

---

## 5. Functional Requirements

### Link Input

| ID | Requirement |
|---|---|
| FR-7.01 | System SHALL accept URLs from: tiktok.com, vm.tiktok.com, instagram.com/reel/, youtube.com/shorts/, youtu.be/ |
| FR-7.02 | System SHALL reject all other URLs with a specific error message |
| FR-7.03 | System SHALL validate URL format before starting the AI pipeline |
| FR-7.04 | System SHALL display supported platform icons below the input |
| FR-7.05 | System SHALL support paste from clipboard (auto-detect link on paste) |
| FR-7.06 | System SHALL support deep-link from mobile share sheet ("Share to SONDER") |

### AI Detection

| ID | Requirement |
|---|---|
| FR-7.07 | System SHALL run the AI detection pipeline in < 45 seconds (p50) |
| FR-7.08 | System SHALL show a processing screen with 5 sequential steps during detection |
| FR-7.09 | System SHALL fetch video metadata, captions, key frames, and audio |
| FR-7.10 | System SHALL run NLP (NER for place names) on all extracted text |
| FR-7.11 | System SHALL run landmark recognition on 10 key frames |
| FR-7.12 | System SHALL classify audio into environment type (ocean, city, forest, market, silence) |
| FR-7.13 | System SHALL compute composite confidence score from all 4 signal types |
| FR-7.14 | System SHALL extract a vibe vector from the video's visual aesthetic |

### Confidence States

| ID | Requirement |
|---|---|
| FR-7.15 | For confidence > 80% (High): system SHALL display exact location, vibe match %, best time, cost, crowd score |
| FR-7.16 | For confidence 60–80% (Medium): system SHALL display probable location with correction option |
| FR-7.17 | For confidence < 60% (Low): system SHALL display 3 visually similar destination options |
| FR-7.18 | Medium confidence SHALL include a "Yes/No" confirmation UX |
| FR-7.19 | "No" on medium confidence SHALL open a manual destination search |
| FR-7.20 | Low confidence SHALL show 3 destinations with images, names, and vibe match % |
| FR-7.21 | Low confidence SHALL include a "None of these — type a destination" fallback |
| FR-7.22 | 3 similar destinations SHALL be geographically diverse |

### Crowd Integration

| ID | Requirement |
|---|---|
| FR-7.23 | After location identification, system SHALL fetch crowd score (PRD 06) |
| FR-7.24 | If crowd score ≥ 76, system SHALL display warning with alternative destination |
| FR-7.25 | Alternative SHALL match ≥ 80% vibe similarity and have ≥ 30% lower crowd score |
| FR-7.26 | User SHALL be able to choose to build trip at either original or alternative destination |

### Video Reference

| ID | Requirement |
|---|---|
| FR-7.27 | System SHALL display the original video thumbnail with platform icon and creator handle |
| FR-7.28 | System SHALL link back to the original video (tap to open in platform) |
| FR-7.29 | System SHALL NOT embed or play the video within SONDER (copyright compliance) |

### Error Handling

| ID | Requirement |
|---|---|
| FR-7.30 | System SHALL detect private or deleted videos and show appropriate error |
| FR-7.31 | System SHALL detect non-travel content and show "not a travel video" message |
| FR-7.32 | System SHALL handle processing timeout (> 90s) by offering background processing + notification |
| FR-7.33 | All error states SHALL offer a "Try another link" action |

### Rate Limiting

| ID | Requirement |
|---|---|
| FR-7.34 | System SHALL allow unlimited TikTok → Trip conversions (V1 is free) |
| FR-7.35 | System SHALL rate-limit to 10 links per user per 24 hours (abuse prevention) |
| FR-7.36 | On rate limit hit: "You've analyzed 10 links today. Try again tomorrow." |

---

## 6. Non-Functional Requirements

| ID | Category | Requirement |
|---|---|---|
| NFR-7.01 | Performance | Full pipeline (link → itinerary) SHALL complete in < 60 seconds (p50) |
| NFR-7.02 | Performance | Location detection (steps 1–6) SHALL complete in < 30 seconds (p50) |
| NFR-7.03 | Accuracy | Location detection accuracy SHALL be ≥ 65% on a test set of 1,000 travel videos |
| NFR-7.04 | Scalability | Pipeline SHALL support 100 concurrent detection requests |
| NFR-7.05 | Reliability | Pipeline failure rate SHALL be < 2% (non-timeout) |
| NFR-7.06 | Privacy | System SHALL NOT store video content; only metadata and extracted features are retained |
| NFR-7.07 | Legal | System SHALL comply with platform ToS for metadata access (TikTok, Instagram, YouTube) |
| NFR-7.08 | Accessibility | Processing screen SHALL be screen-reader compatible with step announcements |
| NFR-7.09 | Accessibility | Confidence state UIs SHALL be keyboard-navigable |

---

## 7. Acceptance Criteria

| ID | Given | When | Then |
|---|---|---|---|
| AC-7.01 | A user pastes a valid TikTok URL with a geo-tagged video from Bali | They tap Analyze | Location "Bali" is detected with High confidence; crowd score and itinerary are shown |
| AC-7.02 | A user pastes a Reel URL of an untagged video of Chefchaouen's blue streets | AI runs NLP + landmark detection | Location "Chefchaouen, Morocco" is detected with Medium confidence; "Does this look right?" is shown |
| AC-7.03 | A user pastes a Short of an unidentifiable beach sunset | AI runs full pipeline, confidence < 60% | 3 visually similar beach destinations are shown |
| AC-7.04 | User selects "Ubud, Bali" from 3 low-confidence options | They tap Ubud | Trip generation begins for Ubud |
| AC-7.05 | Detection finds Santorini with crowd score 85 | Results are shown | Warning appears with Milos as alternative |
| AC-7.06 | A user pastes a YouTube Shorts URL of a cooking video (no travel) | AI classifies as non-travel | "This doesn't look like a travel video" error is shown |
| AC-7.07 | A user pastes a private TikTok URL | Metadata fetch fails | "This video is private or has been removed" error is shown |
| AC-7.08 | Processing exceeds 90 seconds | Timeout triggers | User sees "We'll notify you when it's ready" and can go to Home Feed |
| AC-7.09 | A user has already analyzed 10 links today | They paste an 11th | Rate limit message is shown |

---

## 8. Out of Scope (V1)

- Batch link processing (paste multiple links at once)
- Browser extension that auto-detects travel content
- Video playback within SONDER (only thumbnail + link back)
- Creator attribution or influencer partnership features
- Collaborative trip generation from a shared reel
- AR/VR preview of detected location
- Auto-detection from clipboard without user pasting (privacy concern)

---

## 9. Dependencies & Risks

| Dependency | Risk | Mitigation |
|---|---|---|
| TikTok/Instagram/YouTube metadata APIs | Platforms may restrict metadata access (rate limits, ToS changes) | Build modular extractors; support manual link fallback; monitor ToS |
| Landmark recognition model | Model needs training data for 10,000+ global landmarks | Start with top 5,000 (covering ~80% of travel content); expand monthly |
| Video key frame extraction | Server-side video processing is compute-expensive | Use cloud GPU instances (spot/preemptible for cost); cache results |
| NER for non-English content | Many travel creators post in their native language | Multi-language NER model (support 20+ languages) |
| Copyright compliance | Embedding videos may violate platform ToS | Never embed — thumbnail + link back only |
| Detection accuracy at 65% | 35% of links will go to State B or C | Frame failure as discovery (State C UX is engaging, not frustrating) |

---

## 10. Open Questions

| # | Question | Impact | Proposed Resolution |
|---|---|---|---|
| OQ-7.1 | Should we support links from Pinterest (travel pins) and Twitter/X? | Input coverage | Recommend V2 — Pinterest is high-value (travel intent) but different parsing required |
| OQ-7.2 | Should detected location be granular (specific restaurant/temple) or general (city)? | Itinerary relevance | Recommend: detect most specific level possible; itinerary is always at city level |
| OQ-7.3 | If a user pastes the same link twice, should we regenerate or show the cached trip? | Cost + UX | Recommend: show cached trip with option to "Generate fresh" |
| OQ-7.4 | Should we track which creators' content leads to the most trip generations? | Growth strategy | Recommend YES — anonymized creator analytics could inform future partnerships |
