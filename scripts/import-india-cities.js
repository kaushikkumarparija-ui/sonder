/* ══════════════════════════════════════════════
   One-time importer: India.csv → js/data-india-cities.js
   Builds full destination cards + taste vectors + REAL
   3-day itineraries (from actual landmark rows) for the
   handful of Indian cities with enough POI data (>=4 rows)
   to support a genuine multi-stop plan.

   Run: node scripts/import-india-cities.js [PEXELS_API_KEY]
   (key is optional — omit it to use gradient fallback cards)
   ══════════════════════════════════════════════ */

const fs = require('fs');
const path = require('path');

const PEXELS_KEY = process.argv[2] || process.env.PEXELS_API_KEY || null;

const ROOT = path.join(__dirname, '..');
const CSV_PATH = path.join(ROOT, 'India.csv');
const OUT_PATH = path.join(ROOT, 'js', 'data-india-cities.js');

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

function clamp01(n) { return Math.max(0, Math.min(1, n)); }
function slugify(s) { return s.toLowerCase().trim().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, ''); }

// ── Cities with enough real landmark rows (>=4) to build a genuine itinerary ──
const CITY_LIST = ['Delhi', 'Goa', 'Hyderabad', 'Mumbai', 'Kolkata', 'Visakhapatnam', 'Jaipur', 'Ahmedabad', 'Leh', 'Kochi', 'Gangtok'];

// Hand-set (the CSV has no monthly temperature data for India.csv, unlike Worldwide.csv)
const CITY_META = {
  Delhi:         { state: 'Delhi',         climate: 0.55, bestTime: 'Oct–Mar', crowd: 'Very High', cost: '₹18,000', duration: '5 days', emoji: '🏛️', color1: '#2a1500', color2: '#0d1a2e' },
  Goa:           { state: 'Goa',           climate: 0.85, bestTime: 'Nov–Feb', crowd: 'Very High', cost: '₹25,000', duration: '5 days', emoji: '🏖️', color1: '#0a1a2a', color2: '#1a0010' },
  Hyderabad:     { state: 'Telangana',     climate: 0.60, bestTime: 'Oct–Feb', crowd: 'High',      cost: '₹16,000', duration: '4 days', emoji: '🕌', color1: '#1a1000', color2: '#0a0a1a' },
  Mumbai:        { state: 'Maharashtra',   climate: 0.75, bestTime: 'Nov–Feb', crowd: 'Very High', cost: '₹22,000', duration: '5 days', emoji: '🌆', color1: '#0d1a2e', color2: '#1a0a10' },
  Kolkata:       { state: 'West Bengal',   climate: 0.70, bestTime: 'Oct–Feb', crowd: 'High',      cost: '₹15,000', duration: '4 days', emoji: '🚋', color1: '#1a0a2a', color2: '#0a0a1a' },
  Visakhapatnam: { state: 'Andhra Pradesh',climate: 0.78, bestTime: 'Oct–Feb', crowd: 'Moderate',  cost: '₹14,000', duration: '4 days', emoji: '🌊', color1: '#0a1a2a', color2: '#140a1a' },
  Jaipur:        { state: 'Rajasthan',     climate: 0.55, bestTime: 'Oct–Mar', crowd: 'High',      cost: '₹16,000', duration: '4 days', emoji: '🏰', color1: '#2a1500', color2: '#1a0a00' },
  Ahmedabad:     { state: 'Gujarat',       climate: 0.55, bestTime: 'Nov–Feb', crowd: 'Moderate',  cost: '₹14,000', duration: '4 days', emoji: '🕌', color1: '#1a1400', color2: '#2a0a14' },
  Leh:           { state: 'Ladakh',        climate: 0.05, bestTime: 'Jun–Sep', crowd: 'Low',       cost: '₹30,000', duration: '6 days', emoji: '🏔️', color1: '#0d1a2e', color2: '#1a0a10' },
  Kochi:         { state: 'Kerala',        climate: 0.80, bestTime: 'Oct–Mar', crowd: 'Moderate',  cost: '₹18,000', duration: '5 days', emoji: '🛶', color1: '#0a1a14', color2: '#001a1a' },
  Gangtok:       { state: 'Sikkim',        climate: 0.35, bestTime: 'Mar–May', crowd: 'Low',       cost: '₹20,000', duration: '6 days', emoji: '⛰️', color1: '#0a1a2a', color2: '#140a1a' },
};

const ENERGY_SIG = new Set(['Adventure', 'Sports', 'Entertainment', 'Trekking', 'Engineering Marvel']);
const SOCIAL_SIG = new Set(['Market', 'Shopping', 'Entertainment', 'Recreational', 'Food']);

