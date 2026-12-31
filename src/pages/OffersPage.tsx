import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { ChevronDown, Phone } from 'lucide-react';
import { bookingPath } from '../data/bookingLinks';
import { otherOffers } from '../data/offerCards';
import { categoryFromHash, offerCategories, offerCount } from '../data/offerCategories';
import { offersPage } from '../data/offersPage';
import { individualOfferById, individualOfferPath, individualOffers, offerMessage, type IndividualOffer } from '../data/individualOffers';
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
import { isPrerender } from '../lib/prerender';
import { PICK_CALL, whatsappLink } from '../lib/whatsapp';

const offerWhatsapp = (offer: IndividualOffer) => whatsappLink(offerMessage(offer));
const FAQ_KEEP = ['How long are these offers valid?', 'Which salons have these offers?', 'Can I combine two offers?', 'Do I pay anything online?'];
const POSTER = 'size-32 shrink-0 rounded-xl md:aspect-square md:h-auto md:w-full md:rounded-none';
const POSTER_SIZES = '(min-width: 1280px) 376px, (min-width: 1024px) 31vw, (min-width: 768px) 46vw, 128px';
const BUTTON = 'w-full !px-2';

/** "₹399 per streak (was ₹599) · Save ₹200": the price, the old price struck through, and the saving as a pill. */
function Price({ value }: { value: string }) {
  const [amount, saving] = value.split(' · ');
  const [, price, was] = amount.match(/^(.*?)(?: \(was (.*)\))?$/)!;
  return (
    <p className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1">
      <span className="text-xl font-semibold leading-snug text-berry">{price}</span>
      {was && (
        <s className="text-sm text-muted">
          <span className="sr-only">was </span>
          {was}
        </s>
      )}
      {saving && <span className="rounded-full bg-mint px-2.5 py-0.5 text-xs font-semibold text-success">{saving}</span>}
    </p>
  );
}

/** One offer: a square poster (left on phones, on top from md), name and price, then its buttons at the foot. */
function OfferCard({ poster, title, href, value, condition, text, children }: { poster: ReactNode; title: string; href: string; value?: string; condition?: string; text: string; children: ReactNode }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-card border border-ink/10 bg-white shadow-soft">
      <div className="flex gap-3 p-3 pb-0 md:block md:p-0">
        {/* Wrapped, as a bare <picture>'s sources would each take a flex gap. */}
        <div className="shrink-0">{poster}</div>
        <div className="min-w-0 md:px-4 md:pt-4">
          <h3 className="font-display text-xl font-medium leading-tight text-ink sm:text-2xl">
            <a href={href} className="-my-2.5 block py-2.5 hover:text-berry">{title}</a>
          </h3>
          {value && <Price value={value} />}
          {condition && <p className="mt-1 text-sm text-ink">{condition}</p>}
        </div>
      </div>
      <p className="px-3 pt-2.5 text-sm leading-snug text-muted md:px-4 md:text-base">{text}</p>
      <div className="mt-auto flex gap-2 p-3 md:p-4">{children}</div>
    </article>
  );
}

/** A category's card, from either offers file. */
function Card({ id, eager, priority }: { id: string; eager: boolean; priority: boolean }) {
  const offer = individualOfferById(id);
  if (offer) {
    return (
      <OfferCard
        poster={<Picture image={offer.image} eager={eager} priority={priority} sizes={POSTER_SIZES} className={cn(POSTER, 'object-contain')} />}
        title={offer.title}
        href={individualOfferPath(offer.id)}
        value={offer.value}
        condition={offer.condition}
        text={offer.description}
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
    );
  }
  const { poster, cta, ...card } = otherOffers[id];
  return (
    <OfferCard poster={<Picture image={poster} sizes={POSTER_SIZES} className={cn(POSTER, 'object-contain')} />} {...card}>
      <Button href={card.href} arrow={false} className={BUTTON}>{cta}</Button>
    </OfferCard>
  );
}

const TABS: { id: string | null; label: string }[] = [{ id: null, label: 'All' }, ...offerCategories.map(({ id, name }) => ({ id, label: name }))];
/** Where a section stops when scrolled to: below the header and the sticky row. */
const STOP = 'scroll-mt-[calc(theme(spacing.header-sm)+4.75rem)] lg:scroll-mt-[calc(theme(spacing.header)+4.75rem)]';

