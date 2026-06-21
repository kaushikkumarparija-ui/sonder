/* ══════════════════════════════════════════════
   SONDER — Globe geography
   Approximate country centroids [lat, lng] so every
   destination can be plotted on the SVG globe. The
   globe is stylised (no coastlines), so a few degrees
   of imprecision is fine. Unknown countries fall back
   to a continent centroid via CONTINENT_CENTROIDS.
   ══════════════════════════════════════════════ */

const COUNTRY_CENTROIDS = {
  'India': [22, 79], 'United States': [39, -98], 'Mexico': [23, -102],
  'Italy': [42, 12], 'Spain': [40, -4], 'Japan': [36, 138], 'Thailand': [15, 101],
  'Canada': [56, -106], 'Norway': [62, 10], 'Morocco': [32, -6], 'Greece': [39, 22],
  'Indonesia': [-2, 118], 'Germany': [51, 10], 'Australia': [-25, 133], 'Poland': [52, 19],
  'United Kingdom': [54, -2], 'Portugal': [39.5, -8], 'Oman': [21, 57], 'Netherlands': [52, 5],
  'Sweden': [62, 15], 'South Korea': [36, 128], 'Turkey': [39, 35], 'Jordan': [31, 36],
  'Tanzania': [-6, 35], 'China': [35, 104], 'New Zealand': [-42, 173], 'France': [46, 2],
  'South Africa': [-30, 25], 'Ukraine': [49, 32], 'Montenegro': [42.7, 19.3],
  'Kyrgyzstan': [41, 75], 'Albania': [41, 20], 'Namibia': [-22, 17], 'Brazil': [-10, -52],
  'Cambodia': [12.5, 105], 'Mozambique': [-18, 35], 'Chile': [-35, -71], 'Colombia': [4, -73],
  'Croatia': [45, 16], 'Panama': [9, -80], 'Peru': [-10, -76], 'Finland': [64, 26],
  'Sri Lanka': [7.6, 80.8], 'Slovenia': [46, 15], 'Malaysia': [3.5, 102], 'Philippines': [13, 122],
  'Argentina': [-38, -64], 'Georgia': [42, 43.5], 'Laos': [18, 105], 'Denmark': [56, 10],
  'Fiji': [-17.7, 178], 'Greenland': [72, -40], 'Jamaica': [18.1, -77.3], 'Myanmar': [21, 96],
  'Belgium': [50.6, 4.6], 'Iceland': [65, -18], 'Ireland': [53.2, -8], 'Zambia': [-13, 27],
  'Maldives': [3.2, 73], 'American Samoa': [-14.3, -170.7], 'Angola': [-12, 18],
  'Barbados': [13.2, -59.5], 'Benin': [9.5, 2.3], 'Bosnia and Herzegovina': [44, 18],
  'Bermuda': [32.3, -64.8], 'Nepal': [28.2, 84], 'Cook Islands': [-21.2, -159.8],
  'North Macedonia': [41.6, 21.7], 'Dominican Republic': [19, -70.5], 'Ecuador': [-1.5, -78],
  'Egypt': [27, 30], 'Equatorial Guinea': [1.6, 10.3], 'Eswatini': [-26.5, 31.5],
  'Bulgaria': [42.7, 25.5], 'San Marino': [43.9, 12.4], 'Senegal': [14.5, -14.4],
  'Singapore': [1.35, 103.8], 'Malta': [35.9, 14.4], 'Guyana': [5, -58.9], 'Vietnam': [16, 106],
  'Hungary': [47, 19.5], 'Monaco': [43.7, 7.4], 'Taiwan': [23.7, 121], 'New Caledonia': [-21.3, 165.5],
  'Kenya': [0.2, 38], 'Lesotho': [-29.6, 28.2], 'Qatar': [25.3, 51.2], 'Kazakhstan': [48, 67],
  'Lithuania': [55.2, 23.9], 'Mauritius': [-20.3, 57.5], 'Moldova': [47, 28.5], 'Suriname': [4, -56],
  'Nicaragua': [12.8, -85], 'Puerto Rico': [18.2, -66.5], 'Paraguay': [-23.4, -58.4],
  'Switzerland': [46.8, 8.2], 'Sierra Leone': [8.5, -11.8], 'Quebec': [52, -72], 'Réunion': [-21.1, 55.5],
  'Romania': [45.9, 25], 'Saint Lucia': [13.9, -61], 'São Tomé and Príncipe': [0.2, 6.6],
  'Seychelles': [-4.6, 55.5], 'Madagascar': [-19, 47], 'Togo': [8.6, 1], 'Trinidad and Tobago': [10.5, -61.3],
  'Tunisia': [34, 9], 'U.S. Virgin Islands': [18.3, -64.9], 'Turkmenistan': [39, 59],
  'Uzbekistan': [41.4, 64.6], 'Bangladesh': [24, 90],
};

const CONTINENT_CENTROIDS = {
  Europe: [50, 10], Asia: [34, 90], Africa: [2, 20],
  Oceania: [-22, 140], Americas: [8, -78], World: [20, 0],
};
