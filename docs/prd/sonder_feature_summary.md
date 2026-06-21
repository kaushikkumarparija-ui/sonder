# SONDER — Feature Summary

> *Travel that understands you.*
> A vibe-first travel discovery app that learns who you are as a traveler — and turns that into personalized destinations, crowd warnings, and full trip plans.

---

## The Problem We're Solving

Most travel apps ask: **"Where do you want to go?"**

That's the wrong question.

People don't know where they want to go. They know *how they want to feel.* They save hundreds of TikToks and Reels, scroll Instagram for hours, and still freeze when it's time to book. No app has ever bridged the gap between aesthetic inspiration and an actual trip.

**SONDER bridges that gap.**

---

## The Three Layers of SONDER

```
┌─────────────────────────────────────────────────────┐
│  DISCOVERY LAYER      │ How we learn who you are     │
│  Vibe Onboarding      │ Taste Graph (silent learning) │
├─────────────────────────────────────────────────────┤
│  INTELLIGENCE LAYER   │ How we use what we know      │
│  Home / Discover Feed │ Crowd Intelligence            │
│  Taste Graph Identity │                               │
├─────────────────────────────────────────────────────┤
│  ACTION LAYER         │ How we make travel happen    │
│  TikTok → Trip        │ Itinerary Engine              │
└─────────────────────────────────────────────────────┘
```

---

## Feature 1 — Phone OTP Authentication

### What it is
The only way to sign in is a 6-digit SMS code. No passwords. No social login. No friction.

### Why it matters
Our primary users are Gen Z, mobile-first, globally spread. Phone OTP is the lowest-friction auth method that works the same in Mumbai, Seoul, and São Paulo.

### How it works
- Auto-detects your country code from IP on first visit
- OTP delivered in under 10 seconds, expires in 5 minutes
- Session tokens auto-refresh silently in the background
- **Guest mode**: browse the feed freely; only gated actions (save, drop a TikTok, view your graph) trigger a login prompt — and your action is completed immediately after

### What's different
No passwords. No email verification waiting. No friction between inspiration and discovery. A guest user who saves a destination completes that save the moment they verify — zero repetition required.

---

## Feature 2 — Vibe-First Onboarding

### What it is
Instead of a form, new users tap images that *make them feel something.* 16 aesthetically rich cards representing emotional travel archetypes. 5 taps is all it takes.

### Why it matters
Travel is emotional, not rational. A dropdown of "preferred destinations" tells us nothing. A tap on "neon night markets" or "misty temple at dawn" tells us everything.

### How it works
1. Users see a grid of 16 beautifully curated aesthetic images
2. They tap anything that pulls them — no right or wrong answers
3. A **Vibe Vector progress bar** fills non-linearly (accelerates toward 5 selections)
4. At 5 taps, a "Build my vibe" button activates with a celebration
5. A **5-second "magic moment"** processing animation plays while we build their profile
6. They land on a personalized home feed immediately

**Travel style** (Backpacker / Mid-range / Splurge) is collected in a lightweight bottom sheet — shown in the user's local currency.

### What's different
This is not a preference quiz. It's an aesthetic experience. The onboarding itself IS the product's first emotional resonance moment — the point where SONDER proves it's different from everything else they've tried.

---

## Feature 3 — Taste Graph Engine (Silent Learning)

### What it is
SONDER's core intelligence — a persistent, evolving model of each user's travel personality mapped across **6 personality axes**. It learns silently from everything the user does, without asking them to fill in any more forms.

### The 6 Axes
| Axis | Low End | High End |
|------|---------|----------|
| Energy | Still / contemplative | Chaotic / high-energy |
| Familiarity | Safe / predictable | Unknown / adventurous |
| Social | Solo | Group / social |
| Comfort | Roughing it | Luxury / splurge |
| Climate | Cold / alpine | Hot / tropical |
| Food | Familiar / safe | Wild / street food |

### How it learns
Every action — hover, scroll speed, save, share, trip completion — is a signal. High-intent actions (trip saved) carry 10× the weight of passive signals (hover). Signals decay over time so the graph stays current.

| What you do | What SONDER learns |
|-------------|-------------------|
| Save a beach destination | Climate axis shifts tropical |
| Scroll fast past busy city cards | Energy axis shifts toward still |
| Drop a street food TikTok | Food axis shifts adventurous |
| Complete a budget trip itinerary | Comfort axis anchors to backpacker |

**Historical imports** (Google Maps Timeline, Zomato, Booking.com) give the graph years of signal in one connection — the richest possible cold-start.

### What's different
Every competitor resets recommendations per session. **SONDER's Taste Graph is persistent and cumulative.** The longer you use it, the harder it is to leave — because no other app knows you like this.

---

## Feature 4 — Taste Graph Visualization & Travel Identity

### What it is
The user-facing "wow" moment. A **constellation map** of your 6 personality axes, a named **travel archetype** (e.g., "The Quiet Wanderer"), and a shareable identity card — all earned, never generic.

