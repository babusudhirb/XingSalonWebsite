// XING Office Ready: grooming packages for working professionals (/office-ready-packages). Everything the page shows
// comes from here. One package for men and one for women; starting prices confirmed by the salon. Durations are left
// out until confirmed: add `duration` to a package and the card shows it.
import { bookingHref } from './bookingLinks';
import { img, type Img } from './content';

export const officeReadyPath = '/office-ready-packages';

/** An Office Ready campaign photo (public/images/office-ready-*.webp, with a 480px copy). Originals: media-originals/. */
const photo = (name: string, alt: string, width: number, height: number): Img => ({
  ...img(name, alt, width, height),
  srcSet: `/images/${name}-480.webp 480w, /images/${name}.webp ${width}w`,
});

export type OfficeReadyCategory = 'men' | 'women';

/** A campaign photo with where its face sits (a Tailwind object-position), so no crop cuts a head. */
export interface OfficeReadyPhoto {
  image: Img;
  focus: string;
}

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
  /** e.g. "₹2,499". Not shown when missing. Never fill in without the salon's confirmation. */
  price?: string;
}

export const officeReady = {
  seo: {
    title: 'Office Ready Grooming Packages in Bangalore | Xing Salons',
    description: "Explore professional men's and women's grooming packages at Xing Salons in Sarjapur Road, HSR Layout and Brookfield.",
    crumb: 'Office Ready Packages',
  },
  hero: {
    eyebrow: 'XING Office Ready',
    title: 'Office-Ready Grooming for Men and Women',
    text: 'Hair, skin and finishing touches in one visit. Open daily till 9:30 PM.',
    /** The hero tiles, men then women: matching pale-wall, full-length photos. Home and the menu use them too. */
    images: [
      photo('office-ready-men-suit', 'Man in a black suit and open-collar white shirt standing against a pale wall', 736, 1104),
      photo('office-ready-women-laptop', 'Woman in a black trouser suit holding a laptop beside a chair against a pale wall', 736, 1308),
    ],
    focus: ['object-[50%_0%]', 'object-[50%_20%]'],
  },
  packagesIntro: {
    eyebrow: 'Packages',
    title: 'One Visit. Office Ready.',
    text: 'Your price is confirmed before we start.',
    note: 'Great for interviews, client meetings, events and every Monday.',
  },
  /** Men first: the order the cards show in. */
  packages: [
    {
      id: 'office-ready-men',
      category: 'men',
      title: 'Office Ready for Men',
      label: 'For Men',
      price: 'From ₹1,999',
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
      price: 'From ₹3,499',
      description: 'Smooth hair, neat brows and fresh skin.',
      includes: ['Haircut', 'Wash and blow-dry', 'Eyebrow threading', 'Facial clean-up', 'Basic nail care'],
      image: photo('office-ready-women-blazer', 'Woman in a brown blazer and wide black trousers with her hair in a low bun, against a dark wall', 736, 1392),
      focus: 'object-[50%_14%]',
    },
  ] satisfies OfficeReadyPackage[],
  how: {
    title: 'Booked in Three Easy Steps',
    steps: [
      { title: 'Pick your package', text: 'Men’s or women’s.' },
      { title: 'Call or WhatsApp', text: 'Tell us your salon and time.' },
      { title: 'Walk in', text: 'We confirm the plan and price, then start.' },
    ],
    photo: {
      image: photo('office-ready-men-light', 'Man in a cream suit jacket with styled curly hair, looking up in warm window light', 736, 790),
      focus: 'object-[55%_40%]',
    } satisfies OfficeReadyPhoto,
  },
  corporate: {
    eyebrow: 'For Companies',
    title: 'Get Your Whole Team Office Ready',
    text: 'Grooming for employee perks, events and rewards. Share your team size and we’ll call you back.',
    cta: 'Corporate Enquiry',
    /** What the company is interested in: the form's "Interested in" options. */
    interests: ['Employee grooming packages', 'Corporate membership', 'Employee benefits', 'Corporate gift cards'],
    whatsappText: 'Hi Xing! I’d like to enquire about Office Ready packages for our team. Company: , Team size: .',
    giftCards: { label: 'See corporate gift cards', href: '/membership-gift-cards#gift-cards' },
    photo: {
      image: photo('office-ready-team', 'Four colleagues in business wear discussing charts around a laptop in an office', 736, 1041),
      focus: 'object-[50%_32%]',
    } satisfies OfficeReadyPhoto,
  },
  faqTitle: 'Office Ready Questions',
  /** Also the page's FAQPage schema (seo.ts). */
  faqs: [
    { q: 'Can I change my package?', a: 'Yes. Tell us what you’d like to swap, and we’ll confirm what’s possible and the price first.' },
    { q: 'How long does it take?', a: 'It depends on your package and hair. We’ll give you a time estimate when you book.' },
    { q: 'Which salon can I visit?', a: 'Sarjapur Road, HSR Layout or Brookfield. We’ll confirm availability when you book.' },
    { q: 'Can my company book for a team?', a: 'Yes. Send the enquiry form with your company name and team size.' },
  ],
  finalCta: { title: 'Look Ready Before Your Next Meeting' },
  /** The general WhatsApp message (hero, steps, final call to action). */
  whatsappText: 'Hi Xing! I’d like to book an Office Ready package.',
};

/**
 * The booking page, opened with the package as the service ("Office Ready for Men"), Office Ready as the offer, and the
 * visitor's salon (its id, e.g. "hsr-layout") when one is known.
 */
export const officeReadyBookingHref = (pkg?: OfficeReadyPackage, salonId = '') =>
  bookingHref(pkg?.title ?? '', salonId, '', 'XING Office Ready');

/** The package's WhatsApp message: "Hi Xing! I'd like to book Office Ready for Men." */
export const officeReadyWhatsappText = (pkg: OfficeReadyPackage) => `Hi Xing! I'd like to book ${pkg.title}.`;
