/* ══════════════════════════════════════════════
   SONDER — Static Data v2
   Real images · 24 destinations (India + World)
   ══════════════════════════════════════════════ */

const DATA = {

  // ══ VIBE CARDS (16) ══
  vibes: [
    { label:"Misty temples at dawn",       emoji:"⛩️", color:"#9b6dff", axes:[['energy',-1],['familiarity',1]] },
    { label:"Neon night markets",           emoji:"🏮", color:"#ff6b9d", axes:[['energy',1],['food',1]] },
    { label:"Sahara dunes at golden hour",  emoji:"🌅", color:"#f5a623", axes:[['climate',1],['energy',-1]] },
    { label:"Cozy mountain cabin",          emoji:"🏔️", color:"#38bdf8", axes:[['climate',-1],['energy',-1],['social',-1]] },
    { label:"Crystal water bungalows",      emoji:"🌊", color:"#00d4b8", axes:[['comfort',1],['climate',1]] },
    { label:"Tango-lit cobblestones",       emoji:"🎭", color:"#ff6b9d", axes:[['social',1],['energy',1]] },
    { label:"Ancient ruins at dusk",        emoji:"🏛️", color:"#f5a623", axes:[['familiarity',1],['energy',-1]] },
    { label:"Dense rainforest canopy",      emoji:"🌿", color:"#00d4b8", axes:[['climate',1],['social',-1]] },
    { label:"Minimalist fjord silence",     emoji:"🗻", color:"#38bdf8", axes:[['energy',-1],['social',-1],['climate',-1]] },
    { label:"Cherry blossom alley",         emoji:"🌸", color:"#ff6b9d", axes:[['familiarity',1],['energy',-1]] },
    { label:"Underground club energy",      emoji:"🎶", color:"#9b6dff", axes:[['energy',1],['social',1]] },
    { label:"Street food at midnight",      emoji:"🍜", color:"#ff8c42", axes:[['food',1],['comfort',-1]] },
    { label:"Cliffside infinity pool",      emoji:"🏖️", color:"#00d4b8", axes:[['comfort',1],['climate',1]] },
    { label:"Bustling medina alley",        emoji:"🧵", color:"#f5a623", axes:[['energy',1],['familiarity',1]] },
    { label:"Snow cabin with fireplace",    emoji:"🔥", color:"#38bdf8", axes:[['climate',-1],['comfort',1],['social',-1]] },
    { label:"Riad courtyard at noon",       emoji:"🏡", color:"#9b6dff", axes:[['energy',-1],['comfort',1]] },
  ],

  // ══ TRAVEL STYLES ══
  travelStyles: [
    { key:'backpacker', emoji:'🎒', name:'Backpacker', desc:'Hostels, street food, local buses', price:'< ₹3,000/day' },
    { key:'midrange',   emoji:'✈️', name:'Mid-range',  desc:'Hotels, sit-down restaurants, some comfort', price:'₹3,000–8,000/day' },
    { key:'splurge',    emoji:'💎', name:'Splurge',    desc:'Boutique stays, fine dining, curated experiences', price:'> ₹8,000/day' },
  ],

  // ══ DESTINATIONS ══
  destinations: {

    /* ─── INDIA ─── */
    spiti: {
      name:'Spiti Valley', country:'India', continent:'Asia', region:'India',
      emoji:'🏔️', color1:'#0d1a2e', color2:'#1a0a10',
      img:'https://images.unsplash.com/photo-1586348943529-beaae6c28db9?w=800&q=80',
      match:'96%', bestTime:'May–Oct', crowd:'Very Low', cost:'₹22,000', duration:'6 days',
      tagline:'The sky feels closer here. By about 4,500 metres.',
      desc:'Dramatic lunar landscape, whitewashed monasteries, and roads that feel like they lead to the edge of the world. Phone signal drops 40km before you arrive. That\'s the point.',
      vibes:['monastery','stark','altitude','adventure'],
      filters:['off-grid','wabi-sabi'],
      badge:'hidden', badgeText:'Hidden gem',
      why:[
        'Familiarity axis at 80% — very few Indians have been here either',
        'Off-grid filter match — no ATMs, no Swiggy, barely any Wi-Fi',
        'Energy axis at 20% — you move at altitude pace or you don\'t move at all',
        'Crowd score 9 — the loneliest beautiful place in India'
      ],
      crowdScore:9,
    },
    hampi: {
      name:'Hampi', country:'India', continent:'Asia', region:'India',
      emoji:'🏛️', color1:'#2a0a00', color2:'#1a1000',
      img:'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&q=80',
      match:'91%', bestTime:'Oct–Feb', crowd:'Low', cost:'₹15,000', duration:'4 days',
      tagline:'Ruins that rise from boulders. A city frozen at 1565.',
      desc:'Vijayanagara Empire ruins scattered across a surreal boulder landscape. Temples, chariot streets, and a river you cross on a circular coracle. Nothing prepares you for how alien it looks.',
      vibes:['ruins','boulders','ancient','magic'],
      filters:['golden-hour','wabi-sabi'],
      badge:'hidden', badgeText:'Underrated',
      why:[
        '"Ancient ruins at dusk" was your #3 vibe card — Hampi IS that card',
        'Beauty in decay identity — 500-year old empire in every frame',
        'Crowd score 31 — tourists exist but the boulders absorb them',
        'Budget-friendly: everything is a coracle ride away'
      ],
      crowdScore:31,
    },
    varanasi: {
      name:'Varanasi', country:'India', continent:'Asia', region:'India',
      emoji:'🪔', color1:'#2a1000', color2:'#0a0a1a',
      img:'https://images.unsplash.com/photo-1561361058-c24cecae35ca?w=800&q=80',
      match:'88%', bestTime:'Nov–Mar', crowd:'High', cost:'₹12,000', duration:'3 days',
      tagline:'Where Hindus come to live, and come to die.',
      desc:'The world\'s oldest living city. At 5am, the ghats fill with devotees, smoke, marigolds. The Ganga Aarti at dusk is hypnotic. It\'s overwhelming on purpose — surrender to it.',
      vibes:['spiritual','ghats','fire','ancient'],
      filters:['golden-hour','alive'],
      badge:'trending', badgeText:'Spiritual',
      why:[
        'Golden hour filter: the aarti fire on the Ganges is literal flames at dusk',
        '"Beauty in decay" identity — Varanasi is raw and unfiltered India',
        'Food adventurer: chaiwala culture, banarasi pan, thandai, chaat',
        'Cultural depth: 3,000 years of uninterrupted civilisation in one city'
      ],
      crowdScore:68,
    },
    jaisalmer: {
      name:'Jaisalmer', country:'India', continent:'Asia', region:'India',
      emoji:'🏜️', color1:'#2a1500', color2:'#1a0a00',
      img:'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&q=80',
      match:'90%', bestTime:'Nov–Feb', crowd:'Medium', cost:'₹20,000', duration:'4 days',
      tagline:'A fort of gold rising from the Thar Desert.',
      desc:'The Golden City. A 12th century fort town where people still live inside the walls. Sand dunes an hour away. Camel safaris at sunset. The city literally glows at dusk.',
      vibes:['desert','golden-hour','fort','camel'],
      filters:['golden-hour'],
      badge:'match', badgeText:'93% match',
      why:[
        '"Sahara dunes at golden hour" was your exact vibe — this IS Rajasthan\'s answer',
        'Golden-hour filter: sandstone fort turns amber at sunset',
        'Anti-tourist: most tourists rush through for dunes; you\'ll stay in the fort',
        'Budget: heritage havelis with rooftop views at ₹800/night'
      ],
      crowdScore:42,
    },
    pondicherry: {
      name:'Pondicherry', country:'India', continent:'Asia', region:'India',
      emoji:'🌺', color1:'#0a1a00', color2:'#1a0010',
      img:'https://images.unsplash.com/photo-1582647509711-c8aa8a8bda71?w=800&q=80',
      match:'87%', bestTime:'Oct–Mar', crowd:'Low', cost:'₹18,000', duration:'3 days',
      tagline:'France\'s colonial gift to South India.',
      desc:'Bougainvillea-draped French Quarter with mustard-yellow walls, pétanque courts, and Tamil fishermen 3 streets away. Bakeries that open at 7am. A slow-life city that rewards zero plans.',
      vibes:['french','slow-life','bougainvillea','cafes'],
      filters:['wabi-sabi','golden-hour'],
      badge:'hidden', badgeText:'Slow life',
      why:[
        '"Riad courtyard at noon" vibe maps directly to Pondicherry\'s French Quarter',
        'Social axis at 30%: this city rewards solo exploration',
        'Food axis: French-Tamil fusion is genuinely distinct and underrated',
        'Very walkable: the entire French Quarter is 2km of colourful streets'
      ],
      crowdScore:33,
    },
    ziro: {
      name:'Ziro Valley', country:'India', continent:'Asia', region:'India',
      emoji:'🌾', color1:'#0a1a0a', color2:'#001a10',
      img:'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80',
      match:'93%', bestTime:'Mar–Oct', crowd:'Very Low', cost:'₹18,000', duration:'5 days',
      tagline:'Rice paddies and Apatani villages. Northeast India, off the map.',
      desc:'Arunachal Pradesh\'s best-kept secret. Rolling green rice terraces, Apatani tribal villages, and a music festival that happens every September. Almost nobody has heard of this.',
      vibes:['tribe','rice-terraces','festivals','northeast'],
      filters:['off-grid'],
      badge:'hidden', badgeText:'Truly hidden',
      why:[
        '93% match on familiarity axis — most people draw a blank at "Ziro"',
        'UNESCO nominated landscape — Apatani agriculture is extraordinary',
        'Off-grid: your phone will work in the town, nowhere else',
        'Crowd score 8 — lower than Spiti. This is the real frontier'
      ],
      crowdScore:8,
    },
    chopta: {
      name:'Chopta', country:'India', continent:'Asia', region:'India',
      emoji:'❄️', color1:'#0a1420', color2:'#141a0a',
      img:'https://images.unsplash.com/photo-1518391846015-55a9cc003b25?w=800&q=80',
      match:'89%', bestTime:'Mar–Jun, Sep–Nov', crowd:'Low', cost:'₹14,000', duration:'3 days',
      tagline:'Uttarakhand\'s mini Switzerland. 2,700m and utterly quiet.',
      desc:'Dense rhododendron forests, the Tungnath temple (highest Shiva temple on earth), and Chandrashila peak at 4,130m. Tourists exist in nearby Kedarnath; they forget about Chopta.',
      vibes:['forest','rhododendron','temple','trekking'],
      filters:['off-grid'],
      badge:'hidden', badgeText:'Undiscovered',
      why:[
        '"Minimalist fjord silence" vibe — Chopta has that same quality of quiet',
        'Anti-tourist: Kedarnath is 45km away and takes all the tourists',
        'Climate axis low (cold): rhododendron forests under snow are extraordinary',
        'Budget-friendly: small dhabas, basic homestays, zero luxury markup'
      ],
      crowdScore:16,
    },
    kutch: {
      name:'Rann of Kutch', country:'India', continent:'Asia', region:'India',
      emoji:'🏜️', color1:'#1a1000', color2:'#0a0a1a',
      img:'https://images.unsplash.com/photo-1547234935-80c7145ec969?w=800&q=80',
      match:'88%', bestTime:'Nov–Feb', crowd:'Medium', cost:'₹16,000', duration:'4 days',
      tagline:'The largest salt desert on earth. At full moon, it glows white.',
      desc:'19,000 sq km of pure white salt desert. During the Rann Utsav, a tent city emerges. Full moon nights are otherworldly — the ground looks like snow, the horizon blurs. Flamingos in the morning.',
      vibes:['salt-desert','full-moon','flamingos','tent-city'],
      filters:['golden-hour'],
      badge:'trending', badgeText:'↑ Rising',
      why:[
        '"Sahara dunes at golden hour" vibe — the Rann is your other-worldly landscape',
        'Golden hour: white salt plains at dusk turn pale pink and lavender',
        'Cultural layer: Kutchi embroidery villages are extraordinary craft heritage',
        'Flamingos in January — unexpected wildlife in a desert feels surreal'
      ],
      crowdScore:44,
    },
    mawlynnong: {
      name:'Mawlynnong', country:'India', continent:'Asia', region:'India',
      emoji:'🌿', color1:'#0a1a0a', color2:'#001a20',
      img:'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=800&q=80',
      match:'92%', bestTime:'Nov–May', crowd:'Low', cost:'₹12,000', duration:'3 days',
      tagline:'Asia\'s cleanest village. Living root bridges that are 500 years old.',
      desc:'Meghalaya\'s gem. A village so clean locals sweep 5 times a day. Living root bridges grown by the Khasi tribe across rivers. Bamboo tree houses. The east\'s answer to fairy tales.',
      vibes:['root-bridges','khasi','pristine','northeast'],
      filters:['off-grid','wabi-sabi'],
      badge:'hidden', badgeText:'Hidden gem',
      why:[
        '"Dense rainforest canopy" was your vibe — Mawlynnong IS that card in real life',
        '92% match on social (solo) — this is a place you explore at your own pace',
        'Budget: extremely affordable, entire village is community-run',
        'Crowd score 14 — it\'s famous within India but not yet tourist-saturated'
      ],
      crowdScore:14,
    },
    majuli: {
      name:'Majuli Island', country:'India', continent:'Asia', region:'India',
      emoji:'🛶', color1:'#0a1a10', color2:'#1a0a00',
      img:'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80',
      match:'90%', bestTime:'Oct–Mar', crowd:'Very Low', cost:'₹10,000', duration:'4 days',
      tagline:'The world\'s largest river island. Also the most peaceful place in India.',
      desc:'The Brahmaputra\'s enormous freshwater island. Satras (Vaishnavite monasteries), mask-making, and a cycle pace of life. You get here by ferry. There is no other way.',
      vibes:['island','ferry','monastery','craft'],
      filters:['off-grid','wabi-sabi'],
      badge:'hidden', badgeText:'Off the map',
      why:[
        'Off-grid filter: you arrive by ferry, leave by ferry, nothing else',
        '"Misty temples at dawn" vibe — Assamese Satras at 6am match exactly',
        'Social axis at 15%: Majuli forces you to slow down and be alone',
        'Crowd score 6 — the single lowest of all our destinations'
      ],
      crowdScore:6,
    },
    udaipur: {
      name:'Udaipur', country:'India', continent:'Asia', region:'India',
      emoji:'🛶', color1:'#2a1840', color2:'#3a1020',
      img:'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800&q=80',
      match:'89%', bestTime:'Oct–Mar', crowd:'Medium', cost:'₹24,000', duration:'3 days',
      tagline:'A city of palaces floating on lakes.',
      desc:'The "City of Lakes" — marble palaces, mirror-walled halls and boat rides on Pichola as the whole skyline turns amber at dusk. Rajasthan\'s most romantic city.',
      vibes:['palaces','lakes','golden-hour','heritage'],
      filters:['golden-hour'],
      badge:'match', badgeText:'89% match',
      why:[
        'Comfort axis high — heritage havelis and lake-view rooftops',
        '"Sahara dunes at golden hour" energy — the palaces glow at dusk',
        'Climate warm: long, dry, sunlit winters',
        'Walkable old city wrapped around the water'
      ],
      crowdScore:58,
    },
    coorg: {
      name:'Coorg', country:'India', continent:'Asia', region:'India',
      emoji:'☕', color1:'#0a2018', color2:'#10180a',
      img:'https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?w=800&q=80',
      match:'87%', bestTime:'Oct–Mar', crowd:'Low', cost:'₹16,000', duration:'3 days',
      tagline:'Coffee hills wrapped in monsoon mist.',
      desc:'Karnataka\'s "Scotland of India" — rolling coffee and spice estates, waterfalls in the forest, and slow plantation mornings that smell of cardamom and rain.',
      vibes:['coffee','hills','waterfalls','forest'],
      filters:['off-grid','wabi-sabi'],
      badge:'hidden', badgeText:'Slow hills',
      why:[
        'Energy axis low — plantation mornings move at coffee pace',
        'Wabi-sabi: misty estates and weathered colonial bungalows',
        'Off-grid: deep estate stays with patchy signal',
        'Social axis solo-friendly — long quiet walks'
      ],
      crowdScore:35,
    },
    rishikesh: {
      name:'Rishikesh', country:'India', continent:'Asia', region:'India',
      emoji:'🧘', color1:'#0a1a28', color2:'#1a1400',
      img:'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=800&q=80',
      match:'86%', bestTime:'Sep–Nov, Feb–Apr', crowd:'Medium', cost:'₹14,000', duration:'3 days',
      tagline:'Yoga at dawn, rapids by noon.',
      desc:'Where the Ganga leaves the Himalayas — riverside yoga shalas, suspension bridges, white-water rafting and the Beatles\' old ashram, all in one green valley.',
      vibes:['ganga','yoga','rafting','spiritual'],
      filters:['alive'],
      badge:'trending', badgeText:'↑ Rising',
      why:[
        'Energy axis lifted — rapids, treks and aarti in a single day',
        'Social axis mid — ashram community and café culture',
        'Budget-friendly: shalas and homestays for very little',
        '"Alive" filter — the riverfront hums morning to night'
      ],
      crowdScore:62,
    },
    gokarna: {
      name:'Gokarna', country:'India', continent:'Asia', region:'India',
      emoji:'🏖️', color1:'#0a1a20', color2:'#1a1000',
      img:'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?w=800&q=80',
      match:'88%', bestTime:'Oct–Mar', crowd:'Low', cost:'₹12,000', duration:'3 days',
      tagline:'A temple town with hidden cliff coves.',
      desc:'Karnataka\'s answer to Goa, minus the noise — an ancient pilgrim town and a chain of hike-only beaches (Om, Half Moon, Paradise) strung along the cliffs.',
      vibes:['beaches','temple-town','cliffs','quiet'],
      filters:['off-grid','golden-hour'],
      badge:'hidden', badgeText:'Hidden coves',
      why:[
        'Climate axis tropical — warm sea and palm shade',
        'Off-grid: the best beaches are reachable only on foot',
        'Social axis low — coves you can have almost to yourself',
        'Golden hour: the cliff path frames every sunset'
      ],
      crowdScore:40,
    },
    munnar: {
      name:'Munnar', country:'India', continent:'Asia', region:'India',
      emoji:'🍃', color1:'#0a2014', color2:'#0a1620',
      img:'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800&q=80',
      match:'87%', bestTime:'Sep–Mar', crowd:'Medium', cost:'₹17,000', duration:'3 days',
      tagline:'Endless tea slopes under cloud seas.',
      desc:'Kerala\'s high-range hill station — emerald tea carpets rolling to the horizon, shola forests with Nilgiri tahr, and sunrises above a sea of cloud at Top Station.',
      vibes:['tea','hills','clouds','nature'],
      filters:['wabi-sabi','off-grid'],
      badge:'hidden', badgeText:'Tea country',
      why:[
        'Energy axis low — green, quiet, slow-breathing hills',
        'Climate axis cool — misty mornings and crisp air',
        'Wabi-sabi: weathered estates and cloud-wrapped ridges',
        'Nature-first: trails, lakes and waterfalls everywhere'
      ],
      crowdScore:55,
    },

    /* ─── FOREIGN — EXPLORED ─── */
    kyoto: {
      name:'Kyoto', country:'Japan', continent:'Asia', region:'Asia',
      emoji:'🌸', color1:'#1a0a2e', color2:'#2d1b00',
      img:'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=800&q=80',
      match:'94%', bestTime:'Nov–Apr', crowd:'Medium', cost:'₹65,000', duration:'5 days',
      tagline:'Where time moves differently.',
      desc:'Ancient temples hidden behind bamboo groves. A city that rewards the slow traveler. You\'ll spend mornings in misty gardens and evenings eating ramen at counters with three stools.',
      vibes:['wabi-sabi','temples','slow life','street food'],
      filters:['wabi-sabi','golden-hour'],
      badge:'match', badgeText:'94% match',
      why:[
        'Familiarity axis at 75% — Kyoto\'s hidden alleys reward exactly your kind of curious',
        'Energy axis low (28%) — slow mornings, contemplative walks, temple silence',
        'Food axis at 83% adventurous — kaiseki, izakayas, and ₹200 ramen counters',
        'Wabi-sabi aesthetic matches 3 of your top 4 vibe cards'
      ],
      crowdScore:55,
    },
    marrakech: {
      name:'Marrakech', country:'Morocco', continent:'Africa', region:'Africa',
      emoji:'🏮', color1:'#2a0a00', color2:'#1a1000',
      img:'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=800&q=80',
      match:'86%', bestTime:'Oct–Dec', crowd:'High', cost:'₹42,000', duration:'4 days',
      tagline:'Controlled chaos. Beautiful surrender.',
      desc:'The medina will disorient you. That\'s the point. Let yourself get lost in souks, riads, and alleyways that smell of saffron and leather.',
      vibes:['medina','chaos','color','architecture'],
      filters:['alive','neon-nights'],
      badge:'trending', badgeText:'Trending',
      why:[
        '"Beauty in decay" vibe — Marrakech is ancient walls, cracked tiles, worn brass',
        'Food adventurer at 83% — the night market Jemaa el-Fnaa is your destiny',
        'Riad courtyard card selection signals you specifically want this layered chaos',
        'Mid-range budget: riads at ₹2,500/night with rooftop breakfast'
      ],
      crowdScore:71,
    },
    tbilisi: {
      name:'Tbilisi', country:'Georgia', continent:'Asia', region:'Europe/Asia',
      emoji:'🏯', color1:'#0a001a', color2:'#001a0a',
      img:'https://images.unsplash.com/photo-1565008576549-57569a49371d?w=800&q=80',
      match:'89%', bestTime:'Apr–Jun, Sep–Nov', crowd:'Low', cost:'₹35,000', duration:'5 days',
      tagline:'Where Soviet meets ancient wine culture.',
      desc:'Bakeries spilling onto sidewalks at 7am. Sulphur baths beneath the old city. Techno clubs in abandoned factories. Wine older than civilization.',
      vibes:['unexpected','architecture','food','nightlife'],
      filters:['alive'],
      badge:'trending', badgeText:'↑ Rising',
      why:[
        'Familiarity at 75% (unknown) — Georgia is the ultimate "where?" destination',
        'Food adventurer: Georgian cuisine is wildly underrated and your kind of weird',
        'Budget matches: Tbilisi is extraordinarily cheap for what it offers',
        'Crowd score 22 — you\'ll have the sulphur baths nearly to yourself'
      ],
      crowdScore:22,
    },
    milos: {
      name:'Milos', country:'Greece', continent:'Europe', region:'Europe',
      emoji:'🏝️', color1:'#0a0010', color2:'#001020',
      img:'https://images.unsplash.com/photo-1533104816931-20fa691ff6ca?w=800&q=80',
      match:'97%', bestTime:'Jun–Sep', crowd:'Low', cost:'₹72,000', duration:'4 days',
      tagline:'Santorini, minus the Instagram queue.',
      desc:'Same volcanic whites and blues. Same Aegean light. But Milos has what Santorini lost years ago: silence. Catacombs, crystal coves, a harbor where you recognize the faces.',
      vibes:['volcanic','swimming','quiet','Greek island'],
      filters:['off-grid'],
      badge:'hidden', badgeText:'Before it blows up',
      why:[
        '97% vibe match — your highest of any destination in our database',
        'Anti-tourist identity: Milos is the Santorini Instagram hasn\'t found',
        'Crowd score 24 vs. Santorini\'s 94 — same aesthetic, ⅓ the people',
        'Climate axis 62% warm + golden hour vibe = Aegean sunsets, yours alone'
      ],
      crowdScore:24,
    },
    oaxaca: {
      name:'Oaxaca', country:'Mexico', continent:'Americas', region:'Americas',
      emoji:'🎭', color1:'#1a0a00', color2:'#0a0a1a',
      img:'https://images.unsplash.com/photo-1518638150340-f706e86654de?w=800&q=80',
      match:'85%', bestTime:'Oct–Dec', crowd:'Medium', cost:'₹48,000', duration:'5 days',
      tagline:'Where mezcal meets mole and murals.',
      desc:'A city where every wall is painted, every meal is a ritual, and mezcal flows like conversation. Day of the Dead is unmatched anywhere on earth.',
      vibes:['street food','color','mezcal','cultural'],
      filters:['alive','golden-hour'],
      badge:'trending', badgeText:'↑ Rising',
      why:[
        'Food axis at 83% — Oaxaca is the street food capital of Mexico',
        '"Beauty in decay" maps perfectly to crumbling colonial architecture',
        'Rising velocity (+160%) but crowd score still moderate (38)',
        'Budget-friendly: ₹600 dinners that rival ₹5,000 restaurants elsewhere'
      ],
      crowdScore:38,
    },
    setubal: {
      name:'Setúbal', country:'Portugal', continent:'Europe', region:'Europe',
      emoji:'🌊', color1:'#0a1a30', color2:'#1a2a0a',
      img:'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=800&q=80',
      match:'91%', bestTime:'Sep–Nov', crowd:'Low', cost:'₹55,000', duration:'4 days',
      tagline:'The Alentejo coast, uncrowded.',
      desc:'Dramatic limestone cliffs, turquoise Atlantic water, and a fishing town that doesn\'t know tourists exist yet. Get here before the algorithm does.',
      vibes:['cliffs','seafood','quiet','anti-tourist'],
      filters:['off-grid'],
      badge:'hidden', badgeText:'Hidden gem',
      why:[
        'Social axis at 20% (solo) — Setúbal is empty beaches and solitary cliff walks',
        'Off-grid is your #2 filter — this place barely has Wi-Fi',
        'Seafood capital of Portugal maps to your street food adventurer identity',
        'Crowd score only 18 — you\'ll feel like you discovered it'
      ],
      crowdScore:18,
    },
    chiang_mai: {
      name:'Chiang Mai', country:'Thailand', continent:'Asia', region:'Asia',
      emoji:'⛩️', color1:'#1a0a10', color2:'#0a1a0a',
      img:'https://images.unsplash.com/photo-1528181304800-259b08848526?w=800&q=80',
      match:'90%', bestTime:'Nov–Feb', crowd:'Medium', cost:'₹28,000', duration:'5 days',
      tagline:'The north knows. The south shows.',
      desc:'Old city walls, 300 temples, night markets that make Bangkok look like an appetizer, and a coffee culture born in the mountains.',
      vibes:['temples','food','mountains','culture'],
      filters:['wabi-sabi','golden-hour'],
      badge:'match', badgeText:'90% match',
      why:[
        'Misty temples at dawn was your #1 card — Chiang Mai IS that card',
        'Food axis 83% — northern Thai cuisine is criminally underrated',
        'Budget-backpacker heaven: ₹1,200/day covers everything beautifully',
        'Crowd score 44 — still manageable, still authentic'
      ],
      crowdScore:44,
    },

    /* ─── FOREIGN — UNEXPLORED ─── */
    kotor: {
      name:'Kotor', country:'Montenegro', continent:'Europe', region:'Europe',
      emoji:'🏰', color1:'#0a0a20', color2:'#0a1a10',
      img:'https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?w=800&q=80',
      match:'92%', bestTime:'May–Oct', crowd:'Low', cost:'₹52,000', duration:'4 days',
      tagline:'Medieval walls. Adriatic water. Zero Instagram noise.',
      desc:'A Venetian walled city tucked into a bay that looks too perfect to be real. Hike above it to a fortress. The whole bay is a UNESCO site. Almost nobody outside Europe has been here.',
      vibes:['medieval','adriatic','bay','walls'],
      filters:['wabi-sabi','off-grid'],
      badge:'hidden', badgeText:'Before it blows up',
      why:[
        'Familiarity axis 78%: most people can\'t find Montenegro on a map',
        '"Ancient ruins at dusk" vibe — Byzantine walls lit golden at sunset',
        'Anti-tourist: Dubrovnik is 2 hours away and takes all the tourists',
        'Crowd score 19 — the Adriatic coast without the Airbnb prices'
      ],
      crowdScore:19,
    },
    musandam: {
      name:'Musandam', country:'Oman', continent:'Asia', region:'Middle East',
      emoji:'⛵', color1:'#0a1a2a', color2:'#001a10',
      img:'https://images.unsplash.com/photo-1550699026-4114bbf4fb49?w=800&q=80',
      match:'88%', bestTime:'Oct–Apr', crowd:'Very Low', cost:'₹45,000', duration:'4 days',
      tagline:'The Norway of Arabia. No one has been here.',
      desc:'Dramatic fjords carved into limestone mountains on the tip of the Arabian Peninsula. Dhow boats. Crystal water. Dolphin pods at sunrise. You need a permit just to enter.',
      vibes:['fjords','dhow','dolphins','permit-zone'],
      filters:['off-grid'],
      badge:'hidden', badgeText:'Permit required',
      why:[
        '"Minimalist fjord silence" vibe — these ARE fjords, in Arabia',
        'Off-grid: you need an Omani permit, most tourists don\'t bother',
        'Crowd score 7 — second lowest of all foreign destinations',
        'Dhow overnight trips are extraordinary: camping on a wooden sailboat'
      ],
      crowdScore:7,
    },
    kyrgyzstan: {
      name:'Kyrgyzstan', country:'Kyrgyzstan', continent:'Asia', region:'Central Asia',
      emoji:'🏕️', color1:'#0a0a1a', color2:'#0a1a0a',
      img:'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80',
      match:'86%', bestTime:'Jun–Sep', crowd:'Very Low', cost:'₹38,000', duration:'7 days',
      tagline:'The Himalayas, before the internet found them.',
      desc:'Nomadic yurt stays at 3,000m, horse trekking across Song Kol Lake, and landscapes that look like they\'ve never been photographed. Because they almost haven\'t.',
      vibes:['nomadic','yurt','horseback','alpine'],
      filters:['off-grid'],
      badge:'hidden', badgeText:'Frontier travel',
      why:[
        'Familiarity axis 90% — almost no travellers from India come here',
        'Off-grid: yurt stays, no running water, stars at 3,000m',
        '"Snow cabin with fireplace" vibe mapped to yurt winter experience',
        'Crowd score 5 — the least crowded destination in our database'
      ],
      crowdScore:5,
    },
    albania: {
      name:'Albanian Riviera', country:'Albania', continent:'Europe', region:'Europe',
      emoji:'🏖️', color1:'#0a0010', color2:'#001520',
      img:'https://images.unsplash.com/photo-1594911772125-07fc7a2d8d9f?w=800&q=80',
      match:'87%', bestTime:'Jun–Sep', crowd:'Low', cost:'₹44,000', duration:'5 days',
      tagline:'The Mediterranean coast Europe forgot about.',
      desc:'50km of pristine coastline that nobody outside Albania has really discovered yet. Clear turquoise water, cliff-hanging villages, and the cheapest seafood in all of Europe.',
      vibes:['riviera','cliff-village','seafood','unknown'],
      filters:['off-grid'],
      badge:'hidden', badgeText:'Secret coast',
      why:[
        '"Crystal water bungalows" vibe — the water is genuinely crystal here',
        'Anti-tourist identity: your Albanian friends won\'t believe you went',
        'Budget-hero: ₹600 for the best grilled octopus of your life',
        'Crowd score 13 — even in peak summer, not crowded by EU standards'
      ],
      crowdScore:13,
    },
    azores: {
      name:'Azores', country:'Portugal', continent:'Europe', region:'Europe',
      emoji:'🌋', color1:'#001a10', color2:'#001020',
      img:'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800&q=80',
      match:'89%', bestTime:'Apr–Sep', crowd:'Low', cost:'₹68,000', duration:'6 days',
      tagline:'Iceland and Hawaii had a Portuguese baby.',
      desc:'9 volcanic islands in the middle of the Atlantic. Crater lakes, thermal springs you swim in, whale watching from shore, and hydrangeas lining every road. Only 4 hours from Lisbon.',
      vibes:['volcanic','crater-lakes','whales','atlantic'],
      filters:['off-grid'],
      badge:'hidden', badgeText:'Atlantic secret',
      why:[
        '"Cozy mountain cabin" + "Crystal water bungalows" both satisfied here',
        'Off-grid: outside São Miguel, the other islands are nearly empty',
        'Anti-tourist: even Europeans forget the Azores are part of Portugal',
        'Whale watching from the shore — nowhere else in the world'
      ],
      crowdScore:21,
    },
    luang_prabang: {
      name:'Luang Prabang', country:'Laos', continent:'Asia', region:'Asia',
      emoji:'🛕', color1:'#1a0a00', color2:'#001a10',
      img:'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=800&q=80',
      match:'93%', bestTime:'Nov–Apr', crowd:'Low', cost:'₹32,000', duration:'5 days',
      tagline:'The town that makes you believe in slow mornings.',
      desc:'A UNESCO town where monks walk in procession at 5:30am, French baguettes cost ₹30, and the Mekong sunsets are the best you\'ll see anywhere. Cheaper than Chiang Mai. Quieter than anywhere.',
      vibes:['monks','mekong','french','sunrise'],
      filters:['wabi-sabi','golden-hour'],
      badge:'hidden', badgeText:'Asia\'s best-kept',
      why:[
        '"Misty temples at dawn" — the alms-giving procession at 5:30am is exactly that card',
        'Food axis: French colonial baguettes + Lao khao soi = your food paradise',
        'Social axis 20%: this is a contemplative, solo-perfect town',
        'Budget: everything costs 40% less than Thailand next door'
      ],
      crowdScore:27,
    },
    faroe: {
      name:'Faroe Islands', country:'Denmark', continent:'Europe', region:'Europe',
      emoji:'🏔️', color1:'#0a1a10', color2:'#001a2a',
      img:'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&q=80',
      match:'88%', bestTime:'Jun–Aug', crowd:'Low', cost:'₹1,10,000', duration:'5 days',
      tagline:'Dramatic. Raw. Utterly alone.',
      desc:'18 volcanic islands. More sheep than people. Cliffs that fall into clouds. This is where silence has a sound.',
      vibes:['dramatic','solitude','raw','nature'],
      filters:['off-grid'],
      badge:'match', badgeText:'88% match',
      why:[
        'Social axis at 20% — the Faroes have more puffins than tourists',
        'Off-grid is your #2 filter — there is nothing to do except exist in landscape',
        'Climate axis leans cold/alpine — these misty green cliffs are your weather',
        'Familiarity at 75% — most people can\'t point to this on a map'
      ],
      crowdScore:12,
    },
    bali: {
      name:'Bali', country:'Indonesia', continent:'Asia', region:'Asia',
      emoji:'🌴', color1:'#0a2018', color2:'#1a1400',
      img:'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80',
      match:'84%', bestTime:'Apr–Oct', crowd:'High', cost:'₹55,000', duration:'5 days',
      tagline:'Terraced green, volcano sunrises, clifftop fire.',
      desc:'The classic for a reason — UNESCO rice terraces, a sunrise volcano trek, water temples and clifftop Kecak dances, with Nusa Penida\'s cliffs a boat ride away.',
      vibes:['rice-terraces','volcano','temples','beaches'],
      filters:['golden-hour','alive'],
      badge:'trending', badgeText:'Iconic',
      why:[
        'Climate axis tropical — warm, green and lush year-round',
        'Social + comfort lean high: easy to travel, easy to meet people',
        '"Crystal water" and "misty temples" vibes both land here',
        'Golden hour: Batur sunrise and Uluwatu sunset bookend the day'
      ],
      crowdScore:80,
    },
  },

  // ══ TASTE AXES ══
  tasteAxesConfig: [
    { key:'energy',      label:'Energy',      low:'Still',       high:'Chaotic',   grad:'linear-gradient(90deg,#a374ff,#ff5a91)' },
    { key:'familiarity', label:'Familiarity',  low:'Safe',        high:'Unknown',   grad:'linear-gradient(90deg,#00e5c8,#38d8ff)' },
    { key:'social',      label:'Social',       low:'Solo',        high:'Social',    grad:'linear-gradient(90deg,#ffb300,#ff7a3d)' },
    { key:'comfort',     label:'Comfort',      low:'Roughing it', high:'Luxury',    grad:'linear-gradient(90deg,#a374ff,#ffb300)' },
    { key:'climate',     label:'Climate',      low:'Cold',        high:'Tropical',  grad:'linear-gradient(90deg,#38d8ff,#ffb300)' },
    { key:'food',        label:'Food',         low:'Familiar',    high:'Adventurous',grad:'linear-gradient(90deg,#ff7a3d,#ff5a91)' },
  ],

  // ══ TOP VIBES ══
  topVibes: [
    { emoji:'🌅', name:'Golden hour seeker',   desc:'You consistently gravitate to warm light, dusk, transitions', pct:92 },
    { emoji:'🏚️', name:'Beauty in decay',      desc:'Abandoned, worn, patinated — you find poetry in age', pct:87 },
    { emoji:'🍜', name:'Street food adventurer', desc:'Hole in the wall over hotel restaurant, every time', pct:83 },
    { emoji:'🌿', name:'Soft solitude',         desc:'You linger in empty spaces. You chose the quieter room.', pct:79 },
  ],

  // ══ FEED ORDERING ══
  // For You / Trending are re-ranked live by the taste engine; these are the
  // candidate pools. India and World rails list every destination in each set.
  feedForYou:   ['spiti','hampi','kyoto','milos','chopta','luang_prabang','kotor','udaipur','bali','gokarna'],
  feedTrending: ['varanasi','tbilisi','oaxaca','marrakech','kyrgyzstan','rishikesh','bali'],
  feedIndia:    ['spiti','hampi','varanasi','jaisalmer','pondicherry','ziro','chopta','kutch','mawlynnong','majuli','udaipur','coorg','rishikesh','gokarna','munnar'],
  feedUnexplored: ['kyoto','marrakech','tbilisi','milos','oaxaca','setubal','chiang_mai','kotor','musandam','kyrgyzstan','albania','azores','luang_prabang','faroe','bali'],

};
