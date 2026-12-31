// Everything that can go in the booking cart (/book-appointment): services, offers, packages and corporate combos.
// Built from the site's own service and offer data, so a name changed there changes here. The build also writes these ids
// and names to dist/api/_booking/catalogue.json (vite.config.ts), the only things the booking API accepts.
import { bookingSlots, locations } from './branches';
import { individualOffers, type IndividualOffer } from './individualOffers';
import { offerCategories } from './offerCategories';
import { comboItemName, corporateCombos, officeReady, rupees, type CorporateCombo } from './officeReady';
import { services } from './services';

export type BookingTab = 'popular' | 'hair' | 'skin' | 'nails' | 'offers';

export interface BookingItem {
  id: string;
  kind: 'service' | 'offer' | 'package' | 'combo';
  /** On the row, under its group's heading: "Full Arms". */
  name: string;
  /** In the cart, email and WhatsApp, where there is no heading: "Full Arms (Waxing)". */
  fullName: string;
  /** One short line under the name. */
  line: string;
  /** The list shows names only, except where the line is what tells this choice apart. */
  keepLine?: boolean;
  tab: BookingTab;
  /** Services already included, so none is booked twice. */
  covers?: string[];
  combo?: CorporateCombo;
}

export interface BookingGroup {
  title: string;
  items: BookingItem[];
}

export const bookingTabs: Array<{ id: BookingTab; label: string }> = [
  { id: 'popular', label: 'Popular' },
  { id: 'hair', label: 'Hair' },
  { id: 'skin', label: 'Skin' },
  { id: 'nails', label: 'Nails' },
  { id: 'offers', label: 'Offers' },
];

const slugify = (text: string) => text.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** A whole service: "Balayage". */
const service = (tab: BookingTab, slug: string, name = services[slug].menuLabel, line = services[slug].blurb): BookingItem => ({ id: slug, kind: 'service', name, fullName: name, line, tab });

/** The choices inside a service (its page's lists), each on its own row. A few names hold several choices: `split` separates them. */
const choices = (tab: BookingTab, slug: string, note: string, lists: string[], { split = {}, skip = [] }: { split?: Record<string, string[]>; skip?: string[] } = {}): BookingItem[] =>
  services[slug].lists
    .filter((list) => lists.includes(list.title))
    .flatMap((list) => list.items)
    .filter((item) => !skip.includes(item.name))
    .flatMap((item) =>
      (split[item.name] ?? [item.name]).map((name) => ({
        id: `${slug}.${slugify(name)}`,
        kind: 'service' as const,
        name,
        fullName: note ? `${name} (${note})` : name,
        line: (item.tags ?? []).slice(0, 2).join(' · '),
        tab,
      })),
    );

/** For someone who knows the kind of service but not which one; the site's general links ("Book hair colour") land here. */
const helpMe = (tab: BookingTab, id: string, name: string): BookingItem => ({ id, kind: 'service', name, fullName: `${name} (help me choose)`, line: 'We’ll help you choose.', keepLine: true, tab });