const TYPE_EMOJI = {
  Temple: '🛕', Mosque: '🕌', Church: '⛪', Gurudwara: '🛕', Shrine: '🛕', 'Religious Shrine': '🛕', 'Religious Site': '🛕',
  Fort: '🏰', Palace: '🏰', Museum: '🏛️', Monument: '🗿', Memorial: '🗿', Tomb: '⚰️', Tombs: '⚰️', Mausoleum: '⚰️',
  Beach: '🏖️', Lake: '🌊', Waterfall: '💦', Park: '🌳', 'National Park': '🌳', 'Botanical Garden': '🌿',
  'Wildlife Sanctuary': '🦌', 'Bird Sanctuary': '🦜', Zoo: '🦓', Market: '🧺', Promenade: '🚶', Bridge: '🌉',
  'Suspension Bridge': '🌉', Cave: '🕳️', Valley: '🏞️', 'Mountain Peak': '🏔️', Viewpoint: '👁️', 'Scenic Point': '👁️',
  'Scenic Area': '👁️', Monastery: '🛕', 'Tea Plantation': '🍃', Vineyard: '🍇', Ghat: '🪔', Confluence: '🌊',
  Observatory: '🔭', 'Theme Park': '🎡', 'Amusement Park': '🎡', 'Science': '🔬', 'Film Studio': '🎬',
  Stepwell: '🪜', Landmark: '📍', Orchard: '🌳', 'Cricket Ground': '🏟️', 'Ski Resort': '🎿', 'Adventure Sport': '🪂',
  Trekking: '🥾', 'War Memorial': '🗿', Site: '🏛️', Historical: '🏛️', 'Urban Development Project': '🏙️',
  Cultural: '🎭', 'Gravity Hill': '👁️', Hill: '⛰️', Aquarium: '🐠', Mall: '🛍️',
};
const TYPE_CATEGORY = {
  Temple: 'temple', Mosque: 'temple', Church: 'temple', Gurudwara: 'temple', Shrine: 'temple', 'Religious Shrine': 'temple', 'Religious Site': 'temple', Monastery: 'temple',
  Fort: 'ruins', Palace: 'culture', Museum: 'culture', Monument: 'ruins', Memorial: 'culture', Tomb: 'ruins', Tombs: 'ruins', Mausoleum: 'ruins',
  Beach: 'beach', Lake: 'water', Waterfall: 'water', Park: 'nature', 'National Park': 'nature', 'Botanical Garden': 'nature',
  'Wildlife Sanctuary': 'nature', 'Bird Sanctuary': 'nature', Zoo: 'nature', Market: 'market', Promenade: 'view', Bridge: 'view',
  'Suspension Bridge': 'view', Cave: 'nature', Valley: 'view', 'Mountain Peak': 'mountain', Viewpoint: 'view', 'Scenic Point': 'view',
  'Scenic Area': 'view', 'Tea Plantation': 'nature', Vineyard: 'food', Ghat: 'river', Confluence: 'river',
  Observatory: 'culture', 'Theme Park': 'city', 'Amusement Park': 'city', Science: 'culture', 'Film Studio': 'city',
  Stepwell: 'ruins', Landmark: 'city', Orchard: 'nature', 'Cricket Ground': 'city', 'Ski Resort': 'snow', 'Adventure Sport': 'mountain',
  Trekking: 'mountain', 'War Memorial': 'culture', Site: 'ruins', Historical: 'culture', 'Urban Development Project': 'city',
  Cultural: 'culture', 'Gravity Hill': 'view', Hill: 'mountain', Aquarium: 'nature', Mall: 'city',
};

function fee(n) { return (!n || n === '0') ? 'Free' : `₹${n}`; }

let rateLimited = false;
async function fetchImage(query) {
  if (!PEXELS_KEY || rateLimited) return null;
  const url = `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=1`;
  const res = await fetch(url, { headers: { Authorization: PEXELS_KEY } });
  if (res.status === 429) { rateLimited = true; return null; }
  if (!res.ok) return null;
  const json = await res.json();
  return json.photos?.[0]?.src?.large || null;
}
function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

