/* ══════════════════════════════════════════════
   One-time importer: real itineraries for the worldwide
   destinations, sourced from OpenTripMap (free POI API).

   For each imported city it:
     1. geocodes the city  → real lat/lon
     2. pulls top-rated real attractions in radius
     3. builds a day-by-day itinerary from those POIs
        (same shape as the India.csv cities)

   Also emits exact city coordinates so the globe can plot
   real positions instead of country centroids.

   Run: node scripts/import-otm-itineraries.js <OTM_API_KEY>
   Idempotent: re-running only fetches cities not already in
   the output file, so a rate-limit just means "run again".
   ══════════════════════════════════════════════ */

const fs = require('fs');
const path = require('path');

const OTM_KEY = process.argv[2] || process.env.OTM_API_KEY;
if (!OTM_KEY) {
  console.error('Usage: node scripts/import-otm-itineraries.js <OPENTRIPMAP_API_KEY>');
  process.exit(1);
}

const ROOT = path.join(__dirname, '..');
const WORLD_JS = path.join(ROOT, 'js', 'data-worldwide.js');
const OUT_PATH = path.join(ROOT, 'js', 'data-worldwide-itineraries.js');

// ── country name → ISO 3166 alpha-2 (helps geocode disambiguation) ──
const ISO2 = {
  'United States':'us','Mexico':'mx','Italy':'it','Spain':'es','Japan':'jp','Thailand':'th',
  'Canada':'ca','Norway':'no','Morocco':'ma','Greece':'gr','Indonesia':'id','Germany':'de',
  'Australia':'au','Poland':'pl','United Kingdom':'gb','Portugal':'pt','Oman':'om','Netherlands':'nl',
  'Sweden':'se','South Korea':'kr','Turkey':'tr','Jordan':'jo','Tanzania':'tz','China':'cn',
  'New Zealand':'nz','France':'fr','South Africa':'za','Ukraine':'ua','Montenegro':'me',
  'Kyrgyzstan':'kg','Albania':'al','Namibia':'na','Brazil':'br','Cambodia':'kh','Mozambique':'mz',
  'Chile':'cl','Colombia':'co','Croatia':'hr','Panama':'pa','Peru':'pe','Finland':'fi',
  'Sri Lanka':'lk','Slovenia':'si','Malaysia':'my','Philippines':'ph','Argentina':'ar','Georgia':'ge',
  'Laos':'la','Denmark':'dk','Fiji':'fj','Greenland':'gl','Jamaica':'jm','Myanmar':'mm','Belgium':'be',
  'Iceland':'is','Ireland':'ie','Zambia':'zm','Maldives':'mv','American Samoa':'as','Angola':'ao',
  'Barbados':'bb','Benin':'bj','Bosnia and Herzegovina':'ba','Bermuda':'bm','Nepal':'np',
  'Cook Islands':'ck','North Macedonia':'mk','Dominican Republic':'do','Ecuador':'ec','Egypt':'eg',
  'Equatorial Guinea':'gq','Eswatini':'sz','Bulgaria':'bg','San Marino':'sm','Senegal':'sn',
  'Singapore':'sg','Malta':'mt','Guyana':'gy','Vietnam':'vn','Hungary':'hu','Monaco':'mc','Taiwan':'tw',
  'New Caledonia':'nc','Kenya':'ke','Lesotho':'ls','Qatar':'qa','Kazakhstan':'kz','Lithuania':'lt',
  'Mauritius':'mu','Moldova':'md','Suriname':'sr','Nicaragua':'ni','Puerto Rico':'pr','Paraguay':'py',
  'Switzerland':'ch','Sierra Leone':'sl','Quebec':'ca','Réunion':'re','Romania':'ro','Saint Lucia':'lc',
  'São Tomé and Príncipe':'st','Seychelles':'sc','Madagascar':'mg','Togo':'tg','Trinidad and Tobago':'tt',
  'Tunisia':'tn','U.S. Virgin Islands':'vi','Turkmenistan':'tm','Uzbekistan':'uz','Bangladesh':'bd',
  'India':'in',
};

