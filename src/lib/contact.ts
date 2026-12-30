// The contact a page's general buttons use: header, drawer, mega menu, hero, floating button and sticky bar.
// Read when a component renders, never kept: a salon's page uses that salon, and leaving it leaves nothing behind.
import { getContact } from '../data/branches';
import { bookingHref } from '../data/bookingLinks';
import { currentPage, currentSalon } from './route';
import { bookingWhatsappHref, PICK_DIRECTIONS, whatsappLink } from './whatsapp';

export interface PageContact {
  callHref: string;
  callName: string;
  /** The number, on a page about one place. */
  phone?: string;
  /** With the booking message, naming the salon when the page is about one. */
  whatsappHref: string;
  whatsappName: string;
  /** Asks which salon, except on a salon's own page. */
  directionsHref: string;
  /** The booking form, with this page's salon already chosen. */
  bookingHref: string;
}

export function pageContact(): PageContact {
  // A page about a separate business, such as the tattoo studio, keeps that business's own numbers.
  const venue = currentPage?.contact;
  if (venue) {
    return {
      callHref: venue.phoneHref,
      callName: venue.name,
      phone: venue.phone,
      whatsappHref: venue.whatsappHref,
      whatsappName: venue.name,
      directionsHref: venue.mapUrl,
      bookingHref: bookingHref(),
    };
  }
  const contact = getContact(currentSalon);
  const { salon } = contact;
  return {
    callHref: contact.callHref,
    callName: contact.callName,
    phone: salon?.phone,
    whatsappHref: salon ? whatsappLink(`Hi Xing ${salon.name}! I’d like to book an appointment. Preferred day/time: `, contact.whatsappHref) : bookingWhatsappHref,
    whatsappName: contact.whatsappName,
    directionsHref: contact.directionsUrl ?? PICK_DIRECTIONS,
    bookingHref: bookingHref('', salon?.id),
  };
}