### Three States of Your Constellation
| State | When | What you see |
|-------|------|-------------|
| **Forming** | < 20 signals | Dim, dashed constellation with a progress indicator |
| **Active** | 20+ signals | Bright nodes, sized by confidence, solid colored lines |
| **Identity Revealed** | 3+ sessions OR first data import | Full constellation + your archetype name + share button |

### The 12 Archetypes (Sample)
- 🌿 **The Quiet Wanderer** — Seeks solitude in unexpected places
- 🌅 **The Golden Hour Chaser** — Lives for light, warmth, and slow moments
- 🏮 **The Chaos Tourist** — Thrives in sensory overload — markets, clubs, festivals
- 🍜 **The Street Food Pilgrim** — Travels specifically to eat — the weirder, the better
- 🎶 **The Festival Moth** — Lives for live music, cultural festivals, crowds
- 🏛️ **The Heritage Walker** — Museums, ruins, history — in silence

### The Identity Reveal
A full-screen cinematic moment: the constellation builds itself node by node, then your archetype name appears in large serif type with a description that feels like it was written *about you specifically*. Plays once. Shareable.

### Shareable Identity Card
A 1080×1920 card (Instagram Story / WhatsApp-ready) with your constellation, archetype name, top vibes, and two most distinctive axes. Also generates a `sonder.app/identity/[link]` shareable URL.

### What's different
Identity cards create **organic word-of-mouth** ("What's your SONDER archetype?"). The earning mechanic — graph must form before identity is revealed — makes it feel *specific* and *earned*, not a generic personality type you got in 10 seconds.

---

## Feature 5 — Home / Discover Feed

### What it is
SONDER's primary screen — a personalized, constantly evolving discovery surface. Every destination shown is matched to your Taste Graph. The feed adapts in real time as your graph updates.

### Feed Structure
```
🙋 Personalized greeting ("Quiet chaos & golden hour light.")
🏷️ Your vibe tag chips (filterable)
✦  For You — top 8 destinations ranked by vibe match %
🎬 TikTok drop zone — always accessible
🔮 Surprise Me — one unexpected pick from a low-confidence axis
⚠️ Crowd Alert — one overrun destination + a vibe-matched alternative
🔥 Trending Near Your Vibe — destinations rising in social velocity
```

### Destination Cards
Every card shows:
- **Vibe match %** (how closely this destination fits YOUR axes)
- **Estimated cost** in your local currency
- **Best time to visit** (based on crowd + climate data)
- **One badge** — Overrun / Trending / Hidden Gem / Your Match
- **Top 2 vibe tags** that connect it to your identity

### Destination Detail
Tap any card → see *exactly* why SONDER picked it:
> "Golden hour light over Narikala · Street food scene matches your taste · Solo-friendly walkable old town · Budget matches your travel style"

### The "Surprise Me" Card
Intentionally picks from your *least certain* axis — the places you might not have found yourself. Always comes with "See why →" explanation.

### What's different
Competitors show you what's popular. SONDER shows you what's **yours**. The match percentage is a direct calculation from your unique Vibe Vector — not a generic "you might like" label.

---

## Feature 6 — Crowd Intelligence System

### What it is
A 3-layer engine that scores every destination for current and *predicted* crowdedness — and warns users before they fall emotionally in love with a place that will disappoint them.

### The Three Layers

| Layer | Source | What it detects | Update |
|-------|--------|----------------|--------|
| 🗺️ **Baseline** | Google Popular Times | Historical average crowding by month/hour | Weekly |
| 📱 **Trend Signal** | TikTok, Instagram, YouTube mention velocity | Rising destinations before crowds arrive | Every 6h |
| 📅 **Event Predictor** | PredictHQ, Eventbrite, holiday databases | Known future events that will spike crowds | Daily |

### Composite Score Bands
| Score | Label | What SONDER Does |
|-------|-------|-----------------|
| 0–25 | 😊 Peaceful | No special treatment |
| 26–50 | 🙂 Comfortable | No special treatment |
| 51–75 | 😐 Buzzing | Badge on card |
| 76–90 | 😮‍💨 Crowded | Warning + vibe-matched alternative |
| 91–100 | 🚫 Overrun | Prominent warning + redirect |

### "Before It Blows Up"
The most powerful signal: a destination where **social mentions are accelerating** but **crowds haven't arrived yet**. SONDER surfaces these as the window of opportunity — typically 4–12 weeks before they're ruined.

### What's different
Layer 2 (social velocity) is the competitive moat. **No competitor currently predicts crowd spikes from social data.** Everyone else tells you a place is crowded *after* you've booked. SONDER tells you *before you care about it.*

---

## Feature 7 — TikTok / Reel → Full Trip

