/* ══════════════════════════════════════════════
   SONDER — Router
   Screen navigation with transitions + history
   ══════════════════════════════════════════════ */

const Router = (() => {
  const SCREENS = [
    'screen-landing',
    'screen-auth',
    'screen-profile',
    'screen-onboarding',
    'screen-processing',
    'screen-trip-proc',
    'screen-home',
    'screen-taste',
    'screen-trip',
    'screen-catalog',
    'screen-saved',
    'screen-trips',
    'screen-globe',
    'screen-reel',
  ];

  // Transient screens you should never land back on when pressing "Back"
  // (they auto-advance) — the history walk skips straight past them.
  const TRANSIENT = ['screen-processing', 'screen-trip-proc'];

  let _current   = 'screen-landing';
  let _isNavigating = false;
  let _history = [];

  // ── Show a screen ──
  function _showScreen(id) {
    SCREENS.forEach(sid => {
      const el = document.getElementById(sid);
      if (el) el.classList.remove('active');
    });

    const target = document.getElementById(id);
    if (target) {
      target.classList.add('active');
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }

  // ── Switch to a screen without pushing history (used by back) ──
  function _switch(id) {
    State.setScreen(id);
    _current = id;
    _showScreen(id);
    window.scrollTo({ top: 0, behavior: 'instant' });
    ScreenControllers.onEnter(id);
  }

  return {
    init() {
      _showScreen(_current);
      State.setScreen(_current);
      return this;
    },

    // ── Navigate forward to a screen ──
    goTo(id, opts = {}) {
      if (_isNavigating) return;
      if (!SCREENS.includes(id)) {
        console.warn(`Router: unknown screen "${id}"`);
        return;
      }

      _isNavigating = true;

      // Record where we came from (but never remember transient screens —
      // returning to a processing animation would just bounce the user).
      if (_current && _current !== id && !TRANSIENT.includes(_current)) {
        _history.push(_current);
        if (_history.length > 20) _history.shift();
      }

      _switch(id);
      setTimeout(() => { _isNavigating = false; }, 450);
    },

    // ── Go back to the last real screen ──
    back() {
      if (_isNavigating) return;
      _isNavigating = true;

      // Pop until we find a screen that isn't transient and isn't the current.
      let target = null;
      while (_history.length) {
        const p = _history.pop();
        if (!TRANSIENT.includes(p) && p !== _current) { target = p; break; }
      }
      _switch(target || 'screen-home');
      setTimeout(() => { _isNavigating = false; }, 450);
    },

    current() { return _current; },
  };
})();