const hair: BookingGroup[] = [
  { title: 'Women’s Haircuts', items: [service('hair', 'womens-haircut-styling', 'Women’s Haircut'), ...choices('hair', 'womens-haircut-styling', 'Women', ['Haircuts'])] },
  { title: 'Blow Dry & Styling', items: choices('hair', 'blow-drying-styling', '', ['Blow Drying & Styling']) },
  {
    title: 'Men’s Haircut & Beard',
    items: [service('hair', 'mens-haircut-beard-grooming', 'Men’s Haircut & Beard'), ...choices('hair', 'mens-haircut-beard-grooming', 'Men', ['Haircuts', 'Beard', 'Add-ons'])],
  },
  { title: 'Kids', items: choices('hair', 'kids-haircut', '', ['Kids Haircut']) },
  {
    title: 'Colour',
    items: [
      service('hair', 'global-hair-color'),
      ...choices('hair', 'global-hair-color', '', ['All-Over Colour'], { skip: ['Global Hair Colour'] }),
      service('hair', 'highlights'),
      ...choices('hair', 'highlights', '', ['Highlights']),
      service('hair', 'balayage'),
      service('hair', 'fashion-color'),
    ],
  },
  { title: 'Treatments', items: [service('hair', 'keratin-treatment', 'Keratin'), service('hair', 'hair-smoothening'), service('hair', 'nanoplastia'), service('hair', 'olaplex-bond-repair')] },
  { title: 'Hair Spa', items: ['moroccan-hair-spa', 'tribond-hair-spa', 'anti-dandruff-hair-spa', 'anti-hairfall-hair-spa'].map((slug) => service('hair', slug)) },
  {
    title: 'Not Sure Yet?',
    items: [
      { ...helpMe('hair', 'consultation', 'Consultation'), fullName: 'Consultation', line: 'Talk to an expert first.' },
      helpMe('hair', 'hair-colour', 'Hair Colour'),
      helpMe('hair', 'hair-treatment', 'Hair Treatment'),
      helpMe('hair', 'hair-spa', 'Hair Spa'),
    ],
  },
];

const skin: BookingGroup[] = [
  {
    title: 'Facials',
    items: [...['hydra-facial', 'ultra-premium-facial', 'premium-facial', 'express-facial'].map((slug) => service('skin', slug)), helpMe('skin', 'facial', 'Facial')],
  },
  { title: 'Clean-ups', items: [service('skin', 'facial-cleanup'), ...choices('skin', 'facial-cleanup', '', ['Clean-ups'])] },
  {
    title: 'Waxing',
    items: [
      { ...service('skin', 'waxing', 'Waxing', 'Not sure of the areas? Pick this.'), keepLine: true },
      ...choices('skin', 'waxing', 'Waxing', ['Arms & Legs', 'Body', 'Face', 'Bikini'], {
        split: { 'Front / Back': ['Front', 'Back'], 'Upper Lip / Lower Lip / Chin / Forehead': ['Upper Lip', 'Lower Lip', 'Chin', 'Forehead'], 'Bikini Wax': ['Bikini'] },
      }),
    ],
  },
  {
    title: 'Threading',
    items: [
      { ...service('skin', 'threading-detan', 'Threading', 'Not sure of the areas? Pick this.'), keepLine: true },
      ...choices('skin', 'threading-detan', 'Threading', ['Threading'], { split: { 'Eyebrow Threading': ['Eyebrows'], 'Upper Lip / Lower Lip / Chin': ['Upper Lip', 'Lower Lip', 'Chin'] } }),
    ],
  },
  {
    title: 'De-tan',
    items: [
      service('skin', 'de-tan'),
      ...choices('skin', 'threading-detan', '', ['De-tan'], {
        split: { 'Arms De-tan (Half / Full)': ['Half Arms De-tan', 'Full Arms De-tan'], 'Legs De-tan (Half / Full)': ['Half Legs De-tan', 'Full Legs De-tan'] },
      }),
    ],
  },
  {
    title: 'Body Polish',
    items: [service('skin', 'body-polish'), service('skin', 'arms-legs-body-polish'), ...choices('skin', 'body-polish', 'Body Polish', ['Body Polish'], { skip: ['Full Body Polish'] })],
  },
  {
    title: 'Manicure & Pedicure',
    items: [
      { ...helpMe('skin', 'mani-pedi', 'Mani-Pedi'), fullName: 'Manicure & Pedicure', line: 'Neat, refreshed hands and feet.', keepLine: false },
      ...['manicure', 'crystal-mani-pedi', 'alga-mani-pedi', 'pedicure'].map((slug) => service('skin', slug)),
    ],
  },
];

