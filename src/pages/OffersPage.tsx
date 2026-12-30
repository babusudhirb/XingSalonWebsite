import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ChevronDown, Gift, Phone } from 'lucide-react';
import { bookingPath } from '../data/bookingLinks';
import { referralPath } from '../data/content';
import { officeReady, officeReadyPath } from '../data/officeReady';
import { offersPage } from '../data/offersPage';
import { individualOfferPath, individualOffers, offerMessage, type IndividualOffer, type IndividualOfferCategory } from '../data/individualOffers';
import { BranchesSection } from '../components/BranchesSection';
import { QuickEnquiry } from '../components/offers/QuickEnquiry';
import { Reviews } from '../components/Reviews';
import { WhyXing } from '../components/WhyXing';
import { FAQAccordion } from '../components/service/FAQAccordion';
import { Section } from '../components/service/SectionHeader';
import { Button } from '../components/ui/Button';
import { WhatsAppIcon } from '../components/ui/Decor';
import { Eyebrow, Picture } from '../components/ui/Primitives';
import { cn } from '../lib/cn';
import { PICK_CALL, whatsappLink } from '../lib/whatsapp';

const offerWhatsapp = (offer: IndividualOffer) => whatsappLink(offerMessage(offer));
const FAQ_KEEP = ['How long are these offers valid?', 'Which salons have these offers?', 'Can I combine two offers?', 'Do I pay anything online?'];
/** The six a phone shows first (the same as the home page); "Show all offers" opens the rest. */
const BEST_IDS = ['global-hair-colour', 'highlights', 'balayage', 'keratin', 'hydra-facial', 'hair-spa'];
const ordered = [...BEST_IDS.map((id) => individualOffers.find((offer) => offer.id === id)!), ...individualOffers.filter((offer) => !BEST_IDS.includes(offer.id))];

type Filter = 'hair-offers' | 'skin-offers' | 'special-offers';
/** The filters, by their #hash in the address (the Offers menu links to them). */
const FILTERS: { id: Filter | null; label: string }[] = [
  { id: null, label: 'All' },
  { id: 'hair-offers', label: 'Hair' },
  { id: 'skin-offers', label: 'Skin' },
  { id: 'special-offers', label: 'Special' },
];
const FILTER_OF: Record<IndividualOfferCategory, Filter> = {
  'Hair Colour': 'hair-offers',
  'Hair Treatments': 'hair-offers',
  'Skin & Care': 'skin-offers',
  'Celebrations & Value': 'special-offers',
};
const filterFromHash = () => FILTERS.find(({ id }) => id && window.location.hash === `#${id}`)?.id ?? null;

const CARD_COUNT = ordered.length + 2;
const POSTER = 'size-32 shrink-0 rounded-xl md:aspect-square md:h-auto md:w-full md:rounded-none';
const POSTER_SIZES = '(min-width: 1280px) 376px, (min-width: 1024px) 31vw, (min-width: 768px) 46vw, 128px';
const BUTTON = 'w-full !px-2';

/** "40% off · ₹399 per streak": the price, and the saving beside it as a pill. */
function Price({ value }: { value: string }) {
  const parts = value.split(' · ');
  const price = parts.find((part) => part.includes('₹') && !part.startsWith('Save')) ?? parts[0];
  return (
    <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
      <span className="text-xl font-semibold leading-snug text-berry">{price}</span>
      {parts.filter((part) => part !== price).map((part) => (
        <span key={part} className="rounded-full bg-mint px-2.5 py-0.5 text-xs font-semibold text-success">{part}</span>
      ))}
    </p>
  );
}

/** One offer: a square poster (left on phones, on top from md), name and price, then its buttons at the foot. */
function OfferCard({ poster, title, href, value, condition, children }: { poster: ReactNode; title: string; href: string; value?: string; condition?: string; children: ReactNode }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-card border border-ink/10 bg-white shadow-soft">
      <div className="flex gap-3 p-3 pb-0 md:block md:p-0">
        {poster}
        <div className="min-w-0 md:px-4 md:pt-4">
          <h2 className="font-display text-xl font-medium leading-tight text-ink sm:text-2xl">
            <a href={href} className="-my-2.5 block py-2.5 hover:text-berry">{title}</a>
          </h2>
          {value && <Price value={value} />}
          {condition && <p className="mt-1 text-sm text-ink">{condition}</p>}
        </div>
      </div>
      <div className="mt-auto flex gap-2 p-3 md:p-4">{children}</div>
    </article>
  );
}

