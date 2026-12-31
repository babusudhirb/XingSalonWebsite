// The corporate offer page (/office-ready-packages): two corporate combos, then the Office Ready packages. Everything it
// shows comes from here. One package for men and one for women, shown without a price: the salon confirms it before
// starting. Durations are left out until confirmed: add `duration` to a package and the card shows it.
import { bookingHref } from './bookingLinks';
import { img, type Img } from './content';
import type { IconKey } from './pages/types';

export const officeReadyPath = '/office-ready-packages';

/** An Office Ready campaign photo (public/images/office-ready-*.webp, with a 480px copy). Originals: media-originals/. */
const photo = (name: string, alt: string, width: number, height: number): Img => ({
  ...img(name, alt, width, height),
  srcSet: `/images/${name}-480.webp 480w, /images/${name}.webp ${width}w`,
});

export type OfficeReadyCategory = 'men' | 'women';

export interface OfficeReadyPackage {
  /** Also the card's anchor (#office-ready-men). */
  id: string;
  category: OfficeReadyCategory;
  /** The full name, used as the booking service: "Office Ready for Men". */
  title: string;
  description: string;
  /** The services in the package, in the order they are done. */
  includes: string[];
  image: Img;
  /** Where the face sits in the photo (Tailwind object-position). */
  focus: string;
  /** "For Men": the label on the hero tile. */
  label: string;
  /** e.g. "About 90 minutes". Not shown when missing. */
  duration?: string;
}

/** A corporate combo: several services in one visit at a discount. */
export interface CorporateCombo {
  /** Also the card's anchor (#corporate-combo-men). */
  id: string;
  category: OfficeReadyCategory;
  /** The full name, used as the booking service and offer: "Corporate Combo for Men". */
  title: string;
  /** "For Men": the label on the hero tile. */
  label: string;
  benefit: string;
  /** Rupees, from the salon. `group` puts neighbouring items under one label ("Waxing"). */
  items: Array<{ name: string; price: number; icon: IconKey; group?: string }>;
  total: number;
  /** The corporate discount, in percent and in rupees. */
  percent: number;
  saving: number;
  /** What the client pays. */
  price: number;
  image: Img;
  /** Where the face sits in the photo (Tailwind object-position). */
  focus: string;
}

/** "₹2,995" */
export const rupees = (amount: number) => `₹${amount.toLocaleString('en-IN')}`;

/** Men first. The amounts are the salon's own; tests/corporateCombos.test.ts checks that they add up. */
export const corporateCombos: CorporateCombo[] = [
  {
    id: 'corporate-combo-men',
    category: 'men',
    title: 'Corporate Combo for Men',
    label: 'For Men',
    benefit: 'Sharp, fresh and meeting-ready.',
    items: [
      { name: 'Men’s Haircut', price: 399, icon: 'scissors' },
      { name: 'Beard Styling', price: 249, icon: 'brush' },
      { name: 'Hair Spa', price: 1099, icon: 'droplets' },
      { name: 'De-tan', price: 599, icon: 'sun' },
      { name: 'Deluxe Manicure', price: 599, icon: 'hand' },
      { name: 'Deluxe Pedicure', price: 799, icon: 'foot' },
    ],
    total: 3744,
    percent: 20,
    saving: 749,
    price: 2995,
    image: photo('office-ready-men-suit', 'Man in a black suit and open-collar white shirt standing against a pale wall', 736, 1104),
    focus: 'object-[50%_0%]',
  },
  {
    id: 'corporate-combo-women',
    category: 'women',
    title: 'Corporate Combo for Women',
    label: 'For Women',
    benefit: 'Polished, glowing and confident.',
    items: [
      { name: 'Hair Spa', price: 1699, icon: 'droplets' },
      { name: 'Facial', price: 2499, icon: 'face' },
      { name: 'Threading', price: 72, icon: 'sparkles' },
      { name: 'Deluxe Manicure', price: 599, icon: 'hand' },
      { name: 'Crystal Pedicure', price: 1199, icon: 'foot' },
      { name: 'Full Arms', price: 699, icon: 'waves', group: 'Waxing' },
      { name: 'Full Legs', price: 999, icon: 'waves', group: 'Waxing' },
      { name: 'Underarms', price: 299, icon: 'waves', group: 'Waxing' },
    ],
    total: 8065,
    percent: 25,
    saving: 2017,
    price: 6048,
    image: photo('office-ready-women-laptop', 'Woman in a black trouser suit holding a laptop beside a chair against a pale wall', 736, 1308),
    focus: 'object-[50%_20%]',
  },
];

/** "Full Arms Waxing": an item's full name, for places that don't show the group label. */
export const comboItemName = (item: CorporateCombo['items'][number]) => (item.group ? `${item.name} ${item.group}` : item.name);

