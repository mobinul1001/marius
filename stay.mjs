/* Hotels for the Where to stay page. Names, areas and style tags follow the Marc's Taxi where-to-stay page; links are the Stay22 affiliate links the owner supplied. */
const B = 'https://booking.stay22.com/marc/', H = 'https://hotelscom.stay22.com/marc/', T = 'https://trip.stay22.com/marc/';
const RB = 'Rodney Bay & Gros Islet', SO = 'Soufrière & Sugar Beach', CA = 'Castries', MB = 'Marigot Bay & West Coast', VF = 'Vieux Fort (South)';
const IMG = {
 "Jade Mountain": "img/hotel-01.jpg",
 "Sugar Beach, A Viceroy Resort": "img/hotel-02.jpg",
 "Sandals Grande St. Lucian – All Inclusive, Adults Only": "img/hotel-03.jpg",
 "Anse Chastanet Resort": "img/hotel-04.jpg",
 "Ladera Resort – Adults Only": "img/hotel-05.jpg",
 "Serenity at Coconut Bay – All Inclusive, Couples Only": "img/hotel-06.jpg",
 "Royalton Saint Lucia, An Autograph Collection All-Inclusive Resort": "img/hotel-07.jpg",
 "Royalton Hideaway Saint Lucia – Adults Only": "img/hotel-08.jpg",
 "BodyHoliday St Lucia – All Inclusive": "img/hotel-09.jpg",
 "Sandals Halcyon Beach – All Inclusive, Adults Only": "img/hotel-10.jpg",
 "Windjammer Landing Resort and Residences": "img/hotel-11.jpg",
 "Stonefield Villa Resort": "img/hotel-12.jpg",
 "Coconut Bay Beach Resort & Spa – All Inclusive": "img/hotel-13.jpg",
 "Cap Maison Resort & Spa": "img/hotel-14.jpg",
 "The Landings Resort and Spa – All Suites": "img/hotel-15.jpg",
 "Bay Gardens Beach Resort and Spa": "img/hotel-16.jpg",
 "Calabash Cove Resort & Spa": "img/hotel-17.jpg",
 "Ti Kaye Resort & Spa – Adults Only": "img/hotel-18.jpg",
 "Zoetry Marigot Bay – All Inclusive": "img/hotel-19.jpg",
 "Rabot Hotel from Hotel Chocolat": "img/hotel-20.jpg",
 "East Winds Saint Lucia": "img/hotel-21.jpg",
 "Harbor Club St Lucia, Curio Collection by Hilton": "img/hotel-22.jpg",
 "Caille Blanc Villa & Hotel – Adults Only": "img/hotel-23.jpg"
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
