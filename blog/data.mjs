/* Hotel affiliate links and Booking.com map widgets, copied exactly from the owner's Stay22 file. */
const bk = id => `https://booking.stay22.com/marc/${id}`;
const hc = id => `https://hotelscom.stay22.com/marc/${id}`;
const trip = id => `https://trip.stay22.com/marc/${id}`;
export const HOTELS = {
  jade: { name: 'Jade Mountain', area: 'Soufrière', booking: bk('1ph85P5NfJ'), hotels: hc('g3qJU4M_vc') },
  sugar: { name: 'Sugar Beach, A Viceroy Resort', area: 'Soufrière', booking: bk('-zDXtt5cck'), hotels: hc('ulu0ARY2JW') },
  chastanet: { name: 'Anse Chastanet Resort', area: 'Soufrière', booking: bk('e7oajuFA5k'), hotels: hc('5p3Bm7h7-A') },
  ladera: { name: 'Ladera Resort', area: 'Soufrière', booking: bk('9ZWcGX-tcj'), hotels: hc('oldWUYIXyP') },
  stonefield: { name: 'Stonefield Villa Resort', area: 'Soufrière', booking: bk('BCgLUY9n9K'), hotels: hc('jGxBtI1jPv') },
  rabot: { name: 'Rabot Hotel from Hotel Chocolat', area: 'Soufrière', booking: bk('4dL8dPHeVx'), hotels: hc('2upxKdzneM') },
  cailleblanc: { name: 'Caille Blanc Villa & Hotel', area: 'Soufrière', hotels: hc('gNzZNaFIf8'), trip: trip('97eoNDJp6W') },
  tikaye: { name: 'Ti Kaye Resort & Spa', area: 'Anse La Raye', hotels: hc('CbMPsOm_c9') },
  zoetry: { name: 'Zoëtry Marigot Bay', area: 'Marigot Bay', booking: bk('-mrOHJApRv'), hotels: hc('xVa51BLDZ3') },
  halcyon: { name: 'Sandals Halcyon Beach', area: 'Choc Bay, Castries', hotels: hc('QNPSTyfYcC') },
  grande: { name: 'Sandals Grande St. Lucian', area: 'Gros Islet', hotels: hc('x9D1QOymWB') },
  calabash: { name: 'Calabash Cove Resort & Spa', area: 'Bois d’Orange, north of Castries', hotels: hc('TIg4wPlYAQ') },
  windjammer: { name: 'Windjammer Landing', area: 'Labrelotte Bay', booking: bk('aKG0X-bz45'), hotels: hc('KlhqHypB6s') },
  eastwinds: { name: 'East Winds', area: 'Labrelotte Bay', booking: bk('6Jeox6ROl4'), hotels: hc('UP8XPAADYv') },
  baygardens: { name: 'Bay Gardens Beach Resort & Spa', area: 'Reduit Beach, Rodney Bay', booking: bk('ae4I-bAmn2'), hotels: hc('ek9F0Ag3kJ') },
  harbor: { name: 'Harbor Club St. Lucia', area: 'Rodney Bay marina', booking: bk('X2ZXxuNkdv'), hotels: hc('QrH2rK2UuC') },
  landings: { name: 'The Landings Resort & Spa', area: 'Rodney Bay', booking: bk('pXuE2E5JrJ'), hotels: hc('yAGhwf8UrV') },
  royalton: { name: 'Royalton Saint Lucia', area: 'Cap Estate', booking: bk('b6cojP4ts2'), hotels: hc('zcBc82o_YU') },
  hideaway: { name: 'Royalton Hideaway (adults only)', area: 'Cap Estate', booking: bk('e5J0OrDWRG'), hotels: hc('Ga31jfbEWi') },
  capmaison: { name: 'Cap Maison Resort & Spa', area: 'Cap Estate', booking: bk('mIrVsaVzIK'), hotels: hc('lP1JA6QBoz') },
  bodyholiday: { name: 'BodyHoliday', area: 'Cap Estate', booking: bk('0cX1SQEgAc'), hotels: hc('HOWkMnby2Q') },
  coconut: { name: 'Coconut Bay Beach Resort & Spa', area: 'Vieux Fort', booking: bk('yfOSlSIaVa'), hotels: hc('PdP6HRLVHR') },
  serenity: { name: 'Serenity at Coconut Bay (adults only)', area: 'Vieux Fort', booking: bk('he6zlsxjHw'), hotels: hc('sarOXgIkMH') },
};
export const MAPS = {
  grosislet: { id: '6ae4c83ff5ec46f812161b2c', label: 'Hotels around Gros Islet' },
  rodneybay: { id: '6ae4c80cf5ec46f8121619af', label: 'Hotels around Rodney Bay' },
  sugarbeach: { id: '6ae4c79bf5ec46f812161690', label: 'Stays around Sugar Beach and the Pitons' },
  soufriere: { id: '6ae4c75af5ec46f81216146a', label: 'Hotels around Soufrière' },
  castries: { id: '6ae4c710f5ec46f81216122f', label: 'Hotels in and around Castries' },
};
/* Extra rides and tours for blog posts only (titles read from the GetYourGuide pages the links open). */
const gyg = c => `https://getyourguide.stay22.com/marc/${c}`;
export const EXTRA_OFFERS = {
  'any-resort': { title: 'UVF Private Transfers to Any Resort, Round Trip', blurb: 'Both airport journeys in one booking, to whichever resort you have chosen.', url: gyg('-gwjGTwjl5') },
  speedboat: { title: 'Private Resort to Airport Speedboat Transfer', blurb: 'Leave the winding road and travel down the west coast by private boat, then a short taxi to the airport.', url: gyg('fkCxsovUR_') },
  escalade: { title: 'St Lucia Luxury Escalade Transfers', blurb: 'A large private vehicle for arrivals who want extra room and comfort.', url: gyg('3HYPbR76fD') },
  'sea-land': { title: 'St Lucia Sea and Land Excursion', blurb: 'Boat down the coast, visit Sulphur Springs and a waterfall, eat a local lunch and swim on the way back.', url: gyg('0snR9ccZP-') },
  'mud-bath': { title: 'Sulphur Springs Mud Bath and Toraille Waterfall', blurb: 'A road tour to the volcanic mud baths and Toraille Waterfall, with a Creole lunch.', url: gyg('A0h0dIdR6a') },
};