const nails: BookingGroup[] = [
  { title: 'File & Polish', items: ['gel-polish', 'nail-polish', 'nail-cutting-filing', 'quick-nail-care'].map((slug) => service('nails', slug)) },
  {
    title: 'Extensions',
    items: [
      ...['nail-extensions', 'hard-gel-extensions', 'temporary-nail-extensions'].map((slug) => service('nails', slug, slug === 'nail-extensions' ? 'Acrylic Extensions with Gel Polish' : undefined)),
      ...choices('nails', 'nail-extensions', '', ['Extensions'], { skip: ['Acrylic Extensions with Gel Polish', 'UV Builder Hard Gel Extensions', 'Temporary Extensions'] }),
      service('nails', 'extension-removal'),
    ],
  },
  {
    title: 'Overlays',
    items: [
      ...['uv-builder-overlay', 'hard-gel-overlay', 'poly-gel-overlay', 'nail-refilling'].map((slug) => service('nails', slug)),
      ...choices('nails', 'nail-extensions', '', ['Overlays'], { skip: ['UV Builder Hard Gel Overlay', 'Poly Gel Overlay', 'Refilling'] }),
    ],
  },
  {
    title: 'Nail Art',
    items: [
      ...['nail-art', 'cat-eye-nail-art', 'marble-nail-art', 'french-nail-art'].map((slug) => service('nails', slug)),
      ...choices('nails', 'nail-art', 'Nail Art', ['Finishes', 'Classics', 'Designer Art'], { skip: ['Gel Polish', 'Chrome', 'Cat Eye', 'French Tips', 'Marble Art'] }),
    ],
  },
  { title: 'Not Sure Yet?', items: [helpMe('nails', 'nails', 'Nails')] },
];

/** What each combo and package already includes, as ids above. A generic name ("Hair Spa") covers every kind. */
const HAIR_SPAS = ['hair-spa', 'moroccan-hair-spa', 'tribond-hair-spa', 'anti-dandruff-hair-spa', 'anti-hairfall-hair-spa'];
const MENS_CUTS = ['mens-haircut-beard-grooming', 'mens-haircut-beard-grooming.haircut-without-wash', 'mens-haircut-beard-grooming.haircut-with-wash-styling'];
const COVERS: Record<string, string[]> = {
  'corporate-combo-men': [...MENS_CUTS, 'mens-haircut-beard-grooming.beard-styling', ...HAIR_SPAS, 'de-tan', 'threading-detan.face-neck-de-tan', 'mani-pedi', 'manicure'],
  'corporate-combo-women': [...HAIR_SPAS, 'facial', 'threading-detan', 'threading-detan.eyebrows', 'mani-pedi', 'manicure', 'crystal-mani-pedi', 'waxing', 'waxing.full-arms', 'waxing.full-legs', 'waxing.underarms'],
  'office-ready-men': [...MENS_CUTS, 'mens-haircut-beard-grooming.beard-trim', 'mens-haircut-beard-grooming.beard-shave', 'mens-haircut-beard-grooming.head-massage', 'facial-cleanup'],
  'office-ready-women': ['womens-haircut-styling', 'womens-haircut-styling.basic-haircut', 'blow-drying-styling.wash-blow-dry', 'threading-detan.eyebrows', 'facial-cleanup'],
};

const offerItem = (offer: IndividualOffer): BookingItem => ({
  id: `offer-${offer.id}`,
  kind: 'offer',
  name: offer.title,
  fullName: `${offer.title}${/offer|membership|gift/i.test(offer.title) ? '' : ' (offer)'}`,
  line: [offer.value.replace(/ \(was [^)]*\)/, ''), offer.condition].filter(Boolean).join(' · '),
  tab: 'offers',
  covers: offer.service ? [offer.service] : [],
});
const corporate: BookingItem[] = [
  ...corporateCombos.map((combo) => ({
    id: combo.id,
    kind: 'combo' as const,
    name: combo.title,
    fullName: combo.title,
    line: `${combo.percent}% off · ${combo.items.length} services in one visit`,
    tab: 'offers' as const,
    covers: COVERS[combo.id],
    combo,
  })),
  ...officeReady.packages.map((pkg) => ({ id: pkg.id, kind: 'package' as const, name: pkg.title, fullName: pkg.title, line: pkg.includes.join(', '), tab: 'offers' as const, covers: COVERS[pkg.id] })),
];