### What it is
Paste any TikTok, Instagram Reel, or YouTube Short. SONDER's AI pipeline identifies where the video was filmed and generates a full personalized multi-day itinerary — in under 60 seconds.

### Why It Exists
The #1 user pain point in travel: **saved folder fatigue.** Hundreds of saved reels. Zero trips. This feature closes that loop in one interaction.

### The AI Detection Pipeline
```
Video URL
   ↓
1. Metadata fetch (title, hashtags, geo-tags)         < 2 sec
2. Caption & text NLP (NER for place names)           < 5 sec
3. Landmark recognition (10 key frames)               < 10 sec
4. Audio analysis (ocean? city? market? forest?)      < 5 sec
5. Aesthetic / vibe matching (color palette, scene)   < 3 sec
6. Confidence scoring (combine all signals)           < 1 sec
   ↓
Location + Vibe Tags + Confidence level
```

### Three Confidence States

**High (> 80%)** — "✨ Found it!"
> Shows exact location, vibe match %, crowd score, and an alternative if overrun. One-tap to trip.

**Medium (60–80%)** — "🤔 We're fairly sure this is…"
> Shows probable location. "Does this look right? [Yes / No]". If No → manual search.

**Low (< 60%)** — "🔍 We couldn't pinpoint this exactly."
> Shows 3 visually + taste-matched destination options. User picks one. **This is a discovery moment, not a failure.**

### Crowd Integration
Immediately after detection, crowd score is checked. If overrun (≥ 76), SONDER shows a vibe-matched alternative with the same aesthetic at a fraction of the crowd. User chooses which destination to build.

### What's different
Every other AI travel tool starts from a text input. **SONDER starts from a feeling.** The video someone saved is the purest expression of travel intent — and we're the only app that converts it.

---

## Feature 8 — Itinerary Engine & Trip Builder

### What it is
A personalized multi-day trip generator that combines AI (LLM), your Taste Graph, your budget, and live Google Places verification — so the plan actually works when you get there.

### What makes it personal
Every item in your itinerary is selected and described based on *your* specific Vibe Vector:
> A user with a high Food axis (adventurous) visiting Tbilisi gets walnut-stuffed aubergines and hole-in-the-wall wine caves — not the hotel restaurant.
> A Backpacker gets price_level 1–2 options. A Splurge traveler gets price_level 3–4.

### The Verification Promise
Every single item is checked against Google Places in real time:
- ✅ **Verified** — confirmed open, hours checked
- ⚠️ **Unverified** — not in Google Places; "Check hours before visiting"
- Permanently closed venues are **automatically replaced** before you see them

> MIT research shows standalone LLMs hallucinate closures at ~4% rate. SONDER's verification step targets > 90% accuracy on user visits.

### The Editing Experience
| Action | What happens |
|--------|-------------|
| **Swap ↻** | 3 alternatives (same category, time slot, budget, vibe-matched) |
| **Remove ✕** | 5-second undo window; negative signal to Taste Graph |
| **Add +** | Category picker + time slot + 3 AI suggestions |

### The Trip Loop
```
Generate → View → Edit → Save → Share
                              ↓
                    Post-trip feedback (30 days later)
                    "Was this still open?" → flags items for re-verification
```

### What's different
The itinerary isn't a generic "top 10 things to do in [city]." **Every description is written in your voice — explaining why *you specifically* will love each item.** The live verification step is the trust claim no AI travel tool makes credibly today.

---

## What Holds It All Together

### The Compound Effect
Each feature makes every other feature better:

```
More vibes selected → Richer Taste Graph
Richer Taste Graph → Better feed personalization
Better feed → More saves and engagement
More saves → Even richer Taste Graph
Richer Graph → More accurate itineraries
More accurate itineraries → Trust + return visits
Return visits → Graph compounds over months and years
```

The product becomes **impossible to replicate** because the value lives in the user's personal graph — not the content.

### The Moat
| Feature | Moat |
|---------|------|
| Taste Graph | Compound personal data; gets better the longer you use it |
| Crowd Intelligence | Layer 2 (social velocity) predicts crowds before they exist |
| TikTok → Trip | Converts the exact format where travel inspiration lives |
| Itinerary verification | Live Google Places check — accuracy competitors don't promise |

---

## V1 Scope at a Glance

| Capability | V1 |
|------------|-----|
| Auth | Phone OTP (10 languages, RTL support) |
| Onboarding | 16 vibe cards → Vibe Vector |
| Taste Graph | 6 axes, signal decay, 8 cohorts |
| Archetypes | 12 named travel identities |
| Destination database | 500+ destinations with crowd data |
| Crowd layers | Google + Social velocity + Events |
| Video platforms | TikTok, Instagram Reels, YouTube Shorts |
| Itinerary length | 3–7 days |
| Budget options | Backpacker / Mid-range / Splurge |
| Social / booking | None in V1 (discovery + planning only) |

---

*Built for the traveler who knows how they want to feel — but not yet where to go.*
