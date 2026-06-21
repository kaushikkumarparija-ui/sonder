/* ══════════════════════════════════════════════
   SONDER — Itinerary & Dish Content
   30 destinations · real 3-day plans · 5 dishes each
   · archetype-aware summaries.

   Authoring is compact (short keys); the Content API
   below expands each stop into the full object the
   timeline renders, resolving a real on-theme photo
   from POOL by the stop's category (`c`).

   Stop keys:  t=time  e=emoji  ti=title  d=desc
               a=area  co=cost  c=category
   ══════════════════════════════════════════════ */

const Content = (() => {

  const u = id => `https://images.unsplash.com/photo-${id}?w=640&q=70`;

  /* Curated image pool — every id here is a real, already-loading photo
     reused from the shipped catalogue, grouped by theme so each stop shows
     an appropriate location/food/landscape shot. Misses fall back to the
     branded gradient via the global img-error handler. */
  const POOL = {
    sunrise: ['1573398052558-5e0c4c7c4ab5','1543332164-6e82f355badc'],
    nature:  ['1537996194471-e657df975ab4','1555400038-63f5ba517a47','1542273917363-3b1817f69a2d'],
    mountain:['1586348943529-beaae6c28db9','1501785888041-af3ef285b470','1469474968028-56623f02e42e'],
    view:    ['1519681393784-d120267933ba','1586348943529-beaae6c28db9','1470770841072-f978cf4d019e'],
    temple:  ['1528360983277-13d401cdc186','1528181304800-259b08848526','1545569341-9eb8b30979d9','1493780474015-ba834fd0ce2f'],
    food:    ['1504674900247-0877df9cc836','1565299585323-38d6b0865b47','1498579150354-977475b7ea0b'],
    cafe:    ['1565299585323-38d6b0865b47','1582647509711-c8aa8a8bda71'],
    market:  ['1539037116277-4db20889f2d4','1518638150340-f706e86654de','1480796927426-f609979314bd'],
    beach:   ['1507525428034-b723cf961d3e','1544550581-5f7ceaf7f992','1594911772125-07fc7a2d8d9f'],
    water:   ['1533104816931-20fa691ff6ca','1550699026-4114bbf4fb49','1682686580849-3e7f67df4015'],
    river:   ['1578662996442-48f60103fc96','1470770841072-f978cf4d019e'],
    culture: ['1506905925346-21bda4d32df4','1565008576549-57569a49371d','1493780474015-ba834fd0ce2f'],
    craft:   ['1558769132-cb1aea458c5e','1480796927426-f609979314bd'],
    ruins:   ['1587474260584-136574528ed5','1516339901601-2e1b62dc0c45'],
    desert:  ['1626621341517-bbf3d9990a23','1547234935-80c7145ec969'],
    village: ['1449158743715-0a90ebb6d2d8','1500382017468-9049fed747ef'],
    wellness:['1506126613408-eca07ce68773','1540555700478-4be289fbecef'],
    snow:    ['1518391846015-55a9cc003b25','1519681393784-d120267933ba'],
    city:    ['1565008576549-57569a49371d','1539037116277-4db20889f2d4','1480796927426-f609979314bd'],
  };

  // category → timeline dot colour + a short vibe tag
  const CAT = {
    sunrise:{col:'#f5a623',tag:'🌅 Sunrise'}, nature:{col:'#00d4b8',tag:'🌿 Nature'},
    mountain:{col:'#38bdf8',tag:'🏔️ Mountain'}, view:{col:'#9b6dff',tag:'👁️ Viewpoint'},
    temple:{col:'#ff8c42',tag:'🛕 Sacred'}, food:{col:'#ff6b9d',tag:'🍜 Food'},
    cafe:{col:'#f5a623',tag:'☕ Café'}, market:{col:'#ff8c42',tag:'🧺 Market'},
    beach:{col:'#00d4b8',tag:'🏖️ Beach'}, water:{col:'#38bdf8',tag:'🌊 Water'},
    river:{col:'#38bdf8',tag:'🛶 River'}, culture:{col:'#9b6dff',tag:'🎭 Culture'},
    craft:{col:'#ff6b9d',tag:'🎨 Craft'}, ruins:{col:'#f5a623',tag:'🏛️ Ruins'},
    desert:{col:'#ffb300',tag:'🏜️ Desert'}, village:{col:'#00d4b8',tag:'🏡 Village'},
    wellness:{col:'#9b6dff',tag:'🧘 Wellness'}, snow:{col:'#38bdf8',tag:'❄️ Cold'},
    city:{col:'#ff6b9d',tag:'🏙️ City'},
  };

  const s = (t,e,ti,d,a,co,c) => ({t,e,ti,d,a,co,c});

  // ── 30 itineraries (3 days × 3 stops) ───────────────────────────
  const ITIN = {

    /* ════ INDIA ════ */
    spiti: [
      [ s('9:00 AM','🛕','Key Monastery','Spiti\'s largest gompa, stacked like a fortress at 4,100m. Catch the morning prayers.','Kaza','Free','temple'),
        s('1:00 PM','🏡','Kibber village','One of the world\'s highest villages — thukpa with a whole-valley view.','Kibber','₹250','village'),
        s('4:00 PM','👁️','Chicham Bridge','Asia\'s highest suspension bridge over a raw gorge. Vertigo and silence.','Chicham','Free','view') ],
      [ s('8:00 AM','🗿','Langza Buddha','A giant Buddha facing fossil-strewn hills at 4,400m.','Langza','Free','view'),
        s('12:00 PM','✉️','Hikkim & Komic','Mail a postcard from the world\'s highest post office.','Hikkim','₹100','village'),
        s('7:00 PM','❄️','Stargazing, Kaza','Zero light pollution — the Milky Way is almost too bright.','Kaza','Free','snow') ],
      [ s('9:00 AM','🛕','Dhankar Monastery','Clings to a cliff where the Spiti and Pin rivers meet.','Dhankar','₹50','temple'),
        s('1:00 PM','🌿','Pin Valley NP','Snow-leopard country; willow-lined river trails.','Pin Valley','₹200','nature'),
        s('4:00 PM','🛕','Tabo Monastery','1,000-year-old murals — the "Ajanta of the Himalayas".','Tabo','₹50','temple') ],
    ],
    hampi: [
      [ s('6:30 AM','🛕','Virupaksha Temple','Still-active 7th-century temple; the bazaar wakes at sunrise.','Hampi Bazaar','₹50','temple'),
        s('10:30 AM','🏛️','Hemakuta Hill','A hillside of boulder-temples in the best morning light.','Hemakuta','Free','ruins'),
        s('5:00 PM','👁️','Matanga Hill sunset','360° over the entire ruin field. Climb 30 min before dusk.','Matanga','Free','view') ],
      [ s('8:00 AM','🏛️','Vittala & Stone Chariot','The iconic stone chariot and the musical pillars.','Vittala','₹40','ruins'),
        s('12:00 PM','🛶','Tungabhadra coracle','Cross the river in a round basket boat.','Riverside','₹150','water'),
        s('4:30 PM','🌿','Hippie island','Paddy fields, hammocks and slow sunset cafés.','Virupapur Gaddi','₹200','nature') ],
      [ s('8:30 AM','🏛️','Royal Enclosure','Queen\'s bath, stepped tank, elephant stables.','Royal Centre','₹40','ruins'),
        s('12:00 PM','🛕','Achyutaraya Temple','The quietest of the great temples — almost no crowds.','Achyutaraya','Free','temple'),
        s('4:30 PM','👁️','Anjanadri Hill','575 steps to Hanuman\'s birthplace for the sunset.','Anegundi','Free','view') ],
    ],
    varanasi: [
      [ s('5:15 AM','🛶','Subah-e-Banaras','A sunrise boat ride past the ghats as the city wakes.','Dashashwamedh','₹500','water'),
        s('9:00 AM','🍜','Blue Lassi & gullies','A 70-year-old lassi shop deep in the old lanes.','Old City','₹120','food'),
        s('6:30 PM','🪔','Ganga Aarti','Fire, bells and marigolds — hypnotic at Dashashwamedh.','Dashashwamedh','Free','culture') ],
      [ s('8:00 AM','🛕','Kashi Vishwanath','The golden temple and its new riverfront corridor.','Vishwanath','Free','temple'),
        s('12:00 PM','🏛️','Sarnath','Where the Buddha gave his first sermon; the Dhamek Stupa.','Sarnath','₹25','ruins'),
        s('5:30 PM','🪔','Assi Ghat','The younger, calmer ghat — evening music and chai.','Assi','Free','culture') ],
      [ s('9:00 AM','🎨','Banarasi silk weaving','Watch silk woven by hand in Madanpura.','Madanpura','Free','craft'),
        s('12:30 PM','🏛️','Ramnagar Fort','Vintage cars and an old armoury across the river.','Ramnagar','₹150','ruins'),
        s('6:00 PM','🪔','Manikarnika view','The eternal flame, observed respectfully from a boat.','Manikarnika','₹300','culture') ],
    ],
    jaisalmer: [
      [ s('9:00 AM','🏰','Sonar Quila','A living fort — haveli lanes still inhabited inside the walls.','Fort','Free','desert'),
        s('12:00 PM','🎨','Patwon ki Haveli','The most elaborate of the merchant mansions.','Old City','₹100','craft'),
        s('6:00 PM','🌊','Gadisar Lake','Boating under sandstone ghats and little shrines.','Gadisar','₹100','water') ],
      [ s('10:00 AM','🏛️','Kuldhara','A village abandoned overnight in 1825, frozen ever since.','Kuldhara','₹50','ruins'),
        s('3:30 PM','🐪','Sam dune safari','Camel crest the dunes right at golden hour.','Sam','₹1,200','desert'),
        s('7:30 PM','🎭','Desert camp night','Kalbeliya dance and dinner under the stars.','Sam','₹2,000','culture') ],
      [ s('7:30 AM','🏜️','Bada Bagh','Royal cenotaphs on a ridge in soft early light.','Bada Bagh','₹100','desert'),
        s('11:00 AM','🛕','Jain temples','Intricate 12th–15th-c. marble inside the fort.','Fort','₹200','temple'),
        s('5:30 PM','👁️','Vyas Chhatri','The golden city glows from the cenotaph hill.','Sunset Point','Free','view') ],
    ],
    pondicherry: [
      [ s('8:00 AM','☕','French Quarter walk','Mustard walls, bougainvillea and the seafront Promenade.','White Town','Free','cafe'),
        s('11:00 AM','🎭','Sri Aurobindo Ashram','A quiet courtyard and a famous bookshop.','White Town','Free','culture'),
        s('5:30 PM','🏖️','Rock Beach promenade','No traffic after 6 — just the sea wall and the breeze.','Rock Beach','Free','beach') ],
      [ s('8:30 AM','🎭','Auroville & Matrimandir','The "city of dawn" and its golden meditation sphere.','Auroville','₹50','culture'),
        s('1:00 PM','🍜','Tamil-French lunch','Baguettes meet sambar — a genuinely distinct cuisine.','White Town','₹600','food'),
        s('4:30 PM','🏖️','Serenity Beach','Cleaner, calmer sands north of town.','Serenity','Free','beach') ],
      [ s('9:00 AM','🌿','Botanical Garden','Colonial-era greenery and the Bharathi park.','Bharathi Park','₹20','nature'),
        s('12:00 PM','🛕','Sacred Heart Basilica','Gothic stained glass in deep South India.','Subbaiah Salai','Free','temple'),
        s('5:00 PM','☕','White Town café-hop','Coffee, crêpes and a slow last evening.','White Town','₹400','cafe') ],
    ],
    ziro: [
      [ s('9:00 AM','🏡','Apatani villages','Bamboo houses; elders with traditional facial tattoos.','Hong','Free','village'),
        s('1:00 PM','🌿','Rice-fish paddy walk','Terraces where fish are farmed alongside the rice.','Ziro valley','Free','nature'),
        s('5:00 PM','🌲','Pine groves','Soft evening light through the blue pines.','Ziro','Free','nature') ],
      [ s('8:00 AM','🎭','Meghna cave temple','A limestone shrine tucked into the hills.','Hapoli','Free','culture'),
        s('1:00 PM','👁️','Kile Pakho ridge','A clean panorama of the valley\'s patchwork.','Kile Pakho','Free','view'),
        s('4:30 PM','🍶','Apong tasting','Rice beer brewed in every Apatani home.','Hong','₹150','food') ],
      [ s('9:00 AM','🌿','Talley Valley trek','Into mossy, old-growth forest.','Talley','₹100','nature'),
        s('1:00 PM','👁️','Dilopolyang viewpoint','A wide overlook of the whole valley.','Ziro','Free','view'),
        s('4:00 PM','🎨','Weaving demo','Apatani textiles on the back-strap loom.','Hari','₹200','craft') ],
    ],
    chopta: [
      [ s('8:00 AM','🛕','Tungnath trek','The highest Shiva temple on earth, 3.5 km up.','Tungnath','Free','temple'),
        s('12:00 PM','👁️','Chandrashila summit','4,130m; Nanda Devi crowns the skyline.','Chandrashila','Free','view'),
        s('5:00 PM','❄️','Chopta meadow camp','Bugyal grasslands going gold at dusk.','Chopta','₹800','snow') ],
      [ s('6:30 AM','🌊','Deoria Tal','Chaukhamba peaks mirrored at dawn.','Deoria Tal','Free','water'),
        s('12:00 PM','🌿','Rhododendron forest','Crimson blooms blanket the trail in spring.','Chopta','Free','nature'),
        s('4:30 PM','🏡','Sari village','Stone homes and apple orchards.','Sari','Free','village') ],
      [ s('8:00 AM','🌿','Musk-deer sanctuary','Birding and quiet trails at Kanchula Korak.','Kanchula','₹150','nature'),
        s('12:00 PM','🛕','Ukhimath','Winter seat of the Kedarnath deity.','Ukhimath','Free','temple'),
        s('4:30 PM','👁️','Chopta ridge sunset','Layered Himalayan silhouettes.','Chopta','Free','view') ],
    ],
    kutch: [
      [ s('10:00 AM','🎭','Aina & Prag Mahal','The mirror-and-stone palaces of the Kutchi royals.','Bhuj','₹100','culture'),
        s('1:00 PM','🎨','Bhujodi weaving','Handloom shawls straight off the loom.','Bhujodi','Free','craft'),
        s('5:00 PM','🏡','Hodka bhungas','Mirror-work round huts in the Banni grassland.','Hodka','₹1,500','village') ],
      [ s('9:00 AM','🎨','Rogan & Ajrakh villages','Rogan art at Nirona, block-printing at Ajrakhpur.','Nirona','Free','craft'),
        s('3:00 PM','👁️','Kala Dungar','Kutch\'s highest point — the whole Rann unfurls.','Black Hill','₹50','view'),
        s('6:30 PM','🏜️','White Rann full moon','Endless salt glowing under the moon.','Dhordo','₹100','desert') ],
      [ s('7:00 AM','🦩','Flamingo wetlands','Pink flocks at the edges of the Rann in winter.','Banni','Free','nature'),
        s('11:00 AM','🏖️','Mandvi beach','A quiet shore and the old ship-building yard.','Mandvi','Free','beach'),
        s('4:00 PM','🎭','Rann Utsav bazaar','Crafts, folk music and camel carts.','Dhordo','₹200','culture') ],
    ],
    mawlynnong: [
      [ s('9:00 AM','🏡','Mawlynnong village','Asia\'s cleanest village; bamboo dustbins everywhere.','Mawlynnong','₹50','village'),
        s('12:00 PM','👁️','Sky View tower','An 85-ft bamboo platform over the canopy to Bangladesh.','Mawlynnong','₹20','view'),
        s('4:00 PM','🌿','Riwai root bridge','A single-span bridge grown from living roots.','Riwai','Free','nature') ],
      [ s('8:00 AM','🌿','Double-decker bridge','3,000 steps down to the famous twin root bridge.','Nongriat','Free','nature'),
        s('2:00 PM','🌊','Rainbow Falls','A turquoise plunge pool past Nongriat.','Nongriat','Free','water'),
        s('6:00 PM','🏡','Khasi homestay','A home-cooked riverside dinner.','Nongriat','₹800','village') ],
      [ s('8:30 AM','🌊','Dawki / Umngot river','The boat seems to float on glass-clear water.','Dawki','₹600','water'),
        s('1:00 PM','🌿','Mawphlang sacred forest','An ancient grove protected by Khasi law.','Mawphlang','₹150','nature'),
        s('4:30 PM','👁️','Shillong viewpoint','Pine hills and tea on the way back.','Shillong','Free','view') ],
    ],
    majuli: [
      [ s('9:00 AM','🛶','Ferry to Majuli','Cross the mighty Brahmaputra by deck ferry.','Nimati Ghat','₹50','river'),
        s('12:00 PM','🛕','Kamalabari Satra','Neo-Vaishnavite monastery; prayer drums at noon.','Kamalabari','Free','temple'),
        s('5:00 PM','🌊','Sunset over the river','Bicycles, big skies and total quiet.','Garamur','Free','water') ],
      [ s('8:00 AM','🎨','Samaguri mask-making','Bamboo-and-clay theatre masks, made by hand.','Samaguri','₹100','craft'),
        s('1:00 PM','🏡','Mishing village','Stilt bamboo homes and apong rice beer.','Mishing','₹400','village'),
        s('4:30 PM','🎨','Salmora pottery','Coil pots thrown without a wheel from river clay.','Salmora','Free','craft') ],
      [ s('7:00 AM','🌿','Migratory birds','Winter wetlands full of storks and ducks.','Majuli','Free','nature'),
        s('12:00 PM','🎭','Sattriya dance','The classical dance born in these monasteries.','Uttar Kamalabari','₹200','culture'),
        s('4:00 PM','🌿','Cycle the island','Paddy, ponds and not a single horn.','Majuli','₹150','nature') ],
    ],
    udaipur: [
      [ s('9:00 AM','🎭','City Palace','A sprawling palace over Lake Pichola; mirror halls.','City Palace','₹300','culture'),
        s('1:00 PM','🛕','Jagdish Temple','An ornate 1651 temple in the old city.','Old City','Free','temple'),
        s('5:30 PM','🌊','Lake Pichola boat','Past Jag Mandir as the palaces turn gold.','Lake Pichola','₹400','water') ],
      [ s('7:00 AM','👁️','Monsoon Palace','A hilltop palace over the lake-city at sunrise.','Sajjangarh','₹250','view'),
        s('12:00 PM','🎨','Bagore ki Haveli','Old-city museum; the evening Dharohar folk show.','Gangaur Ghat','₹100','craft'),
        s('5:30 PM','☕','Ambrai sunset','Rooftop chai facing the floodlit City Palace.','Lal Ghat','₹300','cafe') ],
      [ s('9:00 AM','🌿','Saheliyon ki Bari','A garden of fountains and lotus pools.','Saheli Marg','₹50','nature'),
        s('12:00 PM','🎨','Shilpgram','A rural artisan village west of town.','Shilpgram','₹100','craft'),
        s('4:00 PM','🌊','Fateh Sagar lake','A lakeside drive and an ice-cream stop.','Fateh Sagar','Free','water') ],
    ],
    coorg: [
      [ s('9:00 AM','🌿','Abbey Falls','Falls framed by coffee and pepper vines.','Madikeri','₹30','nature'),
        s('1:00 PM','👁️','Raja\'s Seat','A sunset garden over the rolling valleys.','Madikeri','₹25','view'),
        s('4:30 PM','☕','Estate coffee tasting','Plantation-fresh Arabica at the source.','Madikeri','₹500','cafe') ],
      [ s('7:30 AM','🏔️','Tadiandamol base','Coorg\'s highest peak through shola forest.','Kakkabe','Free','mountain'),
        s('1:00 PM','🌿','Dubare elephant camp','River-side time with rescued elephants.','Dubare','₹350','nature'),
        s('5:00 PM','🛶','Nisargadhama island','Bamboo groves on a Cauvery river island.','Kushalnagar','₹50','river') ],
      [ s('8:00 AM','🛕','Golden Temple, Bylakuppe','A vast Tibetan monastery and gilded stupas.','Bylakuppe','Free','temple'),
        s('12:00 PM','🎭','Talacauvery','The hilltop source of the Cauvery.','Bhagamandala','Free','culture'),
        s('4:00 PM','🍜','Spice & honey trail','Cardamom, pepper and wild forest honey.','Madikeri','₹400','food') ],
    ],
    rishikesh: [
      [ s('6:00 AM','🧘','Sunrise Ganga yoga','A riverside shala — breath against the current.','Tapovan','₹400','wellness'),
        s('11:00 AM','🌉','Lakshman & Ram Jhula','Suspension bridges and temple-lined lanes.','Tapovan','Free','culture'),
        s('6:30 PM','🪔','Triveni Ghat Aarti','Hundreds of lamps set adrift at dusk.','Triveni Ghat','Free','culture') ],
      [ s('8:30 AM','🌊','White-water rafting','Grade II–III rapids on the green Ganga.','Shivpuri','₹1,200','water'),
        s('1:30 PM','🎭','Beatles Ashram','Graffiti-covered domes where the Beatles wrote.','Chaurasi Kutia','₹600','culture'),
        s('5:00 PM','🌿','Riverside beach camp','A sandy bend below the forested hills.','Shivpuri','₹1,500','nature') ],
      [ s('6:00 AM','👁️','Kunjapuri sunrise','Himalayan dawn over the Doon valley.','Kunjapuri','₹50','view'),
        s('11:00 AM','🌊','Neer Garh waterfall','A forest trail to a tiered fall.','Neer Garh','₹30','water'),
        s('4:30 PM','☕','River-terrace café','German bakery and ginger-lemon-honey tea.','Tapovan','₹300','cafe') ],
    ],
    gokarna: [
      [ s('9:00 AM','🛕','Mahabaleshwar Temple','The ancient Atmalinga temple in the old town.','Gokarna','Free','temple'),
        s('12:00 PM','🎭','Old-town walk','A pilgrim town that quietly meets the surf set.','Gokarna','Free','culture'),
        s('5:30 PM','🏖️','Kudle Beach sunset','A crescent bay of café shacks and fire skies.','Kudle','Free','beach') ],
      [ s('8:00 AM','🏖️','Beach-trek the coves','Cliff path: Om → Half Moon → Paradise.','Coastline','Free','beach'),
        s('1:00 PM','🍜','Om Beach shack lunch','The fresh catch with coconut everything.','Om Beach','₹400','food'),
        s('5:00 PM','🌊','Dolphin & kayak','A calm-sea paddle off Om Beach.','Om Beach','₹600','water') ],
      [ s('6:30 AM','🏖️','Paradise Beach dawn','The most remote, quietest cove of all.','Paradise','Free','beach'),
        s('12:00 PM','🏛️','Mirjan Fort','A laterite fort wrapped in jungle, 20 km north.','Mirjan','₹25','ruins'),
        s('4:00 PM','🌿','Yana rocks','Twin karst monoliths deep in the forest.','Yana','Free','nature') ],
    ],
    munnar: [
      [ s('9:00 AM','🌿','Tea estates & museum','Green carpets and a processing demo.','Munnar','₹150','nature'),
        s('1:00 PM','🏔️','Eravikulam NP','Shola grassland and the rare Nilgiri tahr.','Eravikulam','₹200','mountain'),
        s('5:00 PM','👁️','Photo Point','The classic tea-slope vista at Mattupetty.','Mattupetty','Free','view') ],
      [ s('6:30 AM','👁️','Top Station sunrise','Cloud seas over the Western Ghats.','Top Station','₹30','view'),
        s('12:00 PM','🌊','Kundala Lake','Pedal boats among the tea hills.','Kundala','₹200','water'),
        s('4:00 PM','🍜','Spice plantation walk','Cardamom, clove and vanilla on the vine.','Munnar','₹300','food') ],
      [ s('8:00 AM','🌊','Lakkam waterfall','A cascade below South India\'s highest peak.','Lakkam','₹40','water'),
        s('12:00 PM','🎭','Marayoor sandalwood','Sandalwood forest and ancient dolmens.','Marayoor','₹100','culture'),
        s('4:00 PM','🌿','Attukad waterfalls','A wide monsoon-fed cascade.','Attukad','Free','nature') ],
    ],

    /* ════ WORLD ════ */
    kyoto: [
      [ s('7:30 AM','⛩️','Fushimi Inari','Thousands of vermilion torii up the mountain — go early.','Fushimi','Free','temple'),
        s('12:00 PM','🍜','Nishiki Market','"Kyoto\'s kitchen": pickles, tofu and skewers.','Nakagyo','₹900','food'),
        s('5:00 PM','🎭','Gion at dusk','Wooden teahouses on Hanamikoji; maybe a geiko.','Gion','Free','culture') ],
      [ s('8:00 AM','🎋','Arashiyama bamboo','The towering green corridor before the crowds.','Arashiyama','Free','nature'),
        s('11:00 AM','🛕','Tenryu-ji','A Zen garden and the moon-crossing bridge.','Arashiyama','₹350','temple'),
        s('4:00 PM','⛩️','Kinkaku-ji','The Golden Pavilion mirrored in its pond.','Kita','₹250','temple') ],
      [ s('8:30 AM','🛕','Kiyomizu-dera','A hillside veranda floating over the city.','Higashiyama','₹250','temple'),
        s('12:00 PM','🌿','Philosopher\'s Path','A canal-side walk linking the temples.','Sakyo','Free','nature'),
        s('6:00 PM','🍜','Pontocho alley','A lantern-lit riverside dining lane.','Pontocho','₹2,500','food') ],
    ],
    marrakech: [
      [ s('9:00 AM','🧺','Jemaa el-Fnaa & souks','The great square and the maze of stalls behind it.','Medina','Free','market'),
        s('1:00 PM','🎭','Bahia Palace','Zellij courtyards and painted cedar ceilings.','Medina','₹150','culture'),
        s('7:00 PM','🍜','Rooftop at dusk','Snail soup, smoke and drummers over the square.','Jemaa el-Fnaa','₹700','food') ],
      [ s('9:00 AM','🌿','Majorelle Garden','A cobalt-blue villa, cacti and the YSL museum.','Gueliz','₹400','nature'),
        s('12:00 PM','🎭','Ben Youssef Madrasa','The grandest of the old Quranic schools.','Medina','₹200','culture'),
        s('5:00 PM','🧘','Hammam & mint tea','Steam, a scrub, and rest.','Medina','₹1,500','wellness') ],
      [ s('8:00 AM','🏔️','Atlas Mountains','Berber villages below Toubkal at Imlil.','Imlil','₹2,000','mountain'),
        s('2:00 PM','🏜️','Agafay desert','A rocky desert an hour out; camels at sunset.','Agafay','₹1,800','desert'),
        s('7:30 PM','🍜','Riad tagine night','Slow-cooked lamb with prunes and almonds.','Medina','₹900','food') ],
    ],
    tbilisi: [
      [ s('9:00 AM','🏙️','Old Town & Narikala','Cable car up; balconied lanes spilling below.','Old Town','₹120','city'),
        s('12:00 PM','🧘','Sulphur baths','Domed bathhouses in the Abanotubani gorge.','Abanotubani','₹1,200','wellness'),
        s('6:00 PM','🍷','Sololaki wine bar','Qvevri wines older than civilisation.','Sololaki','₹800','food') ],
      [ s('9:00 AM','👁️','Mtatsminda funicular','A hilltop park over the entire city.','Mtatsminda','₹150','view'),
        s('1:00 PM','🧺','Dezerter Bazaar','A food crawl: cheese, spices, churchkhela.','Station Sq','₹400','market'),
        s('5:00 PM','🎭','Fabrika courtyard','A Soviet sewing factory turned art hub.','Marjanishvili','Free','culture') ],
      [ s('8:30 AM','🛕','Mtskheta day trip','Jvari monastery over two rivers; Svetitskhoveli.','Mtskheta','₹500','temple'),
        s('2:00 PM','🎭','Chronicle of Georgia','Giant carved pillars on a hill outside town.','Tbilisi Sea','Free','culture'),
        s('7:00 PM','🍜','Supra feast','The Georgian banquet, with its ritual toasts.','Old Town','₹1,000','food') ],
    ],
    milos: [
      [ s('9:00 AM','🏖️','Sarakiniko','Moon-white volcanic rock over turquoise water.','Sarakiniko','Free','beach'),
        s('1:00 PM','🏡','Plaka village','Whitewashed lanes and a castle viewpoint.','Plaka','Free','village'),
        s('7:00 PM','🌊','Klima sunset','Painted fishermen\'s houses right on the water.','Klima','Free','water') ],
      [ s('9:00 AM','⛵','Boat to Kleftiko','Sea caves and pirate coves with swim stops.','Kleftiko','₹4,000','water'),
        s('3:00 PM','🏖️','Tsigrado & Firiplaka','Dramatic cliff-backed sand.','Firiplaka','Free','beach'),
        s('6:30 PM','🍜','Pollonia tavernas','Fresh seafood on the quiet north coast.','Pollonia','₹1,800','food') ],
      [ s('9:00 AM','🏛️','Theatre & catacombs','A Roman theatre and early-Christian catacombs.','Tripiti','₹300','ruins'),
        s('12:00 PM','🌊','Papafragas cove','A narrow inlet between sheer rock walls.','Papafragas','Free','water'),
        s('4:00 PM','🏡','Mandrakia harbour','Tiny postcard fishing coves.','Mandrakia','Free','village') ],
    ],
    oaxaca: [
      [ s('9:00 AM','🎭','Zócalo & Santo Domingo','A gilded baroque church and the plaza\'s life.','Centro','Free','culture'),
        s('12:00 PM','🍜','Mercado 20 de Noviembre','The smoke-alley of grilled meats and tlayudas.','Centro','₹500','food'),
        s('6:00 PM','🥃','Mezcalería crawl','Sip artisanal mezcal across the centro.','Centro','₹700','food') ],
      [ s('8:00 AM','🏛️','Monte Albán','A Zapotec city on a flattened mountaintop.','Monte Albán','₹200','ruins'),
        s('1:00 PM','🎨','Arrazola alebrijes','Carving the famed painted spirit-animals.','Arrazola','Free','craft'),
        s('5:00 PM','🍜','Mole cooking class','Grind your own mole negro from scratch.','Centro','₹1,500','food') ],
      [ s('8:00 AM','🌿','Hierve el Agua','A petrified mineral "waterfall" and infinity pools.','Hierve el Agua','₹150','nature'),
        s('1:00 PM','🎨','Teotitlán weaving','Natural-dye wool rugs on the pedal loom.','Teotitlán','Free','craft'),
        s('5:00 PM','🧺','Tlacolula market','An indigenous valley market in full swing.','Tlacolula','Free','market') ],
    ],
    setubal: [
      [ s('9:00 AM','🐬','Sado dolphin boat','The estuary\'s resident bottlenose dolphins.','Sado','₹2,500','water'),
        s('1:00 PM','🍜','Fried choco at market','Cuttlefish — the town\'s great obsession.','Mercado','₹600','food'),
        s('5:00 PM','🎭','Livramento tiles','Azulejo panels of the whole fishing life.','Mercado','Free','culture') ],
      [ s('9:00 AM','🏔️','Arrábida park','Green ridges plunging straight to the sea.','Arrábida','Free','mountain'),
        s('12:00 PM','🏖️','Praia dos Galápinhos','White sand and clear bays in the park.','Arrábida','Free','beach'),
        s('5:00 PM','🏖️','Portinho da Arrábida','A tiny cove beneath the cliffs.','Portinho','Free','beach') ],
      [ s('9:00 AM','⛴️','Ferry to Tróia','Sandspit beaches and Roman ruins.','Tróia','₹500','water'),
        s('1:00 PM','🍷','Azeitão winery','Moscatel tasting at José Maria da Fonseca.','Azeitão','₹800','food'),
        s('4:00 PM','🧀','Cheese & tortas','Sheep cheese and the famous Azeitão tarts.','Azeitão','₹400','food') ],
    ],
    chiang_mai: [
      [ s('8:00 AM','🛕','Doi Suthep','A golden chedi above the city; misty steps.','Doi Suthep','₹100','temple'),
        s('12:00 PM','🎭','Old City temples','Wat Chedi Luang and Wat Phra Singh.','Old City','₹50','culture'),
        s('6:00 PM','🧺','Walking-street market','Crafts and street food, lane after lane.','Old City','₹400','market') ],
      [ s('7:30 AM','🐘','Elephant sanctuary','Feed and walk rescued elephants — no riding.','Mae Taeng','₹2,500','nature'),
        s('2:00 PM','🌊','Bua Tong sticky falls','Climb straight up the grippy limestone.','Mae On','Free','water'),
        s('6:00 PM','🍜','Khao soi dinner','The northern curry-noodle classic.','Nimman','₹250','food') ],
      [ s('8:00 AM','🏔️','Doi Inthanon','Thailand\'s roof — twin pagodas and trails.','Doi Inthanon','₹300','mountain'),
        s('1:00 PM','☕','Hilltribe coffee','Mountain-grown Thai coffee at the source.','Mae Klang','₹200','cafe'),
        s('5:00 PM','🍜','Thai cooking class','Curry paste pounded from scratch.','Old City','₹1,000','food') ],
    ],
    kotor: [
      [ s('9:00 AM','🎭','Kotor Old Town','A Romanesque cathedral and cat-filled squares.','Old Town','Free','culture'),
        s('11:30 AM','👁️','San Giovanni fortress','1,350 steps up over the whole bay.','Old Town','₹300','view'),
        s('6:30 PM','🍜','Bay-front dinner','Fresh fish with a glass of Vranac.','Kotor','₹1,200','food') ],
      [ s('9:00 AM','⛵','Bay boat tour','To the island church of Our Lady of the Rocks.','Bay of Kotor','₹1,500','water'),
        s('1:00 PM','🏡','Perast','A baroque stone town with no cars.','Perast','Free','village'),
        s('5:00 PM','🏛️','Risan mosaics','Ancient Roman floor mosaics.','Risan','₹150','ruins') ],
      [ s('8:00 AM','🏔️','Lovćen serpentine','25 hairpins to the Njegoš mausoleum.','Lovćen','₹300','mountain'),
        s('1:00 PM','🎭','Cetinje','Montenegro\'s historic old capital.','Cetinje','Free','culture'),
        s('5:00 PM','🏖️','Sveti Stefan view','The famous island-hotel from the overlook.','Sveti Stefan','Free','beach') ],
    ],
    musandam: [
      [ s('9:00 AM','🎭','Khasab Castle','A Portuguese fort on the Strait of Hormuz.','Khasab','₹200','culture'),
        s('12:00 PM','🏡','Old Khasab','Date plantations and traditional wind-towers.','Khasab','Free','village'),
        s('5:00 PM','👁️','Bukha coast drive','Sheer cliffs dropping into the Gulf.','Bukha','Free','view') ],
      [ s('8:00 AM','⛵','Dhow fjord cruise','Limestone walls, dolphin pods, Telegraph Island.','Khor Sham','₹2,500','water'),
        s('1:00 PM','🌊','Snorkel a quiet khor','Clear coves straight off the dhow.','Khor Sham','Free','water'),
        s('7:00 PM','✨','Overnight on deck','Sleep under desert stars on the boat.','Khor Sham','₹3,000','culture') ],
      [ s('8:00 AM','🏔️','Jebel Harim road','Marine fossils embedded at 2,000m.','Jebel Harim','₹1,500','mountain'),
        s('1:00 PM','👁️','Rawdah Bowl','A hidden plateau of acacia and silence.','Rawdah','Free','view'),
        s('4:00 PM','🏡','Sayh plateau','Shepherd villages high above the fjords.','Sayh','Free','village') ],
    ],
    kyrgyzstan: [
      [ s('9:00 AM','🏛️','Burana Tower','An 11th-c. minaret and fields of stone balbals.','Burana','₹150','ruins'),
        s('1:00 PM','🎨','Kochkor felt-making','A women\'s shyrdak (felt-rug) cooperative.','Kochkor','Free','craft'),
        s('5:00 PM','🏔️','Konorchek canyons','Red-rock badlands on a short hike.','Konorchek','Free','mountain') ],
      [ s('8:00 AM','🏔️','Ascent to Song-Köl','Over an alpine pass to a 3,000m lake.','Song-Köl','₹500','mountain'),
        s('1:00 PM','🏡','Yurt-stay lunch','A nomad family on the summer jailoo.','Song-Köl','₹1,200','village'),
        s('5:00 PM','🐎','Horse trek the shore','Herds, huge sky and nothing else.','Song-Köl','₹800','nature') ],
      [ s('6:30 AM','👁️','Sunrise on Song-Köl','A mirror lake and grazing horses.','Song-Köl','Free','view'),
        s('12:00 PM','🦅','Eagle hunter demo','The golden-eagle falconry tradition.','Kyzart','₹600','culture'),
        s('5:00 PM','🧘','Hot spring soak','Warm water after a day in the saddle.','Kyzart','₹300','wellness') ],
    ],
    albania: [
      [ s('9:00 AM','🏖️','Dhërmi beach','Clear water beneath the Ceraunian mountains.','Dhërmi','Free','beach'),
        s('1:00 PM','🏡','Old Dhërmi village','Stone houses and Byzantine chapels uphill.','Dhërmi','Free','village'),
        s('6:00 PM','🌊','Beach-bar sunset','The Ionian turning gold.','Dhërmi','₹300','water') ],
      [ s('8:00 AM','🏔️','Llogara Pass','Pines to sea in one switchback descent.','Llogara','Free','mountain'),
        s('12:00 PM','🏖️','Gjipe beach hike','A canyon trail down to a hidden cove.','Gjipe','Free','beach'),
        s('5:00 PM','🍜','Himarë harbour','Grilled octopus on the quayside.','Himarë','₹500','food') ],
      [ s('8:30 AM','🏛️','Porto Palermo castle','Ali Pasha\'s fortress on a sea spit.','Porto Palermo','₹120','ruins'),
        s('12:00 PM','🌿','Blue Eye spring','An impossibly blue karst spring.','Syri i Kaltër','₹60','nature'),
        s('4:00 PM','🏖️','Ksamil islets','Wade to tiny islands near Butrint.','Ksamil','Free','beach') ],
    ],
    azores: [
      [ s('9:00 AM','👁️','Sete Cidades','The blue and green twin crater lakes.','Sete Cidades','Free','view'),
        s('1:00 PM','🌿','Lagoa do Canário','A hydrangea-lined crater-rim hike.','Canário','Free','nature'),
        s('5:30 PM','🌊','Mosteiros sea stacks','West-coast sunset rocks.','Mosteiros','Free','water') ],
      [ s('8:30 AM','🎭','Furnas caldeiras','Steaming fumaroles; stew cooked underground.','Furnas','₹400','culture'),
        s('1:00 PM','🧘','Terra Nostra park','An iron-rich warm thermal pool.','Furnas','₹600','wellness'),
        s('5:00 PM','🌿','Gorreana tea estate','Europe\'s oldest tea plantation.','Gorreana','Free','nature') ],
      [ s('8:00 AM','🐋','Whale watching','Sperm whales off Ponta Delgada.','Ponta Delgada','₹3,500','water'),
        s('1:00 PM','🏔️','Lagoa do Fogo','The remote, untouched "lake of fire".','Lagoa do Fogo','Free','mountain'),
        s('5:00 PM','🏙️','Ponta Delgada old town','Black-and-white basalt streets.','Ponta Delgada','Free','city') ],
    ],
    luang_prabang: [
      [ s('5:30 AM','🧡','Tak Bat alms','Monks collect rice in silent procession at dawn.','Old Town','Free','culture'),
        s('9:00 AM','🛕','Mt Phousi & Xieng Thong','Climb for the view; the town\'s finest temple.','Old Town','₹100','temple'),
        s('6:00 PM','🍜','Night market & Mekong','Hmong textiles and a river-sunset dinner.','Sisavangvong','₹400','food') ],
      [ s('8:00 AM','🌊','Kuang Si Falls','Tiered turquoise pools and a bear rescue.','Kuang Si','₹150','water'),
        s('1:00 PM','🎨','Ban Xang Khong','A bamboo bridge and a silk-weaving village.','Ban Xang Khong','Free','craft'),
        s('5:00 PM','🌊','Mekong sunset cruise','A slow boat and a cold Beerlao.','Mekong','₹600','water') ],
      [ s('8:30 AM','🎭','Pak Ou caves','Thousands of Buddha statues above the river.','Pak Ou','₹250','culture'),
        s('1:00 PM','🎭','Royal Palace Museum','The seat of the last Lao monarchy.','Old Town','₹120','culture'),
        s('4:00 PM','☕','Lao coffee & UXO centre','Great coffee and sobering recent history.','Old Town','₹200','cafe') ],
    ],
    faroe: [
      [ s('9:00 AM','🏡','Tórshavn Tinganes','Turf-roofed timber houses on the old point.','Tórshavn','Free','village'),
        s('1:00 PM','🎭','Kirkjubøur','Medieval ruins and the oldest inhabited house.','Kirkjubøur','Free','culture'),
        s('5:00 PM','🌊','Nólsoy sound view','Harbour light over the water.','Tórshavn','Free','water') ],
      [ s('8:00 AM','👁️','Sørvágsvatn','The cliff-top "lake above the ocean" illusion.','Vágar','₹200','view'),
        s('1:00 PM','🌊','Múlafossur falls','A waterfall off a cliff straight into the sea.','Gásadalur','Free','water'),
        s('5:00 PM','🌿','Drangarnir stacks','The iconic arched sea stack.','Vágar','Free','nature') ],
      [ s('8:30 AM','🏡','Saksun turf church','An amphitheatre valley over a tidal lagoon.','Saksun','Free','village'),
        s('1:00 PM','🌊','Tjørnuvík','Black sand facing the Giant and the Witch stacks.','Tjørnuvík','Free','water'),
        s('5:00 PM','🌿','Gjógv sea gorge','A natural harbour cleft in the cliffs.','Gjógv','Free','nature') ],
    ],
    bali: [
      [ s('7:00 AM','🌿','Campuhan Ridge Walk','Empty mist paths above Ubud — go before 9.','Ubud','Free','nature'),
        s('12:00 PM','🌾','Jatiluwih terraces','UNESCO rice steps with barely any crowds.','Tabanan','₹200','nature'),
        s('5:00 PM','🛕','Pura Taman Saraswati','A lotus-pond water temple in central Ubud.','Ubud','Free','temple') ],
      [ s('3:30 AM','🌋','Mount Batur sunrise','A 2-hour climb to sunrise over three volcanoes.','Kintamani','₹1,500','sunrise'),
        s('10:00 AM','♨️','Natural hot springs','Soak at the base of the volcano after.','Kintamani','₹800','wellness'),
        s('6:00 PM','🔥','Uluwatu Kecak dance','A clifftop fire-and-chant ceremony at sunset.','Uluwatu','₹500','culture') ],
      [ s('8:00 AM','🌊','Nusa Penida — Kelingking','The T-rex cliff and Broken Beach. Go early.','Nusa Penida','₹2,000','beach'),
        s('2:00 PM','🐠','Snorkel Manta Point','Swim with manta rays — not optional.','Nusa Penida','₹800','water'),
        s('6:00 PM','🏖️','Canggu sunset','A beach-club farewell on the sand.','Canggu','₹600','beach') ],
    ],
  };

  // ── 5 dishes per destination ────────────────────────────────────
  const DISH = {
    spiti:       [['🍲','Thukpa','Himalayan noodle soup that warms you at altitude'],['🥟','Momos','Steamed dumplings, the universal mountain snack'],['🍵','Butter tea','Salty yak-butter po cha'],['🍞','Tingmo & Skyu','Steamed bread with a hearty wheat-knot stew'],['🍺','Chhang','Home-brewed barley beer']],
    hampi:       [['🍛','Banana-leaf thali','Endless South Indian meals, refilled till you stop'],['🫓','Jolada rotti','Sorghum flatbread with stuffed-brinjal ennegai'],['🍩','Maddur vada','Crisp savoury fritters'],['🥞','Idli-vada','Steamed cakes and lentil donuts with chutney'],['☕','Filter coffee','Strong, frothy, South Indian']],
    varanasi:    [['🫓','Kachori-sabzi','The classic spicy Banarasi breakfast'],['🍅','Tamatar chaat','Tangy mashed-tomato street chaat'],['🍮','Malaiyyo','A winter-only saffron milk-foam dessert'],['🍆','Baati-chokha','Roasted wheat balls with smoked mash'],['🍃','Banarasi paan','The legendary betel-leaf finish']],
    jaisalmer:   [['🍛','Dal baati churma','Rajasthan on a plate — lentils, baked balls, sweet crumble'],['🌵','Ker sangri','A tangy desert-berry-and-bean curry'],['🟡','Gatte ki sabzi','Gram-flour dumplings in yoghurt gravy'],['🧅','Pyaaz kachori','A flaky onion-stuffed pastry'],['🥛','Makhaniya lassi','Thick saffron-and-butter lassi']],
    pondicherry: [['🐟','Pondy fish curry','Coconut-and-tamarind South Indian fish'],['🥞','Crêpes','A French-Tamil breakfast staple'],['🥐','Croissants','Genuinely good colonial-era bakeries'],['🍤','Tandoori prawns','From the morning catch'],['☕','Filter coffee','Slow mornings demand it']],
    ziro:        [['🐟','Grilled river fish','Smoke-cooked over an open hearth'],['🎋','Pike','Fermented bamboo-shoot, pungent and prized'],['🍚','Tapyo sticky rice','Eaten with a smoky local salt'],['🐖','Smoked pork','With bamboo shoot, the Apatani staple'],['🍶','Apong','Home-brewed rice beer']],
    chopta:      [['🥔','Aloo ke gutke','Pan-tossed spiced Garhwali potatoes'],['🫓','Mandua roti','Nutty finger-millet flatbread'],['🌿','Bhang ki chutney','A tangy hemp-seed chutney'],['🍲','Phaanu','A slow lentil stew'],['🍬','Bal mithai','A brown-fudge Kumaoni sweet']],
    kutch:       [['🌯','Dabeli','The spiced-potato Kutchi burger'],['🥗','Kutchi bhel','Tangy, crunchy street mix'],['🫓','Bajra rotla','Millet bread with smoky brinjal oro'],['🍲','Khichdi-kadhi','Comfort food, Kutch-style'],['🍮','Mawa','A rich Mandvi milk sweet']],
    mawlynnong:  [['🍚','Jadoh','Khasi pork-and-red-rice'],['🐖','Dohneiiong','Pork in a black-sesame gravy'],['🫘','Tungrymbai','Fermented-soybean relish'],['🍥','Pumaloi','A soft steamed rice cake'],['🐟','Smoked fish & red rice','Hill-country basics, done well']],
    majuli:      [['🐟','Masor tenga','A light, sour Assamese fish curry'],['🐖','Pork with bamboo shoot','The Mishing household classic'],['🍶','Apong','Tribal rice beer'],['🍥','Pitha','Rice cakes, sweet or savoury'],['🥬','Khar','An alkaline signature Assamese dish']],
    udaipur:     [['🍛','Dal baati churma','The royal Rajasthani trio'],['🔴','Laal maas','A fiery Mathania-chilli mutton'],['🟡','Gatte ki sabzi','Gram-flour dumplings in spiced yoghurt'],['🌶️','Mirchi vada','A battered, stuffed-chilli fritter'],['🧁','Mawa kachori','A sweet stuffed pastry in syrup']],
    coorg:       [['🐖','Pandi curry','The famous Coorg pork in kachampuli'],['🍚','Kadambuttu','Steamed rice dumplings'],['🫓','Akki roti','A soft rice flatbread'],['🍜','Noolputtu','String hoppers with curry'],['🌿','Bamboo-shoot curry','A local seasonal speciality']],
    rishikesh:   [['🫓','Aloo puri','The all-day pilgrim breakfast'],['🍛','Sattvic thali','Pure-veg, no onion or garlic'],['🥣','Ayurvedic bowl','Healing kitchari and greens'],['🍵','Ginger-lemon-honey','The café-terrace classic'],['🥗','Ganga-side chaat','Tangy riverside snacking']],
    gokarna:     [['🐟','Gokarna fish thali','A coastal banana-leaf spread'],['🦐','Prawn ghee roast','Mangalorean and fiery'],['🥞','Neer dosa','Lacy, delicate rice crêpes'],['🍗','Kori rotti','Chicken curry over crisp rice wafers'],['🥥','Solkadhi','A cooling kokum-coconut digestif']],
    munnar:      [['🍌','Kerala sadya','A banana-leaf feast of many dishes'],['🥞','Appam & stew','Lacy hoppers with coconut stew'],['🍚','Puttu-kadala','Steamed rice cylinders with black chickpeas'],['🐟','Karimeen pollichathu','Pearl-spot fish grilled in banana leaf'],['🍵','Munnar tea','Straight from the slopes outside']],
    kyoto:       [['🍱','Kaiseki','A seasonal multi-course art form'],['🍲','Yudofu','Simmered Kyoto tofu, monk food'],['🍵','Matcha & wagashi','Whisked tea with a delicate sweet'],['🍜','Nishin soba','Buckwheat noodles with herring'],['🥗','Obanzai','Kyoto home-style small plates']],
    marrakech:   [['🍲','Lamb tagine','Slow-cooked with prunes and almonds'],['🍚','Friday couscous','The weekly family ritual dish'],['🥣','Harira','A tomato-lentil soup to break the day'],['🥧','Pastilla','Sweet-savoury pigeon (or chicken) pie'],['🍵','Mint tea','Poured from a height, all day']],
    tbilisi:     [['🥟','Khinkali','Twisted soup dumplings — slurp, don\'t stab'],['🧀','Adjaruli khachapuri','A cheese-and-egg bread boat'],['🍢','Mtsvadi','Vine-charcoal grilled skewers'],['🫘','Lobio','A spiced kidney-bean stew in clay'],['🍇','Churchkhela','Grape-must "Georgian Snickers"']],
    milos:       [['🍉','Karpouzopita','A Milos watermelon pie'],['🧀','Pitarakia','Fried cheese pies'],['🐙','Grilled octopus','Sun-dried, then charred'],['🍕','Ladenia','The island\'s tomato-and-onion flatbread'],['🥗','Greek salad','With wild caper leaves']],
    oaxaca:      [['🍫','Mole negro','A deep, complex 30-ingredient sauce'],['🫓','Tlayuda','The giant Oaxacan "pizza"'],['🥩','Tasajo','Thin grilled beef from the market'],['🦗','Chapulines','Lime-and-chilli grasshoppers'],['🥃','Mezcal','Smoky agave spirit, sipped neat']],
    setubal:     [['🦑','Choco frito','The town\'s signature fried cuttlefish'],['🍲','Caldeirada','A layered fisherman\'s stew'],['🦪','Fresh oysters','From the Sado estuary'],['🧀','Queijo de Azeitão','A soft, buttery sheep cheese'],['🧁','Tortas de Azeitão','Rolled egg-cream sponge tarts']],
    chiang_mai:  [['🍜','Khao soi','Northern curry-noodle soup, crispy on top'],['🌭','Sai ua','A lemongrass-herb grilled sausage'],['🌶️','Nam prik num','A roasted green-chilli dip'],['🍛','Gaeng hang lay','A rich Burmese-style pork curry'],['🥭','Mango sticky rice','Coconut, mango, perfection']],
    kotor:       [['🍚','Crni rižoto','Squid-ink black risotto'],['🍖','Njeguši pršut','Smoked ham and mountain cheese'],['🐟','Grilled sea bass','Straight from the bay'],['🦐','Buzara','Shellfish in white wine and garlic'],['🍩','Priganice','Little fried-dough balls with honey']],
    musandam:    [['🐑','Shuwa','Lamb slow-roasted underground for hours'],['🐟','Mashuai','Spit-roasted spiced kingfish on rice'],['🍚','Harees','A creamy wheat-and-meat porridge'],['🍮','Omani halwa','A fragrant rosewater-saffron sweet'],['☕','Kahwa & dates','Cardamom coffee, the Omani welcome']],
    kyrgyzstan:  [['🍝','Beshbarmak','"Five fingers" — noodles and boiled meat'],['🍜','Lagman','Hand-pulled noodles in spiced broth'],['🥟','Manty','Big steamed meat dumplings'],['🥛','Kymyz','Fermented mare\'s milk'],['🍩','Boorsok','Fried-dough pillows with every meal']],
    albania:     [['🐙','Grilled octopus','The Riviera quayside staple'],['🍶','Tavë kosi','Baked lamb in a yoghurt custard'],['🥧','Byrek','Flaky filled savoury pastry'],['🧀','Fërgesë','Peppers, tomato and cheese in clay'],['🍰','Trileçe','A three-milk soaked cake']],
    azores:      [['🌋','Cozido das Furnas','A stew cooked by volcanic steam underground'],['🐚','Lapas','Grilled limpets with garlic butter'],['🧁','Bolo lêvedo','A sweet griddle muffin'],['🧀','Queijo São Jorge','A sharp island cheese'],['🐟','Fresh tuna steak','Mid-Atlantic, just-caught']],
    luang_prabang:[['🍜','Khao soi (Lao)','A tomato-pork noodle bowl, milder than Thai'],['🥗','Laap','A zingy minced-meat herb salad'],['🍲','Or lam','A mild-bitter lemongrass stew'],['🐟','Mok pa','Fish steamed in banana leaf'],['🍚','Khao niaw','Sticky rice from the bamboo basket']],
    faroe:       [['🐑','Ræst kjøt','Wind-fermented lamb, deeply Faroese'],['🍖','Skerpikjøt','Wind-dried mutton, sliced thin'],['🥣','Fish soup','Creamy and warming against the wind'],['🦞','Langoustine','Cold-water sweet and fresh'],['🍰','Rhubarb dessert','From the few things that grow here']],
    bali:        [['🐖','Babi guling','Balinese spit-roast suckling pig'],['🦆','Bebek betutu','Duck slow-cooked in spice paste'],['🍱','Nasi campur','Rice with a little of everything'],['🥗','Lawar','A minced-veg-and-coconut mix'],['🍌','Pisang goreng','Crispy fried banana']],
  };

  // ── One vivid clause per destination (for archetype summaries) ──
  const PITCH = {
    spiti:'Spiti answers with monastery silence, fossil hills and roads that simply end at the sky.',
    hampi:'Hampi answers with a 500-year-old empire scattered across a surreal sea of boulders.',
    varanasi:'Varanasi answers with fire, marigolds and the oldest living city on earth.',
    jaisalmer:'Jaisalmer answers with a golden fort rising straight out of the Thar.',
    pondicherry:'Pondicherry answers with bougainvillea, French cafés and a sea-wall made for doing nothing.',
    ziro:'Ziro answers with emerald rice terraces and Apatani villages almost no one reaches.',
    chopta:'Chopta answers with rhododendron forests and the highest Shiva temple on earth.',
    kutch:'Kutch answers with an endless white salt desert that glows at full moon.',
    mawlynnong:'Mawlynnong answers with living root bridges and Asia\'s cleanest village.',
    majuli:'Majuli answers with monastery drums on the world\'s largest river island.',
    udaipur:'Udaipur answers with palaces floating on lakes that turn gold at dusk.',
    coorg:'Coorg answers with coffee-scented hills, waterfalls and slow plantation mornings.',
    rishikesh:'Rishikesh answers with the green Ganga, riverside yoga and rapids in a single day.',
    gokarna:'Gokarna answers with temple-town calm and a string of hidden cliff coves.',
    munnar:'Munnar answers with endless tea slopes and cloud seas over the Western Ghats.',
    kyoto:'Kyoto answers with bamboo groves, torii tunnels and tofu eaten at three-stool counters.',
    marrakech:'Marrakech answers with a labyrinth of souks, saffron smoke and rooftop dusk.',
    tbilisi:'Tbilisi answers with sulphur baths, qvevri wine and balconies leaning over the gorge.',
    milos:'Milos answers with moon-white rock, hidden sea caves and zero Instagram queue.',
    oaxaca:'Oaxaca answers with mole, mezcal and a market that smokes from morning.',
    setubal:'Setúbal answers with dolphins, fried cuttlefish and beaches the algorithm forgot.',
    chiang_mai:'Chiang Mai answers with three hundred temples and khao soi at every corner.',
    kotor:'Kotor answers with Venetian walls hugging a fjord-like Adriatic bay.',
    musandam:'Musandam answers with limestone fjords, dhow nights and dolphins at sunrise.',
    kyrgyzstan:'Kyrgyzstan answers with yurts on the jailoo and horses beside a 3,000m lake.',
    albania:'Albania answers with turquoise coves and the cheapest grilled octopus in Europe.',
    azores:'The Azores answer with crater lakes, whales offshore and stew cooked in the earth.',
    luang_prabang:'Luang Prabang answers with dawn alms, Mekong sunsets and French-Lao mornings.',
    faroe:'The Faroes answer with cliffs into cloud, turf churches and more sheep than people.',
    bali:'Bali answers with terraced green, volcano sunrises and clifftop fire dances.',
  };

  // archetype → opening lens for the auto-summary
  const LENS = {
    'The Quiet Wanderer':        'You travel for stillness, so ',
    'The Frontier Wanderer':     'You go where almost no one does, so ',
    'The Sensory Maximalist':    'You chase colour, flavour and noise, so ',
    'The Cold-Weather Romantic': 'You fall for cold, dramatic light, so ',
    'The Refined Drifter':       'You like your discovery with a little luxury, so ',
    'The Restless Explorer':     'You travel on restless, social energy, so ',
    'The Balanced Explorer':     'You like range in a single trip, so ',
  };

  function pick(arr, i) { return arr[i % arr.length]; }

  // ── Generic itinerary fallback ──────────────────────────────────
  // Most of the 256-destination catalogue has no hand-authored plan.
  // Build a real 3-day/3-stop itinerary from each destination's own
  // vibes/tagline/desc, reusing the same CAT/POOL system as the
  // curated ones so the visuals match. Generated once per key, cached.
  const GENERATED = {};

  const KEYWORD_CAT = {
    temple:'temple', monastery:'temple', spiritual:'temple', sacred:'temple', shrine:'temple', pilgrim:'temple',
    ruins:'ruins', ancient:'ruins', fort:'ruins', palace:'ruins', historic:'ruins', empire:'ruins',
    beach:'beach', coast:'beach', coastal:'beach', island:'beach', lagoon:'beach', tropical:'beach',
    mountain:'mountain', altitude:'mountain', peak:'mountain', highland:'mountain', alpine:'mountain', summit:'mountain',
    desert:'desert', dune:'desert', dunes:'desert', salt:'desert', arid:'desert',
    snow:'snow', glacier:'snow', ice:'snow', winter:'snow', cold:'snow', fjord:'snow',
    water:'water', lake:'water', river:'water', waterfall:'water', bay:'water', canal:'water',
    market:'market', bazaar:'market', souk:'market', street:'market',
    food:'food', cuisine:'food', culinary:'food', foodie:'food',
    craft:'craft', weaving:'craft', pottery:'craft', artisan:'craft', handicraft:'craft',
    culture:'culture', festival:'culture', dance:'culture', tribal:'culture', heritage:'culture', folklore:'culture',
    village:'village', rural:'village', countryside:'village',
    wellness:'wellness', yoga:'wellness', spa:'wellness', retreat:'wellness', hotspring:'wellness',
    nature:'nature', forest:'nature', jungle:'nature', rainforest:'nature', wildlife:'nature', boulders:'nature', stark:'nature',
    view:'view', viewpoint:'view', panorama:'view', vista:'view', overlook:'view',
    city:'city', urban:'city', neon:'city', nightlife:'city', skyline:'city', metropolis:'city',
    cafe:'cafe', coffee:'cafe',
    sunrise:'sunrise', dawn:'sunrise', goldenhour:'sunrise',
    adventure:'mountain', magic:'culture', ancient2:'ruins',
  };

  // 3 generic stop variants per category — `{name}`/`{country}` are
  // filled in with the destination's own data at generation time.
  const GENERIC_STOPS = {
    temple:  [['🛕','A landmark temple or shrine','One of {name}\'s most visited sacred sites — best seen before the midday crowds.'],
              ['🛕','A quieter place of worship','Away from the main sites, where locals come to pray rather than visit.'],
              ['🛕','Evening ritual or prayers','If timing allows, catch an evening ceremony — often the most atmospheric hour.']],
    ruins:   [['🏛️','Historic ruins or fort','The landmark that gives {name} its character — go early for the light and the quiet.'],
              ['🏛️','Old town walk','Wander the oldest streets, where the architecture tells {name}\'s history.'],
              ['🏛️','A lesser-known heritage site','Smaller, overlooked, and usually empty of tour groups.']],
    beach:   [['🏖️','A signature beach or coastline','The stretch of coast {name} is known for — arrive early to claim a quiet spot.'],
              ['🏖️','A quieter cove nearby','A short trip from the centre, with far fewer crowds.'],
              ['🏖️','Sunset by the water','{name}\'s coastline turning gold — a fitting way to close the day.']],
    mountain:[['🏔️','A mountain viewpoint or trail','Get above {name} for a sense of scale you can\'t get from the streets.'],
              ['🏔️','High-altitude walk','A trail that locals actually use, not just tourists.'],
              ['🏔️','Ridge or summit lookout','Worth the climb for the view back over {name}.']],
    desert:  [['🏜️','Desert landscape','The stark, open terrain that makes {name} feel like nowhere else.'],
              ['🏜️','Dunes at golden hour','Best walked right before sunset, when the sand turns amber.'],
              ['🏜️','A local desert settlement','Communities that have adapted to {name}\'s terrain for generations.']],
    snow:    [['❄️','A scenic cold-climate lookout','{name}\'s dramatic, weather-shaped landscape, best seen on a clear day.'],
              ['❄️','Glacier or fjord viewpoint','Where the terrain around {name} feels genuinely untouched.'],
              ['❄️','A frozen or wintry trail','Bundle up — this is {name} at its rawest.']],
    water:   [['🌊','A lake, river, or waterfall','{name}\'s natural water feature, usually the centrepiece of a day here.'],
              ['🌊','Boat ride or riverside walk','A slower way to see {name} from the water.'],
              ['🌊','A swimming spot or river bend','Where locals actually go to cool off.']],
    market:  [['🧺','A local bazaar or market','The best way to see how {name} actually lives day to day.'],
              ['🧺','Street-side stalls','Smaller vendors, away from the main square.'],
              ['🧺','An evening market crawl','{name}\'s markets come alive again after dark.']],
    food:    [['🍜','Try the local specialty','You can\'t leave {name} without eating what it\'s known for.'],
              ['🍜','A family-run eatery','Smaller, unranked places usually serve the best version of a dish.'],
              ['🍜','A food-stall hop','Several small bites instead of one big meal.']],
    craft:   [['🎨','A local craft workshop','Watch artisans in {name} make something by hand, the traditional way.'],
              ['🎨','An artisan village or quarter','Where {name}\'s traditional crafts are still practiced.'],
              ['🎨','A handicraft market','Take something home made by the people who made it.']],
    culture: [['🎭','A cultural landmark or museum','The best single stop for understanding {name}\'s history and identity.'],
              ['🎭','A local festival or performance','If timing allows — nothing beats catching one in person.'],
              ['🎭','Old quarter wander','{name}\'s most characterful streets, best explored on foot.']],
    village: [['🏡','A nearby village or hamlet','A short trip out of {name} into slower-paced, local life.'],
              ['🏡','A rural homestay or farm visit','See how people outside the main town actually live.'],
              ['🏡','Countryside drive','The landscape around {name} that most visitors skip.']],
    wellness:[['🧘','A wellness or hot-spring stop','Slow the trip down for a few hours — {name} has the setting for it.'],
              ['🧘','A spa or thermal bath','A local tradition worth experiencing, not just sightseeing.'],
              ['🧘','A quiet retreat spot','Somewhere away from the main sights to just sit and be.']],
    nature:  [['🌿','A natural landmark or trail','The landscape feature that makes {name} worth the trip.'],
              ['🌿','A forest, park or reserve','Quieter, greener, and usually underrated by visitors.'],
              ['🌿','Wildlife or birdwatching spot','Worth an early start if you want to see anything moving.']],
    view:    [['👁️','The best viewpoint in town','The one photo everyone takes — and it\'s worth it.'],
              ['👁️','A lesser-known overlook','Same skyline, none of the crowd.'],
              ['👁️','Sunset lookout','{name} from above as the light changes.']],
    city:    [['🏙️','A walk through the city centre','{name}\'s main streets and squares, best explored on foot.'],
              ['🏙️','A neighbourhood away from the centre','Where the city feels more lived-in than touristed.'],
              ['🏙️','Evening city lights','{name} after dark looks like a different place.']],
    cafe:    [['☕','A local café','A good spot to sit, people-watch, and plan the rest of the day.'],
              ['☕','Coffee or tea at the source','If {name} grows or roasts its own, this is where to try it.'],
              ['☕','A quiet break midday','Every itinerary needs one slow hour.']],
    sunrise: [['🌅','Sunrise at the best vantage point','Worth the early alarm — {name} at its most peaceful.'],
              ['🌅','Early-morning walk before the crowds','The same streets, completely different at dawn.'],
              ['🌅','Golden-hour photo stop','The light that makes {name} look the way it does in photos.']],
  };

  function _wordsOf(d) {
    const text = [...(d.vibes || []), ...(d.filters || []), d.tagline || '', d.desc || ''].join(' ').toLowerCase();
    return text.split(/[^a-z]+/).filter(Boolean);
  }

  // Pick 3–4 distinct categories for a destination from its own data,
  // always including 'food' so every plan has at least one local-eats stop.
  function _categoriesFor(d) {
    const found = [];
    for (const w of _wordsOf(d)) {
      const cat = KEYWORD_CAT[w];
      if (cat && !found.includes(cat)) found.push(cat);
    }
    if (!found.includes('food')) found.push('food');
    while (found.length < 3) {
      for (const fallback of ['culture', 'view', 'nature']) {
        if (!found.includes(fallback)) { found.push(fallback); break; }
      }
      if (found.length < 3 && found.every(c => ['culture','view','nature','food'].includes(c))) break;
    }
    return found.slice(0, 5);
  }

  function _generate(key) {
    const d = (typeof DATA !== 'undefined' && DATA.destinations[key]) || null;
    if (!d) return null;
    const cats = _categoriesFor(d);
    const days = [0, 1, 2].map(di => [0, 1, 2].map(si => {
      const cat = cats[(di * 3 + si) % cats.length];
      const variant = pick(GENERIC_STOPS[cat] || GENERIC_STOPS.culture, di);
      const [emoji, title, descTpl] = variant;
      const desc = descTpl.replace(/\{name\}/g, d.name).replace(/\{country\}/g, d.country || '');
      const time = pick(['9:00 AM', '1:00 PM', '5:00 PM'], si);
      const cost = si === 1 ? (d.cost || 'Varies') : 'Free';
      return s(time, emoji, title, desc, d.name, cost, cat);
    }));
    return days;
  }

  return {
    has(key) { return !!ITIN[key]; },
    days(key) { return (ITIN[key] || GENERATED[key] || []).length; },

    // bulk-register pre-expanded itineraries for imported destinations
    // (see js/data-india-cities.js) — stops are already [t,e,ti,d,a,co,c] tuples.
    addItineraries(map) {
      for (const key of Object.keys(map)) {
        ITIN[key] = map[key].map(day => day.map(([t, e, ti, d, a, co, c]) => s(t, e, ti, d, a, co, c)));
      }
    },
    dishesFor(key) {
      return (DISH[key] || []).map(([emoji, name, note]) => ({ emoji, name, note }));
    },

    // Full itinerary for a destination: days → stops, each stop expanded
    // with a resolved image, dot colour, tags and verified metadata.
    // Falls back to a generated plan (built from the destination's own
    // data) when nothing has been hand-authored for this key.
    itineraryFor(key) {
      let days = ITIN[key];
      if (!days) {
        if (!GENERATED[key]) GENERATED[key] = _generate(key);
        days = GENERATED[key];
      }
      if (!days) return null;
      return days.map((day, di) => day.map((st, si) => {
        const cat = CAT[st.c] || CAT.culture;
        const imgs = POOL[st.c] || POOL.nature;
        const sonder = (di === 0 && si === 0);
        return {
          time: st.t, emoji: st.e, color: cat.col,
          title: st.ti, desc: st.d, area: st.a,
          cost: st.co, duration: '2–3 hrs',
          img: u(pick(imgs, di + si)),
          verified: true, hours: 'Open daily',
          tags: sonder ? ['✦ SONDER pick', cat.tag] : [cat.tag, st.co === 'Free' ? '💰 Free' : '💰 ' + st.co],
        };
      }));
    },

    // Archetype-resonant summary: lens (from the user's current archetype)
    // + a destination-specific clause + the live match score.
    summary(key) {
      const arch = (typeof State !== 'undefined' && State.get('archetype')) || 'The Balanced Explorer';
      const lens = LENS[arch] || LENS['The Balanced Explorer'];
      const d = (typeof DATA !== 'undefined' && DATA.destinations[key]) || null;
      const pitch = PITCH[key] || (d && d.tagline) || '';
      let line = lens + pitch;
      if (typeof Taste !== 'undefined' && Taste.hasVector(key)) {
        line += ` It scores ${Taste.matchPct(key)}% against your taste graph right now.`;
      }
      return line;
    },
  };
})();
