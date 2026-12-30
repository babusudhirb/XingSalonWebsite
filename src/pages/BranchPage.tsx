import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Expand, Landmark, MapPin, Navigation, Phone, Star, X } from 'lucide-react';
import { BeforeAfterRow } from '../components/BeforeAfter';
import { SisterBusinesses } from '../components/BranchesSection';
import { RatingChip, StatusChip } from '../components/branch/StatusChip';
import { FAQAccordion } from '../components/service/FAQAccordion';
import { HeroSplit } from '../components/service/HeroSplit';
import { MobileStickyBar } from '../components/service/MobileStickyBar';
import { Section, SectionHeader } from '../components/service/SectionHeader';
import { CTABand, ProcessStepper } from '../components/service/Sections';
import { ArrowLink, Button } from '../components/ui/Button';
import { WhatsAppIcon } from '../components/ui/Decor';
import { Modal } from '../components/ui/Modal';
import { Picture, Reveal } from '../components/ui/Primitives';
import { SnapRow } from '../components/ui/SnapRow';
import { locations, salonMenuName, type Salon } from '../data/branches';
import { useScrollSpy } from '../hooks/useScrollSpy';
import { SalonNap } from '../components/SalonNap';
import { WhyXing } from '../components/WhyXing';
import { ReadMore } from '../components/ui/ReadMore';
import { branchPages, visitSteps } from '../data/branchPages';
import { beforeAfter } from '../data/media';
import { withCampaignFaq, type BranchId } from '../data/offers';
import { OfferPagesSection } from '../components/offers/OfferPageCards';
import { servicePages } from '../data/pages';
import { servicesHubPath } from '../data/services';
import { cn } from '../lib/cn';
import { whatsappLink } from '../lib/whatsapp';
import { bookingHref } from '../data/bookingLinks';