// ── OpenTripMap "kinds" → SONDER timeline category + emoji + human label ──
const KIND_RULES = [
  [/beach/,                         'beach',   '🏖️', 'Beach'],
  [/temple|hindu|buddhist|shinto/,  'temple',  '🛕', 'Sacred site'],
  [/church|cathedral|basilica/,     'temple',  '⛪', 'Church'],
  [/mosque|islam/,                  'temple',  '🕌', 'Mosque'],
  [/monaster|abbey|shrine|religion/,'temple',  '🛕', 'Sacred site'],
  [/museum/,                        'culture', '🏛️', 'Museum'],
  [/castle|fortif|fort_|citadel/,   'ruins',   '🏰', 'Fortress'],
  [/palace/,                        'culture', '🏰', 'Palace'],
  [/archaeolog|ruins|ancient/,      'ruins',   '🏛️', 'Historic site'],
  [/monument|memorial/,             'culture', '🗿', 'Monument'],
  [/view_point|viewpoint/,          'view',    '👁️', 'Viewpoint'],
  [/bridge/,                        'view',    '🌉', 'Bridge'],
  [/tower|skyscraper/,              'view',    '🗼', 'Tower'],
  [/garden|park/,                   'nature',  '🌳', 'Gardens & parks'],
  [/nature_reserve|natural|geolog|cave/, 'nature', '🌿', 'Nature'],
  [/waterfall/,                     'water',   '💦', 'Waterfall'],
  [/lake|river|water|spring/,       'water',   '🌊', 'Waterside'],
  [/mountain|peak|volcano|glacier/, 'mountain','⛰️', 'Peak'],
  [/market|mall|shop/,              'market',  '🧺', 'Market'],
  [/theatre|entertainment|amusement|zoo/, 'city', '🎭', 'Entertainment'],
  [/food|restaurant|winer/,         'food',    '🍽️', 'Food & drink'],
  [/square|plaza|urban|architecture|street/, 'city', '🏙️', 'City landmark'],
];
function classify(kinds) {
  for (const [re, cat, emoji, label] of KIND_RULES) if (re.test(kinds)) return { cat, emoji, label };
  return { cat: 'culture', emoji: '📍', label: 'Landmark' };
}
const OPEN_AIR = new Set(['beach', 'view', 'water', 'nature', 'mountain']);
const TIMES = ['9:00 AM', '1:00 PM', '5:00 PM', '8:00 AM', '12:00 PM', '4:30 PM', '8:30 AM', '11:30 AM', '5:30 PM'];

function readWorldDestinations() {
  // Pull { key: { name, country } } out of the generated worldwide file.
  const src = fs.readFileSync(WORLD_JS, 'utf8');
  const start = src.indexOf('WORLD_DESTINATIONS = ');
  const objStart = src.indexOf('{', start);
  // naive brace-matching to extract the object literal
  let depth = 0, end = -1;
  for (let i = objStart; i < src.length; i++) {
    if (src[i] === '{') depth++;
    else if (src[i] === '}') { depth--; if (depth === 0) { end = i + 1; break; } }
  }
  const objText = src.slice(objStart, end);
  // it's JS (unquoted keys) — eval in a sandboxed Function
  // eslint-disable-next-line no-new-func
  const obj = Function('"use strict"; return (' + objText + ');')();
  const out = {};
  for (const k in obj) out[k] = { name: obj[k].name, country: obj[k].country };
  return out;
}

function readExisting() {
  if (!fs.existsSync(OUT_PATH)) return { itin: {}, coords: {} };
  const src = fs.readFileSync(OUT_PATH, 'utf8');
  const grab = (marker) => {
    const s = src.indexOf(marker);
    if (s < 0) return {};
    const os = src.indexOf('{', s);
    let depth = 0, end = -1;
    for (let i = os; i < src.length; i++) {
      if (src[i] === '{') depth++;
      else if (src[i] === '}') { depth--; if (depth === 0) { end = i + 1; break; } }
    }
    return Function('"use strict"; return (' + src.slice(os, end) + ');')();
  };
  return { itin: grab('WORLD_ITINERARIES = '), coords: grab('WORLD_COORDS = ') };
}

let rateLimited = false;
async function otm(urlPath) {
  if (rateLimited) return null;
  const url = `https://api.opentripmap.com/0.1/en/${urlPath}${urlPath.includes('?') ? '&' : '?'}apikey=${OTM_KEY}`;
  const res = await fetch(url);
  if (res.status === 429) { rateLimited = true; console.error('  ! rate limited — stopping; re-run later to continue'); return null; }
  if (!res.ok) return null;
  return res.json();
}
function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