/** The same categories, in the same order, as /offers and the menus. */
const offers: BookingGroup[] = offerCategories.map(({ name }) => ({
  title: name,
  items: name === 'Corporate' ? corporate : individualOffers.filter((offer) => offer.category === name).map(offerItem),
}));

const all = [...hair, ...skin, ...nails, ...offers].flatMap((group) => group.items);
const byId = new Map(all.map((item) => [item.id, item]));
if (byId.size !== all.length) throw new Error('bookingMenu.ts: two items share an id');

export const bookingItem = (id: string) => byId.get(id);
export const bookingItems = (ids: string[]) => ids.flatMap((id) => byId.get(id) ?? []);

const POPULAR = ['womens-haircut-styling', 'mens-haircut-beard-grooming', 'global-hair-color', 'keratin-treatment', 'hydra-facial', 'waxing', 'mani-pedi', 'gel-polish'];
export const bookingMenu: Record<BookingTab, BookingGroup[]> = { popular: [{ title: 'Most Booked', items: bookingItems(POPULAR) }], hair, skin, nails, offers };

/** The offer, package or combo in the cart that already includes a service. */
export const coveredBy = (id: string, cart: string[]) => bookingItems(cart).find((item) => item.id !== id && item.covers?.includes(id));

/** Adds an item, taking out single services it already includes. */
export function addToCart(cart: string[], id: string): { cart: string[]; removed: BookingItem[]; blockedBy?: BookingItem } {
  const item = byId.get(id);
  if (!item || cart.includes(id)) return { cart, removed: [] };
  const blockedBy = coveredBy(id, cart);
  if (blockedBy) return { cart, removed: [], blockedBy };
  const removed = bookingItems(cart).filter((other) => item.covers?.includes(other.id));
  return { cart: [...cart.filter((other) => !removed.some(({ id: gone }) => gone === other)), id], removed };
}

// ---------- Search

/** One spelling for the ways people type a service: "de-tan" and "detan", "colour" and "color". */
const plain = (text: string) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f’']/g, '')
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/colour/g, 'color')
    .replace(/grey/g, 'gray')
    .replace(/\bde tan/g, 'detan')
    .replace(/\bhair ?cuts?\b/g, 'haircut')
    .replace(/\bhair fall/g, 'hairfall')
    .replace(/\bblow ?dry(ing)?/g, 'blowdry')
    .replace(/\bclean ?ups?\b/g, 'cleanup')
    .replace(/\bstraightening\b|\bsmoothing\b/g, 'smoothening')
    .trim();
/** Other words people use, by the start of an id. */
const ALSO: Array<[RegExp, string]> = [
  [/^hair-smoothening/, 'straight smooth rebonding straightening'],
  [/^global-hair-color|^hair-colour/, 'dye gray coverage root touch up'],
  [/^highlights|^balayage/, 'streaks color'],
  [/^manicure|mani-pedi|corporate-combo/, 'manicure pedicure mani pedi hands feet'],
  [/^pedicure/, 'pedicure pedi feet foot'],
  [/^threading-detan(\.eyebrows)?$/, 'eyebrow brow'],
  [/^waxing/, 'wax hair removal'],
  [/^nail|gel|polish|overlay|extension/, 'nail nails'],
  [/^mens-/, 'men male barber shaving'],
  [/^womens-/, 'women ladies trim'],
  [/^kids-/, 'kids child children'],
];
const tabLabel = Object.fromEntries(bookingTabs.map(({ id, label }) => [id, label]));
const haystack = new Map(
  [...hair, ...skin, ...nails, ...offers].flatMap((group) =>
    group.items.map((item) => [item.id, plain([item.fullName, item.name, group.title, tabLabel[item.tab], item.combo?.items.map(comboItemName).join(' ') ?? '', ...ALSO.filter(([test]) => test.test(item.id)).map(([, words]) => words)].join(' '))] as const),
  ),
);

