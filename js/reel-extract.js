/* ══════════════════════════════════════════════
   SONDER — Reel / link → destination extraction
   ──────────────────────────────────────────────
   Offline-first, no backend. A reel's video can't be fetched client-side
   (CORS + no API), so we read what the user CAN give us: the link itself
   (slugs, map URLs, hashtags) and the pasted caption / location text — then
   match it against the 256 real destinations already in the catalogue.
   Honest by design: if we can't recognise a place, we say so.
   ══════════════════════════════════════════════ */

const ReelExtract = (() => {

  let _index = null;

  // Words that look like place tokens but aren't — keep them from matching.
  const STOP = new Set([
    'the','and','for','with','this','that','from','your','our','reel','link','travel','trip','vlog',
    'island','islands','valley','city','beach','old','new','south','north','east','west','de','la','el',
    'di','del','the','a','an','of','in','to','at','on','my','me','it','is','are','was','best','top','day',
    'days','guide','part','one','two','tour','places','place','visit','must','see','india','world',
  ]);

  // normalise any text into space-separated lowercase tokens
  function _norm(s) {
    return String(s || '')
      .toLowerCase()
      .normalize('NFKD').replace(/[̀-ͯ]/g, '')   // strip accents
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  }

  // Try to surface readable text hidden inside a URL (slugs, ?q=, map paths)
  function _expandUrls(text) {
    let extra = '';
    const urls = String(text || '').match(/https?:\/\/\S+/gi) || [];
    urls.forEach(u => {
      try { extra += ' ' + decodeURIComponent(u); } catch (e) { extra += ' ' + u; }
    });
    return extra;
  }

  // Build a per-destination match index once.
  function _build() {
    if (_index) return _index;
    _index = [];
    const dests = (typeof DATA !== 'undefined' && DATA.destinations) || {};
    Object.keys(dests).forEach(key => {
      const d = dests[key];
      if (!d || !d.name) return;
      const name = _norm(d.name);
      const country = _norm(d.country);
      // Keys are "city_country" slugs, so the country word leaks in as a token
      // and would match every city in that country — exclude it explicitly.
      const countryWords = new Set(country.split(' ').filter(Boolean));
      const ok = t => t.length >= 4 && !STOP.has(t) && !countryWords.has(t);
      const nameTokens = name.split(' ').filter(ok);
      const keyTokens  = _norm(key).split(' ').filter(ok);
      _index.push({
        key,
        name,                                   // full normalised name, e.g. "spiti valley"
        country,
        tokens: Array.from(new Set([...nameTokens, ...keyTokens])),
      });
    });
    return _index;
  }

  // Score every destination against the supplied text.
  function detect(rawText) {
    const idx = _build();
    const hay = ' ' + _norm(rawText + ' ' + _expandUrls(rawText)) + ' ';
    if (hay.trim().length < 2) return [];

    const has = (phrase) => hay.indexOf(' ' + phrase + ' ') !== -1;

    const scored = [];
    idx.forEach(e => {
      let score = 0;
      // strongest signal: the full place name appears as a phrase
      if (e.name.length >= 4 && has(e.name)) score += 12;
      // a distinctive name/key token appears
      e.tokens.forEach(t => { if (has(t)) score += 5; });
      // country is a weak tie-breaker, never a match on its own
      const countryHit = e.country && e.country.length >= 4 && has(e.country);

      if (score > 0) {
        if (countryHit) score += 2;
        scored.push({ key: e.key, score });
      }
    });

    scored.sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      // tie-break by how well it fits the user's taste
      const ta = (typeof Taste !== 'undefined') ? Taste.matchPct(a.key) : 0;
      const tb = (typeof Taste !== 'undefined') ? Taste.matchPct(b.key) : 0;
      return tb - ta;
    });

    return scored.slice(0, 8).map(s => s.key);
  }

  return { detect };
})();