/** /salons/<id>: one salon's own page. Details from branches.ts, copy from data/branchPages, offers from offers.ts. */
export default function BranchPage({ salon }: { salon: Salon }) {
  const page = branchPages[salon.id];
  const hero = salon.photos[page.hero.photo];
  // "Hi Xing Brookfield! I'd like to book the Hair Colour offer. Preferred day/time: "
  const book = (what: string) => whatsappLink(`Hi Xing ${salon.name}! I’d like to book ${what}. Preferred day/time: `, salon.whatsappHref);
  const bookHref = book('an appointment');
  const appointmentHref = bookingHref('', salon.id);
  const others = locations.filter((other) => other.id !== salon.id);

  return (
    <div data-branch={salon.id} className="[&_section[id]]:scroll-mt-subnav">
      <div data-cta="hero">
        <HeroSplit
          page={{
            hero: {
              eyebrow: 'Xing Premium Unisex Salon',
              h1: page.hero.h1,
              sub: page.hero.sub,
              chips: [],
              image: { ...hero, alt: page.hero.photoAlt },
            },
          }}
          top={<SalonSwitcher salon={salon} />}
          compactPhoto
          label={salon.name}
          trail={[{ label: 'Salons', href: '/salons' }]}
          actions={
            <>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="At a glance">
                <li className="flex max-w-full">
                  <RatingChip salon={salon} />
                </li>
                <li className="flex max-w-full">
                  <StatusChip salon={salon} />
                </li>
                <li className="hidden min-h-8 shrink-0 sm:inline-flex items-center whitespace-nowrap rounded-full border border-berry/20 bg-cream px-2.5 py-1 text-[0.8125rem] font-medium text-ink sm:px-3 md:text-xs">
                  Walk-ins welcome
                </li>
              </ul>
              <div className="cta-row mt-5 lg:mt-7">
                <Button href={appointmentHref} arrow={false}>
                  Book Appointment
                </Button>
                <Button variant="outline" href={bookHref} external arrow={false}>
                  <WhatsAppIcon className="size-4" />
                  WhatsApp
                </Button>
              </div>
              {/* Phones have both in the quick-actions bar. */}
              <div className="mt-2 hidden flex-wrap gap-x-5 gap-y-1 md:flex">
                <a href={salon.phoneHref} className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-berry underline-offset-4 hover:underline"><Phone aria-hidden className="size-4" />Call {salon.name}</a>
                <a href={salon.directionsUrl} aria-label={`Get directions to Xing ${salon.name}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-berry underline-offset-4 hover:underline"><Navigation aria-hidden className="size-4" />Get directions</a>
              </div>
            </>
          }
        />
      </div>

      <SectionNav />

      <OfferPagesSection salon={salon.id as BranchId} ids={page.offers.items} title={page.offers.title} tone="white" />

      <Gallery salon={salon} title={page.gallery.title} text={page.gallery.text} />

      <Location salon={salon} title={page.reach.title} notes={page.reach.notes} />

      {/* Popular services */}
      <Section tone="tint" id="services">
        <SectionHeader eyebrow="Services" title={page.services.title} text={page.services.text} />
        <div className="mt-5 lg:mt-10">
          <SnapRow itemWidth="w-[86%] sm:w-[44%]" className="md:grid-cols-2 md:gap-5 lg:grid-cols-4">
            {page.services.items.filter((item) => item.slug !== 'nail-extensions').slice(0, 8).map((item, i) => {
              const image = servicePages[item.slug]?.hero.image;
              return (
                <Reveal key={item.label} delay={(i % 4) * 0.05} className="h-full">
                  <a href={`/services/${item.slug}${item.hash ?? ''}`} className="svc-card svc-card-hover group flex h-full flex-col overflow-hidden">
                    {image && !image.src.endsWith('.svg') && (
                      <div className="aspect-photo overflow-hidden bg-blush">
                        <Picture
                          image={image}
                          decorative
                          sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 68vw"
                          className="size-full object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                        />
                      </div>
                    )}
                    <div className="flex flex-1 flex-col p-4 sm:p-5">
                      <h3 className="font-display text-xl font-medium text-ink">{item.label}</h3>
                      <p className="mt-1 flex-1 text-sm leading-snug text-muted sm:mt-1.5 sm:leading-relaxed">{item.text}</p>
                      <ArrowRight aria-hidden className="mt-3 hidden size-5 text-berry sm:block transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none" />
                    </div>
                  </a>
                </Reveal>
              );
            })}
          </SnapRow>
        </div>
        <Button href={servicesHubPath} className="mt-6 w-full sm:w-auto">
          See Full Service Menu
        </Button>
      </Section>

      <WhyXing tone="cream" heading={page.why.title} atThisSalon={page.why.atThisSalon} />

      {/* Before & after: results from Xing's stylists. */}
      <Section tone="tint" id="before-after">
        <SectionHeader eyebrow={beforeAfter.eyebrow} title={beforeAfter.title} text={beforeAfter.text} />
        <div className="mt-5 lg:mt-10">
          <BeforeAfterRow pairs={beforeAfter.pairs.slice(0, 3)} className="md:grid-cols-3 md:gap-6" />
        </div>
      </Section>

      <BranchReviews salon={salon} title={page.reviews.title} bookHref={appointmentHref} />

      <Section tone="tint" id="how-it-works">
        <SectionHeader eyebrow="Your Visit" title="How It Works" />
        <ProcessStepper steps={visitSteps} compact />
      </Section>

      <Section tone="white" id="faq">
        {/* The old "Quick answers" block is part of these FAQs now; its links still land here. */}
        <span id="quick-answers" aria-hidden className="absolute top-0" />
        <FAQAccordion title={page.faqTitle} items={withCampaignFaq(page.faqs)} askHref={whatsappLink(`Hi Xing ${salon.name}! I have a question: `, salon.whatsappHref)} allLink openFirst />
      </Section>

      {/* Areas served (written for people, the names as plain text) and the other two salons. */}
      <Section tone="tint" id="areas">
        <div className="grid gap-3 lg:grid-cols-12 lg:gap-12">
          <SectionHeader eyebrow="Areas We Serve" title={page.areas.title} className="lg:col-span-5" />
          <Reveal className="max-w-[65ch] space-y-1 sm:space-y-4 lg:col-span-7">
            <ReadMore paragraphs={page.areas.paragraphs} />
            <ul className="flex flex-wrap gap-2 pt-2">
              {salon.areasServed.map((area) => (
                <li key={area} className="rounded-full bg-cream px-2.5 py-1 text-[0.8125rem] text-berrydark sm:px-3 sm:py-1.5 sm:text-sm">
                  {area}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        {page.sister && <SisterBusinesses intro={page.sister} folded />}
        <div data-cta="other_salons" className="mt-6 lg:mt-14">
          <h3 className="font-display text-xl font-medium text-ink sm:text-2xl">Closer to One of Our Other Salons?</h3>
          <ul className="mt-4 grid gap-3 md:grid-cols-2 md:gap-4">
            {others.map((other) => (
              <li key={other.id} data-branch={other.id}>
                <a href={other.path} data-branch-card="" className="svc-card svc-card-hover group flex items-center gap-4 p-3 sm:p-5">
                  <Picture image={other.photos[0]} decorative sizes="96px" className="size-16 shrink-0 rounded-xl object-cover sm:size-24" />
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-xl font-medium text-ink">{salonMenuName(other)}</span>
                    <span className="mt-0.5 block truncate text-sm text-muted">{other.area}</span>
                    <span className="mt-1 hidden items-center gap-2 text-sm font-medium text-berry sm:inline-flex">
                      Visit page
                      <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none" />
                    </span>
                  </span>
                  <ArrowRight aria-hidden className="size-5 shrink-0 text-berry sm:hidden" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <div data-cta="final_cta">
        <CTABand title={page.cta} whatsappHref={bookHref} phone={{ href: salon.phoneHref, label: 'Us' }} directionsHref={salon.directionsUrl} />
      </div>

      <MobileStickyBar whatsappHref={bookHref} phoneHref={salon.phoneHref} directionsHref={salon.directionsUrl} branch={salon.id} />
    </div>
  );
}

/** The three salons in one slim row under the header, this one marked. */
function SalonSwitcher({ salon }: { salon: Salon }) {
  return (
    <nav aria-label="Xing salons" data-cta="salon_switcher" className="border-b border-ink/10 bg-cream">
      <ul className="container-site flex justify-between gap-x-3 sm:justify-start sm:gap-x-8">
        {locations.map((location) => {
          const current = location.id === salon.id;
          return (
            <li key={location.id}>
              <a
                href={location.path}
                aria-current={current ? 'page' : undefined}
                className={cn('inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap border-b-2 text-[0.875rem] font-medium transition-colors', current ? 'border-berry text-berry' : 'border-transparent text-muted hover:text-berry')}
              >
                <MapPin aria-hidden className="hidden size-3.5 shrink-0 sm:block" />
                {salonMenuName(location).replace('Xing ', '')}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

const SECTIONS = [
  { id: 'offers', label: 'Offers' },
  { id: 'gallery', label: 'Interior' },
  { id: 'directions', label: 'Location' },
  { id: 'services', label: 'Services' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'faq', label: 'FAQ' },
];
// The page's other sections are watched too, so a link never stays lit beside a section it doesn't name.
const WATCHED = ['home', ...SECTIONS.map((section) => section.id), 'why-xing', 'before-after', 'how-it-works', 'areas'];

/** Links to the page's sections, staying under the header while the page scrolls. */
function SectionNav() {
  const active = useScrollSpy(WATCHED);
  const row = useRef<HTMLUListElement>(null);
  // Keep the lit link in view on phones, moving only this row.
  useEffect(() => {
    const el = row.current;
    const link = el?.querySelector<HTMLElement>('[aria-current]');
    el?.scrollTo({ left: link ? link.offsetLeft - (el.clientWidth - link.clientWidth) / 2 : 0 });
  }, [active]);
  return (
    <nav aria-label="On this page" className="under-header sticky z-20 border-b border-ink/10 bg-cream/95 backdrop-blur-md">
      <ul ref={row} className="container-site no-scrollbar relative flex h-subnav gap-1 overflow-x-auto sm:gap-3">
        {SECTIONS.map((section) => (
          <li key={section.id} className="shrink-0">
            <a
              href={`#${section.id}`}
              aria-current={active === section.id ? 'true' : undefined}
              className={cn('inline-flex h-full items-center whitespace-nowrap border-b-2 px-3 text-[0.9375rem] font-medium transition-colors', active === section.id ? 'border-berry text-berry' : 'border-transparent text-ink hover:text-berry')}
            >
              {section.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Six photos of the salon: two columns on phones, a large photo beside four small ones on desktop, and all of them full screen. */
function Gallery({ salon, title, text }: { salon: Salon; title: string; text: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const photos = salon.photos;
  if (!photos.length) return null;

  return (
    <Section tone="tint" id="gallery">
      <SectionHeader eyebrow="The Salon" title={title} text={text} />
      <ul data-swipe className="no-scrollbar relative -mx-gutter mt-6 flex snap-x snap-mandatory scroll-px-gutter gap-3 overflow-x-auto px-gutter sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:px-0 lg:mt-10 lg:grid-cols-4 lg:grid-rows-2">
        {photos.map((photo, i) => (
          <li key={photo.src} className={cn('w-[87%] shrink-0 snap-start sm:w-auto', i === 0 && 'lg:col-span-2 lg:row-span-2', i === 5 && 'lg:hidden')}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="group relative block size-full overflow-hidden rounded-2xl bg-blush"
              aria-label={`View larger: ${photo.alt}`}
            >
              <Picture
                image={photo}
                sizes={i === 0 ? '(min-width: 1024px) 50vw, (min-width: 640px) 33vw, 74vw' : '(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 74vw'}
                className="aspect-photo size-full object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
            </button>
          </li>
        ))}
      </ul>
      <Button variant="outline" onClick={() => setOpen(0)} arrow={false} className="mt-6 hidden lg:inline-flex">
        <Expand aria-hidden className="size-4" />
        View all {photos.length} photos
      </Button>

      <Modal open={open !== null} onClose={() => setOpen(null)} label={title} layout="full">
        <div className="relative p-4 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-4">
            <h2 className="font-display text-2xl font-medium text-ink">{title}</h2>
            <button type="button" onClick={() => setOpen(null)} aria-label="Close photos" className="grid size-11 shrink-0 place-items-center rounded-full text-ink hover:bg-blush">
              <X aria-hidden className="size-5" />
            </button>
          </div>
          {open !== null && (
            <SnapRow carousel itemWidth="w-full" label={title} startIndex={open}>
              {photos.map((photo) => (
                <figure key={photo.src}>
                  <Picture image={photo} sizes="(min-width: 640px) 34rem, 100vw" className="aspect-photo w-full rounded-2xl object-cover" />
                  <figcaption className="mt-3 text-sm text-muted">{photo.alt}</figcaption>
                </figure>
              ))}
            </SnapRow>
          )}
        </div>
      </Modal>
    </Section>
  );
}

/**
 * The salon's Google rating, with a link to read its reviews on Google. Reviews are shown here only once
 * they are copied from this salon's own Google profile; the brand-wide reviews stay on the home page.
 */
function BranchReviews({ salon, title, bookHref }: { salon: Salon; title: string; bookHref: string }) {
  const { rating } = salon;
  if (!rating) return null;
  return (
    <Section tone="white" id="reviews">
      <div data-cta="reviews" className="svc-card mx-auto flex max-w-3xl flex-col items-center gap-3 p-4 text-center sm:gap-6 sm:p-10">
        <SectionHeader eyebrow="Google Reviews" title={title} align="center" className="text-center" />
        <div className="flex items-center gap-4">
          <p className="shrink-0 whitespace-nowrap font-display text-stat font-semibold lining-nums text-ink">{rating.value.toFixed(1)}</p>
          <div className="text-left">
            <span role="img" aria-label={`Rated ${rating.value.toFixed(1)} out of 5`} className="flex gap-0.5 text-gold">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} aria-hidden className="size-5 fill-current" />
              ))}
            </span>
            <p className="mt-1 text-sm text-muted">{rating.count.toLocaleString('en-IN')} Google reviews for Xing {salon.name}</p>
          </div>
        </div>
        <div className="flex w-full flex-col items-center gap-1 sm:w-auto sm:flex-row sm:gap-6">
          <Button href={bookHref} arrow={false} className="w-full sm:w-auto">
            Book Your Visit
          </Button>
          <ArrowLink href={salon.mapUrl} external className="lg:min-h-11">
            Read all on Google
          </ArrowLink>
        </div>
      </div>
    </Section>
  );
}

/** The salon's one address block: where it is, when it is open and how to get there. The map loads only when asked for. */
function Location({ salon, title, notes }: { salon: Salon; title: string; notes: string[] }) {
  const [showMap, setShowMap] = useState(false);
  return (
    <Section tone="white" id="directions" gallery>
      <SectionHeader eyebrow="Find Us" title={title} />
      <div className="mt-5 grid gap-6 lg:mt-8 lg:grid-cols-2 lg:gap-12" data-cta="location">
        <SalonNap salon={salon} variant="full">
          <ul className="mt-4 space-y-2 border-t border-ink/10 pt-4 text-muted">
            {salon.landmark && (
              <li className="flex items-start gap-2">
                <Landmark aria-hidden className="mt-1 size-3.5 shrink-0 text-berry" />
                {salon.landmark}
              </li>
            )}
            {notes.map((note) => (
              <li key={note} className="flex items-start gap-2">
                <Check aria-hidden className="mt-1 size-3.5 shrink-0 text-berry" />
                {note}
              </li>
            ))}
          </ul>
          {salon.nearbyLandmarks.length > 0 && (
            <p className="mt-3 text-muted">
              <span className="font-medium text-ink">Nearby:</span> {salon.nearbyLandmarks.join(' · ')}
            </p>
          )}
        </SalonNap>

        <div className="svc-card relative h-28 overflow-hidden bg-blush sm:aspect-photo sm:h-auto">
          {showMap ? (
            <iframe
              src={salon.mapEmbedUrl}
              title={`Map showing Xing ${salon.name}`}
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="absolute inset-0 size-full border-0"
            />
          ) : (
            // A stand-in for the map: Google's map loads only after a tap.
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-blush via-cream to-mint p-4 text-center">
              <p className="flex items-center gap-2 font-display text-xl font-medium text-ink sm:text-2xl">
                <MapPin aria-hidden className="size-5 shrink-0 text-berry" />
                {salonMenuName(salon)}
              </p>
              <Button variant="outline" onClick={() => setShowMap(true)} arrow={false} className="bg-cream">
                Tap to load map
              </Button>
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}
