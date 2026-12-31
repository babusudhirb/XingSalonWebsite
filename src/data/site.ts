// What every page shows: the salon's name and logo, the main menu, the footer. Kept apart from the rest of the site copy
// (content.ts) because every page downloads it.
// Keep this file free of React/asset imports: vite.config.ts also reads it.
import { ratingHeadline, SALON_HOURS, topRating, totalReviewsLabel } from './branches';
import { offerPagePaths } from './staticOfferPages';

export interface Img {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** The same sizes as AVIF, tried first. */
  avifSrcSet?: string;
  /** Smaller versions for small screens, e.g. "/images/hero-480.webp 480w, …". */
  srcSet?: string;
  /** CSS object-position: what stays in view when the frame crops the photo. */
  focus?: string;
}

/** An image in /public/images, by file name (without .webp). */
export const img = (name: string, alt: string, width: number, height: number): Img => ({
  src: `/images/${name}.webp`,
  alt,
  width,
  height,
});

export const site = {
  name: 'Xing',
  tagline: 'Premium Unisex Salon',
  url: 'https://www.xingsalons.com',
  menuUrl: 'https://xingsalons.com/menu.html',
  founded: 2020,
  // The owner's logo, lifted off its mock-up unchanged (public/brand). `light` is the version for dark
  // backgrounds; each has a 2x file for sharp phone screens. `square` is for search-engine schema.
  logo: {
    src: '/brand/logo.webp',
    srcSet: '/brand/logo.webp 240w, /brand/logo@2x.webp 480w',
    lightSrc: '/brand/logo-light.webp',
    lightSrcSet: '/brand/logo-light.webp 240w, /brand/logo-light@2x.webp 480w',
    width: 240,
    height: 118,
    square: '/brand/logo-square-512.png',
  },
  /** The full name, as shown to search engines, link previews and screen readers. */
  fullName: 'Xing Premium Unisex Salon',
  // The highest of the three salons' Google ratings, always shown as "up to" (ratingHeadline); from branches.ts,
  // never typed. Each salon's own block shows its own rating.
  rating: topRating,
  ratingHeadline,
  reviewCount: totalReviewsLabel,
  // 24-hour "HH:MM" in salon local time; drives the Open now badge, booking slots and schema.
  hours: SALON_HOURS,
  copyright: '© 2026 Xing Premium Unisex Salon. All Rights Reserved.',
};

export const nav = [
  { label: 'Home', id: 'home' },
  { label: 'Services', id: 'services' },
  { label: 'Offers', id: 'offers' },
  { label: 'Salons', id: 'branches' },
  { label: 'Blogs', id: 'guides' },
  { label: 'FAQ', id: 'faq' },
  { label: 'About Us', id: 'about' },
] as const;

export const cta = {
  title: 'Ready for Your Next Look?',
  book: 'Book Appointment',
  find: 'Find Your Salon',
  explore: 'Explore Services',
};

/** The agency that built the site: a small credit at the very foot of every page. Details from kryptonix.digital. */
export const builtBy = {
  label: 'Website designed & developed by',
  name: 'Kryptonix Digital & AI Solutions',
  url: 'https://kryptonix.digital/',
  logo: { src: '/brand/kryptonix-logo.webp', alt: 'Kryptonix — Digital & AI Solutions', width: 280, height: 70 },
  phone: '+91 70047 08826',
  phoneHref: 'tel:+917004708826',
  email: 'support@kryptonix.digital',
  address: 'Anusha Villa, Flat G1, Plot 82 83 P, SP Colony, Moti Nagar, Hyderabad, Telangana 500018',
};

export const footer = {
  socials: [
    { icon: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/xingpremiumsalons/' },
    { icon: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/xingpremiumsalons/' },
  ],
  columns: [
    {
      title: 'Quick Links',
      links: [
        { label: 'Home', href: '/' },
        { label: 'Services', href: '/services' },
        { label: 'Office Ready Packages', href: '/office-ready-packages' },
        { label: 'Guides', href: '#guides' },
        { label: 'Blog', href: '/blog' },
        // The three offer pages, as the nav's Offers menu lists them.
        { label: 'Hair Colour Offers', href: offerPagePaths['hair-colour'] },
        { label: 'Hair Treatment Offers', href: offerPagePaths['hair-treatment'] },
        { label: 'Skin Care Offers', href: offerPagePaths['skin-care'] },
        { label: 'Gift Cards & Membership', href: '/membership-gift-cards' },
      ],
    },
    {
      title: 'Our Services',
      links: [
        { label: 'Hair Care', href: '/services/hair-care' },
        { label: 'Skin Care', href: '/services/skin-body' },
        { label: 'Nail Care', href: '/services/nail-care' },
        { label: 'All Services', href: '/services' },
      ],
    },
    {
      title: 'Our Expertise',
      links: [
        { label: 'Hair Colour', href: '/services/global-hair-color' },
        { label: 'Hair Treatments', href: '/services/hair-care#treatments' },
        { label: 'Bridal & Pre-Wedding', href: '/services/womens-haircut-styling#bridal' },
        { label: 'Salon Experience', href: '/about' },
      ],
    },
    {
      title: 'Help & Support',
      links: [
        { label: 'Find a Salon', href: '/salons' },
        { label: 'FAQs', href: '/faq' },
        { label: 'Client Reviews', href: '#reviews' },
        { label: 'About Xing', href: '/about' },
        { label: 'Privacy', href: '/privacy' },
      ],
    },
  ],
  contactTitle: 'Our Salons',
  backToTop: 'Back to Top',
};