async function main() {
  const rows = parseCSV(fs.readFileSync(CSV_PATH, 'utf8'));
  const header = rows[0];
  const idx = name => header.indexOf(name);

  const byCity = {};
  for (let i = 1; i < rows.length; i++) {
    const r = rows[i];
    const city = r[idx('City')]?.trim();
    if (!city || !CITY_LIST.includes(city)) continue;
    (byCity[city] = byCity[city] || []).push({
      name: r[idx('Name')]?.trim(),
      type: r[idx('Type')]?.trim(),
      significance: r[idx('Significance')]?.trim(),
      rating: parseFloat(r[idx('Google review rating')]) || 0,
      reviews: parseFloat(r[idx('Number of google review in lakhs')]) || 0,
      feeInr: r[idx('Entrance Fee in INR')]?.trim(),
      hours: parseFloat(r[idx('time needed to visit in hrs')]) || 1,
    });
  }

  const destinations = {};
  const axes = {};
  const itineraries = {};

  for (const city of CITY_LIST) {
    const spots = (byCity[city] || []).sort((a, b) => (b.rating * Math.log(1 + b.reviews)) - (a.rating * Math.log(1 + a.reviews)));
    if (spots.length < 4) { console.log(`Skipping ${city} — only ${spots.length} landmarks`); continue; }

    const key = slugify(city);
    const meta = CITY_META[city];
    const top = spots.slice(0, 9); // up to 3 days × 3 stops, real landmarks only

    // ── taste axes from real Significance/Type distribution ──
    const energyFrac = spots.filter(s => ENERGY_SIG.has(s.significance)).length / spots.length;
    const socialFrac = spots.filter(s => SOCIAL_SIG.has(s.significance)).length / spots.length;
    const foodFrac = spots.filter(s => s.significance === 'Food').length / spots.length;
    const avgReviews = spots.reduce((a, s) => a + s.reviews, 0) / spots.length;
    const avgFee = spots.reduce((a, s) => a + (parseFloat(s.feeInr) || 0), 0) / spots.length;

    axes[key] = {
      energy: clamp01(0.30 + energyFrac * 0.5),
      familiarity: clamp01(0.55 - Math.min(avgReviews / 5, 1) * 0.35),
      social: clamp01(0.30 + socialFrac * 0.5),
      comfort: clamp01(0.45 + Math.min(avgFee / 300, 1) * 0.25),
      climate: meta.climate,
      food: clamp01(0.55 + foodFrac * 0.3),
    };

    // ── real 3-day itinerary, built from actual top-rated landmark rows ──
    const days = [[], [], []];
    top.forEach((s, i) => { days[i % 3].push(s); });
    const TIMES = ['9:00 AM', '1:00 PM', '5:00 PM', '8:00 AM', '12:00 PM', '4:30 PM', '8:30 AM', '11:30 AM', '5:30 PM'];
    itineraries[key] = days.filter(d => d.length).map((day, di) =>
      day.map((s, si) => {
        const emoji = TYPE_EMOJI[s.type] || '📍';
        const cat = TYPE_CATEGORY[s.type] || 'culture';
        const desc = `${s.type} · rated ${s.rating || '–'}★ on Google · ${s.hours}hr visit · ${s.significance} significance.`;
        return [TIMES[(di * 3 + si) % TIMES.length], emoji, s.name, desc, city, fee(s.feeInr), cat];
      })
    );

    process.stdout.write(`${city} (${spots.length} landmarks) … `);
    const img = await fetchImage(`${city} India landmark`);
    console.log(img ? 'image ✓' : 'image ✗ (gradient fallback)');
    await sleep(150);

    const vibes = [...new Set(top.map(s => TYPE_CATEGORY[s.type] || 'culture'))].slice(0, 4);
    const topNames = top.slice(0, 3).map(s => s.name).join(', ');

    destinations[key] = {
      name: city, country: 'India', continent: 'Asia', region: 'India',
      emoji: meta.emoji, color1: meta.color1, color2: meta.color2,
      img: img || null,
      bestTime: meta.bestTime, crowd: meta.crowd, cost: meta.cost, duration: meta.duration,
      tagline: `${spots.length} real landmarks, from ${topNames}.`,
      desc: `A full itinerary built from ${spots.length} verified ${city} landmarks — ${topNames} and more — ranked by real Google review data.`,
      vibes,
      crowdScore: Math.round(clamp01(Math.min(avgReviews / 5, 1)) * 90) + 5,
    };

    console.log(`  → axes`, axes[key]);
  }

  const lines = [];
  lines.push('/* ══════════════════════════════════════════════');
  lines.push('   SONDER — India city import (generated by scripts/import-india-cities.js)');
  lines.push('   Real landmark data from India.csv (Kaggle) — itineraries are built');
  lines.push('   from actual top-rated POIs per city, not hand-authored fiction.');
  lines.push('   ══════════════════════════════════════════════ */');
  lines.push('');
  lines.push('const CITY_DESTINATIONS = ' + JSON.stringify(destinations, null, 2).replace(/"([a-zA-Z_][a-zA-Z0-9_]*)":/g, '$1:') + ';');
  lines.push('');
  lines.push('const CITY_AXES = ' + JSON.stringify(axes, null, 2).replace(/"([a-zA-Z_][a-zA-Z0-9_]*)":/g, '$1:') + ';');
  lines.push('');
  lines.push('const CITY_ITINERARIES = ' + JSON.stringify(itineraries, null, 2).replace(/"([a-zA-Z_][a-zA-Z0-9_]*)":/g, '$1:') + ';');
  lines.push('');
  lines.push('Object.assign(DATA.destinations, CITY_DESTINATIONS);');
  lines.push('if (typeof Taste !== "undefined") Taste.addVectors(CITY_AXES);');
  lines.push('if (typeof Content !== "undefined") Content.addItineraries(CITY_ITINERARIES);');
  lines.push('');

  fs.writeFileSync(OUT_PATH, lines.join('\n'), 'utf8');
  console.log(`\nWrote ${OUT_PATH} — ${Object.keys(destinations).length} cities.`);
}

main().catch(e => { console.error(e); process.exit(1); });
