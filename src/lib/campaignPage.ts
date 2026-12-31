// Fills the campaign pages' tokens (content/offer-pages/*.html) from the one offers file (data/individualOffers.ts) and
// the salons' contacts (data/branches.ts), so those pages type no price, offer name or phone number of their own.
// Build and dev server only (vite.config.ts). An unknown token stops the build.
import { contactLabel, fillContactTokens, fillRatingTokens, getContact, locations } from '../data/branches';
import { campaignOffers, individualOfferById, individualOfferPath, lowestPrice, offerBestFor, offerMessage, offerPhrase, offerPrice, rupees, type IndividualOffer } from '../data/individualOffers';
import type { OfferCategoryName } from '../data/offerCategories';
import { offerPagePaths } from '../data/staticOfferPages';
import { whatsappLink } from './whatsapp';

const CATEGORY: Record<string, OfferCategoryName> = {
  [offerPagePaths['hair-colour']]: 'Hair Colour',
  [offerPagePaths['hair-treatment']]: 'Hair Treatments',
  [offerPagePaths['skin-care']]: 'Skin & Body',
};
const COUNT_WORDS = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight'];

const esc = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const two = (n: number) => String(n).padStart(2, '0');
const poster = (offer: IndividualOffer) => offer.campaign!.poster ?? offer.image.src;
/** The small line above the price: "35% off · was ₹5,499", "starting from", "per streak · 40% off". */
const priceNote = ({ from, unit, deal, was }: NonNullable<IndividualOffer['amount']>) =>
  [from && 'starting from', unit, deal, was && `was ${rupees(was)}`].filter(Boolean).join(' · ') || 'offer price';

const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M4 12h15M13 5l7 7-7 7"/></svg>';

const card = (offer: IndividualOffer, i: number, all: IndividualOffer[]) => {
  const title = esc(offer.title);
  return `<article class="offer-card" id="${offer.campaign!.anchor}"><div class="offer-image"><img src="${poster(offer)}" srcset="${poster(offer).replace('-800.', '-480.')} 480w, ${poster(offer)} 800w" sizes="(max-width: 640px) 104px, 34rem" alt="${esc(offer.image.alt ?? offer.title)}" width="800" height="800" loading="lazy" decoding="async"></div><div class="offer-info"><div class="offer-category"><span>${esc(offer.kicker)}</span><span>${two(i + 1)} / ${two(all.length)}</span></div><div class="offer-title-row"><h3>${title}</h3><div class="offer-price"><small>${esc(priceNote(offer.amount!))}</small>${rupees(offer.amount!.price)}</div></div><p>${esc(offer.description)}</p><p class="offer-meta">${esc(offerBestFor(offer))} ${esc(offer.duration)}. <a href="${individualOfferPath(offer.id)}" aria-label="What’s included and terms: ${esc(offerPhrase(offer.title))}">What’s included and terms</a></p><div class="offer-actions"><button class="btn btn-primary" type="button" data-lead-open data-service="${title}">Enquire about this offer ${ARROW}</button><a class="text-link" href="${esc(whatsappLink(offerMessage(offer)))}" target="_blank" rel="noopener">WhatsApp ↗</a></div></div></article>`;
};

function offerTokens(category: OfferCategoryName): Record<string, string> {
  const offers = campaignOffers(category);
  const label = (offer: IndividualOffer) => `${offer.campaign!.tab} · ${offer.value}`;
  return {
    'offers.from': rupees(lowestPrice(category).price),
    'offers.from.unit': lowestPrice(category).unit ?? '',
    'offers.count': two(offers.length),
    'offers.count.word': COUNT_WORDS[offers.length],
    'offers.tabs': offers.map((offer) => `<a href="#${offer.campaign!.anchor}">${esc(offer.campaign!.tab)}</a>`).join(''),
    'offers.cards': offers.map(card).join('\n'),
    'offers.picker': offers.map((offer) => `<button type="button" data-offer-preview="${offer.id}" aria-pressed="false">${esc(offer.campaign!.tab)}</button>`).join(''),
    'offers.options': offers.map((offer) => `<option value="${esc(offer.title)}">${esc(offer.title)}</option>`).join(''),
    'offers.preview': JSON.stringify(
      Object.fromEntries(offers.map((offer) => [offer.id, { src: poster(offer), alt: offer.image.alt, label: label(offer), service: offer.title }])),
    ).replace(/</g, '\\u003c'),
    'offers.first.src': poster(offers[0]),
    'offers.first.label': esc(label(offers[0])),
    'offers.first.title': esc(offers[0].title),
  };
}

/** {{offer.hair-spa.price}} → "₹1,999", {{offer.hair-spa.value}} → "Starting from ₹1,999". */
const oneOffer = (key: string) => {
  const [, id, field] = key.match(/^offer\.([a-z-]+)\.(price|value|title)$/) ?? [];
  const offer = id ? individualOfferById(id) : undefined;
  if (!offer) return undefined;
  return field === 'price' ? offer.amount && offerPrice(offer.amount) : field === 'value' ? offer.value : offer.title;
};

/** Each call, WhatsApp and directions link names the salon it reaches: "Call now, Xing Sarjapur Road". */
const labelContacts = (html: string) =>
  html.replace(/<a\b(?![^>]*aria-label)([^>]*?)href="((?:tel:|https:\/\/wa\.me\/|https:\/\/www\.google\.com\/maps\?)[^"]*)"([^>]*)>([\s\S]*?)<\/a>/g, (link, before: string, href: string, after: string, inner: string) => {
    const words = inner.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, ' ').replace(/[↗→]/g, '');
    const label = contactLabel(href.replace(/&amp;/g, '&'), words);
    return label ? `<a${before}href="${href}" aria-label="${esc(label)}"${after}>${inner}</a>` : link;
  });

/** The numbers the pages' own scripts use (public/offer-pages/*.js), as a JSON block in the page's head. */
const contactsScript = () => {
  const entry = (contact: ReturnType<typeof getContact>) => ({ call: contact.callHref, callName: contact.callName, whatsapp: contact.whatsappHref, whatsappName: contact.whatsappName });
  const data = { general: entry(getContact()), salons: Object.fromEntries(locations.map((salon) => [salon.name, { id: salon.id, ...entry(getContact(salon)) }])) };
  return `<script type="application/json" id="xing-contacts">${JSON.stringify(data)}</script>`;
};

/** A campaign page's supplied HTML with every token filled in. `whyXing` is the Why Xing section, ready made. */
export function fillCampaignPage(html: string, path: string, whyXing: string) {
  const tokens: Record<string, string> = { ...offerTokens(CATEGORY[path]), 'why-xing': whyXing, 'salons.options': locations.map(({ name }) => `<option value="${name}">${name}</option>`).join('') };
  const filled = fillContactTokens(fillRatingTokens(html)).replace(/\{\{([a-z.-]+)\}\}/g, (token, key: string) => {
    const value = tokens[key] ?? oneOffer(key);
    if (value === undefined) throw new Error(`offer page ${path}: unknown token ${token}`);
    return value;
  });
  return labelContacts(filled).replace('</head>', `${contactsScript()}\n</head>`);
}
