// Every current offer: the one source for the offer cards, the offers' own pages, the salon pages, the campaign pages
// (/hair-colour-offers, /hair-treatment-offers, /skin-care-offers), the booking form, the FAQs, the meta tags, the
// schema, llms.txt and the blog's price tokens. Change a name, an amount or a term here and it changes everywhere.
// Never add a price, discount, inclusion or term the salon has not published.
// Keep this file free of React and browser code: vite.config.ts also reads it.
import type { Img } from './content';

export type IndividualOfferCategory = 'Hair Colour' | 'Hair Treatments' | 'Skin & Care' | 'Celebrations & Value';

export interface IndividualOffer {
  id: string;
  category: IndividualOfferCategory;
  title: string;
  kicker: string;
  /** The amount in words, e.g. "₹3,499 (was ₹5,499) · 35% off": built from `amount` for priced offers. */
  value: string;
  /** In rupees; undefined for offers without a published price. */
  amount?: OfferAmount;
  /** When the offer can be used, shown beside `value` everywhere. */
  condition?: string;
  /** One line on the benefit, under 30 words. */
  description: string;
  image: Img;
  service?: string;
  duration: string;
  includes: string[];
  bestFor: string[];
  terms: string[];
  faqs: Array<{ q: string; a: string }>;
  /** Its card on a campaign page: the anchor, a short name for the tabs, and the page's own poster if it has one. */
  campaign?: { anchor: string; tab: string; poster?: string };
}

export interface OfferAmount {
  price: number;
  /** "Starting from": the final price depends on the hair. */
  from?: boolean;
  unit?: 'any length' | 'per streak';
  /** The saving as the salon's poster words it. */
  deal?: string;
  /** The usual price, where the salon publishes one. */
  was?: number;
}

export const rupees = (amount: number) => `₹${amount.toLocaleString('en-IN')}`;
/** "₹399 per streak": the price on its own. */
export const offerPrice = ({ price, unit }: OfferAmount) => `${rupees(price)}${unit ? ` ${unit}` : ''}`;
const amountText = (amount: OfferAmount) =>
  `${amount.from ? 'Starting from ' : ''}${offerPrice(amount)}${amount.was ? ` (was ${rupees(amount.was)})` : ''}${amount.deal ? ` · ${amount.deal}` : ''}`;

/** The offer's name in a sentence, without saying "offer" twice: "Hair Spa 2 + 1 offer", "Hydra Facial offer". */
export const offerPhrase = (title: string) => (/(Membership|Gift Cards?)$/.test(title) ? title : `${title.replace(/ Offer$/, '')} offer`);
/** The message a WhatsApp button opens with. */
export const offerMessage = (offer: IndividualOffer) =>
  offer.id === 'gift-cards' ? 'Hi Xing! I’d like to buy a Xing Gift Card.' : offer.id === 'membership' ? 'Hi Xing! I’d like to know more about Xing Membership.' : `Hi Xing! I’d like to book the ${offerPhrase(offer.title)}.`;

const photo = (name: string, alt: string): Img => ({ src: `/images/offers/${name}-800.webp`, srcSet: `/images/offers/${name}-480.webp 480w, /images/offers/${name}-800.webp 800w`, avifSrcSet: `/images/offers/${name}-480.avif 480w, /images/offers/${name}-800.avif 800w`, width: 800, height: 800, alt });
const limited = ['Limited-time offer; availability and final details are confirmed by your salon before starting.', 'One offer per service; offers cannot be combined unless your salon confirms otherwise.'];

type ServiceOffer = Omit<IndividualOffer, 'value' | 'image' | 'terms' | 'faqs'> & { amount: OfferAmount; photo: string };

