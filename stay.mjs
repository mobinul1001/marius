/* Hotels for the Where to stay page. Names, areas and style tags follow the Marc's Taxi where-to-stay page; links are the Stay22 affiliate links the owner supplied. */
const B = 'https://booking.stay22.com/marc/', H = 'https://hotelscom.stay22.com/marc/', T = 'https://trip.stay22.com/marc/';
const RB = 'Rodney Bay & Gros Islet', SO = 'Soufrière & Sugar Beach', CA = 'Castries', MB = 'Marigot Bay & West Coast', VF = 'Vieux Fort (South)';
export const AREAS = [
  [RB, 'Most of the beach resorts, restaurants and nightlife, and the closest base for Pigeon Island.'],
  [CA, 'The capital and cruise port, close to George F. L. Charles (SLU) airport.'],
  [MB, 'A sheltered bay and quiet west coast resorts with sunset views.'],
  [SO, 'The Pitons, the volcano and the most dramatic views on the island.'],
  [VF, 'The south, closest to Hewanorra (UVF) airport.'],
];
export const MAPS = [
  ['Rodney Bay', '6ae4c80cf5ec46f8121619af'], ['Gros Islet', '6ae4c83ff5ec46f812161b2c'], ['Castries', '6ae4c710f5ec46f81216122f'],
  ['Soufrière', '6ae4c75af5ec46f81216146a'], ['Sugar Beach', '6ae4c79bf5ec46f812161690'],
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
].map(([name, area, tags, b, h, t, hm]) => ({ name, area, tags, hm: !!hm, links: [b && ['Booking.com', B + b], h && ['Hotels.com', H + h], t && ['Trip.com', T + t]].filter(Boolean) }));
