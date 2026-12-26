import { useState } from 'react';
import { ChevronDown, Phone, Star } from 'lucide-react';
import { bookingPath } from '../data/bookingLinks';
import { ratingHeadline } from '../data/branches';
import { offersPage } from '../data/offersPage';
import { individualOfferPath, individualOffers, type IndividualOffer, type IndividualOfferCategory } from '../data/individualOffers';
import { BranchesSection } from '../components/BranchesSection';
import { QuickEnquiry } from '../components/offers/QuickEnquiry';
import { Reviews } from '../components/Reviews';
import { FAQAccordion } from '../components/service/FAQAccordion';
import { Section } from '../components/service/SectionHeader';
import { Button } from '../components/ui/Button';
import { WhatsAppIcon } from '../components/ui/Decor';
import { Eyebrow, Picture } from '../components/ui/Primitives';
import { cn } from '../lib/cn';
import { PICK_CALL, whatsappLink } from '../lib/whatsapp';

const offerWhatsapp = (offer: IndividualOffer) => whatsappLink(`Hi Xing! I’d like to book the ${offer.title} offer.`);
/** One short line per card: who the offer suits, from the offer's own data. */
const oneLine = (offer: IndividualOffer) => `Best for ${offer.bestFor.slice(0, 2).join(' and ').toLowerCase()}.`;
const FAQ_KEEP = ['How long are these offers valid?', 'Which salons have these offers?', 'Can I combine two offers?', 'Do I pay anything online?'];
/** The six shown first (the same as the home page); "Show all offers" opens the rest. */
const BEST_IDS = ['global-hair-colour', 'highlights', 'balayage', 'keratin', 'hydra-facial', 'hair-spa'];
const ordered = [...BEST_IDS.map((id) => individualOffers.find((offer) => offer.id === id)!), ...individualOffers.filter((offer) => !BEST_IDS.includes(offer.id))];
const CATEGORIES = [...new Set(individualOffers.map((offer) => offer.category))];

/** A compact offer: small poster, name, price or saving, one line, then Call now and WhatsApp. */
function OfferRow({ offer, eager }: { offer: IndividualOffer; eager?: boolean }) {
  return (
    <article className="flex h-full flex-col rounded-card border border-ink/10 bg-white p-3 shadow-soft">
      <div className="flex gap-3">
        <Picture image={offer.image} eager={eager} sizes="96px" className="size-24 shrink-0 rounded-xl object-cover" />
        <div className="min-w-0">
          <h3 className="font-display text-xl font-medium leading-tight text-ink sm:text-2xl">
            <a href={individualOfferPath(offer.id)} className="-my-2.5 block py-2.5 hover:text-berry">{offer.title}</a>
          </h3>
          <p className="mt-1 text-base font-semibold text-berry">{offer.value}</p>
          <p className="mt-1 text-sm text-muted">{oneLine(offer)}</p>
        </div>
      </div>
      <div className="mt-auto grid grid-cols-2 gap-2 pt-3">
        <Button href={PICK_CALL} arrow={false} className="w-full whitespace-nowrap">
          <Phone aria-hidden className="size-4" />
          Call now
        </Button>
        <Button variant="outline" href={offerWhatsapp(offer)} external arrow={false} className="w-full whitespace-nowrap">
          <WhatsAppIcon className="size-4 text-whatsapp" />
          WhatsApp
        </Button>
      </div>
    </article>
  );
}

