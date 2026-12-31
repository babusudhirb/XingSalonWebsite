import { categorySlugs, postSlugs } from 'virtual:blog-routes';
import { salonById, salonsPath } from '../data/branches';
import { celebrationOffersPath } from '../data/celebrationOffers';
import { bookingPath, faqPath, officeReadyPath, offersPath, privacyPath, referralPath, servicesHubPath } from '../data/paths';
import { redirects } from '../data/redirects';
import { membershipPath } from '../data/membershipLinks';
import type { ServicePageContent } from '../data/pages/types';
import type { ServiceCategory } from '../data/services';
import { staticPages } from '../data/staticOfferPages';
import type { IndividualOffer } from '../data/individualOffers';

// Pages are separate documents (plain links, full page loads), so the route is fixed for the page's lifetime.
const path = window.location.pathname.replace(/\/+$/, '') || '/';
if (path in redirects) window.location.replace(redirects[path]);
/** One of the offer pages served as supplied (/hair-colour-offers and the rest), with the site's header embedded. */
export const isStaticPage = staticPages.includes(path);
const offerId = path.match(/^\/offers\/([a-z0-9-]+)$/)?.[1] ?? '';
/** A shareable evergreen offer detail page. */
export const isIndividualOffer = __OFFER_IDS__.includes(offerId);

const slug = path.match(/^\/services\/([a-z0-9-]+)$/)?.[1];

/** /services/hair-care and the other category pages. */
export const isCategoryPage = !!slug && __CATEGORY_SLUGS__.includes(slug);

export const hasPage = (serviceSlug: string) => __SERVICE_PAGE_SLUGS__.includes(serviceSlug);

/** True on a service page, before its copy has loaded. */
export const isServicePage = !!slug && !isCategoryPage && hasPage(slug);

/** What the page shows, set by `loadCurrentPage` before the app renders: a service's copy, a category or an offer. */
export let currentPage: ServicePageContent | undefined;
export let currentCategory: ServiceCategory | undefined;
export let currentIndividualOffer: IndividualOffer | undefined;

/** The catalogue, the offers and the service pages' copy are heavy, so only the page that shows them fetches them. */
export async function loadCurrentPage() {
  if (isServicePage) currentPage = (await import('../data/pages')).servicePages[slug!];
  if (isCategoryPage) currentCategory = (await import('../data/services')).categoryBySlug(slug!);
  if (isIndividualOffer) currentIndividualOffer = (await import('../data/individualOffers')).individualOfferById(offerId);
}

/** /services, the list of every category. */
export const isServicesHub = path === servicesHubPath;
export const isOffers = path === offersPath;

// Only slugs live here, so the main bundle doesn't grow with every post; the blog pages look up the details.
export type BlogRoute = { kind: 'list'; category?: string } | { kind: 'post'; slug: string };

/** True once at least one post is live; until then the nav keeps pointing at the landing guides. */
export const hasBlog = postSlugs.length > 0;

// Before the first post is live, blog URLs show the home page rather than an empty blog.
const blogMatch = hasBlog ? path.match(/^\/blog(?:\/category\/([a-z0-9-]+)|\/([a-z0-9-]+))?$/) : null;

/** The blog page being shown. Unknown categories and posts fall back to the listing. */
export const blogRoute: BlogRoute | undefined = blogMatch
  ? blogMatch[2] && postSlugs.includes(blogMatch[2])
    ? { kind: 'post', slug: blogMatch[2] }
    : { kind: 'list', category: categorySlugs.find((category) => category === blogMatch[1]) }
  : undefined;

/** The About page, with every salon's details. */
export const isAbout = path === '/about';


/** /faq, the site's questions in one place. */
export const isFaq = path === faqPath;

/** /referral: the refer-a-friend reward form. */
export const isReferral = path === referralPath;

/** /privacy. */
export const isPrivacy = path === privacyPath;

/** The membership and gift cards page. */
export const isMembership = path === membershipPath;

/** Birthday and anniversary promotion details. */
export const isCelebrationOffers = path === celebrationOffersPath;

/** /office-ready-packages: grooming packages for working professionals. */
export const isOfficeReady = path === officeReadyPath;

/** A permanent, shareable appointment form. */
export const isBooking = path === bookingPath;

/** /salons, the list of all three salons. */
export const isSalons = path === salonsPath;

/** The salon whose page is being shown (/salons/<id>). An unknown id is a missing page. */
export const currentSalon = salonById(path.match(/^\/salons\/([a-z0-9-]+)$/)?.[1] ?? '');

// Blog addresses show the home page until the first post is live.
const blogNotLiveYet = !hasBlog && /^\/blog(\/|$)/.test(path);

/** An address no page answers to. */
export const isNotFound =
  path !== '/' && !isServicePage && !isCategoryPage && !isServicesHub && !isOffers && !isIndividualOffer && !blogRoute && !isAbout && !isFaq && !isReferral && !isPrivacy && !isMembership && !isCelebrationOffers && !isOfficeReady && !isBooking && !isSalons && !currentSalon && !(path in redirects) && !isStaticPage && !blogNotLiveYet;

export const isHome = !isStaticPage && !isIndividualOffer && !isServicePage && !isCategoryPage && !isServicesHub && !isOffers && !blogRoute && !isAbout && !isFaq && !isReferral && !isPrivacy && !isMembership && !isCelebrationOffers && !isOfficeReady && !isBooking && !isSalons && !currentSalon && !isNotFound;

/** Link to a landing-page section such as "#offers", from whichever page we are on. Other paths pass through. */
export const homeHref = (href: string) => (href.startsWith('#') && !isHome ? `/${href}` : href);

/** Link to a service page, falling back to the service menu until that page is published. */
export const serviceHref = (serviceSlug: string) => (hasPage(serviceSlug) ? `/services/${serviceSlug}` : servicesHubPath);
