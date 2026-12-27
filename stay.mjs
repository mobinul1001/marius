/* Hotels for the Where to stay page. Names, areas and style tags follow the Marc's Taxi where-to-stay page; links are the Stay22 affiliate links the owner supplied. */
const B = 'https://booking.stay22.com/marc/', H = 'https://hotelscom.stay22.com/marc/', T = 'https://trip.stay22.com/marc/';
const RB = 'Rodney Bay & Gros Islet', SO = 'Soufrière & Sugar Beach', CA = 'Castries', MB = 'Marigot Bay & West Coast', VF = 'Vieux Fort (South)';
const IMG = {
 "Jade Mountain": "https://images.trvl-media.com/lodging/2000000/1530000/1529800/1529727/8274cca5.jpg?impolicy=resizecrop&rw=1200&ra=fit",
 "Sugar Beach, A Viceroy Resort": "https://images.trvl-media.com/lodging/2000000/1220000/1218300/1218288/7c5c7a08.jpg?impolicy=resizecrop&rw=1200&ra=fit",
 "Sandals Grande St. Lucian – All Inclusive, Adults Only": "https://images.trvl-media.com/lodging/1000000/890000/890000/889966/49a7312a.jpg?impolicy=resizecrop&rw=1200&ra=fit",
 "Anse Chastanet Resort": "https://images.trvl-media.com/lodging/1000000/860000/854300/854223/147a56f2.jpg?impolicy=resizecrop&rw=1200&ra=fit",
 "Ladera Resort – Adults Only": "https://images.trvl-media.com/lodging/1000000/70000/68900/68868/0ee4ba30.jpg?impolicy=resizecrop&rw=1200&ra=fit",
 "Serenity at Coconut Bay – All Inclusive, Couples Only": "https://images.trvl-media.com/lodging/19000000/18270000/18267700/18267635/68b1b209.jpg?impolicy=resizecrop&rw=1200&ra=fit",
 "Royalton Saint Lucia, An Autograph Collection All-Inclusive Resort": "https://images.trvl-media.com/lodging/16000000/15450000/15447000/15446956/5427ef98.jpg?impolicy=resizecrop&rw=1200&ra=fit",
 "Royalton Hideaway Saint Lucia – Adults Only": "https://images.trvl-media.com/lodging/16000000/15500000/15491900/15491883/5650ceef.jpg?impolicy=resizecrop&rw=1200&ra=fit",
 "BodyHoliday St Lucia – All Inclusive": "https://images.trvl-media.com/lodging/67000000/66870000/66862700/66862640/35cbe257.jpg?impolicy=resizecrop&rw=1200&ra=fit",
 "Sandals Halcyon Beach – All Inclusive, Adults Only": "https://images.trvl-media.com/lodging/1000000/870000/865700/865604/d70e5e8c.jpg?impolicy=resizecrop&rw=1200&ra=fit",
 "Windjammer Landing Resort and Residences": "https://images.trvl-media.com/lodging/1000000/20000/14500/14461/99a386da.jpg?impolicy=resizecrop&rw=1200&ra=fit",
 "Stonefield Villa Resort": "https://images.trvl-media.com/lodging/2000000/1180000/1173800/1173701/af3667e8.jpg?impolicy=resizecrop&rw=1200&ra=fit",
 "Coconut Bay Beach Resort & Spa – All Inclusive": "https://images.trvl-media.com/lodging/2000000/1170000/1163200/1163193/a19535be.jpg?impolicy=resizecrop&rw=1200&ra=fit",
 "Cap Maison Resort & Spa": "https://images.trvl-media.com/lodging/3000000/2140000/2133600/2133534/cddacc5c.jpg?impolicy=resizecrop&rw=1200&ra=fit",
 "The Landings Resort and Spa – All Suites": "https://images.trvl-media.com/lodging/2000000/1730000/1721900/1721860/f9ffbd1f.jpg?impolicy=resizecrop&rw=1200&ra=fit",
 "Bay Gardens Beach Resort and Spa": "https://images.trvl-media.com/lodging/2000000/1670000/1664000/1663957/6c3b71c8.jpg?impolicy=resizecrop&rw=1200&ra=fit",
 "Calabash Cove Resort & Spa": "https://images.trvl-media.com/lodging/3000000/2480000/2470800/2470747/e0bfd65e.jpg?impolicy=resizecrop&rw=1200&ra=fit",
 "Ti Kaye Resort & Spa – Adults Only": "https://images.trvl-media.com/lodging/1000000/910000/908300/908267/740af0bc.jpg?impolicy=resizecrop&rw=1200&ra=fit",
 "Zoetry Marigot Bay – All Inclusive": "https://images.trvl-media.com/lodging/2000000/1360000/1355200/1355200/4753e211.jpg?impolicy=resizecrop&rw=1200&ra=fit",
 "Rabot Hotel from Hotel Chocolat": "https://images.trvl-media.com/lodging/5000000/4600000/4595700/4595619/26678cf4.jpg?impolicy=resizecrop&rw=1200&ra=fit",
 "East Winds Saint Lucia": "https://images.trvl-media.com/lodging/8000000/7270000/7264600/7264543/3f884abf.jpg?impolicy=resizecrop&rw=1200&ra=fit",
 "Harbor Club St Lucia, Curio Collection by Hilton": "https://images.trvl-media.com/lodging/22000000/21950000/21946900/21946869/8367e34b.jpg?impolicy=resizecrop&rw=1200&ra=fit",
 "Caille Blanc Villa & Hotel – Adults Only": "https://images.trvl-media.com/lodging/9000000/8320000/8313500/8313403/0d685be0.jpg?impolicy=resizecrop&rw=1200&ra=fit"
};
export const AREAS = [
  [RB, 'Most of the beach resorts, restaurants and nightlife, and the closest base for Pigeon Island.', [0, 1]],
  [CA, 'The capital and cruise port, close to George F. L. Charles (SLU) airport.', [2]],
  [MB, 'A sheltered bay and quiet west coast resorts with sunset views.', [5]],
  [SO, 'The Pitons, the volcano and the most dramatic views on the island.', [3, 4]],
  [VF, 'The south, closest to Hewanorra (UVF) airport.', [6]],
];
export const MAPS = [
  ['Rodney Bay', '6ae4c80cf5ec46f8121619af'], ['Gros Islet', '6ae4c83ff5ec46f812161b2c'], ['Castries', '6ae4c710f5ec46f81216122f'],
  ['Soufrière', '6ae4c75af5ec46f81216146a'], ['Sugar Beach', '6ae4c79bf5ec46f812161690'],
  ['Marigot Bay', '6b30ebec32ce246bbb2cb3be'], ['Vieux Fort', '6b30ec2c32ce246bbb2cb516'],
];
// [name, area, [style tags], booking id, hotels.com id, trip id, honeymoon]
export const HOTELS = [
  ['Jade Mountain', SO, ['Luxury', 'Adults only', 'Pitons view'], '1ph85P5NfJ', 'g3qJU4M_vc', '', 1],
  ['Sugar Beach, A Viceroy Resort', SO, ['Luxury', 'Beachfront', 'Families'], '-zDXtt5cck', 'ulu0ARY2JW', '', 1],
  ['Sandals Grande St. Lucian – All Inclusive, Adults Only', RB, ['All-inclusive', 'Adults only', 'Couples'], '', 'x9D1QOymWB', '', 1],
  ['Anse Chastanet Resort', SO, ['Beachfront', 'Snorkeling reef', 'Pitons view'], 'e7oajuFA5k', '5p3Bm7h7-A', '', 1],
  ['Ladera Resort – Adults Only', SO, ['Luxury', 'Adults only', 'Pitons view'], '9ZWcGX-tcj', 'oldWUYIXyP', '', 1],
  ['Serenity at Coconut Bay – All Inclusive, Couples Only', VF, ['All-inclusive', 'Couples', 'Near UVF airport'], 'he6zlsxjHw', 'sarOXgIkMH', '', 1],
  ['Royalton Saint Lucia, An Autograph Collection All-Inclusive Resort', RB, ['All-inclusive', 'Families', 'Beachfront'], 'b6cojP4ts2', 'zcBc82o_YU', '', 0],
  ['Royalton Hideaway Saint Lucia – Adults Only', RB, ['All-inclusive', 'Adults only'], 'e5J0OrDWRG', 'Ga31jfbEWi', '', 1],
  ['BodyHoliday St Lucia – All Inclusive', RB, ['All-inclusive', 'Wellness & spa'], '0cX1SQEgAc', 'HOWkMnby2Q', '', 0],
  ['Sandals Halcyon Beach – All Inclusive, Adults Only', CA, ['All-inclusive', 'Adults only', 'Couples'], '', 'QNPSTyfYcC', '', 0],
  ['Windjammer Landing Resort and Residences', RB, ['Villas', 'Families', 'Beachfront'], 'aKG0X-bz45', 'KlhqHypB6s', '', 0],
  ['Stonefield Villa Resort', SO, ['Villas', 'Pitons view'], 'BCgLUY9n9K', 'jGxBtI1jPv', '', 0],
  ['Coconut Bay Beach Resort & Spa – All Inclusive', VF, ['All-inclusive', 'Families', 'Near UVF airport'], 'yfOSlSIaVa', 'PdP6HRLVHR', '', 0],
  ['Cap Maison Resort & Spa', RB, ['Luxury', 'Boutique', 'Couples'], 'mIrVsaVzIK', 'lP1JA6QBoz', '', 1],
  ['The Landings Resort and Spa – All Suites', RB, ['Suites', 'Families', 'Beachfront'], 'pXuE2E5JrJ', 'yAGhwf8UrV', '', 0],
  ['Bay Gardens Beach Resort and Spa', RB, ['Reduit Beach', 'Families', 'Good value'], 'ae4I-bAmn2', 'ek9F0Ag3kJ', '', 0],
  ['Calabash Cove Resort & Spa', CA, ['Boutique', 'Adults only', 'Couples'], '', 'TIg4wPlYAQ', '', 0],
  ['Ti Kaye Resort & Spa – Adults Only', MB, ['Adults only', 'Snorkeling', 'Couples'], '', 'CbMPsOm_c9', '', 1],
  ['Zoetry Marigot Bay – All Inclusive', MB, ['All-inclusive', 'Marina', 'Couples'], '-mrOHJApRv', 'xVa51BLDZ3', '', 0],
  ['Rabot Hotel from Hotel Chocolat', SO, ['Boutique', 'Cocoa estate', 'Pitons view'], '4dL8dPHeVx', '2upxKdzneM', '', 0],
  ['East Winds Saint Lucia', RB, ['All-inclusive', 'Beachfront', 'Couples'], '6Jeox6ROl4', 'UP8XPAADYv', '', 0],
  ['Harbor Club St Lucia, Curio Collection by Hilton', RB, ['Marina', 'Rodney Bay', 'Families'], 'X2ZXxuNkdv', 'QrH2rK2UuC', '', 0],
  ['Caille Blanc Villa & Hotel – Adults Only', SO, ['Boutique', 'Adults only', 'Pitons view'], '', 'gNzZNaFIf8', '97eoNDJp6W', 0],
].map(([name, area, tags, b, h, t, hm]) => ({ name, img: IMG[name] || '', area, tags, hm: !!hm, links: [b && ['Booking.com', B + b], h && ['Hotels.com', H + h], t && ['Trip.com', T + t]].filter(Boolean) }));