const serviceOffer = ({ photo: name, ...offer }: ServiceOffer): IndividualOffer => {
  const value = amountText(offer.amount);
  return {
    ...offer,
    value,
    image: photo(name, `${offerPhrase(offer.title)} at Xing Salon: ${value.replace(/^S/, 's')}`),
    terms: limited,
    faqs: [
      { q: `What does the ${offerPhrase(offer.title)} cover?`, a: `It covers ${offer.includes.map((item) => item.toLowerCase()).join(', ')}. Your salon confirms the final details before starting.` },
      { q: 'Can I book at any Xing salon?', a: 'Yes, at Sarjapur Road, HSR Layout or Brookfield, subject to availability.' },
    ],
  };
};

/** Birthday and Anniversary share one benefit and one set of terms, worded the same way everywhere. */
const CELEBRATION = { value: 'Flat 20% off', condition: 'Monday to Thursday, within seven days of the date' };
const BOOK_AHEAD = { q: 'Do I need to book in advance?', a: 'Yes, please book in advance so your salon can confirm your time.' };

export const individualOffers: IndividualOffer[] = [
  serviceOffer({
    id: 'global-hair-colour', category: 'Hair Colour', title: 'Global Hair Colour', kicker: 'Any-length offer',
    amount: { price: 3999, unit: 'any length', deal: 'Save ₹2,000' },
    description: 'One even, all-over shade, chosen with you to suit your skin tone and the finish you want.',
    photo: 'global-hair-colour-offer', service: 'global-hair-color', duration: '1–2 hours',
    includes: ['Colour consultation', 'Shade selection', 'All-over colour application', 'Finish styling'],
    bestFor: ['Grey coverage', 'Refreshing faded colour', 'A complete colour change'],
    campaign: { anchor: 'global-color', tab: 'Global Colour', poster: '/images/offers/2026-hair-colour/global-colour.webp' },
  }),
  serviceOffer({
    id: 'highlights', category: 'Hair Colour', title: 'Hair Highlights', kicker: 'Priced per streak',
    amount: { price: 399, unit: 'per streak', deal: '40% off' },
    description: 'Brighter, dimensional strands placed where they flatter you. We recommend 8–10 streaks for a blended look.',
    photo: 'highlights-offer', service: 'highlights', duration: '2–3 hours',
    includes: ['Colour consultation', 'Placement plan', 'Lightening and toning where needed', 'Finish styling'],
    bestFor: ['A first step into colour', 'Adding brightness', 'Dimension without all-over colour'],
    campaign: { anchor: 'highlights', tab: 'Highlights', poster: '/images/offers/2026-hair-colour/highlights.webp' },
  }),
  serviceOffer({
    id: 'balayage', category: 'Hair Colour', title: 'Premium Balayage Hair Colour', kicker: 'Hand-painted colour',
    amount: { price: 5499, from: true },
    description: 'Soft, hand-painted colour planned around your inspiration photo, skin tone and preferred finish.',
    photo: 'balayage-offer', service: 'balayage', duration: '2–3 hours',
    includes: ['Colour consultation', 'Personalised placement', 'Toning where needed', 'Finish styling'],
    bestFor: ['Low-maintenance colour', 'Soft brightness', 'A lived-in dimension'],
    campaign: { anchor: 'balayage', tab: 'Balayage', poster: '/images/offers/2026-hair-colour/balayage.webp' },
  }),
  serviceOffer({
    id: 'crazy-fashion-colour', category: 'Hair Colour', title: 'Crazy Fashion Colour', kicker: 'Priced per streak',
    amount: { price: 499, unit: 'per streak', deal: 'Flat 40% off' },
    description: 'Bold, creative colour streaks in shades chosen around your look, with careful placement and finish styling.',
    photo: 'crazy-fashion-offer', service: 'fashion-color', duration: '3–5 hours',
    includes: ['Colour consultation', 'Shade and placement plan', 'Colour application', 'Finish styling'],
    bestFor: ['A bold change', 'Creative streaks', 'Statement colour'],
    campaign: { anchor: 'fashion-color', tab: 'Crazy Fashion Colour', poster: '/images/offers/2026-hair-colour/crazy-colour.webp' },
  }),
  serviceOffer({
    id: 'keratin', category: 'Hair Treatments', title: 'Hair Keratin', kicker: 'One flat price',
    amount: { price: 4999, unit: 'any length' },
    description: 'A professional keratin treatment that helps reduce frizz and makes hair smoother and easier to style.',
    photo: 'keratin-offer', service: 'keratin-treatment', duration: '2–3 hours',
    includes: ['Hair consultation', 'Treatment plan', 'Keratin application', 'Aftercare guidance'],
    bestFor: ['Frizz control', 'A smoother finish', 'Easier daily styling'],
    campaign: { anchor: 'keratin', tab: 'Keratin' },
  }),
  serviceOffer({
    id: 'nanoplastia', category: 'Hair Treatments', title: 'Hair Nanoplastia', kicker: 'Smoother, easier styling',
    amount: { price: 5999, from: true },
    description: 'A smoothing treatment planned around your texture, to help control frizz and add natural-looking shine.',
    photo: 'nanoplastia-offer', service: 'nanoplastia', duration: '2–3 hours',
    includes: ['Hair consultation', 'Texture assessment', 'Treatment application', 'Care plan'],
    bestFor: ['Wavy or curly hair', 'A natural smoother finish', 'Easy styling'],
    campaign: { anchor: 'nanoplastia', tab: 'Nanoplastia' },
  }),
  serviceOffer({
    id: 'olaplex-bond-repair', category: 'Hair Treatments', title: 'Olaplex Bond Repair Treatment', kicker: 'Care for stressed hair',
    amount: { price: 2999, was: 3999 },
    description: 'Bond care that helps strengthen coloured or heat-styled hair and leaves it feeling softer.',
    photo: 'olaplex-offer', service: 'olaplex-bond-repair', duration: 'About 60 minutes',
    includes: ['Hair assessment', 'Bond-repair treatment', 'Conditioning care', 'Aftercare advice'],
    bestFor: ['Colour-treated hair', 'Heat-stressed hair', 'Hair that feels weak or dry'],
    campaign: { anchor: 'olaplex', tab: 'Olaplex Bond Repair' },
  }),
  serviceOffer({
    id: 'hydra-facial', category: 'Skin & Care', title: 'Hydra Facial', kicker: 'Complete 6-step process',
    amount: { price: 3499, deal: '35% off', was: 5499 },
    description: 'A six-step facial with deep cleansing, pore care and hydration for fresher, brighter-looking skin.',
    photo: 'hydra-facial-offer', service: 'hydra-facial', duration: '60–90 minutes',
    includes: ['Skin check', 'Cleanse and exfoliation', 'Pore care and hydration', 'Glow finish'],
    bestFor: ['Dull-looking skin', 'A pre-event reset', 'Dehydrated skin'],
    campaign: { anchor: 'hydra-facial', tab: 'Hydra Facial' },
  }),
  serviceOffer({
    id: 'body-polish', category: 'Skin & Care', title: 'Head-to-Toe Body Polish', kicker: 'Smooth and refreshed',
    amount: { price: 4999, was: 7999 },
    description: 'A relaxing full-body exfoliation that helps reduce the look of dullness and tan and leaves skin feeling softer.',
    photo: 'body-polish-offer', service: 'body-polish', duration: '2–3 hours',
    includes: ['Consultation', 'Exfoliation', 'Polishing ritual', 'Moisture finish'],
    bestFor: ['Dry-looking skin', 'A special occasion', 'A full-body reset'],
    campaign: { anchor: 'body-polish', tab: 'Body Polish' },
  }),
  serviceOffer({
    id: 'hair-spa', category: 'Hair Treatments', title: 'Hair Spa 2 + 1 Offer', kicker: 'Relax and nourish',
    // OWNER: confirm what 2 + 1 means (sessions paid and free, validity, shareable or not). Nothing here explains it yet.
    amount: { price: 1999, from: true },
    description: 'Nourishing hair-spa care that deeply conditions, helps improve softness and adds a healthy-looking shine.',
    photo: 'hair-spa-offer', service: 'moroccan-hair-spa', duration: 'About 60 minutes per visit',
    includes: ['Hair and scalp check', 'Nourishing spa care', 'Relaxing finish', 'Home-care guidance'],
    bestFor: ['Dry or stressed hair', 'Regular hair care', 'A relaxing routine'],
    campaign: { anchor: 'hair-spa', tab: 'Hair Spa 2 + 1' },
  }),
  serviceOffer({
    id: 'anti-dandruff-scalp-treatment', category: 'Hair Treatments', title: 'Anti-Dandruff Scalp Treatment', kicker: 'Fresh scalp care',
    amount: { price: 1999, was: 2999 },
    description: 'Scalp-focused care that helps reduce visible flakes and leaves your scalp and hair feeling fresh.',
    photo: 'anti-dandruff-scalp-offer', service: 'anti-dandruff-hair-spa', duration: 'About 60 minutes',
    includes: ['Scalp assessment', 'Targeted anti-dandruff care', 'Soothing scalp treatment', 'Aftercare guidance'],
    bestFor: ['Visible flakes', 'A dry-feeling scalp', 'A cleaner scalp reset'],
    campaign: { anchor: 'dandruff', tab: 'Anti-Dandruff Scalp' },
  }),
  serviceOffer({
    // OWNER: Express Facial or Anti-Aging Facial? The address says anti-aging, the poster and the content say Express.
    id: 'anti-aging-facial', category: 'Skin & Care', title: 'Monthly Express Facial', kicker: 'Monthly facial offer',
    amount: { price: 2499 },
    description: 'A six-step express facial with deep cleansing and hydration for a fresh, healthy-looking finish.',
    photo: 'monthly-facial-offer', service: 'express-facial', duration: '45–90 minutes',
    includes: ['Skin check', 'Cleanse and treatment', 'Nourishing care', 'Aftercare guidance'],
    bestFor: ['A refreshed look', 'Dry or tired-looking skin', 'A regular skin-care ritual'],
    campaign: { anchor: 'express-facial', tab: 'Express Facial' },
  }),
  {
    id: 'birthday', category: 'Celebrations & Value', title: 'Birthday Offer', kicker: 'Celebrate you', ...CELEBRATION,
    description: 'Treat yourself to a birthday salon visit with 20% off, confirmed by your preferred Xing salon.',
    image: photo('birthday-offer', 'Xing Birthday Offer: flat 20% off'), duration: 'Confirmed with your salon',
    includes: ['Birthday consultation', 'Service recommendation', 'Celebration benefit confirmation', 'Booking support'],
    bestFor: ['Your birthday', 'A self-care plan', 'Celebrating with friends'],
    terms: ['Valid Monday to Thursday only, within seven days of your birthday.', 'Please book in advance and show your ID at the salon.'],
    faqs: [{ q: 'When can I use the Birthday offer?', a: 'Monday to Thursday, within seven days of your birthday, subject to availability.' }, BOOK_AHEAD, { q: 'Do I need proof of my birthday?', a: 'Please carry a valid ID to the salon.' }],
  },
  {
    id: 'anniversary', category: 'Celebrations & Value', title: 'Anniversary Offer', kicker: 'Celebrate together', ...CELEBRATION,
    description: 'Mark your anniversary with a shared salon plan or a treat of your own, with 20% off.',
    image: photo('anniversary-offer', 'Xing Anniversary Offer: flat 20% off'), duration: 'Confirmed with your salon',
    includes: ['Advance booking support', 'Service recommendation', 'Celebration benefit confirmation', 'Salon consultation'],
    bestFor: ['Your anniversary', 'A couple’s self-care plan', 'A meaningful treat'],
    terms: ['Valid Monday to Thursday only, within seven days of your anniversary.', 'Please book in advance and mention the offer when you book.'],
    faqs: [{ q: 'When can I use the Anniversary offer?', a: 'Monday to Thursday, within seven days of your anniversary, subject to availability.' }, BOOK_AHEAD],
  },
  {
    id: 'membership', category: 'Celebrations & Value', title: 'Xing Membership', kicker: 'More care. More value.', value: 'Up to 30% off', description: 'A membership for regular hair, skin and nail care, giving you more value across a year of visits.', image: photo('membership-offer', 'Xing Membership: up to 30% off hair, skin and nail care'), duration: 'Valid for one year', includes: ['Up to 30% off', 'Use across salon services', 'One-year validity', 'Personal booking support'], bestFor: ['Regular salon visits', 'Treatment or colour upkeep', 'Families'], terms: ['Valid for one year from purchase.', 'Your salon confirms the plan, value and branch use before purchase.'], faqs: [{ q: 'How does Xing Membership work?', a: 'You choose a plan with the salon and use its value on eligible services during the year.' }, { q: 'Can membership be used for different services?', a: 'Ask your salon to confirm the eligible services and use conditions for your selected plan.' }],
  },
  {
    id: 'gift-cards', category: 'Celebrations & Value', title: 'Xing Gift Cards', kicker: 'Gift a Xing experience', value: 'A thoughtful gift for hair, skin or nail care', description: 'Choose a value, add a personal message and give friends or family the freedom to choose a Xing experience they will love.', image: photo('gift-cards-offer', 'Xing Gift Cards for hair, skin and nail care'), duration: 'Redeem when convenient', includes: ['A chosen value', 'Personal message', 'Use toward salon services', 'Booking support'], bestFor: ['Birthdays', 'Anniversaries', 'Thank-you gifts'], terms: ['Redeemable on salon services.', 'Your salon confirms current bonus value and redemption details.'], faqs: [{ q: 'How do I buy a gift card?', a: 'Message or visit your preferred Xing salon to choose the value and personal message.' }, { q: 'What can a gift card be used for?', a: 'Your salon confirms the eligible hair, skin and nail services when it is purchased or redeemed.' }],
  },
];