async function geocode(city, country) {
  const cc = ISO2[country] ? `&country=${ISO2[country]}` : '';
  const j = await otm(`places/geoname?name=${encodeURIComponent(city)}${cc}`);
  if (j && typeof j.lat === 'number' && typeof j.lon === 'number') return { lat: j.lat, lon: j.lon };
  return null;
}

async function topPois(lat, lon) {
  const j = await otm(`places/radius?radius=18000&lon=${lon}&lat=${lat}&rate=2&format=json&limit=60`);
  if (!Array.isArray(j)) return [];
  const seen = new Set();
  return j
    .filter(p => p.name && p.name.trim())
    .filter(p => { const n = p.name.toLowerCase(); if (seen.has(n)) return false; seen.add(n); return true; })
    .map(p => ({ name: p.name.trim(), kinds: p.kinds || '', rate: typeof p.rate === 'number' ? p.rate : parseInt(p.rate) || 1 }))
    .sort((a, b) => b.rate - a.rate)
    .slice(0, 9);
}

function buildItinerary(city, pois) {
  const days = [[], [], []];
  pois.forEach((p, i) => days[i % 3].push(p));
  return days.filter(d => d.length).map((day, di) =>
    day.map((p, si) => {
      const { cat, emoji, label } = classify(p.kinds);
      const note = p.rate >= 7 ? ' A heritage landmark.' : p.rate >= 3 ? ' A highly-rated spot.' : '';
      const desc = `${label} in ${city}.${note}`;
      const cost = OPEN_AIR.has(cat) ? 'Free' : 'Varies';
      return [TIMES[(di * 3 + si) % TIMES.length], emoji, p.name, desc, city, cost, cat];
    })
  );
}

function emit(itin, coords) {
  const unq = obj => JSON.stringify(obj, null, 2).replace(/"([a-zA-Z_][a-zA-Z0-9_]*)":/g, '$1:');
  const out = [
    '/* ══════════════════════════════════════════════',
    '   SONDER — Worldwide itineraries (generated by scripts/import-otm-itineraries.js)',
    `   ${Object.keys(itin).length} cities · real POIs from OpenTripMap`,
    '   Also exposes WORLD_COORDS (real city lat/lon) for the globe.',
    '   ══════════════════════════════════════════════ */',
    '',
    'const WORLD_ITINERARIES = ' + unq(itin) + ';',
    '',
    'const WORLD_COORDS = ' + unq(coords) + ';',
    '',
    'if (typeof Content !== "undefined") Content.addItineraries(WORLD_ITINERARIES);',
    '',
  ].join('\n');
  fs.writeFileSync(OUT_PATH, out, 'utf8');
}

async function main() {
  const targets = readWorldDestinations();
  const { itin, coords } = readExisting();
  const keys = Object.keys(targets).filter(k => !itin[k]);
  console.log(`${Object.keys(targets).length} worldwide cities · ${Object.keys(itin).length} already done · ${keys.length} to fetch`);

  let done = 0, built = 0, skipped = 0;
  for (const key of keys) {
    if (rateLimited) break;
    const { name, country } = targets[key];
    process.stdout.write(`[${done + 1}/${keys.length}] ${name}, ${country} … `);
    const geo = await geocode(name, country);
    await sleep(120);
    if (!geo) { console.log('no geocode ✗'); skipped++; done++; continue; }
    coords[key] = [geo.lat, geo.lon];
    const pois = await topPois(geo.lat, geo.lon);
    await sleep(120);
    if (pois.length < 3) { console.log(`only ${pois.length} POIs ✗`); skipped++; done++;
      // still keep coords for the globe even without an itinerary
      if (done % 15 === 0) emit(itin, coords);
      continue;
    }
    itin[key] = buildItinerary(name, pois);
    built++; done++;
    console.log(`${pois.length} POIs → ${itin[key].length}-day ✓`);
    if (done % 15 === 0) emit(itin, coords);   // checkpoint so a crash/limit keeps progress
  }

  emit(itin, coords);
  console.log(`\nDone. Built ${built} itineraries, skipped ${skipped}. Total itineraries: ${Object.keys(itin).length}, coords: ${Object.keys(coords).length}.`);
  console.log(`Wrote ${OUT_PATH}`);
  if (rateLimited) console.log('Stopped early on rate limit — re-run the same command to continue.');
}

main().catch(e => { console.error(e); process.exit(1); });
