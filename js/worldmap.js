/* ══════════════════════════════════════════════
   SONDER — WorldMap
   A dependency-free day/night world map: every country
   centroid from js/globe-geo.js (COUNTRY_CENTROIDS) is
   plotted on a flat equirectangular projection and lit
   or dimmed using the real subsolar point for "now" —
   genuine solar geometry, no map-tile assets needed.
   Used as the backdrop for the post-sign-in profile screen.
   ══════════════════════════════════════════════ */

const WorldMap = (() => {
  const SVGNS = 'http://www.w3.org/2000/svg';
  const W = 360, H = 180;
  let svg = null, clockEl = null, timer = null;

  function dayOfYear(d) {
    const start = Date.UTC(d.getUTCFullYear(), 0, 0);
    return Math.floor((d.getTime() - start) / 86400000);
  }

  // Subsolar point: the lat/lng where the sun is directly overhead right now.
  function subsolarPoint(now) {
    const utcH = now.getUTCHours() + now.getUTCMinutes() / 60 + now.getUTCSeconds() / 3600;
    const lng  = (((12 - utcH) * 15) + 540) % 360 - 180;             // wrap to [-180,180]
    const decl = -23.44 * Math.cos((2 * Math.PI / 365.24) * (dayOfYear(now) + 10));
    return { lat: decl, lng };
  }

  // Cosine of the solar zenith angle: >0 day, ~0 twilight, <0 night.
  function dayFactor(lat, lng, sun) {
    const r = Math.PI / 180;
    return Math.sin(lat * r) * Math.sin(sun.lat * r)
         + Math.cos(lat * r) * Math.cos(sun.lat * r) * Math.cos((lng - sun.lng) * r);
  }

  function project(lat, lng) {
    return { x: (lng + 180) / 360 * W, y: (90 - lat) / 180 * H };
  }

  function el(tag, attrs) {
    const n = document.createElementNS(SVGNS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  }

  function render() {
    if (!svg) return;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.innerHTML = '';

    const now = new Date();
    const sun = subsolarPoint(now);

    svg.appendChild(el('rect', { x: 0, y: 0, width: W, height: H, class: 'wm-ocean' }));

    const points = (typeof COUNTRY_CENTROIDS !== 'undefined') ? COUNTRY_CENTROIDS : {};
    Object.values(points).forEach(([lat, lng]) => {
      const p = project(lat, lng);
      const f = dayFactor(lat, lng, sun);
      const cls = f > 0.12 ? 'wm-dot wm-day' : f > -0.12 ? 'wm-dot wm-twilight' : 'wm-dot wm-night';
      svg.appendChild(el('circle', { cx: p.x.toFixed(1), cy: p.y.toFixed(1), r: 1.7, class: cls }));
    });

    const sp = project(sun.lat, sun.lng);
    svg.appendChild(el('circle', { cx: sp.x.toFixed(1), cy: sp.y.toFixed(1), r: 16, class: 'wm-sun-glow' }));
    svg.appendChild(el('circle', { cx: sp.x.toFixed(1), cy: sp.y.toFixed(1), r: 3, class: 'wm-sun-core' }));

    if (clockEl) {
      clockEl.textContent = now.toUTCString().slice(17, 22) + ' UTC · the world, right now';
    }
  }

  return {
    mount(svgId, clockId) {
      svg = document.getElementById(svgId);
      clockEl = clockId ? document.getElementById(clockId) : null;
      if (!svg) return;
      render();
      clearInterval(timer);
      timer = setInterval(render, 60000);
    },
    stop() { clearInterval(timer); },
  };
})();
