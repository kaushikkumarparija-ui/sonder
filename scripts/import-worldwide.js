/* ══════════════════════════════════════════════
   One-time importer: Worldwide.csv → js/data-worldwide.js
   Run: node scripts/import-worldwide.js <PEXELS_API_KEY>
   ══════════════════════════════════════════════ */

const fs = require('fs');
const path = require('path');

const PEXELS_KEY = process.argv[2] || process.env.PEXELS_API_KEY;
if (!PEXELS_KEY) {
  console.error('Usage: node scripts/import-worldwide.js <PEXELS_API_KEY>');
  process.exit(1);
}

const ROOT = path.join(__dirname, '..');
const CSV_PATH = path.join(ROOT, 'Worldwide.csv');
const DATA_JS_PATH = path.join(ROOT, 'js', 'data.js');
const OUT_PATH = path.join(ROOT, 'js', 'data-worldwide.js');

// ── Minimal RFC4180 CSV parser (handles quoted fields, embedded commas/quotes) ──
function parseCSV(text) {
  const rows = [];
  let row = [], field = '', inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i], next = text[i + 1];
    if (inQuotes) {
      if (c === '"' && next === '"') { field += '"'; i++; }
      else if (c === '"') { inQuotes = false; }
      else { field += c; }
    } else {
      if (c === '"') inQuotes = true;
      else if (c === ',') { row.push(field); field = ''; }
      else if (c === '\r') { /* skip */ }
      else if (c === '\n') { row.push(field); rows.push(row); row = []; field = ''; }
      else field += c;
    }
  }
  if (field.length || row.length) { row.push(field); rows.push(row); }
  return rows.filter(r => r.length > 1 || r[0] !== '');
}

function slugify(city) {
  return city.toLowerCase().trim()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
}

function existingNames() {
  const src = fs.readFileSync(DATA_JS_PATH, 'utf8');
  const names = new Set();
  const re = /name:\s*'([^']+)'/g;
  let m;
  while ((m = re.exec(src))) names.add(m[1].toLowerCase().trim());
  return names;
}

function clamp01(n) { return Math.max(0, Math.min(1, n)); }

const BUDGET_VAL = { Budget: 0.2, 'Mid-range': 0.55, Luxury: 0.85 };
const BUDGET_COST = { Budget: '₹15,000', 'Mid-range': '₹35,000', Luxury: '₹70,000' };
const DURATION_MAP = { 'Short trip': '3 days', 'One week': '7 days', 'Long trip': '10+ days' };
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const CONTINENT_BY_REGION = {
  europe: 'Europe', asia: 'Asia', africa: 'Africa', oceania: 'Oceania',
  'north america': 'Americas', 'south america': 'Americas', americas: 'Americas',
  'middle east': 'Asia', caribbean: 'Americas',
};
const PALETTE = [
  ['#0d1a2e', '#1a0a10'], ['#1a1000', '#2a0a00'], ['#0a1a14', '#001a1a'],
  ['#1a0a2a', '#0a0a1a'], ['#1a1400', '#2a0a14'], ['#0a1a2a', '#140a1a'],
];

function bestTimeFromTemps(tempsJson) {
  let temps;
  try { temps = JSON.parse(tempsJson); } catch { return 'Year-round'; }
  const months = Object.keys(temps).map(Number).sort((a, b) => a - b);
  let best = months[0], bestDist = Infinity;
  for (const m of months) {
    const avg = temps[m]?.avg;
    if (avg == null) continue;
    const dist = Math.abs(avg - 23); // pleasant reference temp
    if (dist < bestDist) { bestDist = dist; best = m; }
  }
  const next = ((best % 12) + 1);
  return `${MONTHS[best - 1]}–${MONTHS[next - 1]}`;
}

function avgAnnualTemp(tempsJson) {
  try {
    const temps = JSON.parse(tempsJson);
    const avgs = Object.values(temps).map(t => t.avg).filter(n => typeof n === 'number');
    return avgs.reduce((a, b) => a + b, 0) / avgs.length;
  } catch { return 20; }
}

function pickEmoji(scores) {
  const top = Object.entries(scores).sort((a, b) => b[1] - a[1])[0]?.[0];
  return ({
    beaches: '🏖️', nightlife: '🌃', culture: '🏛️', adventure: '⛰️',
    nature: '🌿', wellness: '🧘', cuisine: '🍜', urban: '🏙️', seclusion: '🏝️',
  })[top] || '🌍';
}

function pickColors(idx) { return PALETTE[idx % PALETTE.length]; }

let rateLimited = false;

async function fetchImage(query) {
  if (rateLimited) return null; // already capped this run — skip straight to fallback
  const url = `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=1`;
  const res = await fetch(url, { headers: { Authorization: PEXELS_KEY } });
  if (res.status === 429) { rateLimited = true; return null; }
  if (!res.ok) return null;
  const json = await res.json();
  return json.photos?.[0]?.src?.large || null;
}

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

