/* ══════════════════════════════════════════════
   SONDER — Sync layer (Supabase ⇄ State)
   ──────────────────────────────────────────────
   Offline-first: if no Supabase config is present, every method
   is a safe no-op and the app behaves exactly as before
   (localStorage only). When config + a logged-in session exist:
     • on login  → pull the user's row, merge into State
     • on change → push State back to the row (debounced)
   ══════════════════════════════════════════════ */

const Sync = (() => {
  let _client    = null;   // Supabase client (null until configured)
  let _userId    = null;   // current auth user id
  let _pushTimer = null;   // debounce handle
  let _ready     = false;

  const cfg = (window.SONDER_SUPABASE || {});
  const CONFIGURED = !!(cfg.SUPABASE_URL && cfg.SUPABASE_ANON_KEY);

  // ── Build the row payload from current State ──
  function _snapshot() {
    return {
      travel_style:       State.get('travelStyle'),
      onboarding_done:    !!State.get('onboardingDone'),
      archetype:          State.get('archetype'),
      taste_axes:         State.getTasteVector(),
      saved_destinations: [...State.get('savedDestinations')],
      saved_trips:        State.get('savedTrips'),
      profile:            State.getProfile(),
      updated_at:         new Date().toISOString(),
    };
  }

  // ── Merge a remote row into local State ──
  function _hydrate(row) {
    if (!row) return;
    State.applyRemote({
      travelStyle:       row.travel_style,
      onboardingDone:    row.onboarding_done,
      archetype:         row.archetype,
      tasteAxes:         row.taste_axes,
      savedDestinations: row.saved_destinations,
      savedTrips:        row.saved_trips,
      profile:           row.profile,
    });
  }

  return {
    isConfigured() { return CONFIGURED; },
    isSignedIn()   { return !!_userId; },

    // ── Boot: create client, restore existing session, pull data ──
    async init() {
      if (!CONFIGURED) return;                          // stay offline
      if (typeof window.supabase === 'undefined') {
        console.warn('Sync: supabase-js not loaded; staying offline.');
        return;
      }
      _client = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY);

      // React to login / logout (covers OAuth redirect AND email-link return)
      _client.auth.onAuthStateChange(async (evt, session) => {
        const wasSignedIn = !!_userId;
        _userId = session?.user?.id || null;
        if (_userId) await this._pull();
        if (_userId && !wasSignedIn) this._onSignedIn(session.user);
      });

      const { data } = await _client.auth.getSession();
      _userId = data?.session?.user?.id || null;
      if (_userId) await this._pull();
      _ready = true;
    },

    // ── First real sign-in this page-load (OAuth redirect or email link
    //    landing back on the app): mark logged in and enter the app. ──
    _onSignedIn(user) {
      State.setUser({ email: user.email || null, id: user.id });
      const onAuthOrLanding = ['screen-auth', 'screen-landing'].includes(State.get('currentScreen'));
      if (onAuthOrLanding) {
        Toast.show('✦ Welcome to SONDER!');
        Router.goTo(
          !State.isProfileDone() ? 'screen-profile' :
          State.get('onboardingDone') ? 'screen-home' : 'screen-onboarding'
        );
      }
    },

    // ── Pull remote row → State ──
    async _pull() {
      if (!_client || !_userId) return;
      const { data, error } = await _client
        .from('profiles').select('*').eq('id', _userId).maybeSingle();
      if (error) { console.warn('Sync pull failed', error); return; }
      _hydrate(data);
    },

    // ── Push State → remote row (debounced; called from State._persist) ──
    push() {
      if (!_client || !_userId) return;
      clearTimeout(_pushTimer);
      _pushTimer = setTimeout(async () => {
        const payload = { id: _userId, ..._snapshot() };
        const { error } = await _client.from('profiles').upsert(payload);
        if (error) console.warn('Sync push failed', error);
      }, 600);
    },

    // ── Auth: anonymous session (no email verification needed) ──
    // The email the user types is stored as a plain profile field via
    // State.setUser; this just opens a real Supabase session so saved data
    // can sync to the cloud under that session's user id.
    async signInAnonymously() {
      if (!_client) throw new Error('Supabase not configured');
      if (_userId) return; // already signed in this session
      const { error } = await _client.auth.signInAnonymously();
      if (error) throw error;
    },

    // ── Auth: Google OAuth (free) ──
    async signInWithGoogle() {
      if (!_client) throw new Error('Supabase not configured');
      const { error } = await _client.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: window.location.origin + window.location.pathname },
      });
      if (error) throw error;
    },

    async signOut() {
      if (!_client) return;
      await _client.auth.signOut();
      _userId = null;
    },

    getUserId() { return _userId; },
  };
})();