/** Every offer is in the HTML (search engines and links); a phone sees the best six, a filter or all. */
function OfferList() {
  const [filter, setFilter] = useState<Filter | null>(null);
  const [showAll, setShowAll] = useState(false);
  const list = useRef<HTMLUListElement>(null);

  // After mount only: the prerendered page always shows every offer.
  useEffect(() => {
    setFilter(filterFromHash());
    const onHashChange = () => {
      const next = filterFromHash();
      setFilter(next);
      // Other anchors (#faq, #keratin) keep their own place on the page.
      if (!next) return;
      // Moving focus here also closes the header's Offers menu.
      list.current?.focus({ preventScroll: true });
      document.getElementById('current-offers')?.scrollIntoView({ behavior: 'instant' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const choose = (id: Filter | null) => {
    setFilter(id);
    history.replaceState(history.state, '', window.location.pathname + window.location.search + (id ? `#${id}` : ''));
  };
  const item = (group: Filter, i: number) => ({
    hidden: Boolean(filter) && filter !== group,
    className: cn('scroll-mt-28', !filter && !showAll && i >= BEST_IDS.length && 'max-md:hidden'),
  });

  return (
    <>
      <div className="lg:flex lg:items-center lg:justify-between lg:gap-8">
        <h1 className="font-display text-hero font-medium text-ink">Salon Offers in Bangalore</h1>
        <div role="group" aria-label="Filter offers" className="mt-4 flex flex-wrap gap-2 lg:mt-0 lg:shrink-0">
          {FILTERS.map(({ id, label }) => (
            <button
              key={label}
              type="button"
              aria-pressed={filter === id}
              onClick={() => choose(id)}
              className={cn('min-h-11 rounded-full border px-4 text-sm font-medium transition-colors', filter === id ? 'border-berry bg-berry text-cream' : 'border-ink/15 bg-white text-ink hover:border-berry')}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <ul ref={list} id="offer-list" tabIndex={-1} className="mt-5 grid gap-3 outline-none md:grid-cols-2 md:gap-6 lg:grid-cols-3">
        {ordered.map((offer, i) => (
          <li key={offer.id} id={offer.id} {...item(FILTER_OF[offer.category], i)}>
            <OfferCard
              poster={<Picture image={offer.image} eager={i === 0} priority={i === 0} sizes={POSTER_SIZES} className={cn(POSTER, 'object-contain')} />}
              title={offer.title}
              href={individualOfferPath(offer.id)}
              value={offer.value}
              condition={offer.condition}
            >
              <Button href={PICK_CALL} arrow={false} className={BUTTON}>
                <Phone aria-hidden className="size-4" />
                Call now
              </Button>
              <Button variant="outline" href={offerWhatsapp(offer)} external arrow={false} className={BUTTON}>
                <WhatsAppIcon className="size-4 text-whatsapp" />
                WhatsApp
              </Button>
            </OfferCard>
          </li>
        ))}
        <li {...item('special-offers', ordered.length)}>
          <OfferCard
            poster={<Picture image={officeReady.hero.images[0]} sizes={POSTER_SIZES} className={cn(POSTER, 'object-cover object-top')} />}
            title="Office Ready Packages"
            href={officeReadyPath}
          >
            <Button href={officeReadyPath} arrow={false} className={BUTTON}>View packages</Button>
          </OfferCard>
        </li>
        <li {...item('special-offers', ordered.length + 1)}>
          <OfferCard
            poster={
              <div className={cn(POSTER, 'grid place-items-center bg-blush text-berry')}>
                <Gift aria-hidden className="size-12 md:size-24" strokeWidth={1.25} />
              </div>
            }
            title="Refer a Friend"
            href={referralPath}
            value="10% off for you both"
          >
            <Button href={referralPath} arrow={false} className={BUTTON}>Refer now</Button>
          </OfferCard>
        </li>
      </ul>
      {!filter && (
        <div className="mt-5 text-center md:hidden">
          <button
            type="button"
            aria-expanded={showAll}
            aria-controls="offer-list"
            onClick={() => setShowAll(!showAll)}
            className="inline-flex min-h-12 items-center gap-2 rounded-full border border-berry px-6 text-sm font-medium text-berry transition-colors hover:bg-berry hover:text-cream"
          >
            {showAll ? 'Show fewer offers' : `Show all offers (${CARD_COUNT})`}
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
      <section id="current-offers" className="scroll-mt-20 bg-cream pb-10 pt-[calc(theme(spacing.header-sm)+1.5rem)] lg:pb-20 lg:pt-[calc(theme(spacing.header)+2rem)]">
        <div className="container-site">
          <OfferList />
          <p className="mt-6 text-sm text-muted">{offersPage.smallPrint}</p>
          <a href={bookingPath} className="mt-2 inline-flex min-h-11 items-center text-sm font-medium text-berry underline underline-offset-4">
            Or book online
          </a>
        </div>
      </section>

      <WhyXing />

      <Reviews />

      <section id="enquire" className="bg-blush py-section">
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