/** The FAQ answer: every service, then the offer price. */
const comboAnswer = (combo: CorporateCombo) => {
  const names = combo.items.map(comboItemName);
  return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}. Together they are worth ${rupees(combo.total)}. With ${combo.percent}% off, you pay ${rupees(combo.price)}.`;
};

export const officeReady = {
  seo: {
    title: 'Corporate Salon Offers in Bangalore | Xing Salon',
    description: 'Corporate grooming combos for men and women at Xing Salon, up to 25% off. Visit us in Sarjapur Road, HSR Layout or Brookfield. Book to claim.',
    crumb: 'Office Ready Packages',
  },
  hero: {
    eyebrow: 'Corporate Offer',
    title: 'Corporate Salon Offers in Bangalore',
    lead: 'Up to 25% off complete grooming combos.',
    text: 'Hair, skin, hands and feet, all in one visit. Made for working professionals.',
    /** The combos' photos, men then women: matching pale-wall, full-length photos. Home and the menu use them too. */
    images: corporateCombos.map((combo) => combo.image),
  },
  offers: {
    eyebrow: 'Corporate Offers',
    title: 'Choose Your Corporate Combo',
    text: 'Every service, its price and your saving. Nothing hidden.',
  },
  packagesIntro: {
    eyebrow: 'Packages',
    title: 'One Visit. Office Ready.',
    text: 'Want fewer services? Pick a package instead. Your price is confirmed before we start.',
    note: 'Great for interviews, client meetings, events and every Monday.',
  },
  /** Men first: the order the cards show in. */
  packages: [
    {
      id: 'office-ready-men',
      category: 'men',
      title: 'Office Ready for Men',
      label: 'For Men',
      description: 'Sharp hair, neat beard and fresh skin.',
      includes: ['Haircut with wash and styling', 'Beard trim or shave', 'Facial clean-up', 'Head massage'],
      image: photo('office-ready-men-chair', 'Bearded man in a black coat and turtleneck seated on a director’s chair against a dark wall', 704, 1252),
      focus: 'object-[50%_40%]',
    },
    {
      id: 'office-ready-women',
      category: 'women',
      title: 'Office Ready for Women',
      label: 'For Women',
      description: 'Smooth hair, neat brows and fresh skin.',
      includes: ['Haircut', 'Wash and blow-dry', 'Eyebrow threading', 'Facial clean-up', 'Basic nail care'],
      image: photo('office-ready-women-blazer', 'Woman in a brown blazer and wide black trousers with her hair in a low bun, against a dark wall', 736, 1392),
      focus: 'object-[50%_14%]',
    },
  ] satisfies OfficeReadyPackage[],
  how: {
    title: 'Claim It in 3 Easy Steps',
    steps: [
      { title: 'Choose your combo', text: 'Men’s or women’s.' },
      { title: 'Book your slot', text: 'Online or on WhatsApp.' },
      { title: 'Walk in', text: 'Enjoy every service at the offer price.' },
    ],
  },
  corporate: {
    eyebrow: 'For Companies',
    title: 'Get Your Whole Team Office Ready',
    text: 'Booking for a team? Share your team size and we’ll call you back.',
    cta: 'Corporate Enquiry',
    /** What the company is interested in: the form's "Interested in" options. */
    interests: ['Employee grooming packages', 'Corporate membership', 'Employee benefits', 'Corporate gift cards'],
    whatsappText: 'Hi Xing! I’d like to enquire about Office Ready packages for our team. Company: , Team size: .',
    giftCards: { label: 'See corporate gift cards', href: '/membership-gift-cards#gift-cards' },
  },
  faqTitle: 'Corporate Offer Questions',
  /** Also the page's FAQPage schema (seo.ts). */
  faqs: [
    { q: 'What is in the corporate combo for men?', a: comboAnswer(corporateCombos[0]) },
    { q: 'What is in the corporate combo for women?', a: comboAnswer(corporateCombos[1]) },
    { q: 'How do I claim the offer?', a: 'Book online or on WhatsApp and choose your combo. Your salon confirms your slot.' },
    { q: 'Which salons offer it?', a: 'Sarjapur Road, HSR Layout and Brookfield.' },
    { q: 'Can I change my package?', a: 'Yes. Tell us what you’d like to swap, and we’ll confirm what’s possible and the price first.' },
    { q: 'How long does it take?', a: 'It depends on your package and hair. We’ll give you a time estimate when you book.' },
    { q: 'Can my company book for a team?', a: 'Yes. Send the enquiry form with your company name and team size.' },
  ],
  finalCta: { title: 'Look Ready Before Your Next Meeting' },
  /** The general WhatsApp message (hero, final call to action). */
  whatsappText: 'Hi Xing! I’d like to claim a Corporate Combo offer.',
};

/**
 * The booking page, opened with the package as the service ("Office Ready for Men"), Office Ready as the offer, and the
 * visitor's salon (its id, e.g. "hsr-layout") when one is known.
 */
export const officeReadyBookingHref = (pkg?: OfficeReadyPackage, salonId = '') =>
  bookingHref(pkg?.title ?? '', salonId, '', 'XING Office Ready');

/** The package's WhatsApp message: "Hi Xing! I'd like to book Office Ready for Men." */
export const officeReadyWhatsappText = (pkg: OfficeReadyPackage) => `Hi Xing! I'd like to book ${pkg.title}.`;

/** The combo behind a booking's offer name, if it is one. */
export const comboNamed = (title: string): CorporateCombo | undefined => corporateCombos.find((combo) => combo.title === title);

/** The booking page with the combo chosen, as the service and at the offer price; and the visitor's salon when known. */
export const comboBookingHref = (combo: CorporateCombo, salonId = '') => bookingHref(combo.title, salonId, '', combo.title);

/** The combo's WhatsApp message. */
export const comboWhatsappText = (combo: CorporateCombo) => `Hi Xing! I'd like to claim the ${combo.title} – ${combo.percent}% off, ${rupees(combo.price)}. Preferred salon: `;