/** The menu narrowed to a search: every word must match. Best matches (in the name) keep the menu's order. */
export function searchMenu(query: string): BookingGroup[] {
  const words = plain(query).split(' ').filter(Boolean);
  if (!words.length) return [];
  return [...hair, ...skin, ...nails, ...offers]
    .map((group) => ({ ...group, items: group.items.filter((item) => words.every((word) => haystack.get(item.id)!.includes(word))) }))
    .filter((group) => group.items.length > 0);
}

// ---------- Links: /book-appointment?service=…&offer=…&detail=…

/** The site's general booking names (services.ts and content.ts, `bookAs`) and what they open. */
const LINK_NAMES: Record<string, string> = {
  'Haircut & Styling': 'womens-haircut-styling',
  'Men Grooming': 'mens-haircut-beard-grooming',
  'Hair Colour': 'hair-colour',
  'Hair Treatment': 'hair-treatment',
  'Hair Spa': 'hair-spa',
  'Skin & Facial': 'facial',
  'Threading & De-tan': 'threading-detan',
  'Manicure & Pedicure': 'mani-pedi',
  Nails: 'nails',
  'Kids Haircut': 'kids-haircut.boys-haircut',
  'Blow Drying & Styling': 'blow-drying-styling.wash-blow-dry',
};
const linkNames = new Map<string, string>();
const learn = (name: string, id: string) => linkNames.has(plain(name)) || linkNames.set(plain(name), id);
for (const item of all.filter(({ kind }) => kind !== 'offer')) {
  learn(item.fullName, item.id);
  learn(item.id, item.id);
}
for (const [slug, { label, menuLabel }] of Object.entries(services)) if (byId.has(slug)) [label, menuLabel].forEach((name) => learn(name, slug));
for (const [name, id] of Object.entries(LINK_NAMES)) learn(name, id);
for (const { id, name } of all) learn(name, id);
const dealNames = new Map(all.filter(({ kind }) => kind !== 'service').map((item) => [plain(item.name), item.id]));

const tidy = (text: string) => text.replace(/[<>\u0000-\u001f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 100);

/** What a booking link asks for: ids for the cart, and anything without an id of its own as a note for the salon. */
export function fromLink({ service: asked = '', offer = '', detail = '' }: { service?: string; offer?: string; detail?: string }) {
  let cart: string[] = [];
  const notes: string[] = [];
  // Campaign links add the price: "Hair Highlights (₹399 per streak)".
  const deal = dealNames.get(plain(offer)) ?? dealNames.get(plain(offer.replace(/ \(.*$/, '')));
  if (deal) cart = addToCart(cart, deal).cart;
  else if (offer && offer !== 'XING Office Ready') notes.push(tidy(offer));
  const id = linkNames.get(plain(asked));
  // An offer stands for its own service, so the link's service is not added beside it.
  if (id && !deal) cart = addToCart(cart, id).cart;
  else if (asked && !id) notes.push(tidy(asked));
  if (detail) notes.push(tidy(detail));
  return { cart, note: notes.join('. ') };
}

/** What the booking API checks a request against. Written into the build by vite.config.ts. */
export const bookingCatalogue = () => ({
  items: Object.fromEntries(
    all.map(({ id, kind, fullName, line, combo }) => [
      id,
      {
        kind,
        name: fullName,
        detail: combo ? `${combo.percent}% off · ${rupees(combo.price)} (worth ${rupees(combo.total)}). Includes ${combo.items.map(comboItemName).join(', ')}.` : kind === 'service' ? '' : line,
      },
    ]),
  ),
  salons: Object.fromEntries(locations.map((salon) => [salon.id, { name: salon.name, slots: bookingSlots(salon) }])),
});
