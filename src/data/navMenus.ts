// The menus shared by the desktop header and the mobile drawer. The Offers menu's content is in offerCategories.ts.
import { locations, salonMenuName, salonsPath, type Salon } from './branches';
import { categoryFromHash, type CategoryOffer, type OfferCategory } from './offerCategories';
import { offersPath } from './offers';
import type { GroupId } from './services';

export interface NavMenuItem {
  label: string;
  note?: string;
  /** A salon's row shows whether it is open now. */
  salon?: Salon;
  href: string;
}

export interface NavMenu {
  title: string;
  items: NavMenuItem[];
  /** A last link under the items, e.g. "Compare all salons". */
  viewAll?: { label: string; href: string };
}

/** A category's section on the offers page. */
export const categoryHref = (category: OfferCategory) => `${offersPath}#${category.id}`;

const samePath = (href: string) => window.location.pathname.replace(/\/+$/, '') === href.split('#')[0];
/** The offer whose page is being shown. Two offers share a page, so a #hash must match too. */
export const isOfferHere = ({ href }: CategoryOffer) => samePath(href) && (!href.includes('#') || window.location.hash === `#${href.split('#')[1]}`);
/** The category being browsed: one of its offers' pages, or its section on /offers. */
export const isCategoryHere = (category: OfferCategory) => category.offers.some(({ href }) => samePath(href)) || (samePath(offersPath) && categoryFromHash(window.location.hash) === category);

/** The chips at the top of the mobile drawer. */
export const popularLinks = [
  { label: 'Haircut', href: '/services/womens-haircut-styling' },
  { label: 'Hair Colour', href: '/services/global-hair-color' },
  { label: 'Keratin', href: '/services/keratin-treatment' },
  { label: 'Balayage', href: '/services/balayage' },
  { label: 'Hydra Facial', href: '/services/hydra-facial' },
  { label: 'Nail Extensions', href: '/services/nail-extensions' },
];

/** Under each category in the mobile drawer. */
export const serviceNotes: Record<GroupId, string> = {
  hair: 'Cuts, colour, treatments',
  'skin-body': 'Facials, waxing, polish',
  nails: 'Mani-pedi, extensions, art',
};

export const salonsMenu: NavMenu = {
  title: 'Salons',
  items: locations.map((salon) => ({ label: salonMenuName(salon), note: salon.area, href: salon.path, salon })),
  viewAll: { label: 'Compare all salons', href: salonsPath },
};
