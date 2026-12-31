// Page addresses and link builders that the header, the footer and every page need. No imports, on purpose: the first
// download must not carry the services, offers and site copy just to know where a page lives. The data files export
// their own address from here too.

/** /services, the list of all categories. */
export const servicesHubPath = '/services';
/** The offers page, where every offer is listed. */
export const offersPath = '/offers';
export const officeReadyPath = '/office-ready-packages';
export const faqPath = '/faq';
export const referralPath = '/referral';
export const privacyPath = '/privacy';
/** A permanent, shareable appointment form. */
export const bookingPath = '/book-appointment';

/** The booking page with a service, salon, detail and offer filled in. */
export const bookingHref = (service = '', location = '', detail = '', offer = '') => {
  const query = new URLSearchParams();
  if (service) query.set('service', service);
  if (location) query.set('salon', location);
  if (detail) query.set('detail', detail);
  if (offer) query.set('offer', offer);
  const suffix = query.toString();
  return suffix ? `${bookingPath}?${suffix}` : bookingPath;
};