export const individualOfferPath = (id: string) => `/offers/${id}`;
/** The offers on one campaign page, in page order. */
export const campaignOffers = (category: IndividualOfferCategory) => individualOffers.filter((offer) => offer.category === category && offer.campaign);
/** A campaign page's "Offers from": its lowest price, e.g. "₹399 per streak". */
export const lowestPrice = (category: IndividualOfferCategory) =>
  campaignOffers(category).map((offer) => offer.amount!).reduce((low, amount) => (amount.price < low.price ? amount : low));
/** The value with its condition, for one-line uses: "Flat 20% off, Monday to Thursday, within seven days of the date". */
export const offerHeadline = (offer: IndividualOffer) => [offer.value, offer.condition].filter(Boolean).join(', ');
/** One short line per card: who the offer suits, from the offer's own data. */
export const offerBestFor = (offer: IndividualOffer) => `Best for ${offer.bestFor.slice(0, 2).join(' and ').toLowerCase()}.`;
export const individualOfferById = (id: string) => individualOffers.find((offer) => offer.id === id);
/** The posters are square, and carry text: always shown whole. */
export const OFFER_CARD_SIZES = '(min-width: 1024px) 23rem, (min-width: 640px) 24rem, 80vw';
export const OFFER_IMAGE_FRAME = 'aspect-square w-full object-contain';

/** Keeps repeated offer slots fresh while remaining stable for a particular page and its prerendered HTML. */
export function rotatedIndividualOffers(seed: string, count = individualOffers.length) {
  const start = [...seed].reduce((total, character) => (total * 31 + character.charCodeAt(0)) >>> 0, 0) % individualOffers.length;
  const rotated = [...individualOffers.slice(start), ...individualOffers.slice(0, start)];
  return rotated.slice(0, Math.min(count, rotated.length));
}
