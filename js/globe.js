/* ══════════════════════════════════════════════
   SONDER — GlobeView
   A dependency-free rotating globe in pure SVG.
   Orthographic projection + auto-spin; one dot per
   destination, plotted from COUNTRY_CENTROIDS
   (js/globe-geo.js). Dots on the far hemisphere are
   hidden; matched dots glow green. Click → callback.
   ══════════════════════════════════════════════ */

const GlobeView = (() => {
  const SVGNS = 'http://www.w3.org/2000/svg';
  const VB = 400, CX = 200, CY = 200, R = 150;
  const SPIN_PER_FRAME = 0.16;          // degrees/frame ≈ slow, calm rotation

  let svg = null, gratLayer = null, dotLayer = null;
  let rotation = 0, raf = null, spinning = true;
  let onClick = null;
  let points = [];                      // { key, lat, lng, el }
  let matchSet = null, filtering = false;

  // deterministic small jitter per key so co-located countries fan out
  function hash(str) { let h = 0; for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0; return h; }
  function jitter(key) {
    const h = hash(key);
    return [((h % 100) / 100 - 0.5) * 9, (((h >> 7) % 100) / 100 - 0.5) * 9];
  }

  function centroidFor(key) {
    const d = DATA.destinations[key];
    // Prefer an exact city coordinate (from the OpenTripMap import) when present;
    // it needs no jitter because it's already a precise point.
    if (typeof WORLD_COORDS !== 'undefined' && WORLD_COORDS[key]) {
      const e = WORLD_COORDS[key];
      return [Math.max(-85, Math.min(85, e[0])), e[1]];
    }
    const c = (typeof COUNTRY_CENTROIDS !== 'undefined' && COUNTRY_CENTROIDS[d.country])
      || (typeof CONTINENT_CENTROIDS !== 'undefined' && CONTINENT_CENTROIDS[d.continent])
      || [20, 0];
    const j = jitter(key);
    return [Math.max(-85, Math.min(85, c[0] + j[0])), c[1] + j[1]];
  }

  // orthographic projection; lng spun by `rotation`
  function project(lat, lng) {
    const phi = lat * Math.PI / 180;
    const lam = (lng + rotation) * Math.PI / 180;
    const cphi = Math.cos(phi);
    const x = cphi * Math.sin(lam);
    const y = Math.sin(phi);
    const z = cphi * Math.cos(lam);            // z>0 → front hemisphere
    return { x: CX + x * R, y: CY - y * R, z };
  }

  function el(tag, attrs) {
    const n = document.createElementNS(SVGNS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  }

  // graticule: meridians every 30°, parallels every 30°
  function graticulePaths() {
    const paths = [];
    for (let lng = -180; lng < 180; lng += 30) {
      let d = '', pen = false;
      for (let lat = -90; lat <= 90; lat += 6) {
        const p = project(lat, lng);
        if (p.z >= 0) { d += (pen ? 'L' : 'M') + p.x.toFixed(1) + ' ' + p.y.toFixed(1); pen = true; }
        else pen = false;
      }
      if (d) paths.push(d);
    }
    for (let lat = -60; lat <= 60; lat += 30) {
      let d = '', pen = false;
      for (let lng = -180; lng <= 180; lng += 6) {
        const p = project(lat, lng);
        if (p.z >= 0) { d += (pen ? 'L' : 'M') + p.x.toFixed(1) + ' ' + p.y.toFixed(1); pen = true; }
        else pen = false;
      }
      if (d) paths.push(d);
    }
    return paths;
  }

  function mount(svgId, clickCb) {
    onClick = clickCb;
    svg = document.getElementById(svgId);
    if (!svg) return;
    if (svg.dataset.mounted) return;     // build the scene once
    svg.setAttribute('viewBox', `0 0 ${VB} ${VB}`);
    svg.classList.add('globe-svg');

    // ocean gradient
    const defs = el('defs', {});
    const grad = el('radialGradient', { id: 'globeGrad', cx: '38%', cy: '34%', r: '75%' });
    grad.appendChild(el('stop', { offset: '0%',  'stop-color': '#16324a' }));
    grad.appendChild(el('stop', { offset: '60%', 'stop-color': '#0d1f33' }));
    grad.appendChild(el('stop', { offset: '100%','stop-color': '#070f1c' }));
    defs.appendChild(grad);
    svg.appendChild(defs);

    // sphere
    svg.appendChild(el('circle', { class: 'globe-sphere', cx: CX, cy: CY, r: R }));

    // graticule + dots layers
    gratLayer = el('g', { class: 'globe-graticule' });
    svg.appendChild(gratLayer);
    dotLayer = el('g', {});
    svg.appendChild(dotLayer);

    // one dot per destination
    points = [];
    Object.keys(DATA.destinations).forEach(key => {
      const [lat, lng] = centroidFor(key);
      const c = el('circle', { class: 'globe-dot', r: 2.4, cx: CX, cy: CY });
      c.style.cursor = 'pointer';
      c.addEventListener('click', () => { if (onClick) onClick(key); });
      dotLayer.appendChild(c);
      points.push({ key, lat, lng, el: c });
    });

    svg.dataset.mounted = '1';
    render();
  }

  function render() {
    if (!svg) return;
    // graticule
    const paths = graticulePaths();
    while (gratLayer.childNodes.length > paths.length) gratLayer.removeChild(gratLayer.lastChild);
    while (gratLayer.childNodes.length < paths.length) gratLayer.appendChild(el('path', {}));
    paths.forEach((d, i) => gratLayer.childNodes[i].setAttribute('d', d));

    // dots
    points.forEach(pt => {
      const p = project(pt.lat, pt.lng);
      const front = p.z >= 0;
      pt.el.setAttribute('cx', p.x.toFixed(1));
      pt.el.setAttribute('cy', p.y.toFixed(1));
      pt.el.style.display = front ? '' : 'none';
      pt.el.style.pointerEvents = front ? 'auto' : 'none';
      let cls = 'globe-dot';
      let r = 2.4;
      if (filtering) {
        if (matchSet && matchSet.has(pt.key)) { cls += ' match'; r = 4.2; }
        else { cls += ' dim'; r = 1.8; }
      }
      pt.el.setAttribute('class', cls);
      pt.el.setAttribute('r', r);
    });
  }

  function tick() {
    const screen = document.getElementById('screen-globe');
    if (!screen || !screen.classList.contains('active')) { raf = null; return; } // auto-stop off-screen
    if (spinning) rotation = (rotation + SPIN_PER_FRAME) % 360;
    render();
    raf = requestAnimationFrame(tick);
  }

  return {
    mount,
    start() { if (!raf) raf = requestAnimationFrame(tick); },
    stop()  { if (raf) { cancelAnimationFrame(raf); raf = null; } },
    setSpinning(on) { spinning = !!on; },
    isSpinning() { return spinning; },
    setMatches(set, isFiltering) { matchSet = set; filtering = !!isFiltering; render(); },
  };
})();
