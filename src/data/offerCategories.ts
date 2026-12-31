// The six offer categories: the one map behind the header's Offers menu, the mobile drawer, /offers, the booking page's
// Offers tab, the campaign pages and "Other … offers". Order here is the order everywhere. Each offer sits in exactly one category.
// Keep this file free of React and browser code: vite.config.ts also reads it, through individualOffers.ts.
import { referralPath } from './content';
import { officeReadyPath } from './officeReady';
import type { IconKey } from './pages/types';

export type OfferCategoryName = 'Hair Colour' | 'Hair Treatments' | 'Skin & Body' | 'Corporate' | 'Celebrations' | 'Membership & Gifts';

export interface CategoryOffer {
  /** Its id in individualOffers.ts, or in offerCards.ts for the three offers with a page of their own elsewhere. */
  id: string;
  /** A short name for menus only; cards use the offer's full title. */
  label: string;
  href: string;
}

export interface OfferCategory {
  /** The #hash of its section on /offers. */
  id: string;
  name: OfferCategoryName;
  line: string;
  icon: IconKey;
  offers: CategoryOffer[];
  /** The older #hash that now opens this category. */
  oldHash?: string;
}

const offer = (id: string, label: string, href = `/offers/${id}`): CategoryOffer => ({ id, label, href });

export const offerCategories: OfferCategory[] = [
  {
    id: 'hair-colour-offers',
    name: 'Hair Colour',
    line: 'Global shades, highlights and balayage',
    icon: 'palette',
    oldHash: 'hair-offers',
    offers: [offer('global-hair-colour', 'Global Hair Colour'), offer('highlights', 'Hair Highlights'), offer('balayage', 'Premium Balayage'), offer('crazy-fashion-colour', 'Crazy Fashion Colour')],
  },
  {
    id: 'hair-treatment-offers',
    name: 'Hair Treatments',
    line: 'Smoothing, repair and hair spa',
    icon: 'droplets',
    offers: [
      offer('keratin', 'Hair Keratin'),
      offer('nanoplastia', 'Hair Nanoplastia'),
      offer('olaplex-bond-repair', 'Olaplex Bond Repair'),
      offer('hair-spa', 'Hair Spa 2 + 1'),
      offer('anti-dandruff-scalp-treatment', 'Anti-Dandruff Treatment'),
    ],
  },
  {
    id: 'skin-body-offers',
    name: 'Skin & Body',
    line: 'Facials and full-body glow',
    icon: 'face',
    oldHash: 'skin-offers',
    offers: [offer('hydra-facial', 'Hydra Facial'), offer('anti-aging-facial', 'Monthly Express Facial'), offer('body-polish', 'Head-to-Toe Body Polish')],
  },
  {
    id: 'corporate-offers',
    name: 'Corporate',
    line: 'Combos for working professionals',
    icon: 'briefcase',
    offers: [offer('corporate', 'Corporate Offers', `${officeReadyPath}#corporate-offers`), offer('office-ready', 'Office Ready Packages', `${officeReadyPath}#packages`)],
  },
  {
    id: 'celebration-offers',
    name: 'Celebrations',
    line: 'Make your day special',
    icon: 'calendar',
    oldHash: 'special-offers',
    offers: [offer('birthday', 'Birthday Offer'), offer('anniversary', 'Anniversary Offer')],
  },
  {
    id: 'membership-gift-offers',
    name: 'Membership & Gifts',
    line: 'Save, share and gift',
    icon: 'gift',
    offers: [offer('membership', 'Xing Membership'), offer('gift-cards', 'Xing Gift Cards'), offer('refer-a-friend', 'Refer a Friend', referralPath)],
  },
];

export const offerCount = offerCategories.reduce((sum, category) => sum + category.offers.length, 0);

/** The category a #hash opens on /offers, older hashes included. */
export const categoryFromHash = (hash: string) => offerCategories.find(({ id, oldHash }) => hash === `#${id}` || (oldHash && hash === `#${oldHash}`));
