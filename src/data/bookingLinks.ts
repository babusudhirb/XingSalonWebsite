import type { IndividualOffer } from './individualOffers';
import { bookingHref } from './paths';

/** A shareable booking destination for Google Business Profile, ads and every site CTA. */
export { bookingPath } from './paths';

/** Preserves the context of a CTA while sending the visitor to the full booking page. */
export { bookingHref } from './paths';

/** The booking form with an offer, and its service by name, already chosen; on a salon's page, that salon too. */
export const offerBookingHref = (offer: IndividualOffer, salon = '') => bookingHref(offer.service && __SERVICE_LABELS__[offer.service], salon, '', offer.title);
