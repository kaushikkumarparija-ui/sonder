/* ══════════════════════════════════════════════
   SONDER — Taste Engine
   The real core: every destination carries a 6-axis
   vector, and "match %" is COMPUTED live from the
   distance between the user's taste and the place.

   This is what makes the loop genuine: change your
   taste (onboarding picks, slider drags, saves) and
   every match score + the feed order recomputes.
   ══════════════════════════════════════════════ */

const Taste = (() => {

  // ── The 6 axes (must match State.tasteAxes / DATA.tasteAxesConfig) ──
  const AXES = ['energy', 'familiarity', 'social', 'comfort', 'climate', 'food'];

  /* ── Destination taste vectors (0.0–1.0 per axis) ──────────────
     Hand-authored from each place's character:
       energy:      Still(0)    → Chaotic(1)
       familiarity: Safe(0)     → Unknown(1)
       social:      Solo(0)     → Group(1)
       comfort:     Roughing(0) → Luxury(1)
       climate:     Cold(0)     → Tropical(1)
       food:        Familiar(0) → Adventurous(1)
     These replace the old hardcoded "match" strings — the match
     is now derived, not declared. */
  const VECTORS = {
    // ─ India ─
    spiti:        { energy:0.18, familiarity:0.85, social:0.20, comfort:0.20, climate:0.15, food:0.50 },
    hampi:        { energy:0.35, familiarity:0.65, social:0.35, comfort:0.40, climate:0.70, food:0.55 },
    varanasi:     { energy:0.85, familiarity:0.55, social:0.70, comfort:0.35, climate:0.65, food:0.80 },
    jaisalmer:    { energy:0.45, familiarity:0.55, social:0.45, comfort:0.50, climate:0.80, food:0.60 },
    pondicherry:  { energy:0.30, familiarity:0.45, social:0.30, comfort:0.60, climate:0.75, food:0.65 },
    ziro:         { energy:0.25, familiarity:0.90, social:0.35, comfort:0.30, climate:0.45, food:0.55 },
    chopta:       { energy:0.25, familiarity:0.70, social:0.20, comfort:0.30, climate:0.20, food:0.40 },
    kutch:        { energy:0.40, familiarity:0.60, social:0.55, comfort:0.45, climate:0.70, food:0.55 },
    mawlynnong:   { energy:0.25, familiarity:0.65, social:0.25, comfort:0.40, climate:0.70, food:0.45 },
    majuli:       { energy:0.15, familiarity:0.80, social:0.15, comfort:0.30, climate:0.60, food:0.50 },
    udaipur:      { energy:0.45, familiarity:0.40, social:0.50, comfort:0.72, climate:0.70, food:0.55 },
    coorg:        { energy:0.30, familiarity:0.55, social:0.30, comfort:0.55, climate:0.45, food:0.55 },
    rishikesh:    { energy:0.58, familiarity:0.45, social:0.52, comfort:0.40, climate:0.50, food:0.45 },
    gokarna:      { energy:0.35, familiarity:0.55, social:0.42, comfort:0.40, climate:0.82, food:0.55 },
    munnar:       { energy:0.28, familiarity:0.50, social:0.35, comfort:0.55, climate:0.40, food:0.55 },
    // ─ Foreign — explored ─
    kyoto:        { energy:0.30, familiarity:0.55, social:0.35, comfort:0.65, climate:0.45, food:0.80 },
    marrakech:    { energy:0.85, familiarity:0.60, social:0.70, comfort:0.55, climate:0.80, food:0.85 },
    tbilisi:      { energy:0.60, familiarity:0.80, social:0.55, comfort:0.55, climate:0.45, food:0.80 },
    milos:        { energy:0.25, familiarity:0.65, social:0.30, comfort:0.70, climate:0.80, food:0.60 },
    oaxaca:       { energy:0.60, familiarity:0.65, social:0.60, comfort:0.55, climate:0.70, food:0.90 },
    setubal:      { energy:0.30, familiarity:0.75, social:0.25, comfort:0.60, climate:0.70, food:0.70 },
    chiang_mai:   { energy:0.50, familiarity:0.50, social:0.50, comfort:0.55, climate:0.85, food:0.85 },
    // ─ Foreign — unexplored ─
    kotor:        { energy:0.35, familiarity:0.80, social:0.40, comfort:0.60, climate:0.65, food:0.60 },
    musandam:     { energy:0.20, familiarity:0.90, social:0.25, comfort:0.55, climate:0.85, food:0.50 },
    kyrgyzstan:   { energy:0.35, familiarity:0.92, social:0.35, comfort:0.15, climate:0.25, food:0.50 },
    albania:      { energy:0.45, familiarity:0.82, social:0.45, comfort:0.55, climate:0.80, food:0.65 },
    azores:       { energy:0.30, familiarity:0.80, social:0.30, comfort:0.60, climate:0.50, food:0.60 },
    luang_prabang:{ energy:0.25, familiarity:0.78, social:0.30, comfort:0.55, climate:0.80, food:0.75 },
    faroe:        { energy:0.20, familiarity:0.80, social:0.15, comfort:0.55, climate:0.10, food:0.50 },
    bali:         { energy:0.55, familiarity:0.28, social:0.60, comfort:0.65, climate:0.85, food:0.70 },
  };

  /* ── Affinity / match score ────────────────────────────────────
     A weighted distance model. Axes where the user has a STRONG
     opinion (far from neutral 0.5) count more — a decided traveller
     is matched on what they care about, not on their fence-sitting.

     match = 100 − (weighted mean axis distance) · spread
     Clamped to a believable 60–99 band. */
  function match(userVec, destVec) {
    let wSum = 0, dSum = 0;
    for (const a of AXES) {
      const u = userVec[a] ?? 0.5;
      const v = destVec[a] ?? 0.5;
      const w = 0.45 + Math.abs(u - 0.5);   // conviction weight: 0.45–0.95
      wSum += w;
      dSum += w * Math.abs(u - v);
    }
    const meanDist = dSum / wSum;            // 0 (identical) → ~1 (opposite)
    const pct = Math.round(100 - meanDist * 78);
    return Math.max(60, Math.min(99, pct));
  }

  // ── Public API ──
  return {
    AXES,

    // raw vector for a destination key (or neutral fallback)
    vectorFor(key) {
      return VECTORS[key] || { energy:0.5, familiarity:0.5, social:0.5, comfort:0.5, climate:0.5, food:0.5 };
    },

    hasVector(key) { return !!VECTORS[key]; },

    // bulk-register vectors for imported destinations (see js/data-worldwide.js)
    addVectors(map) { Object.assign(VECTORS, map); },

    // live match % between the user and a destination key
    matchPct(key) {
      return match(State.getTasteVector(), this.vectorFor(key));
    },

    // all destination keys, ranked by live match (desc)
    rankAll() {
      return Object.keys(VECTORS).sort((a, b) => this.matchPct(b) - this.matchPct(a));
    },

    // rank a given subset of keys by live match (desc)
    rank(keys) {
      return [...keys].sort((a, b) => this.matchPct(b) - this.matchPct(a));
    },

    // top N across everything — the real "For You"
    topFor(n) {
      return this.rankAll().slice(0, n);
    },

    // a single best pick the user hasn't saved yet (for "Surprise me")
    bestUnsaved() {
      return this.rankAll().find(k => !State.isSaved(k)) || this.rankAll()[0];
    },

    /* ── Dynamic archetype from the live vector ──
       Gives the taste screen a label that actually reflects the
       user's current vector instead of a frozen string. */
    archetype(vec) {
      const v = vec || State.getTasteVector();
      if (v.familiarity > 0.74 && v.social < 0.4)            return 'The Frontier Wanderer';
      if (v.energy < 0.34 && v.social < 0.34)                return 'The Quiet Wanderer';
      if (v.food > 0.72 && v.energy > 0.55)                  return 'The Sensory Maximalist';
      if (v.climate < 0.34)                                  return 'The Cold-Weather Romantic';
      if (v.comfort > 0.7)                                   return 'The Refined Drifter';
      if (v.energy > 0.6 && v.social > 0.55)                 return 'The Restless Explorer';
      return 'The Balanced Explorer';
    },
  };
})();
