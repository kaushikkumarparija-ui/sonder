/* ══════════════════════════════════════════════
   SONDER — Screen Controllers v2
   Auth · OTP · Google · Interactive Sliders · Images
   ══════════════════════════════════════════════ */

const ScreenControllers = {

  onEnter(screenId) {
    const map = {
      'screen-landing':      this.landing,
      'screen-auth':         this.auth,
      'screen-profile':      this.profile,
      'screen-onboarding':   this.onboarding,
      'screen-processing':   this.processing,
      'screen-trip-proc':    this.tripProc,
      'screen-home':         this.home,
      'screen-taste':        this.taste,
      'screen-trip':         this.trip,
      'screen-catalog':      this.catalog,
      'screen-saved':        this.saved,
      'screen-trips':        this.trips,
      'screen-globe':        this.globe,
      'screen-reel':         this.reel,
    };
    const ctrl = map[screenId];
    if (ctrl && ctrl.onEnter) ctrl.onEnter.call(ctrl);
  },

  // ════════════════════════
  // LANDING — renders 10 traveller stories below the hero
  // ════════════════════════
  landing: {
    _rendered: false,
    // Each story borrows a real destination photo (by key) so the imagery is
    // genuine and stays in sync with the catalogue.
    _STORIES: [
      { key:'spiti',         name:'Aanya, 27',   from:'Designer · Bengaluru', quote:'I wanted silence, not a checklist. Spiti was the first trip that actually felt like mine.', help:'My taste graph read “quiet + off-grid” and surfaced Spiti over the usual Manali — I’d never have found it.' },
      { key:'oaxaca',        name:'Marco, 34',   from:'Chef · Lisbon',        quote:'Every meal was a discovery. I came for ruins and left obsessed with mole.', help:'SONDER flagged my food axis was maxed and pushed Oaxaca to the top of my feed.' },
      { key:'kyrgyzstan',    name:'Priya, 31',   from:'Founder · Mumbai',     quote:'Sleeping in a yurt with no signal reset something in me.', help:'It matched my “frontier” streak and warned me the passes only open Jun–Sep — perfect timing.' },
      { key:'kyoto',         name:'Daniel, 29',  from:'Writer · Berlin',      quote:'Temples at dawn, before the crowds. Exactly the trip I didn’t know how to plan.', help:'The crowd-alert nudged me to go in the shoulder season — half the tourists, same magic.' },
      { key:'varanasi',      name:'Sara, 38',    from:'Photographer · Delhi', quote:'Overwhelming in the best way. The Ganga aarti is burned into me.', help:'The 3-day plan was built from real ghats and timings, not a generic top-10 list.' },
      { key:'azores',        name:'Tom, 42',     from:'Engineer · Dublin',    quote:'Crater lakes, whales, stew cooked in the earth. A green dream mid-Atlantic.', help:'I filtered the globe for “mild + unexplored” and the Azores lit up green instantly.' },
      { key:'jaisalmer',     name:'Neha, 25',    from:'Student · Jaipur',     quote:'The fort glows gold at sunset and people still live inside it.', help:'My golden-hour filter pulled Jaisalmer straight to the front of India picks.' },
      { key:'luang_prabang', name:'Liam, 33',    from:'Teacher · Sydney',     quote:'Dawn alms and Mekong sunsets. The slowest, kindest week of my year.', help:'SONDER paired my low-energy, warm-climate taste perfectly — no second-guessing.' },
      { key:'gokarna',       name:'Ishita, 28',  from:'Doctor · Pune',        quote:'Beach temples and no crowds. The Goa I actually wanted.', help:'The crowd-alert steered me off Goa to Gokarna for the same vibe, a third of the people.' },
      { key:'tbilisi',       name:'Omar, 36',    from:'Analyst · Dubai',      quote:'Sulphur baths, natural wine, warm strangers. Tbilisi adopted me.', help:'It scored 80% against my taste graph and the food notes sealed it.' },
    ],
    onEnter() {
      if (this._rendered) return;
      const host = document.getElementById('landing-stories-list');
      if (!host) return;
      host.innerHTML = this._STORIES.map((s, i) => {
        const d = (typeof DATA !== 'undefined' && DATA.destinations[s.key]) || {};
        const media = d.img
          ? `<img class="story-img" src="${d.img}" alt="${d.name || ''} in ${d.name || ''}" loading="lazy" />`
          : `<div class="story-img" style="background:linear-gradient(135deg,${d.color1||'#2a2a52'},${d.color2||'#1c1c3a'});display:flex;align-items:center;justify-content:center;font-size:3rem;">${d.emoji || '🌍'}</div>`;
        const place = d.name ? `${d.name}, ${d.country}` : 'Somewhere new';
        return `
          <div class="story-card ${i % 2 ? 'rev' : ''}">
            <div class="story-media">${media}</div>
            <div class="story-text">
              <p class="story-quote">“${s.quote}”</p>
              <p class="story-who"><strong>${s.name}</strong> · ${s.from} &nbsp;·&nbsp; ${place}</p>
              <div class="story-help"><b>How SONDER helped:</b> ${s.help}</div>
            </div>
          </div>`;
      }).join('');
      this._rendered = true;
    },
  },

  // ════════════════════════
  // AUTH
  // ════════════════════════
  auth: {
    onEnter() {
      this._bindEmail();
    },

    // Where to land after any successful sign-in: collect the profile once,
    // then resume onboarding (or go straight home if it's already done).
    _nextScreen() {
      if (!State.isProfileDone()) return 'screen-profile';
      return State.get('onboardingDone') ? 'screen-home' : 'screen-onboarding';
    },

    // Email is just a free-text identifier here — no verification link, no
    // OTP. Typing an email and hitting Continue signs you straight in, so
    // anyone can use the app regardless of which inbox Resend is allowed to
    // deliver to.
    _bindEmail() {
      const input = document.getElementById('auth-email');
      const btn   = document.getElementById('auth-email-btn');
      const errEl = document.getElementById('auth-email-error');
      if (!input || !btn) return;

      const proceed = async (email) => {
        errEl.classList.remove('show');
        const original = btn.innerHTML;
        btn.innerHTML = '<span class="spinner spinner-dark"></span> Continuing…';
        btn.disabled = true;

        // If Supabase is configured, sign in anonymously so saved data syncs
        // to the cloud under this device's session; the email itself is
        // stored as a plain profile field, not used for verification.
        if (typeof Sync !== 'undefined' && Sync.isConfigured()) {
          try {
            await Sync.signInAnonymously();
          } catch (e) {
            console.warn('Anonymous sign-in failed, continuing offline.', e);
          }
        }

        State.setUser({ email });
        Toast.show('✦ Welcome to SONDER!');
        Router.goTo(this._nextScreen());
      };

      btn.onclick = () => {
        const email = input.value.trim();
        if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
          errEl.textContent = 'Enter a valid email address.';
          errEl.classList.add('show');
          return;
        }
        proceed(email);
      };
      input.onkeydown = e => { if (e.key === 'Enter') btn.click(); };
    },
  },

  // ════════════════════════
  // PROFILE SETUP — Name / Mobile / City / State / Country, asked once
  // right after sign-in. Backdrop is the live day/night world map.
  // ════════════════════════
  profile: {
    _FIELDS: [
      { key: 'name',    label: 'Name',       type: 'text', placeholder: 'What should we call you?', required: true,  autocomplete: 'name' },
      { key: 'mobile',  label: 'Mobile no.', type: 'tel',  placeholder: '98765 43210',               required: false, autocomplete: 'tel' },
      { key: 'city',    label: 'City',       type: 'text', placeholder: 'e.g. Bengaluru',            required: false, autocomplete: 'address-level2' },
      { key: 'state',   label: 'State',      type: 'text', placeholder: 'e.g. Karnataka',            required: false, autocomplete: 'address-level1' },
      { key: 'country', label: 'Country',    type: 'text', placeholder: 'e.g. India',                required: false, autocomplete: 'country-name' },
    ],
    _active: 0,
    _draft: {},

    onEnter() {
      this._active = 0;
      this._draft = { ...(State.getProfile() || {}) };
      this._renderTabs();
      this._renderField();
      this._bindButtons();
      if (typeof WorldMap !== 'undefined') WorldMap.mount('profile-worldmap', 'profile-map-clock');
    },

    _renderTabs() {
      const host = document.getElementById('profile-tabs');
      if (!host) return;
      host.innerHTML = this._FIELDS.map((f, i) => `
        <button type="button" class="profile-tab ${i === this._active ? 'active' : ''} ${this._draft[f.key] ? 'filled' : ''}"
          role="tab" aria-selected="${i === this._active}" data-idx="${i}">${f.label}</button>
      `).join('');
      host.querySelectorAll('.profile-tab').forEach(btn => {
        btn.onclick = () => { this._active = +btn.dataset.idx; this._renderTabs(); this._renderField(); };
      });
    },

    _renderField() {
      const host = document.getElementById('profile-field-host');
      if (!host) return;
      const f = this._FIELDS[this._active];
      host.innerHTML = `
        <label class="profile-field-label" for="profile-input">${f.label}${f.required ? ' *' : ' (optional)'}</label>
        <input class="input-field" id="profile-input" type="${f.type}" placeholder="${f.placeholder}"
          autocomplete="${f.autocomplete}" value="${this._draft[f.key] || ''}" />
      `;
      const input = document.getElementById('profile-input');
      input.oninput = () => {
        this._draft[f.key] = input.value;
        const tab = document.querySelector(`.profile-tab[data-idx="${this._active}"]`);
        if (tab) tab.classList.toggle('filled', !!input.value);
      };
      input.onkeydown = e => {
        if (e.key === 'Enter') {
          if (this._active < this._FIELDS.length - 1) {
            this._active++; this._renderTabs(); this._renderField();
          } else {
            document.getElementById('profile-save-btn')?.click();
          }
        }
      };
      input.focus();
    },

    _bindButtons() {
      const saveBtn = document.getElementById('profile-save-btn');
      const skipBtn = document.getElementById('profile-skip-btn');
      if (saveBtn) saveBtn.onclick = () => {
        if (!this._draft.name || !this._draft.name.trim()) {
          this._active = 0; this._renderTabs(); this._renderField();
          Toast.show('✦ Tell us your name first — it only takes a sec.');
          return;
        }
        State.setProfile({ ...this._draft });
        Toast.show(`✦ Welcome, ${this._draft.name.split(' ')[0]}!`);
        if (typeof WorldMap !== 'undefined') WorldMap.stop();
        Router.goTo(State.get('onboardingDone') ? 'screen-home' : 'screen-onboarding');
      };
      if (skipBtn) skipBtn.onclick = () => {
        State.skipProfile();
        if (typeof WorldMap !== 'undefined') WorldMap.stop();
        Router.goTo(State.get('onboardingDone') ? 'screen-home' : 'screen-onboarding');
      };
    },
  },

  // ════════════════════════
  // ONBOARDING
  // ════════════════════════
  onboarding: {
    onEnter() {
      this._renderGrid();
      this._renderProgressBar();
      this._updateFooter();
    },

    _renderGrid() {
      const grid = document.getElementById('vibe-grid');
      if (!grid || grid.children.length > 0) return;

      DATA.vibes.forEach((v, i) => {
        const card = document.createElement('div');
        card.className = 'vibe-card';
        if (State.hasSelectedVibe(i)) card.classList.add('selected');

        card.innerHTML = `
          <div class="vibe-card-bg" style="background:radial-gradient(circle at 30% 30%,${v.color}35,rgba(14,14,32,0.9));position:absolute;inset:0;"></div>
          <div class="vibe-card-overlay"></div>
          <div class="vibe-card-emoji">${v.emoji}</div>
          <div class="vibe-card-label">${v.label}</div>
          <div class="vibe-card-check">
            <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
              <path d="M1 5l3.5 3.5L11 1" stroke="white" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>`;

        card.addEventListener('click', () => {
          const n = State.toggleVibe(i);
          card.classList.toggle('selected', State.hasSelectedVibe(i));
          this._updateFooter(n);
          if (State.hasSelectedVibe(i)) State.applySignal('vibeSelect', { axes: v.axes });
        });

        grid.appendChild(card);
      });
    },

    _renderProgressBar() {
      const bar = document.getElementById('progress-dots');
      if (!bar || bar.children.length > 0) return;
      for (let i = 0; i < 3; i++) {
        const d = document.createElement('div');
        d.className = 'progress-dot' + (i === 0 ? ' active' : '');
        bar.appendChild(d);
      }
    },

    _updateFooter(count) {
      const n      = count !== undefined ? count : State.getSelectedVibesCount();
      const countEl = document.getElementById('sel-count');
      const nudgeEl = document.getElementById('sel-nudge');
      const fillEl  = document.getElementById('vibe-fill');
      const btnEl   = document.getElementById('ob-next-btn');

      if (countEl) countEl.textContent = n;
      const fill = State.getVibeFill(n);
      if (fillEl) { fillEl.style.width = fill + '%'; fillEl.classList.toggle('glowing', n >= 5); }
      if (btnEl) { btnEl.disabled = n < 5; btnEl.style.opacity = n >= 5 ? '1' : '0.4'; }
      if (nudgeEl) {
        if (n >= 1 && n < 5) { nudgeEl.textContent = `· ${5 - n} more to unlock`; nudgeEl.classList.add('show'); }
        else nudgeEl.classList.remove('show');
      }
    },
  },

  // ════════════════════════
  // PROCESSING
  // ════════════════════════
  processing: {
    _started: false,
    onEnter() { this._started = false; this._run(); },
    _run() {
      if (this._started) return;
      this._started = true;

      // ── Build the real taste vector from the vibe cards just picked ──
      //    This is the moment onboarding stops being decorative: the
      //    selections become a genuine 6-axis vector that drives the feed.
      const vibeCards = State.getSelectedVibes().map(i => DATA.vibes[i]).filter(Boolean);
      if (vibeCards.length) State.computeVectorFromVibes(vibeCards);

      const ids = ['step-1','step-2','step-3','step-4'];
      ids.forEach(id => { const el = document.getElementById(id); if (el) el.classList.remove('active','done'); });
      ids.forEach((id,i) => {
        setTimeout(() => {
          if (i > 0) { const prev = document.getElementById(ids[i-1]); if (prev) { prev.classList.remove('active'); prev.classList.add('done'); } }
          const el = document.getElementById(id); if (el) el.classList.add('active');
        }, i * 1200);
      });
      setTimeout(() => {
        const last = document.getElementById(ids[ids.length-1]);
        if (last) { last.classList.remove('active'); last.classList.add('done'); }
        State.markOnboardingDone();
        setTimeout(() => Router.goTo('screen-home'), 500);
      }, ids.length * 1200 + 300);
    },
  },

  // ════════════════════════
  // ITINERARY PROCESSING (was TikTok)
  // ════════════════════════
  tripProc: {
    _started: false,
    onEnter() {
      this._started = false;
      // Name the destination we're building for.
      const key = State.getItineraryKey();
      const d = key && DATA.destinations[key];
      const nameEl = document.getElementById('trip-proc-name');
      if (nameEl) nameEl.textContent = d ? `${d.name} plan…` : 'itinerary…';
      this._run();
    },
    _run() {
      if (this._started) return;
      this._started = true;
      const ids = ['tt-step-1','tt-step-2','tt-step-3','tt-step-4','tt-step-5'];
      ids.forEach(id => { const el = document.getElementById(id); if (el) el.classList.remove('active','done'); });
      ids.forEach((id,i) => {
        setTimeout(() => {
          if (i > 0) { const prev = document.getElementById(ids[i-1]); if (prev) { prev.classList.remove('active'); prev.classList.add('done'); } }
          const el = document.getElementById(id); if (el) el.classList.add('active');
        }, i * 1000);
      });
      setTimeout(() => {
        const last = document.getElementById(ids[ids.length-1]);
        if (last) { last.classList.remove('active'); last.classList.add('done'); }
        setTimeout(() => Router.goTo('screen-trip'), 500);
      }, ids.length * 1000 + 300);
    },
  },

  // ════════════════════════
  // HOME FEED
  // ════════════════════════
  home: {
    _mounted: false,

    _subscribed: false,

    onEnter() {
      this._renderAllRails();
      this._renderSurprise();
      if (!this._mounted) {
        this._renderCrowdAlert();
        this._mounted = true;
      }

      // Live updates: re-rank when the taste vector moves (a save, a slider
      // drag) AND re-filter when the vibe chips change.
      if (!this._subscribed) {
        const refresh = () => {
          if (State.get('currentScreen') !== 'screen-home') return;
          this._renderAllRails();
          this._renderSurprise();
        };
        State.on('tasteGraphUpdated', refresh);
        State.on('filtersChanged', refresh);
        this._subscribed = true;
      }

      this._updateGreeting();
    },

    // Render every personalised rail, applying the active vibe filters.
    _renderAllRails() {
      this._renderForYou();
      this._renderTrending();
      this._renderIndia();
      this._renderUnexplored();
    },

    // Keep only destinations matching at least one active filter.
    // No filters → everything passes through unchanged.
    _applyFilters(keys) {
      const active = State.getActiveFilters();
      if (!active.length) return keys;
      return keys.filter(k => {
        const d = DATA.destinations[k];
        return d && d.filters && d.filters.some(f => active.includes(f));
      });
    },

    _fillRail(id, keys) {
      const c = document.getElementById(id);
      if (!c) return;
      c.innerHTML = '';
      if (!keys.length) {
        c.innerHTML = `<div style="padding:var(--sp-4) var(--sp-2);color:var(--text-muted);font-size:var(--text-sm);">No spots match these vibes — try fewer filters.</div>`;
        return;
      }
      keys.forEach(key => {
        const d = DATA.destinations[key];
        if (d) c.appendChild(this._makeDestCard(d, key));
      });
    },

    // Update the live "% match" chip on every card currently in the DOM.
    _refreshMatchLabels() {
      document.querySelectorAll('[data-match-key]').forEach(el => {
        const k = el.getAttribute('data-match-key');
        if (typeof Taste !== 'undefined' && Taste.hasVector(k)) {
          el.textContent = Taste.matchPct(k) + '% match';
        }
      });
    },

    _ARCH_TAG: {
      'The Quiet Wanderer':        'Still mornings &amp; soft solitude.',
      'The Frontier Wanderer':     'Off the map, on your terms.',
      'The Sensory Maximalist':    'Colour, flavour, full volume.',
      'The Cold-Weather Romantic': 'Cold light &amp; dramatic skies.',
      'The Refined Drifter':       'Slow luxury, quietly found.',
      'The Restless Explorer':     'Always moving, never a tourist.',
      'The Balanced Explorer':     'A little of everything, your way.',
    },

    _updateGreeting() {
      const el = document.getElementById('greeting-main');
      if (!el) return;
      const hour = new Date().getHours();
      // Past 9pm we drop the "Good night" (which reads like a goodbye) for a
      // warmer "Late evening" that still invites you to keep exploring.
      const phrase = hour < 12 ? 'Good morning'
                   : hour < 17 ? 'Good afternoon'
                   : hour < 21 ? 'Good evening'
                   : 'Late evening';
      const user = State.getUser();
      const profile = State.getProfile();
      const name = profile?.name?.split(' ')[0] || (user?.email ? user.email.split('@')[0] : null);
      const greeting = name ? `${phrase}, ${name}.` : `${phrase}.`;
      // The tagline now reflects the user's live archetype — the home feed
      // and the taste graph speak the same language.
      const arch = State.get('archetype') || 'The Balanced Explorer';
      const tag = this._ARCH_TAG[arch] || this._ARCH_TAG['The Balanced Explorer'];
      el.innerHTML = `${greeting}<br><span class="g-brand">${tag}</span>`;
    },

    // "For You" is the genuine top of the whole catalogue, ranked by live
    // match against the user's taste vector — then narrowed by active filters.
    _renderForYou() {
      this._fillRail('scroll-for-you', this._applyFilters(Taste.rankAll()).slice(0, 8));
    },

    _renderTrending() {
      // Curated trending set, ordered by how well each fits you, then filtered.
      this._fillRail('scroll-trending', this._applyFilters(Taste.rank(DATA.feedTrending)));
    },

    _renderIndia() {
      this._fillRail('scroll-india', this._applyFilters(Taste.rank(DATA.feedIndia)));
    },

    _renderUnexplored() {
      this._fillRail('scroll-unexplored', this._applyFilters(Taste.rank(DATA.feedUnexplored)));
    },

    _renderSurprise() {
      // The single highest-match place you haven't saved yet.
      const key = Taste.bestUnsaved();
      const d = DATA.destinations[key];
      if (!d) return;
      const card = document.getElementById('surprise-card');
      if (!card) return;

      // Background
      if (d.img) {
        card.style.backgroundImage = `url(${d.img})`;
        card.style.backgroundSize = 'cover';
        card.style.backgroundPosition = 'center';
      } else {
        card.style.background = `linear-gradient(135deg, ${d.color1}, ${d.color2})`;
      }
      card.onclick = () => DestinationSheet.open(d, key);

      const infoEl = document.getElementById('surprise-info');
      if (infoEl) {
        infoEl.innerHTML = `
          <div style="position:absolute;inset:0;background:var(--grad-card-overlay);border-radius:var(--r-xl);"></div>
          <div style="position:relative;z-index:1;padding:var(--sp-5);">
            <div style="font-size:0.65rem;color:var(--teal);letter-spacing:0.1em;text-transform:uppercase;margin-bottom:var(--sp-2);">
              SONDER thinks you'd love this · ${Taste.matchPct(key)}% match
            </div>
            <div style="font-size:1.5rem;font-weight:700;margin-bottom:var(--sp-1);">${d.name}, ${d.country}</div>
            <div style="font-size:var(--text-sm);color:rgba(244,244,255,0.75);margin-bottom:var(--sp-3);">${d.tagline}</div>
            <div style="font-size:var(--text-xs);color:var(--violet);cursor:pointer;">See why →</div>
          </div>`;
      }
    },

    _renderCrowdAlert() {
      const overrun = DATA.destinations.milos;
      const c = document.getElementById('crowd-alt-inner');
      if (!c || !overrun) return;
      c.innerHTML = `
        <div style="display:flex;align-items:center;gap:var(--sp-3);padding:var(--sp-3) var(--sp-4);background:var(--bg-glass);border-radius:var(--r-md);border:1px solid var(--border-subtle);cursor:pointer;"
             onclick="DestinationSheet.open(DATA.destinations.milos,'milos')">
          ${overrun.img ? `<img src="${overrun.img}" style="width:44px;height:44px;border-radius:var(--r-sm);object-fit:cover;" alt="${overrun.name}" loading="lazy" />` : `<span style="font-size:1.4rem;">${overrun.emoji}</span>`}
          <div style="flex:1;">
            <div style="font-size:var(--text-sm);font-weight:600;">${overrun.name}, ${overrun.country} instead</div>
            <div style="font-size:var(--text-xs);color:var(--text-muted);">Same volcanic whites · ⅓ crowd · ${Taste.matchPct('milos')}% vibe match</div>
          </div>
          <span style="color:var(--teal);font-size:var(--text-sm);">→</span>
        </div>`;
    },

    _makeDestCard(d, key) {
      const isSaved = State.isSaved(key);
      const card = document.createElement('div');
      card.className = 'dest-card dest-card-std';

      const imgOrEmoji = d.img
        ? `<img class="dest-card-img" src="${d.img}" alt="${d.name}" loading="lazy" />`
        : `<div class="dest-card-emoji-bg" style="background:linear-gradient(135deg,${d.color1},${d.color2});">${d.emoji}</div>`;

      card.innerHTML = `
        ${imgOrEmoji}
        <div class="dest-card-gradient"></div>
        ${d.badge ? `<span class="dest-badge badge-${d.badge}">${d.badgeText}</span>` : ''}
        ${d.region === 'India' ? '<span class="dest-badge badge-india" style="top:38px;">🇮🇳 India</span>' : ''}
        <button class="dest-heart ${isSaved ? 'saved' : ''}" data-key="${key}" aria-label="Save ${d.name}">${isSaved ? '♥' : '♡'}</button>
        <div class="dest-card-info">
          <div class="dest-card-name">${d.name}</div>
          <div class="dest-card-country">${d.country} · ${d.bestTime}</div>
          <div class="dest-card-meta">
            <span class="dest-match" data-match-key="${key}">${Taste.matchPct(key)}% match</span>
            <span>💰 ${d.cost}</span>
            <span>📅 ${d.duration}</span>
          </div>
          <div class="dest-card-vibes">
            ${d.vibes.slice(0,3).map(v => `<span class="dest-vibe-tag">${v}</span>`).join('')}
          </div>
        </div>`;

      const heart = card.querySelector('.dest-heart');
      heart.addEventListener('click', e => {
        e.stopPropagation();
        const saved = State.toggleSave(key);
        heart.classList.toggle('saved', saved);
        heart.textContent = saved ? '♥' : '♡';
        Toast.show(saved ? '♥ Saved — sharpening your taste' : 'Removed from wishlist');
        // Real learning: pull the taste vector toward (or away from) this place.
        State.learnFromDestination(Taste.vectorFor(key), saved);
      });

      card.addEventListener('click', () => DestinationSheet.open(d, key));
      return card;
    },
  },

  // ════════════════════════
  // TASTE GRAPH — INTERACTIVE SLIDERS
  // ════════════════════════
  taste: {
    _mounted: false,
    _debounceTimer: null,

    onEnter() {
      // Always re-render axes so sliders reflect latest state
      this._renderAxes();
      if (!this._mounted) {
        this._renderVibeRows();
        this._mounted = true;
      }
      this._renderConstellation();
      this._updateArchetype();
    },

    confirmLogout() {
      if (window.confirm('Log out of SONDER? Your saved places and trips stay on this device.')) {
        State.logout();
      }
    },

    // Reflect the live archetype label derived from the current vector.
    _updateArchetype() {
      const el = document.getElementById('taste-archetype');
      if (!el || typeof State === 'undefined') return;
      const name = State.get('archetype') || 'Quiet Wanderer';
      el.textContent = name.replace(/^The\s+/, '');
    },

    _renderAxes() {
      const container = document.getElementById('axes-grid');
      if (!container) return;
      container.innerHTML = '';

      DATA.tasteAxesConfig.forEach(axis => {
        const val = State.getTasteAxis(axis.key);
        const pct = Math.round(val * 100);

        const div = document.createElement('div');
        div.className = 'axis-card';

        div.innerHTML = `
          <div class="axis-label"><span>${axis.label}</span>
            <span class="axis-value-label" id="val-${axis.key}" style="color:var(--text-primary);">${pct}%</span>
          </div>
          <div class="axis-slider-wrap">
            <input type="range" class="axis-slider" id="slider-${axis.key}"
              min="0" max="100" value="${pct}"
              aria-label="${axis.label} preference: ${pct}%"
              style="background:linear-gradient(90deg, ${axis.grad.includes(')')? axis.grad : 'var(--violet)'} ${pct}%, var(--border-subtle) ${pct}%);" />
          </div>
          <div class="axis-ends"><span>${axis.low}</span><span>${axis.high}</span></div>`;

        // Style the thumb with axis gradient color (pick first color)
        const firstColor = axis.grad.match(/#[0-9a-fA-F]{6}/)?.[0] || 'var(--violet)';

        const slider = div.querySelector('.axis-slider');

        // Set thumb color via CSS var
        slider.style.setProperty('--thumb-color', firstColor);
        slider.style.setProperty('--thumb-glow', firstColor + '66');
        slider.style.cssText += `
          --thumb-color: ${firstColor};
        `;

        // Dynamic gradient + value update on drag
        const updateSlider = () => {
          const v = parseInt(slider.value);
          slider.style.background = `linear-gradient(90deg, ${firstColor} ${v}%, rgba(255,255,255,0.09) ${v}%)`;
          const valEl = div.querySelector(`#val-${axis.key}`);
          if (valEl) valEl.textContent = v + '%';

          // Update state
          State.setTasteAxis(axis.key, v / 100);

          // Debounced constellation re-render
          clearTimeout(this._debounceTimer);
          this._debounceTimer = setTimeout(() => {
            this._renderConstellation();
            this._updateArchetype();
          }, 200);
        };

        slider.addEventListener('input', updateSlider);
        slider.addEventListener('change', () => {
          Toast.show(`✦ ${axis.label} updated`);
        });

        // Style the webkit thumb with JS-injected style
        const style = document.createElement('style');
        style.textContent = `
          #slider-${axis.key}::-webkit-slider-thumb { background: ${firstColor}; box-shadow: 0 0 0 3px ${firstColor}33; }
          #slider-${axis.key}::-moz-range-thumb { background: ${firstColor}; }
        `;
        div.appendChild(style);

        container.appendChild(div);
      });
    },

    _renderVibeRows() {
      const container = document.getElementById('vibe-rows');
      if (!container) return;
      container.innerHTML = '';
      DATA.topVibes.forEach(v => {
        const el = document.createElement('div');
        el.className = 'vibe-row';
        el.innerHTML = `
          <div class="vibe-row-emoji">${v.emoji}</div>
          <div class="vibe-row-info">
            <div class="vibe-row-name">${v.name}</div>
            <div class="vibe-row-desc">${v.desc}</div>
          </div>
          <div class="vibe-row-pct">${v.pct}%</div>`;
        container.appendChild(el);
      });
    },

    _renderConstellation() {
      const svg = document.getElementById('constellation-svg');
      if (!svg) return;

      // Tighter geometry so every node, value and label stays inside the
      // rounded container. viewBox is 380; with r=104 and labelR=130 the
      // furthest label edge lands well within bounds (no more clipping).
      const cx = 190, cy = 190, r = 104, labelR = 130;
      const colors = ['#ff5a91','#00e5c8','#ffb300','#a374ff','#38d8ff','#ff7a3d'];
      const nodes = DATA.tasteAxesConfig.map((axis, i) => {
        const angle = (i * Math.PI * 2) / 6 - Math.PI / 2;
        const val   = State.getTasteAxis(axis.key);
        const nr    = r * (0.30 + val * 0.70);
        const cos = Math.cos(angle), sin = Math.sin(angle);
        return {
          x: cx + cos * nr,
          y: cy + sin * nr,
          // value sits inside the node (toward centre) → never exits the box
          vx: cx + cos * Math.max(nr - 16, 20),
          vy: cy + sin * Math.max(nr - 16, 20),
          lx: cx + cos * labelR,
          ly: cy + sin * labelR,
          label: axis.label, val,
          pct: Math.round(val * 100),
          color: colors[i % colors.length],
          size: 5 + val * 8,
        };
      });

      // Polygon fill (the taste "shape")
      const polygonPts = nodes.map(n => `${n.x.toFixed(1)},${n.y.toFixed(1)}`).join(' ');
      let html = `<polygon points="${polygonPts}" fill="rgba(163,116,255,0.10)" stroke="rgba(163,116,255,0.45)" stroke-width="1.5"/>`;

      // Grid rings
      [0.33, 0.66, 1].forEach(scale => {
        const rpts = DATA.tasteAxesConfig.map((_, i) => {
          const angle = (i * Math.PI * 2) / 6 - Math.PI / 2;
          return `${(cx + Math.cos(angle)*r*scale).toFixed(1)},${(cy + Math.sin(angle)*r*scale).toFixed(1)}`;
        }).join(' ');
        html += `<polygon points="${rpts}" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>`;
      });

      // Axis spokes
      nodes.forEach(n => {
        html += `<line x1="${cx}" y1="${cy}" x2="${(cx + (n.x-cx)*1.0).toFixed(1)}" y2="${(cy + (n.y-cy)*1.0).toFixed(1)}" stroke="rgba(255,255,255,0.07)" stroke-width="1"/>`;
      });

      // Nodes + inside value + outer label
      nodes.forEach(n => {
        html += `
          <circle cx="${n.x.toFixed(1)}" cy="${n.y.toFixed(1)}" r="${n.size.toFixed(1)}"
            fill="${n.color}" opacity="0.95"
            style="filter:drop-shadow(0 0 ${(n.size + 2).toFixed(0)}px ${n.color});"/>
          <text x="${n.vx.toFixed(1)}" y="${n.vy.toFixed(1)}"
            text-anchor="middle" dominant-baseline="middle"
            fill="rgba(255,255,255,0.92)" font-size="8.5" font-family="Outfit,sans-serif" font-weight="700">
            ${n.pct}%
          </text>
          <text x="${n.lx.toFixed(1)}" y="${n.ly.toFixed(1)}"
            text-anchor="middle" dominant-baseline="middle"
            fill="rgba(244,244,255,0.72)" font-size="9.5" font-family="Outfit,sans-serif" font-weight="600">
            ${n.label}
          </text>`;
      });

      // Center
      html += `<circle cx="${cx}" cy="${cy}" r="5" fill="rgba(163,116,255,0.8)" style="filter:drop-shadow(0 0 8px #a374ff);"/>`;

      svg.innerHTML = html;
    },
  },

  // ════════════════════════
  // TRIP
  // ════════════════════════
  trip: {
    _key: null,
    _itin: [],

    onEnter() {
      const key = State.getItineraryKey();
      const d = key && DATA.destinations[key];
      const itin = d && typeof Content !== 'undefined' ? Content.itineraryFor(key) : null;
      if (!d || !itin) {
        // No destination chosen at all — bail to home.
        Router.goTo('screen-home');
        return;
      }
      this._key  = key;
      this._itin = itin;

      this._renderHero(d, key);
      this._renderSummary(key);
      this._renderDishes(key);
      this._renderDayTabs();
      this._renderTimeline(0);

      const headTitle = document.getElementById('trip-head-title');
      if (headTitle) headTitle.textContent = `${d.name} itinerary`;
      const itinTitle = document.getElementById('trip-itin-title');
      if (itinTitle) itinTitle.textContent = `✦ ${this._itin.length}-day ${d.name} plan`;
    },

    _renderHero(d, key) {
      const el = document.getElementById('trip-hero');
      if (!el) return;
      const match = (typeof Taste !== 'undefined' && Taste.hasVector(key)) ? Taste.matchPct(key) + '%' : d.match;
      const heroImg = d.img
        ? `<img src="${d.img}" alt="${d.name}" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;"/>`
        : '';
      el.innerHTML = `
        <div class="trip-hero-media" style="background:linear-gradient(135deg,${d.color1},${d.color2});">
          ${heroImg}
          <div class="trip-hero-overlay"></div>
          <div class="trip-hero-text">
            <div class="trip-hero-country">${d.country}${d.region === 'India' ? ' 🇮🇳' : ''}</div>
            <div class="trip-hero-name">${d.name}</div>
            <div class="trip-hero-tagline">${d.tagline}</div>
          </div>
        </div>
        <div class="dest-stats-row" style="margin-top:var(--sp-3);">
          <div class="dest-stat"><div class="dest-stat-val g-brand">${match}</div><div class="dest-stat-key">Vibe match</div></div>
          <div class="dest-stat"><div class="dest-stat-val" style="font-size:0.78rem;">${d.bestTime}</div><div class="dest-stat-key">Best time</div></div>
          <div class="dest-stat"><div class="dest-stat-val" style="font-size:0.85rem;">${d.crowd}</div><div class="dest-stat-key">Crowd</div></div>
          <div class="dest-stat"><div class="dest-stat-val" style="font-size:0.78rem;">${d.cost}</div><div class="dest-stat-key">Est. cost</div></div>
        </div>`;
    },

    _renderSummary(key) {
      const el = document.getElementById('trip-summary');
      if (!el || typeof Content === 'undefined') return;
      el.innerHTML = `
        <div class="trip-summary-card">
          <div class="trip-summary-label">Why this fits you</div>
          <p class="trip-summary-text">${Content.summary(key)}</p>
        </div>`;
    },

    _renderDishes(key) {
      const el = document.getElementById('trip-dishes');
      if (!el || typeof Content === 'undefined') return;
      const dishes = Content.dishesFor(key);
      if (!dishes.length) { el.innerHTML = ''; return; }
      el.innerHTML = `
        <div class="section-hdr" style="margin-bottom:var(--sp-3);"><span class="section-title">🍽️ 5 dishes to try</span></div>
        <div class="dish-grid">
          ${dishes.map(di => `
            <div class="dish-row">
              <div class="dish-emoji">${di.emoji}</div>
              <div class="dish-info"><div class="dish-name">${di.name}</div><div class="dish-note">${di.note}</div></div>
            </div>`).join('')}
        </div>`;
    },

    _renderDayTabs() {
      const c = document.getElementById('trip-day-tabs');
      if (!c) return;
      c.innerHTML = '';
      this._itin.forEach((_, i) => {
        const t = document.createElement('div');
        t.className = 'day-tab' + (i === 0 ? ' active' : '');
        t.setAttribute('role', 'tab');
        t.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
        t.textContent = `Day ${i + 1}`;
        t.onclick = () => this.selectDay(t, i);
        c.appendChild(t);
      });
    },

    saveCurrent() {
      const d = this._key && DATA.destinations[this._key];
      if (!d) { Toast.show('✦ Trip saved'); return; }
      if (!State.isSaved(this._key)) {
        State.toggleSave(this._key);
        if (typeof Taste !== 'undefined') State.learnFromDestination(Taste.vectorFor(this._key), true);
      }
      State.saveTrip({ key: this._key, name: `${d.name} ${this._itin.length}-day`, destination: d.name });
      Toast.show(`✦ ${d.name} saved to your trips`);
    },

    // Export the on-screen itinerary as a branded, downloadable PDF.
    downloadPDF() {
      if (typeof ItineraryPDF === 'undefined') { Toast.show('⚠️ PDF export unavailable'); return; }
      ItineraryPDF.download(this._key);
    },

    _renderTimeline(dayIdx) {
      const c = document.getElementById('trip-timeline');
      if (!c) return;
      c.innerHTML = '';
      const items = this._itin[dayIdx] || this._itin[0] || [];

      items.forEach(item => {
        const el = document.createElement('div');
        el.className = 'timeline-item';
        const verifiedHTML = item.verified
          ? `<div class="timeline-verified ok">✅ Verified · ${item.hours}</div>`
          : `<div class="timeline-verified warn">⚠️ Unverified · ${item.hours}</div>`;

        const imgHTML = item.img
          ? `<img src="${item.img}" alt="${item.title}" loading="lazy" style="width:100%;height:110px;object-fit:cover;border-radius:var(--r-sm);margin:var(--sp-2) 0;"/>`
          : '';

        el.innerHTML = `
          <div class="timeline-dot" style="background:${item.color}25;border-color:${item.color};">${item.emoji}</div>
          <div class="timeline-card">
            <div class="timeline-time">${item.time}</div>
            <div class="timeline-title">${item.title}</div>
            ${imgHTML}
            <div class="timeline-desc">${item.desc}</div>
            <div class="timeline-logistics">
              <span>⏱ ${item.duration}</span>
              <span>💰 ${item.cost}</span>
              <span>📍 ${item.area}</span>
            </div>
            ${verifiedHTML}
            <div class="timeline-tags">${item.tags.map(t=>`<span class="timeline-tag">${t}</span>`).join('')}</div>
            <div class="timeline-actions">
              <button class="timeline-action-btn swap-btn">↻ Swap</button>
              <button class="timeline-action-btn remove-btn">✕ Remove</button>
            </div>
          </div>`;

        el.querySelector('.swap-btn').onclick = () => Toast.show('↻ Loading 3 alternatives…');
        el.querySelector('.remove-btn').onclick = () => {
          el.style.opacity = '0.25'; el.style.pointerEvents = 'none';
          Toast.show('Removed · Tap Undo to restore', { duration: 4500 });
          setTimeout(() => { el.style.opacity = '1'; el.style.pointerEvents = ''; }, 5500);
        };

        c.appendChild(el);
      });
    },

    selectDay(el, idx) {
      document.querySelectorAll('#trip-day-tabs .day-tab').forEach(t => {
        t.classList.remove('active'); t.setAttribute('aria-selected', 'false');
      });
      el.classList.add('active'); el.setAttribute('aria-selected', 'true');
      State.setActiveDayIdx(idx);
      this._renderTimeline(idx);
    },
  },

  // ════════════════════════
  // REEL / LINK IMPORT — paste a reel or link, we spot the destination
  // ════════════════════════
  reel: {
    _last: '',

    onEnter() {
      const input = document.getElementById('reel-input');
      if (input && !this._last) input.value = '';
      // Re-run if there's already text (e.g. returning from a result).
      if (this._last) this.detect();
      else this._renderEmpty();
      setTimeout(() => input && input.focus(), 120);
    },

    _renderEmpty() {
      const res = document.getElementById('reel-results');
      const status = document.getElementById('reel-status');
      if (status) status.textContent = '';
      if (res) res.innerHTML = `
        <div class="reel-hint">
          <div class="reel-hint-emoji">🔗</div>
          <p>Paste an Instagram / TikTok / YouTube link — or the reel's caption or location —
          and SONDER will spot the place and match it to your taste.</p>
          <div class="reel-examples">
            <span class="chip" role="button" tabindex="0" onclick="ScreenControllers.reel.tryExample('Sunrise over Kyoto, Japan ⛩️ #travel #wanderlust')">Try: “Kyoto, Japan ⛩️”</span>
            <span class="chip" role="button" tabindex="0" onclick="ScreenControllers.reel.tryExample('hidden gem in Hampi 🛕 boulders everywhere')">Try: “Hampi 🛕”</span>
          </div>
        </div>`;
    },

    tryExample(text) {
      const input = document.getElementById('reel-input');
      if (input) input.value = text;
      this.detect();
    },

    clear() {
      this._last = '';
      const input = document.getElementById('reel-input');
      if (input) { input.value = ''; input.focus(); }
      this._renderEmpty();
    },

    detect() {
      const input = document.getElementById('reel-input');
      const res = document.getElementById('reel-results');
      const status = document.getElementById('reel-status');
      if (!input || !res) return;

      const text = input.value.trim();
      this._last = text;
      if (!text) { this._renderEmpty(); return; }
      if (typeof ReelExtract === 'undefined') { Toast.show('⚠️ Import unavailable'); return; }

      const keys = ReelExtract.detect(text);

      if (!keys.length) {
        if (status) status.textContent = '';
        res.innerHTML = `
          <div class="reel-hint">
            <div class="reel-hint-emoji">🧭</div>
            <p>We couldn't spot a place we cover in that text. Reel links alone often hide the
            location — try pasting the <strong>caption</strong> or the <strong>place name</strong> shown in the video.</p>
          </div>`;
        return;
      }

      if (status) status.textContent = `${keys.length} place${keys.length > 1 ? 's' : ''} found`;
      res.innerHTML = '';
      const grid = document.createElement('div');
      grid.className = 'dest-grid';
      keys.forEach(key => {
        const d = DATA.destinations[key];
        if (d) grid.appendChild(ScreenControllers.home._makeDestCard(d, key));
      });
      res.appendChild(grid);
      Toast.show(`✨ Found ${keys.length} match${keys.length > 1 ? 'es' : ''} in your link`);
    },
  },

  // ════════════════════════
  // CATALOG — full "See all" lists (a real grid, not a toast)
  // ════════════════════════
  catalog: {
    _category: 'forYou',
    _titles: {
      forYou:   '✦ For you',
      india:    '🇮🇳 India — every place',
      world:    '🌍 Around the world',
      trending: '🔥 Trending near your vibe',
    },
    // Called by the "See all →" links.
    open(cat) { this._category = cat || 'forYou'; Router.goTo('screen-catalog'); },

    _keysFor(cat) {
      const all = Object.keys(DATA.destinations);
      const isIndia = k => { const d = DATA.destinations[k]; return d.region === 'India' || d.country === 'India'; };
      if (cat === 'india')    return all.filter(isIndia);
      if (cat === 'world')    return all.filter(k => !isIndia(k));
      if (cat === 'trending') return [...(DATA.feedTrending || [])].filter(k => DATA.destinations[k]);
      return all; // forYou → the whole catalogue, ranked
    },

    onEnter() {
      const cat = this._category;
      const titleEl = document.getElementById('catalog-title');
      if (titleEl) titleEl.textContent = this._titles[cat] || 'All places';

      // Rank by live match, then honour any active vibe filters from home.
      const keys = ScreenControllers.home._applyFilters(Taste.rank(this._keysFor(cat)));
      const countEl = document.getElementById('catalog-count');
      if (countEl) countEl.textContent = `${keys.length} ${keys.length === 1 ? 'place' : 'places'}`;

      const grid = document.getElementById('catalog-grid');
      if (!grid) return;
      grid.innerHTML = '';
      keys.forEach(key => {
        const d = DATA.destinations[key];
        if (d) grid.appendChild(ScreenControllers.home._makeDestCard(d, key));
      });
    },
  },

  // ════════════════════════
  // SAVED — the real wishlist (was a "coming soon" toast)
  // ════════════════════════
  saved: {
    _subscribed: false,
    onEnter() {
      this._render();
      if (!this._subscribed) {
        State.on('saveChanged', () => {
          if (State.get('currentScreen') === 'screen-saved') this._render();
        });
        this._subscribed = true;
      }
    },
    _render() {
      const keys = [...State.get('savedDestinations')].filter(k => DATA.destinations[k]);
      const countEl = document.getElementById('saved-count');
      if (countEl) countEl.textContent = `${keys.length} ${keys.length === 1 ? 'place' : 'places'}`;
      const body = document.getElementById('saved-body-inner');
      if (!body) return;
      if (!keys.length) {
        body.innerHTML = ScreenControllers._emptyState('💾', 'Nothing saved yet',
          'Tap the ♡ on any place and it lands here — synced across all your devices.',
          'Explore places', "Router.goTo('screen-home')");
        return;
      }
      body.innerHTML = '<div class="dest-grid" id="saved-grid"></div>';
      const grid = document.getElementById('saved-grid');
      keys.forEach(key => grid.appendChild(ScreenControllers.home._makeDestCard(DATA.destinations[key], key)));
    },
  },

  // ════════════════════════
  // TRIPS — saved itineraries (was a "coming soon" toast)
  // ════════════════════════
  trips: {
    _subscribed: false,
    onEnter() {
      this._render();
      if (!this._subscribed) {
        State.on('tripSaved', () => {
          if (State.get('currentScreen') === 'screen-trips') this._render();
        });
        this._subscribed = true;
      }
    },
    openTrip(key) {
      if (key && DATA.destinations[key]) { State.setItineraryKey(key); Router.goTo('screen-trip'); }
    },
    _render() {
      const list = (State.get('savedTrips') || []).slice().reverse();
      const countEl = document.getElementById('trips-count');
      if (countEl) countEl.textContent = `${list.length} ${list.length === 1 ? 'trip' : 'trips'}`;
      const body = document.getElementById('trips-body-inner');
      if (!body) return;
      if (!list.length) {
        body.innerHTML = ScreenControllers._emptyState('🗂️', 'No trips yet',
          'Open any place and tap “View itinerary” to build a day-by-day plan and save it here.',
          'Explore places', "Router.goTo('screen-home')");
        return;
      }
      body.innerHTML = list.map(t => {
        const d = t.key && DATA.destinations[t.key];
        const thumb = (d && d.img)
          ? `<img class="trip-row-thumb" src="${d.img}" alt="" loading="lazy" />`
          : `<div class="trip-row-emoji" style="background:linear-gradient(135deg,${d ? d.color1 : '#2a2a52'},${d ? d.color2 : '#1c1c3a'});">${d ? d.emoji : '🗺️'}</div>`;
        const when = t.savedAt ? new Date(t.savedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) : '';
        const meta = [d ? d.country : null, when ? `saved ${when}` : null].filter(Boolean).join(' · ');
        const openable = t.key && DATA.destinations[t.key];
        return `
          <div class="trip-row" ${openable ? `onclick="ScreenControllers.trips.openTrip('${t.key}')"` : ''}>
            ${thumb}
            <div style="flex:1;min-width:0;">
              <div class="trip-row-name">${t.name || (d ? d.name : 'Trip')}</div>
              <div class="trip-row-meta">${meta}</div>
            </div>
            <span style="color:var(--teal);font-size:1.1rem;">${openable ? '→' : ''}</span>
          </div>`;
      }).join('');
    },
  },

  // ════════════════════════
  // GLOBE — filter the world on a spinning SVG globe
  // ════════════════════════
  globe: {
    _booted: false,
    // Active filter selections, per group (Sets of band ids).
    _sel: { climate: new Set(), footfall: new Set(), price: new Set() },

    // ── Band classifiers from existing destination fields ──
    climateBand(key) {
      const c = (typeof Taste !== 'undefined') ? Taste.vectorFor(key).climate : 0.5;
      if (c < 0.30) return 'cold';
      if (c < 0.55) return 'mild';
      if (c < 0.78) return 'warm';
      return 'hot';
    },
    footfallBand(key) {
      const s = DATA.destinations[key].crowdScore ?? 50;
      if (s < 15) return 'unexplored';
      if (s < 35) return 'low';
      if (s < 60) return 'medium';
      if (s < 85) return 'high';
      return 'extreme';
    },
    priceBand(key) {
      const n = parseInt(String(DATA.destinations[key].cost || '').replace(/[^0-9]/g, ''), 10) || 0;
      if (n < 20000) return 'low';
      if (n < 40000) return 'mediocre';
      if (n < 60000) return 'high';
      return 'crazy';
    },
    matches(key) {
      const g = this._sel;
      if (g.climate.size  && !g.climate.has(this.climateBand(key)))   return false;
      if (g.footfall.size && !g.footfall.has(this.footfallBand(key)))  return false;
      if (g.price.size    && !g.price.has(this.priceBand(key)))        return false;
      return true;
    },
    anyFilter() {
      return this._sel.climate.size || this._sel.footfall.size || this._sel.price.size;
    },

    onEnter() {
      if (typeof GlobeView !== 'undefined') {
        GlobeView.mount('globe-svg', key => DestinationSheet.openByKey(key));
        GlobeView.start();
      }
      this._apply();
    },

    toggle(el, group, band) {
      const set = this._sel[group];
      if (!set) return;
      if (set.has(band)) set.delete(band); else set.add(band);
      el.classList.toggle('on', set.has(band));
      this._apply();
    },

    clear() {
      this._sel.climate.clear(); this._sel.footfall.clear(); this._sel.price.clear();
      document.querySelectorAll('#screen-globe .fchip.on').forEach(c => c.classList.remove('on'));
      this._apply();
    },

    // Recompute matches → recolour globe dots + fill the results grid.
    _apply() {
      const keys = Object.keys(DATA.destinations);
      const matched = keys.filter(k => this.matches(k));
      const matchSet = new Set(matched);
      if (typeof GlobeView !== 'undefined') GlobeView.setMatches(matchSet, this.anyFilter());

      const hd = document.getElementById('globe-result-title');
      if (hd) {
        hd.innerHTML = this.anyFilter()
          ? `<b>${matched.length}</b> place${matched.length === 1 ? '' : 's'} match your filters`
          : `Pick filters above — <b>${keys.length}</b> places on the globe`;
      }
      const grid = document.getElementById('globe-grid');
      if (!grid) return;
      grid.innerHTML = '';
      // Show matches ranked by taste; cap to keep the DOM light.
      const show = (this.anyFilter() ? Taste.rank(matched) : Taste.rank(keys)).slice(0, 60);
      show.forEach(key => grid.appendChild(ScreenControllers.home._makeDestCard(DATA.destinations[key], key)));
    },
  },

  // Shared empty-state markup for the list screens.
  _emptyState(emoji, title, sub, btnLabel, onclick) {
    return `
      <div class="empty-state">
        <div class="empty-emoji">${emoji}</div>
        <div class="empty-title">${title}</div>
        <div class="empty-sub">${sub}</div>
        <button class="btn btn-primary" onclick="${onclick}">${btnLabel} →</button>
      </div>`;
  },
};