/** Every offer is in the HTML (search engines and links); a phone sees the best six, a category or all. */
function OfferList() {
  const [category, setCategory] = useState<IndividualOfferCategory | null>(null);
  const [showAll, setShowAll] = useState(false);
  const shown = (offer: IndividualOffer, i: number) => (category ? offer.category === category : showAll || i < BEST_IDS.length);
  const chip = (active: boolean) =>
    cn('min-h-11 shrink-0 rounded-full border px-4 text-sm font-medium transition-colors', active ? 'border-berry bg-berry text-cream' : 'border-ink/15 bg-white text-ink hover:border-berry');
  return (
    <>
      <div role="group" aria-label="Filter offers by category" className="-mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:px-0">
        <button type="button" aria-pressed={!category} onClick={() => setCategory(null)} className={chip(!category)}>All offers</button>
        {CATEGORIES.map((name) => (
          <button key={name} type="button" aria-pressed={category === name} onClick={() => setCategory(name)} className={chip(category === name)}>{name}</button>
        ))}
      </div>
      <ul id="offer-list" className="mt-5 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {ordered.map((offer, i) => (
          <li key={offer.id} id={offer.id} hidden={!shown(offer, i)} className="scroll-mt-28">
            <OfferRow offer={offer} eager={i < 3} />
          </li>
        ))}
      </ul>
      {!category && (
        <div className="mt-5 text-center">
          <button
            type="button"
            aria-expanded={showAll}
            aria-controls="offer-list"
            onClick={() => setShowAll(!showAll)}
            className="inline-flex min-h-12 items-center gap-2 rounded-full border border-berry px-6 text-sm font-medium text-berry transition-colors hover:bg-berry hover:text-cream"
          >
            {showAll ? 'Show fewer offers' : `Show all offers (${individualOffers.length})`}
            <ChevronDown aria-hidden className={cn('size-4 transition-transform', showAll && 'rotate-180')} />
          </button>
        </div>
      )}
    </>
  );
}

/** /offers: one screen to choose, then call or WhatsApp. Shareable for GBP, campaigns and direct links. */
export default function OffersPage() {
  return (
    <>
      <section className="bg-blush pb-10 pt-header-sm lg:pb-16 lg:pt-header">
        <div className="container-site max-w-3xl">
          <h1 className="text-balance font-display text-hero font-medium leading-[1.05] text-ink">Offers worth making time for in Bangalore.</h1>
          <p className="mt-4 text-lg text-ink">Offers from <strong className="text-2xl text-berry">₹399</strong></p>
          <p className="mt-2 text-base text-muted">Salon offers at Sarjapur Road, HSR Layout and Brookfield. Price confirmed before we start; pay at the salon.</p>
          <p className="mt-3 flex items-center gap-2 text-sm text-ink">
            <Star aria-hidden className="size-4 shrink-0 fill-gold text-gold" />
            {ratingHeadline}
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:max-w-md">
            <Button href={PICK_CALL} arrow={false} className="w-full">
              <Phone aria-hidden className="size-5" />
              Call now
            </Button>
            <Button variant="outline" href={whatsappLink('Hi Xing! I’d like to book an offer.')} external arrow={false} className="w-full">
              <WhatsAppIcon className="size-5 text-whatsapp" />
              WhatsApp
            </Button>
          </div>
          <a href={bookingPath} className="mt-2 inline-flex min-h-11 items-center text-sm font-medium text-berry underline underline-offset-4">
            Or book online
          </a>
        </div>
      </section>

      <section id="current-offers" className="scroll-mt-20 bg-cream py-10 lg:py-20">
        <div className="container-site">
          <Eyebrow>Current offers</Eyebrow>
          <h2 className="heading mt-3 text-ink">Salon Offers in Bangalore</h2>
          <OfferList />
          <p className="mt-6 text-sm text-muted">{offersPage.smallPrint}</p>
        </div>
      </section>

      <Reviews limit={3} />

      <section id="enquire" className="bg-blush py-12 lg:py-20">
        <div className="container-site grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <Eyebrow>Prefer a callback?</Eyebrow>
            <h2 className="heading mt-3 text-ink">We’ll call you back</h2>
            <p className="mt-3 text-base text-muted">Leave your number. Your salon confirms the offer and a time.</p>
          </div>
          <QuickEnquiry services={individualOffers.map((offer) => offer.title)} source="Offers page — callback form" />
        </div>
      </section>

      <Section tone="white" id="faq">
        <FAQAccordion title={offersPage.faqTitle} items={offersPage.faqs.filter((faq) => FAQ_KEEP.includes(faq.q))} askHref={whatsappLink('Hi Xing! I have a question about an offer.')} />
      </Section>
      <BranchesSection id="locations" tone="cream" compact />
    </>
  );
}