async function main() {
  const csvText = fs.readFileSync(CSV_PATH, 'utf8');
  const rows = parseCSV(csvText);
  const header = rows[0];
  const idx = name => header.indexOf(name);
  const known = existingNames();

  const destinations = {};
  const axes = {};
  let added = 0, skipped = 0, imgOk = 0, imgFail = 0;

  for (let i = 1; i < rows.length; i++) {
    const r = rows[i];
    if (!r || r.length < header.length - 1) continue;
    const city = r[idx('city')]?.trim();
    const country = r[idx('country')]?.trim();
    if (!city || !country) continue;
    if (known.has(city.toLowerCase().trim())) { skipped++; continue; }

    const region = r[idx('region')]?.trim().toLowerCase();
    const desc = r[idx('short_description')]?.trim();
    const tempsJson = r[idx('avg_temp_monthly')];
    const ideal = r[idx('ideal_durations')];
    const budget = r[idx('budget_level')]?.trim();
    const scores = {
      culture: +r[idx('culture')], adventure: +r[idx('adventure')], nature: +r[idx('nature')],
      beaches: +r[idx('beaches')], nightlife: +r[idx('nightlife')], cuisine: +r[idx('cuisine')],
      wellness: +r[idx('wellness')], urban: +r[idx('urban')], seclusion: +r[idx('seclusion')],
    };

    const key = slugify(city) + '_' + slugify(country);
    if (destinations[key]) { skipped++; continue; } // dup city name across rows

    const [color1, color2] = pickColors(added);
    let durationKey = 'Short trip';
    try { durationKey = JSON.parse(ideal)[0] || durationKey; } catch {}

    const tagline = (desc?.split('. ')[0] || desc || '').slice(0, 100).trim() + (desc && desc.length > 100 ? '…' : '');
    const vibes = Object.entries(scores).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k]) => k);

    process.stdout.write(`[${added + 1}] ${city}, ${country} … `);
    const img = await fetchImage(`${city} ${country} travel`);
    if (img) imgOk++; else imgFail++;
    console.log(img ? 'image ✓' : 'image ✗ (using gradient fallback)');
    await sleep(150);

    destinations[key] = {
      name: city, country, continent: CONTINENT_BY_REGION[region] || 'World', region: country,
      emoji: pickEmoji(scores), color1, color2,
      img: img || null,
      bestTime: bestTimeFromTemps(tempsJson),
      crowd: ['Very High','High','Moderate','Low','Very Low'][Math.round(clamp01(scores.seclusion / 5) * 4)],
      cost: BUDGET_COST[budget] || '₹35,000',
      duration: DURATION_MAP[durationKey] || '5 days',
      tagline,
      desc,
      vibes,
      crowdScore: Math.round(clamp01(1 - scores.seclusion / 5) * 90) + 5,
    };

    axes[key] = {
      energy: clamp01((scores.adventure + scores.nightlife) / 10),
      familiarity: clamp01(scores.seclusion / 5),
      social: clamp01((scores.nightlife + scores.urban) / 10),
      comfort: clamp01(((scores.wellness / 5) + (BUDGET_VAL[budget] ?? 0.5)) / 2),
      climate: clamp01((avgAnnualTemp(tempsJson) + 5) / 40),
      food: clamp01(scores.cuisine / 5),
    };

    added++;
  }

  const lines = [];
  lines.push('/* ══════════════════════════════════════════════');
  lines.push('   SONDER — Worldwide import (generated by scripts/import-worldwide.js)');
  lines.push(`   ${added} destinations · source: Worldwide.csv (Kaggle)`);
  lines.push('   ══════════════════════════════════════════════ */');
  lines.push('');
  lines.push('const WORLD_DESTINATIONS = ' + JSON.stringify(destinations, null, 2).replace(/"([a-zA-Z_][a-zA-Z0-9_]*)":/g, '$1:') + ';');
  lines.push('');
  lines.push('const WORLD_AXES = ' + JSON.stringify(axes, null, 2).replace(/"([a-zA-Z_][a-zA-Z0-9_]*)":/g, '$1:') + ';');
  lines.push('');
  lines.push('Object.assign(DATA.destinations, WORLD_DESTINATIONS);');
  lines.push('if (typeof Taste !== "undefined") Taste.addVectors(WORLD_AXES);');
  lines.push('');

  fs.writeFileSync(OUT_PATH, lines.join('\n'), 'utf8');
  console.log(`\nDone. Added ${added}, skipped ${skipped} duplicates.`);
  console.log(`Images: ${imgOk} fetched, ${imgFail} fell back to gradient.`);
  console.log(`Wrote ${OUT_PATH}`);
}

main().catch(e => { console.error(e); process.exit(1); });
