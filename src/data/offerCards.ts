// The three offers without an /offers/<id> page of their own, by their id in offerCategories.ts.
import { referralPath, officeReadyPath } from './paths';
import { type Img } from './content';
import { offerPoster } from './individualOffers';
import { corporateCombos, rupees } from './officeReady';

export interface OfferCardCopy {
  title: string;
  value: string;
  text: string;
  poster: Img;
  href: string;
  cta: string;
}

const [men, women] = corporateCombos;

export const otherOffers: Record<string, OfferCardCopy> = {
  corporate: {
    title: 'Corporate Offers',
    value: 'Up to 25% off',
    text: 'Look sharp for work. Hair, skin and grooming in one visit.',
    poster: offerPoster('corporate-poster', 'Xing Corporate Offers: up to 25% off'),
    href: `${officeReadyPath}#corporate-offers`,
    cta: 'See corporate offers',
  },
  'office-ready': {
    title: 'Office Ready Packages',
    value: `Men ${rupees(men.price)}, Women ${rupees(women.price)}`,
    text: `Meeting-ready in one visit: ${men.items.length} services for men, ${women.items.length} for women.`,
    poster: offerPoster('office-ready-poster', `Xing Office Ready Packages: men ${rupees(men.price)}, women ${rupees(women.price)}`),
    // The amounts on this card are the two combos', so it opens on them.
    href: `${officeReadyPath}#corporate-offers`,
    cta: 'View packages',
  },
  'refer-a-friend': {
    title: 'Refer a Friend',
    value: '10% off for you both',
    text: 'Good hair days are better shared. Send a friend and you both save.',
    poster: offerPoster('refer-a-friend-poster', 'Refer a friend to Xing: 10% off for you both'),
    href: referralPath,
    cta: 'Refer now',
  },
};