/** Every offer, under its category. All of it is in the HTML; the tabs, or the list on phones, narrow it to one category. */
function OfferList() {
  const [filter, setFilter] = useState<string | null>(null);
  /** Until the page's code runs, a script in the page's head (lib/offersHash.ts) narrows the list to the category in the address, so a direct link doesn't jump. */
  const [byAddress, setByAddress] = useState(true);
  const shown = useRef<string | null>(null);
  const bar = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);

  const show = (id: string | null) => {
    shown.current = id;
    flushSync(() => setFilter(id));
  };
  /** The category in the address; an older hash is rewritten to the new one. */
  const fromAddress = () => {
    const category = categoryFromHash(window.location.hash);
    if (category && window.location.hash !== `#${category.id}`) history.replaceState(history.state, '', `#${category.id}`);
    return category?.id ?? null;
  };
  const toList = () => list.current?.scrollIntoView({ behavior: 'instant' });

  // After the first render only: the prerendered page always holds every offer. App.tsx scrolls to the section.
  useLayoutEffect(() => {
    if (isPrerender) return;
    const id = fromAddress();
    shown.current = id;
    setFilter(id);
    setByAddress(false);
  }, []);

  // Back, Forward, and menu links to another category of this page.
  useEffect(() => {
    const onAddress = () => {
      const id = fromAddress();
      if (id === shown.current) return;
      show(id);
      // Other anchors (#faq, #keratin) keep their own place on the page.
      const anchor = !id && window.location.hash && document.getElementById(window.location.hash.slice(1));
      if (anchor) return anchor.scrollIntoView({ behavior: 'instant' });
      list.current?.focus({ preventScroll: true });
      toList();
    };
    window.addEventListener('popstate', onAddress);
    window.addEventListener('hashchange', onAddress);
    return () => {
      window.removeEventListener('popstate', onAddress);
      window.removeEventListener('hashchange', onAddress);
    };
  }, []);

  const choose = (id: string | null) => {
    if (id === shown.current) return;
    history.pushState(null, '', window.location.pathname + window.location.search + (id ? `#${id}` : ''));
    show(id);
    // From far down the page, back to where the chosen offers start.
    if (list.current!.getBoundingClientRect().top < bar.current!.getBoundingClientRect().bottom) toList();
  };

  return (
    <>
      <div className="container-site">
        {/* Two lines on the narrowest phones: their room is held until the web font arrives. */}
        <h1 className="font-display text-hero font-medium text-ink max-[339px]:min-h-[2.2em]">Salon Offers in Bangalore</h1>
      </div>
      <div ref={bar} className="under-header sticky z-20 mt-2 bg-cream py-2 lg:mt-3 lg:py-3">
        <div className="container-site">
          <div className="relative lg:hidden">
            <select
              aria-label="Offer category"
              value={filter ?? ''}
              onChange={(e) => choose(e.target.value || null)}
              className="h-12 w-full cursor-pointer appearance-none rounded-full border border-berry/40 bg-white pl-5 pr-12 text-base font-medium text-ink focus:border-berry focus:outline-none focus:ring-2 focus:ring-berry/25"
            >
              <option value="">All Offers ({offerCount})</option>
              {offerCategories.map(({ id, name, offers }) => (
                <option key={id} value={id}>
                  {`${name} (${offers.length})`}
                </option>
              ))}
            </select>
            <ChevronDown aria-hidden className="pointer-events-none absolute right-4 top-1/2 size-5 -translate-y-1/2 text-berry" />
          </div>
          <div role="group" aria-label="Offer categories" className="hidden gap-2 lg:flex">
            {TABS.map(({ id, label }) => (
              <button
                key={label}
                type="button"
                aria-pressed={filter === id}
                onClick={() => choose(id)}
                className={cn('min-h-11 whitespace-nowrap rounded-full border px-4 text-sm font-medium transition-colors', filter === id ? 'border-berry bg-berry text-cream' : 'border-ink/15 bg-white text-ink hover:border-berry')}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div ref={list} tabIndex={-1} data-by-address={byAddress ? '' : undefined} className={cn('offer-groups container-site pt-3 outline-none', STOP)}>
        {offerCategories.map(({ id, name, line, offers, oldHash }, group) => (
          <section key={id} id={id} aria-labelledby={`${id}-title`} hidden={Boolean(filter) && filter !== id} className={cn('pb-10 lg:pb-14', STOP)}>
            {oldHash && <span id={oldHash} className={cn('block', STOP)} />}
            <h2 id={`${id}-title`} className="font-display text-3xl font-medium leading-tight text-ink lg:text-4xl">{name}</h2>
            <p className="mt-1 text-base text-muted">{line}</p>
            <ul className="mt-4 grid gap-3 md:grid-cols-2 md:gap-6 lg:mt-5 lg:grid-cols-3">
              {offers.map((offer, i) => (
                <li key={offer.id} id={offer.id} className={cn('min-w-0', STOP)}>
                  <Card id={offer.id} eager={group === 0 && i < 3} priority={group === 0 && i === 0} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}

/** /offers: one screen to choose, then call or WhatsApp. Shareable for GBP, campaigns and direct links. */
export default function OffersPage() {
  return (
    <>
      <section id="current-offers" className="scroll-mt-20 bg-cream pb-10 pt-[calc(theme(spacing.header-sm)+1.5rem)] lg:pb-20 lg:pt-[calc(theme(spacing.header)+2rem)]">
        <OfferList />
        <div className="container-site">
          <p className="text-sm text-muted">{offersPage.smallPrint}</p>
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
