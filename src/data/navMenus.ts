// The Offers, Gifts and Salons menus, for the desktop header and the mobile drawer.
import { locations, salonMenuName, salonsPath, type Salon } from './branches';
import { offersPath } from './offers';
import type { IconKey } from './pages/types';
import type { GroupId } from './services';

export interface NavMenuItem {
  label: string;
  note?: string;
  /** The mobile drawer's icon and one-line description. */
  icon?: IconKey;
  drawerNote?: string;
  /** A salon's row shows whether it is open now. */
  salon?: Salon;
  href: string;
  highlight?: boolean;
  /** A small tag beside the label. */
  pill?: string;
  /** A rule above this item. */
  divider?: boolean;
  /** Smaller links under the item, e.g. a salon's three offer pages. */
  links?: { label: string; href: string }[];
}

export interface NavMenu {
  title: string;
  items: NavMenuItem[];
  /** A last link under the items, e.g. "Compare all salons". */
  viewAll?: { label: string; href: string };
}

/** The offers page, opened on one of its filters (OffersPage reads the #hash). */
export const offersMenu = (): NavMenu => ({
  title: 'Offers',
  items: [
    { label: 'Hair Offers', icon: 'hair', drawerNote: 'Colour, keratin and hair spa', href: `${offersPath}#hair-offers` },
    { label: 'Skin Offers', icon: 'face', drawerNote: 'Hydra facial and body polish', href: `${offersPath}#skin-offers` },
    { label: 'Special Offers', icon: 'calendar', drawerNote: 'Birthdays, membership and gifts', href: `${offersPath}#special-offers` },
  ],
  viewAll: { label: 'View all offers', href: offersPath },
});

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