// ════════════════════════
// DESTINATION SHEET
// ════════════════════════
const DestinationSheet = {
  _currentKey: null,

  open(d, key) {
    this._currentKey = key;
    const backdrop = document.getElementById('dest-backdrop');
    const sheet    = document.getElementById('dest-sheet');
    if (!backdrop || !sheet) return;

    const isSaved = State.isSaved(key);
    const whyHTML = d.why ? `
      <div class="why-card">
        <div class="why-title">Why SONDER picked this for you</div>
        ${d.why.map(w => `<div class="why-item"><span class="why-arrow">→</span>${w}</div>`).join('')}
      </div>` : '';

    const heroHTML = d.img
      ? `<div class="dest-detail-hero" style="padding:0;overflow:hidden;">
           <img src="${d.img}" alt="${d.name}" style="width:100%;height:100%;object-fit:cover;" loading="lazy" />
           <div class="dest-detail-hero-overlay"></div>
         </div>`
      : `<div class="dest-detail-hero" style="background:linear-gradient(135deg,${d.color1},${d.color2});">${d.emoji}</div>`;

    // Archetype-aware summary + 5 dishes (both from the Content engine).
    const summaryHTML = (typeof Content !== 'undefined') ? `
      <div class="trip-summary-card" style="margin-bottom:var(--sp-5);">
        <div class="trip-summary-label">Why this fits you</div>
        <p class="trip-summary-text">${Content.summary(key)}</p>
      </div>` : '';
    const dishes = (typeof Content !== 'undefined') ? Content.dishesFor(key) : [];
    const dishesHTML = dishes.length ? `
      <div class="section-hdr" style="margin-bottom:var(--sp-3);"><span class="section-title">🍽️ 5 dishes to try</span></div>
      <div class="dish-grid" style="margin-bottom:var(--sp-6);">
        ${dishes.map(di => `<div class="dish-row"><div class="dish-emoji">${di.emoji}</div><div class="dish-info"><div class="dish-name">${di.name}</div><div class="dish-note">${di.note}</div></div></div>`).join('')}
      </div>` : '';

    document.getElementById('dest-sheet-inner').innerHTML = `
      ${heroHTML}
      <div class="sheet-body">
        <div class="dest-detail-country">${d.country}${d.region === 'India' ? ' 🇮🇳' : ''}</div>
        <h2 class="dest-detail-name">${d.name}</h2>
        <p class="dest-detail-tagline">${d.tagline}</p>
        <div class="dest-stats-row">
          <div class="dest-stat"><div class="dest-stat-val g-brand">${typeof Taste !== 'undefined' && Taste.hasVector(key) ? Taste.matchPct(key) + '%' : d.match}</div><div class="dest-stat-key">Vibe match</div></div>
          <div class="dest-stat"><div class="dest-stat-val" style="font-size:0.78rem;">${d.bestTime}</div><div class="dest-stat-key">Best time</div></div>
          <div class="dest-stat"><div class="dest-stat-val" style="font-size:0.85rem;">${d.crowd}</div><div class="dest-stat-key">Crowd</div></div>
          <div class="dest-stat"><div class="dest-stat-val" style="font-size:0.78rem;">${d.cost}</div><div class="dest-stat-key">Est. cost</div></div>
        </div>
        ${summaryHTML}
        ${whyHTML}
        <p style="font-size:var(--text-sm);color:var(--text-secondary);line-height:1.75;margin-bottom:var(--sp-5);">${d.desc}</p>
        ${dishesHTML}
        <div style="display:flex;gap:var(--sp-2);flex-wrap:wrap;margin-bottom:var(--sp-6);">
          ${d.vibes.map(v=>`<span class="chip">${v}</span>`).join('')}
        </div>
        <div style="display:flex;gap:var(--sp-3);">
          <button class="btn btn-primary btn-full" onclick="DestinationSheet.buildTrip()">View itinerary ⚡</button>
          <button class="btn btn-ghost" id="sheet-save-btn" onclick="DestinationSheet.toggleSave()">
            ${isSaved ? '♥ Saved' : '♡ Save'}
          </button>
        </div>
        <button class="btn btn-ghost btn-full" style="margin-top:var(--sp-3);" onclick="DestinationSheet.downloadPDF()">⬇ Download itinerary PDF</button>
      </div>`;

    backdrop.classList.add('open');
    sheet.classList.add('open');
  },

  close() {
    document.getElementById('dest-backdrop')?.classList.remove('open');
    document.getElementById('dest-sheet')?.classList.remove('open');
  },

  toggleSave() {
    const saved = State.toggleSave(this._currentKey);
    const btn = document.getElementById('sheet-save-btn');
    if (btn) btn.textContent = saved ? '♥ Saved' : '♡ Save';
    Toast.show(saved ? '♥ Saved — sharpening your taste' : 'Removed from wishlist');
    if (typeof Taste !== 'undefined') {
      State.learnFromDestination(Taste.vectorFor(this._currentKey), saved);
    }
  },

  // Open the sheet directly from a destination key (used by the ✦ nav button).
  openByKey(key) {
    const d = key && DATA.destinations[key];
    if (d) this.open(d, key);
  },

  buildTrip() {
    if (!this._currentKey) return;
    this.close();
    State.setItineraryKey(this._currentKey);
    Router.goTo('screen-trip-proc');
  },

  // Export this destination's itinerary straight to a PDF, no trip-build needed.
  downloadPDF() {
    if (!this._currentKey) return;
    if (typeof ItineraryPDF === 'undefined') { Toast.show('⚠️ PDF export unavailable'); return; }
    ItineraryPDF.download(this._currentKey);
  },
};

// ════════════════════════
// VIBE FILTER CONTROLLER
// ════════════════════════
const VibeFilterController = {
  toggle(el, filter) {
    State.toggleFilter(filter);   // emits 'filtersChanged' → home re-renders the rails
    el.classList.toggle('active-filter', State.isFilterActive(filter));
    el.setAttribute('aria-checked', State.isFilterActive(filter).toString());
    const active = State.getActiveFilters();
    Toast.show(active.length ? `Filtering: ${active.join(' · ')}` : 'Showing everything');
  },
};
