/* ══════════════════════════════════════════════
   SONDER — Application State Manager
   Single source of truth for all app state
   ══════════════════════════════════════════════ */

const State = (() => {
  // ── Internal state ──
  let _state = {
    // Auth
    isLoggedIn:     false,
    userId:         null,
    displayName:    null,
    user:           null,  // { email?, google?, id? }
    profile:        null,  // { name, mobile, city, state, country }
    profileDone:    false,

    // Onboarding
    selectedVibes:  new Set(),
    travelStyle:    null,   // 'backpacker' | 'midrange' | 'splurge'
    onboardingDone: false,

    // Taste Graph (6 axes, 0.0–1.0)
    tasteAxes: {
      energy:      0.28,  // Still(0) → Chaotic(1)
      familiarity: 0.75,  // Safe(0)  → Unknown(1)
      social:      0.20,  // Solo(0)  → Group(1)
      comfort:     0.55,  // Rough(0) → Luxury(1)
      climate:     0.62,  // Cold(0)  → Tropical(1)
      food:        0.83,  // Familiar(0) → Adventurous(1)
    },
    archetype:       'The Quiet Wanderer',
    graphState:      'active', // 'forming' | 'active' | 'revealed'
    totalSignals:    42,

    // Saved
    savedDestinations: new Set(),
    savedTrips:        [],

    // Active filters (home feed)
    activeFilters: new Set(),

    // Current trip (TikTok→Trip result)
    currentTrip: null,

    // Destination key whose itinerary is currently open
    currentItineraryKey: null,

    // Active itinerary day index
    activeDayIdx: 0,

    // Navigation
    currentScreen: 'screen-landing',
    prevScreen:    null,
  };

  // ── Load persisted state from localStorage ──
  function _loadPersisted() {
    try {
      const raw = localStorage.getItem('sonder_state');
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (saved.savedDestinations) {
        _state.savedDestinations = new Set(saved.savedDestinations);
      }
      if (saved.savedTrips)        _state.savedTrips = saved.savedTrips;
      if (saved.travelStyle)       _state.travelStyle = saved.travelStyle;
      if (saved.onboardingDone)    _state.onboardingDone = saved.onboardingDone;
      if (saved.tasteAxes)         Object.assign(_state.tasteAxes, saved.tasteAxes);
      if (saved.archetype)         _state.archetype = saved.archetype;
      if (saved.profile)           _state.profile = saved.profile;
      if (saved.profileDone)       _state.profileDone = saved.profileDone;
      if (saved.user)              { _state.user = saved.user; _state.isLoggedIn = true; }
    } catch (e) {
      console.warn('State: failed to load persisted state', e);
    }
  }

  // ── Persist state to localStorage (+ push to Supabase if synced) ──
  function _persist() {
    try {
      localStorage.setItem('sonder_state', JSON.stringify({
        savedDestinations: [..._state.savedDestinations],
        savedTrips:        _state.savedTrips,
        travelStyle:       _state.travelStyle,
        onboardingDone:    _state.onboardingDone,
        tasteAxes:         _state.tasteAxes,
        archetype:         _state.archetype,
        profile:           _state.profile,
        profileDone:       _state.profileDone,
        user:              _state.user,
      }));
    } catch (e) {
      console.warn('State: failed to persist state', e);
    }
    // Write-through to the cloud when a synced session exists. Safe no-op
    // when Supabase isn't configured or the user is a guest.
    if (typeof Sync !== 'undefined' && Sync.isSignedIn && Sync.isSignedIn()) {
      Sync.push();
    }
  }

  // ── Non-linear vibe fill map (per PRD 02) ──
  const FILL_MAP = [0, 10, 25, 45, 70, 100];

  // ── The 6 taste axes ──
  const AXES = ['energy', 'familiarity', 'social', 'comfort', 'climate', 'food'];

  // ── Keep the archetype label in sync with the live vector ──
  function _refreshArchetype() {
    if (typeof Taste !== 'undefined') {
      _state.archetype = Taste.archetype(_state.tasteAxes);
    }
  }

  // ── Public API ──
  return {
    init() {
      _loadPersisted();
      return this;
    },

    // ── Getters ──
    get(key)            { return _state[key]; },
    getTasteAxis(axis)  { return _state.tasteAxes[axis] ?? 0.5; },
    getTasteVector()    { return { ..._state.tasteAxes }; },
    getTotalSignals()   { return _state.totalSignals; },
    isSaved(key)        { return _state.savedDestinations.has(key); },
    isFilterActive(f)   { return _state.activeFilters.has(f); },
    getActiveFilters()  { return [..._state.activeFilters]; },
    getSelectedVibesCount() { return _state.selectedVibes.size; },
    hasSelectedVibe(i)  { return _state.selectedVibes.has(i); },
    getUser()           { return _state.user; },
    getProfile()        { return _state.profile; },
    isProfileDone()     { return _state.profileDone; },

    // ── Auth ──
    setUser(userObj) {
      _state.user      = userObj;
      _state.isLoggedIn = true;
      _persist();
    },

    // ── Personal details (Name / Mobile / City / State / Country) ──
    //    Collected once, right after sign-in, then reused for personalization
    //    on every future visit (persisted locally + pushed to Supabase).
    setProfile(profile) {
      _state.profile     = { ..._state.profile, ...profile };
      _state.profileDone = true;
      _persist();
      this._emit('profileChanged', { profile: _state.profile });
    },

    skipProfile() {
      _state.profileDone = true;
      _persist();
    },

    // ── Sign out: wipe local + remote-linked state, return to a clean slate ──
    logout() {
      try { localStorage.removeItem('sonder_state'); } catch (e) { /* ignore */ }
      if (typeof Sync !== 'undefined' && Sync.isSignedIn && Sync.isSignedIn()) {
        Sync.signOut();
      }
      window.location.reload();
    },

    // ── Apply a remote (Supabase) row into local state ──
    //    Called by the Sync layer after login. Only overwrites fields the
    //    server actually has, so a fresh account doesn't wipe local picks.
    applyRemote(remote) {
      if (!remote || typeof remote !== 'object') return;
      if (remote.travelStyle != null)    _state.travelStyle    = remote.travelStyle;
      if (remote.onboardingDone != null) _state.onboardingDone  = remote.onboardingDone;
      if (remote.archetype != null)      _state.archetype       = remote.archetype;
      if (remote.tasteAxes && typeof remote.tasteAxes === 'object') {
        Object.assign(_state.tasteAxes, remote.tasteAxes);
      }
      if (remote.profile && typeof remote.profile === 'object') {
        _state.profile = remote.profile;
        _state.profileDone = true;
      }
      if (Array.isArray(remote.savedDestinations)) {
        _state.savedDestinations = new Set(remote.savedDestinations);
      }
      if (Array.isArray(remote.savedTrips)) _state.savedTrips = remote.savedTrips;
      // Persist to localStorage only — don't echo straight back to the server.
      try {
        localStorage.setItem('sonder_state', JSON.stringify({
          savedDestinations: [..._state.savedDestinations],
          savedTrips:        _state.savedTrips,
          travelStyle:       _state.travelStyle,
          onboardingDone:    _state.onboardingDone,
          tasteAxes:         _state.tasteAxes,
          archetype:         _state.archetype,
          profile:           _state.profile,
          profileDone:       _state.profileDone,
        }));
      } catch (e) { /* ignore */ }
      this._emit('tasteGraphUpdated', { axes: _state.tasteAxes });
      this._emit('remoteApplied', {});
    },

    // ── Taste axis (manual override from slider) ──
    setTasteAxis(axis, val) {
      _state.tasteAxes[axis] = Math.max(0, Math.min(1, val));
      _state.totalSignals++;
      _refreshArchetype();
      _persist();
      this._emit('tasteGraphUpdated', { axes: _state.tasteAxes });
    },

    // ── Build the taste vector from onboarding vibe picks ──
    //    Each selected vibe card carries axis directions (-1/+1).
    //    We average those directions per axis and map [-1,1] → [0,1].
    //    Axes nobody voted on stay at neutral 0.5. This is the real
    //    "your picks became your starting taste" computation.
    computeVectorFromVibes(vibes) {
      const sum = {}, count = {};
      AXES.forEach(a => { sum[a] = 0; count[a] = 0; });
      (vibes || []).forEach(card => {
        (card.axes || []).forEach(([axis, dir]) => {
          if (sum[axis] === undefined) return;
          sum[axis] += dir;
          count[axis] += 1;
        });
      });
      AXES.forEach(a => {
        if (count[a] > 0) {
          const avgDir = sum[a] / count[a];          // -1 … +1
          _state.tasteAxes[a] = 0.5 + avgDir * 0.42; // → ~0.08 … 0.92
          _state.tasteAxes[a] = Math.max(0, Math.min(1, _state.tasteAxes[a]));
        }
      });
      _state.totalSignals += (vibes ? vibes.length : 0);
      _refreshArchetype();
      _persist();
      this._emit('tasteGraphUpdated', { axes: _state.tasteAxes });
    },

    // ── Online learning: move taste toward (or away from) a place ──
    //    Saving pulls the vector a fraction of the way toward the
    //    destination's vector (an exponential moving average — the
    //    same shape a real recommender uses). Unsaving nudges away.
    learnFromDestination(destVec, liked) {
      const strength = liked ? 0.14 : -0.07;
      AXES.forEach(a => {
        const u = _state.tasteAxes[a] ?? 0.5;
        const v = destVec[a] ?? 0.5;
        _state.tasteAxes[a] = Math.max(0, Math.min(1, u + (v - u) * strength));
      });
      _state.totalSignals++;
      _refreshArchetype();
      _persist();
      this._emit('tasteGraphUpdated', { axes: _state.tasteAxes });
    },

    // ── Vibe selection ──
    toggleVibe(index) {
      if (_state.selectedVibes.has(index)) {
        _state.selectedVibes.delete(index);
      } else {
        _state.selectedVibes.add(index);
      }
      const n = _state.selectedVibes.size;
      // Emit for UI updates
      this._emit('vibeChanged', { count: n, fill: this.getVibeFill(n) });
      return n;
    },

    getVibeFill(n) {
      const clamped = Math.min(n, 5);
      return FILL_MAP[clamped];
    },

    getSelectedVibes() { return [..._state.selectedVibes]; },

    // ── Travel style ──
    setTravelStyle(style) {
      _state.travelStyle = style;
      // Update comfort axis based on travel style
      const comfortMap = { backpacker: 0.15, midrange: 0.5, splurge: 0.88 };
      if (comfortMap[style] !== undefined) {
        _state.tasteAxes.comfort = comfortMap[style];
      }
      _persist();
      this._emit('travelStyleChanged', { style });
    },

    // ── Save / unsave ──
    toggleSave(key) {
      const wasSaved = _state.savedDestinations.has(key);
      if (wasSaved) {
        _state.savedDestinations.delete(key);
      } else {
        _state.savedDestinations.add(key);
      }
      _persist();
      this._emit('saveChanged', { key, saved: !wasSaved });
      return !wasSaved;
    },

    // ── Vibe filters ──
    toggleFilter(filter) {
      if (_state.activeFilters.has(filter)) {
        _state.activeFilters.delete(filter);
      } else {
        _state.activeFilters.add(filter);
      }
      this._emit('filtersChanged', { filters: [..._state.activeFilters] });
      return [..._state.activeFilters];
    },

    clearFilters() {
      _state.activeFilters.clear();
      this._emit('filtersChanged', { filters: [] });
    },

    // ── Trip ──
    setCurrentTrip(trip) {
      _state.currentTrip = trip;
      this._emit('tripChanged', { trip });
    },

    saveTrip(trip) {
      _state.savedTrips.push({ ...trip, savedAt: Date.now() });
      _persist();
      this._emit('tripSaved', { trip });
    },

    setActiveDayIdx(idx) {
      _state.activeDayIdx = idx;
    },

    // ── Which destination's itinerary is open ──
    setItineraryKey(key) { _state.currentItineraryKey = key; },
    getItineraryKey()    { return _state.currentItineraryKey; },

    // ── Onboarding ──
    markOnboardingDone() {
      _state.onboardingDone = true;
      _persist();
    },

    // ── Taste graph update (simulate signal) ──
    applySignal(type, payload) {
      // signal types: 'save', 'unsave', 'vibeSelect', 'tripSave', 'styleSelect'
      const weights = {
        tripSave:    1.0,
        save:        0.8,
        unsave:     -0.6,
        vibeSelect:  0.5,
        styleSelect: 0.9,
      };
      const w = weights[type] || 0.3;
      // In real app: complex weighted moving average update
      // For prototype: small nudge on relevant axes
      if (payload && payload.axes) {
        payload.axes.forEach(([axis, direction]) => {
          const current = _state.tasteAxes[axis] ?? 0.5;
          const delta = direction * w * 0.04;
          _state.tasteAxes[axis] = Math.max(0, Math.min(1, current + delta));
        });
      }
      _state.totalSignals++;
      _persist();
      this._emit('tasteGraphUpdated', { axes: _state.tasteAxes });
    },

    // ── Navigation ──
    setScreen(id) {
      _state.prevScreen    = _state.currentScreen;
      _state.currentScreen = id;
    },

    getPrevScreen() { return _state.prevScreen; },

    // ── Simple event emitter ──
    _listeners: {},

    on(event, cb) {
      if (!this._listeners[event]) this._listeners[event] = [];
      this._listeners[event].push(cb);
      return () => this.off(event, cb);
    },

    off(event, cb) {
      if (!this._listeners[event]) return;
      this._listeners[event] = this._listeners[event].filter(fn => fn !== cb);
    },

    _emit(event, data) {
      (this._listeners[event] || []).forEach(fn => fn(data));
    },
  };
})();
