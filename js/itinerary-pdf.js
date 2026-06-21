/* ══════════════════════════════════════════════
   SONDER — Itinerary → PDF export
   ──────────────────────────────────────────────
   Zero-dependency, offline-first. We render the same itinerary data the
   trip screen uses into a self-contained, branded print document and hand
   it to the browser's "Save as PDF / Save to Files" flow. No external
   library, no backend — works on a plane, downloads straight to the device.
   ══════════════════════════════════════════════ */

const ItineraryPDF = (() => {

  // ── tiny HTML escaper so place text can never break the document ──
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function _match(key, d) {
    return (typeof Taste !== 'undefined' && Taste.hasVector(key))
      ? Taste.matchPct(key) + '%'
      : (d.match || '—');
  }

  // ── Build the full standalone HTML document ──
  function _buildHTML(key) {
    const d = DATA.destinations[key];
    if (!d) return null;
    const days    = (typeof Content !== 'undefined' && Content.itineraryFor(key)) || [];
    if (!days.length) return null;
    const dishes  = (typeof Content !== 'undefined' && Content.dishesFor(key)) || [];
    const summary = (typeof Content !== 'undefined' && Content.summary(key)) || '';
    const match   = _match(key, d);
    const today   = new Date().toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' });
    const flag    = d.region === 'India' ? ' 🇮🇳' : '';

    const stat = (val, label) => `
      <div class="stat"><div class="stat-val">${esc(val)}</div><div class="stat-key">${esc(label)}</div></div>`;

    const dishHTML = dishes.length ? `
      <section class="block">
        <h2 class="block-h">🍽️ Five dishes to try</h2>
        <div class="dishes">
          ${dishes.map(di => `
            <div class="dish">
              <span class="dish-e">${esc(di.emoji)}</span>
              <div><div class="dish-n">${esc(di.name)}</div><div class="dish-note">${esc(di.note)}</div></div>
            </div>`).join('')}
        </div>
      </section>` : '';

    const daysHTML = days.map((stops, i) => `
      <section class="day">
        <div class="day-head">
          <span class="day-no">Day ${i + 1}</span>
          <span class="day-sub">${stops.length} stops · sequenced to be logical &amp; walkable</span>
        </div>
        <div class="timeline">
          ${stops.map(s => `
            <div class="stop">
              <div class="stop-rail"><span class="stop-dot" style="background:${esc(s.color || '#a374ff')}"></span></div>
              <div class="stop-body">
                <div class="stop-time">${esc(s.time)}</div>
                <div class="stop-title">${esc(s.emoji)} ${esc(s.title)}</div>
                <div class="stop-desc">${esc(s.desc)}</div>
                <div class="stop-meta">
                  <span>⏱ ${esc(s.duration)}</span><span>💰 ${esc(s.cost)}</span><span>📍 ${esc(s.area)}</span>
                </div>
                ${(s.tags && s.tags.length) ? `<div class="stop-tags">${s.tags.map(t => `<span>${esc(t)}</span>`).join('')}</div>` : ''}
              </div>
            </div>`).join('')}
        </div>
      </section>`).join('');

    return `<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8" />
<title>SONDER — ${esc(d.name)} itinerary</title>
<meta name="viewport" content="width=device-width, initial-scale=1" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Playfair+Display:wght@600;700;800&display=swap" rel="stylesheet" />
<style>
  :root{
    --ink:#1c1c3a; --ink2:#2a2a52; --paper:#fbfaff; --line:#e7e4f5;
    --amber:#ff9d00; --rose:#ff5a91; --violet:#a374ff; --teal:#00b9a3; --tp:#1c1c3a; --ts:#55557a; --tm:#8a8aad;
    --grad:linear-gradient(120deg,#ffb300 0%,#ff5a91 52%,#a374ff 100%);
  }
  *{box-sizing:border-box;margin:0;padding:0}
  html,body{background:#d9d7e6}
  body{font-family:'Outfit',-apple-system,sans-serif;color:var(--tp);line-height:1.55;-webkit-print-color-adjust:exact;print-color-adjust:exact}
  .page{width:794px;min-height:1123px;margin:18px auto;background:var(--paper);position:relative;
    box-shadow:0 10px 40px rgba(0,0,0,.25);overflow:hidden}
  .serif{font-family:'Playfair Display',Georgia,serif}

  /* ── Cover band ── */
  .cover{position:relative;padding:46px 54px 40px;color:#fff;background:linear-gradient(135deg,${esc(d.color1 || '#1c1c3a')},${esc(d.color2 || '#2a2a52')})}
  .cover::after{content:"";position:absolute;inset:0;background:linear-gradient(120deg,rgba(255,179,0,.30),rgba(255,90,145,.20) 45%,rgba(163,116,255,.34));mix-blend-mode:screen}
  .cover>*{position:relative;z-index:1}
  .brand{display:flex;align-items:center;gap:8px;font-weight:700;letter-spacing:.04em;font-size:15px;opacity:.95}
  .brand .dot{width:8px;height:8px;border-radius:50%;background:#fff;box-shadow:0 0 10px #fff}
  .kick{margin-top:30px;font-size:12px;font-weight:700;letter-spacing:.26em;text-transform:uppercase;opacity:.92}
  .country{font-size:14px;font-weight:600;opacity:.9;margin-top:14px}
  .title{font-size:54px;font-weight:800;line-height:1;margin:4px 0 10px}
  .tagline{font-size:16px;font-weight:300;max-width:560px;opacity:.95}
  .stats{display:flex;gap:10px;margin-top:26px;flex-wrap:wrap}
  .stat{background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.28);border-radius:12px;padding:10px 16px;min-width:96px}
  .stat-val{font-size:17px;font-weight:700}
  .stat-key{font-size:10px;letter-spacing:.08em;text-transform:uppercase;opacity:.85;margin-top:2px}

  /* ── Body blocks ── */
  .body{padding:34px 54px 60px}
  .block{margin-bottom:30px}
  .block-h{font-family:'Playfair Display',serif;font-size:21px;font-weight:700;margin-bottom:12px}
  .summary{background:#f3f1fc;border:1px solid var(--line);border-left:4px solid var(--violet);
    border-radius:12px;padding:16px 18px;font-size:14.5px;color:var(--ts)}
  .summary .lbl{font-size:10px;letter-spacing:.16em;text-transform:uppercase;color:var(--violet);font-weight:700;margin-bottom:6px}

  .dishes{display:grid;grid-template-columns:1fr 1fr;gap:10px}
  .dish{display:flex;gap:11px;align-items:flex-start;background:#fff;border:1px solid var(--line);border-radius:12px;padding:11px 13px}
  .dish-e{font-size:22px;line-height:1.2}
  .dish-n{font-weight:600;font-size:14px}
  .dish-note{font-size:12px;color:var(--tm);line-height:1.4}

  /* ── Days ── */
  .day{margin-bottom:14px;break-inside:avoid}
  .day:not(:first-of-type){break-before:page}
  .day-head{display:flex;align-items:baseline;gap:12px;border-bottom:2px solid var(--ink);padding-bottom:8px;margin-bottom:16px}
  .day-no{font-family:'Playfair Display',serif;font-size:24px;font-weight:800}
  .day-sub{font-size:12px;color:var(--tm)}
  .timeline{position:relative}
  .stop{display:flex;gap:16px;break-inside:avoid;padding-bottom:16px}
  .stop-rail{position:relative;width:14px;flex:none;display:flex;justify-content:center}
  .stop-rail::before{content:"";position:absolute;top:6px;bottom:-10px;width:2px;background:var(--line)}
  .stop:last-child .stop-rail::before{display:none}
  .stop-dot{width:13px;height:13px;border-radius:50%;margin-top:3px;z-index:1;box-shadow:0 0 0 3px var(--paper)}
  .stop-body{flex:1;background:#fff;border:1px solid var(--line);border-radius:13px;padding:13px 16px}
  .stop-time{font-size:11px;font-weight:700;letter-spacing:.06em;color:var(--violet);text-transform:uppercase}
  .stop-title{font-size:16px;font-weight:700;margin:2px 0 5px}
  .stop-desc{font-size:13.5px;color:var(--ts);line-height:1.5}
  .stop-meta{display:flex;gap:16px;flex-wrap:wrap;margin-top:9px;font-size:12px;color:var(--tm)}
  .stop-tags{display:flex;gap:6px;flex-wrap:wrap;margin-top:9px}
  .stop-tags span{font-size:10.5px;background:#f1eefb;color:#6d56b0;border-radius:999px;padding:3px 9px;font-weight:500}

  /* ── Footer ── */
  .foot{position:absolute;left:54px;right:54px;bottom:22px;display:flex;justify-content:space-between;
    align-items:center;font-size:11px;color:var(--tm);border-top:1px solid var(--line);padding-top:10px}
  .foot b{color:var(--ts);font-weight:700}

  @media screen{ .hint{position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:9;
    background:var(--ink);color:#fff;border-radius:999px;padding:10px 20px;font-size:13px;
    box-shadow:0 8px 28px rgba(0,0,0,.35);display:flex;gap:14px;align-items:center}
    .hint button{font:inherit;font-weight:600;background:var(--grad);color:#fff;border:none;border-radius:999px;padding:7px 16px;cursor:pointer}}
  @media print{
    @page{ size:A4; margin:0; }
    html,body{background:#fff}
    .page{margin:0;box-shadow:none;width:auto;min-height:auto}
    .hint{display:none !important}
  }
</style></head>
<body>
  <div class="hint">⬇ Choose <b style="font-weight:700">Save as PDF</b> to download your itinerary
    <button onclick="window.print()">Save / Print</button>
  </div>
  <div class="page">
    <div class="cover">
      <div class="brand"><span class="dot"></span> SONDER</div>
      <div class="kick">${days.length}-day itinerary · ${esc(match)} taste match</div>
      <div class="country">${esc(d.country)}${flag}</div>
      <div class="title serif">${esc(d.name)}</div>
      <div class="tagline">${esc(d.tagline || '')}</div>
      <div class="stats">
        ${stat(match, 'Vibe match')}
        ${stat(d.bestTime || '—', 'Best time')}
        ${stat(d.crowd || '—', 'Crowd')}
        ${stat(d.cost || '—', 'Est. cost')}
        ${stat(d.duration || (days.length + ' days'), 'Duration')}
      </div>
    </div>

    <div class="body">
      ${summary ? `<section class="block"><div class="summary"><div class="lbl">Why this fits you</div>${esc(summary)}</div></section>` : ''}
      ${dishHTML}
      <section class="block">
        <h2 class="block-h">✦ Your day-by-day plan</h2>
        ${daysHTML}
      </section>
    </div>

    <div class="foot">
      <span>Built by <b>SONDER</b> · travel that knows your taste</span>
      <span>Generated ${esc(today)}</span>
    </div>
  </div>
</body></html>`;
  }

  return {
    // Render + open the print/save dialog for a destination key.
    download(key) {
      key = key || (typeof State !== 'undefined' && State.getItineraryKey());
      const html = _buildHTML(key);
      if (!html) { if (typeof Toast !== 'undefined') Toast.show('⚠️ No itinerary to export yet'); return; }

      const d = DATA.destinations[key];
      const w = window.open('', '_blank');

      // Popup blocked → fall back to a hidden iframe and print in-page.
      if (!w) {
        const f = document.createElement('iframe');
        f.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;opacity:0';
        document.body.appendChild(f);
        const doc = f.contentWindow.document;
        doc.open(); doc.write(html); doc.close();
        f.onload = () => { setTimeout(() => { f.contentWindow.focus(); f.contentWindow.print(); }, 500); };
        if (typeof Toast !== 'undefined') Toast.show(`📄 Preparing ${d ? d.name : 'your'} PDF…`);
        return;
      }

      w.document.open(); w.document.write(html); w.document.close();
      // Give fonts/images a beat, then offer the save dialog.
      const fire = () => { try { w.focus(); w.print(); } catch (e) {} };
      if (w.document.readyState === 'complete') setTimeout(fire, 600);
      else w.onload = () => setTimeout(fire, 600);
      if (typeof Toast !== 'undefined') Toast.show(`📄 ${d ? d.name : 'Itinerary'} — choose “Save as PDF”`);
    },
  };
})();
