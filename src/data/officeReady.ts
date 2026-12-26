// XING Office Ready: grooming packages for working professionals (/office-ready-packages). Everything the page shows
// comes from here. One package for men and one for women; starting prices confirmed by the salon. Durations are left
// out until confirmed: add `duration` to a package and the card shows it.
import { allHoursText } from './branches';
import { bookingHref } from './bookingLinks';
import { img, type Img } from './content';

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
    title: 'Your Workday. Your Style.',
    text: 'One grooming package for men, one for women, built around your work schedule.',
    explore: 'Explore Packages',
    book: 'Book Appointment',
    images: [
      photo('office-ready-men-suit', 'Well-groomed man in a black suit and white shirt with neatly styled curly hair', 736, 1104),
      photo('office-ready-women-blazer', 'Professional woman in a brown blazer with her hair in a polished low bun', 736, 1392),
    ],
  },
  packagesIntro: {
    eyebrow: 'Packages',
    title: 'One Visit. Office Ready.',
    text: 'One package for men, one for women. Your price is confirmed before we start.',
  },
  /** Men first: the order the cards show in. */
  packages: [
    {
      id: 'office-ready-men',
      category: 'men',
      title: 'Office Ready for Men',
      price: 'From ₹1,999',
      description: 'Sharp hair, neat beard and fresh skin in one visit.',
      includes: ['Haircut with wash and styling', 'Beard trim or shave', 'Facial clean-up', 'Head massage'],
      image: photo('office-ready-men-chair', 'Man with a short, styled haircut and trimmed beard in a black coat and turtleneck', 704, 1252),
    },
    {
      id: 'office-ready-women',
      category: 'women',
      title: 'Office Ready for Women',
      price: 'From ₹3,499',
      description: 'Hair, skin and nails, ready for the workweek.',
      includes: ['Haircut', 'Wash and blow-dry', 'Eyebrow threading', 'Facial clean-up', 'Basic nail care'],
      image: photo('office-ready-women-laptop', 'Professional woman in a black trouser suit holding a laptop, hair sleek and polished', 736, 1308),
    },
  ] satisfies OfficeReadyPackage[],
  occasions: {
    eyebrow: 'For Your Work Life',
    title: 'Ready for Every Workday',
    items: [
      { title: 'Everyday office', text: 'A tidy, easy look that lasts the working week.' },
      { title: 'Interviews', text: 'Look sharp and feel confident walking in.' },
      { title: 'Meetings and presentations', text: 'Polished for clients, calls and the big pitch.' },
      { title: 'Corporate events', text: 'Offsites, awards nights and office parties.' },
      { title: 'Regular upkeep', text: 'Book your package every few weeks and stay ready.' },
    ],
  },
  why: {
    eyebrow: 'Why Xing',
    title: 'Grooming That Fits Your Schedule',
    items: [
      { title: 'Consultation first', text: 'We talk through your look before every service.' },
      { title: 'Easy to schedule', text: allHoursText },
      { title: 'Clear pricing', text: 'Your price is confirmed before we start.' },
      { title: 'Three Bangalore salons', text: 'Sarjapur Road, HSR Layout and Brookfield.' },
    ],
  },
  corporate: {
    eyebrow: 'For Companies',
    title: 'Office Ready for Your Team',
    text: 'Talk to us about grooming for your employees.',
    items: [
      { title: 'Employee grooming packages', text: 'Office Ready packages for your team.' },
      { title: 'Corporate memberships', text: 'Regular care for employees across the year.' },
      { title: 'Employee benefits', text: 'Grooming as a perk your team will use.' },
      { title: 'Gift cards', text: 'Xing gift cards for rewards and festivals.' },
    ],
    cta: 'Corporate Enquiry',
    formTitle: 'Send a corporate enquiry',
    formText: 'Our team will call you back to discuss your requirements.',
    /** What the company is interested in: the form's "Interested in" options. */
    interests: ['Employee grooming packages', 'Corporate membership', 'Employee benefits', 'Corporate gift cards'],
    whatsappText: 'Hi Xing! I’d like to enquire about Office Ready packages for our team. Company: , Team size: .',
    giftCards: { label: 'See corporate gift cards', href: '/membership-gift-cards#gift-cards' },
    image: photo('office-ready-team', 'Colleagues in business wear discussing a presentation around a laptop', 736, 1041),
  },
  faqTitle: 'Office Ready Questions',
  faqs: [
    { q: 'What is included in the package?', a: 'The men’s and women’s cards each list their services. Your stylist confirms the final plan with you before starting.' },
    { q: 'Can I customise a package?', a: 'Tell us what you would like to change when you book. Your salon confirms what is possible and the price before starting.' },
    { q: 'How long does a package take?', a: 'It depends on the services and your hair. Your salon gives you an estimate when you book.' },
    { q: 'Which salons offer Office Ready packages?', a: 'Ask at any of our three salons: Sarjapur Road, HSR Layout or Brookfield. Your salon confirms availability when you book.' },
    { q: 'Can my company book packages for employees?', a: 'Yes. Send a corporate enquiry with your company name and team size, and our team will get back to you.' },
    { q: 'How do I book an appointment?', a: `Book online, call or WhatsApp us. ${allHoursText}` },
  ],
  finalCta: { title: 'Book Your Office Ready Appointment', text: 'Pick the men’s or women’s package and your preferred salon.', book: 'Book Appointment' },
};

/**
 * The booking page, opened with the package as the service ("Office Ready for Men"), Office Ready as the offer, and the
 * visitor's salon (its id, e.g. "hsr-layout") when one is known.
 */
export const officeReadyBookingHref = (pkg?: OfficeReadyPackage, salonId = '') =>
  bookingHref(pkg?.title ?? '', salonId, '', 'XING Office Ready');

/** The package's WhatsApp message: "Hi Xing! I'd like to book Office Ready for Men." */
export const officeReadyWhatsappText = (pkg: OfficeReadyPackage) => `Hi Xing! I'd like to book ${pkg.title}.`;
