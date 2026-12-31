import { useEffect, useRef, useState, type ReactNode, type TouchEvent } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown, Clock, Landmark, LocateFixed, MapPin, Navigation, Phone } from 'lucide-react';
import { fitness } from '../data/fitness';
import { locations, type Salon } from '../data/branches';
import { fitnessClub, tattooWork } from '../data/media';
import { studio } from '../data/pages/tattoo';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { onTabKeyDown } from '../lib/a11y';
import { branchFromHash, setBranch, useBranch } from '../lib/branch';
import { cn } from '../lib/cn';
import { whatsappLink } from '../lib/whatsapp';
import { RatingChip, StatusChip } from './branch/StatusChip';
import { SectionHeader } from './service/SectionHeader';
import { Button } from './ui/Button';
import { WhatsAppIcon } from './ui/Decor';
import { Picture, Reveal } from './ui/Primitives';

const COPY = {
  eyebrow: 'Our Branches',
  title: 'Visit Xing at 3 Salons Across Bangalore',
  text: 'Pick your nearest salon for offers, directions and booking.',
};

const SWIPE_THRESHOLD_PX = 50;
const PHOTO_SIZES = '(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw';

// "Find my nearest salon" needs every salon's coordinates; it stays hidden until the owner supplies them.
const hasCoordinates = locations.every((salon) => salon.lat != null && salon.lng != null);

/** Distance in km between two points on Earth. */
function haversine(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const rad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(h));
}

const ICON_ACTION =
  'relative z-10 grid size-11 place-items-center rounded-full border border-berry/25 text-berry transition-colors duration-200 hover:border-berry hover:bg-berry hover:text-cream';

/**
 * One salon at a glance, leading to its own page. The whole card links there (through the main link, stretched
 * over the card); the WhatsApp, Call and Directions buttons sit above that link and go straight to the salon.
 */
function BranchCard({ salon, distance, compact = false }: { salon: Salon; distance?: number; compact?: boolean }) {
  const book = whatsappLink(`Hi Xing ${salon.name}! I’d like to book an appointment. Preferred day/time: `, salon.whatsappHref);

  return (
    <article
      aria-labelledby={`${salon.id}-card-title`}
      data-branch={salon.id}
      data-cta="branch_card"
      className="svc-card svc-card-hover group relative flex h-full flex-col overflow-hidden"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-blush">
        <Picture
          image={salon.photos[0]}
          sizes={PHOTO_SIZES}
          className="size-full object-cover transition-transform duration-300 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="md:min-h-[6.5rem]">
          <h3 id={`${salon.id}-card-title`} className="font-display text-2xl font-medium leading-snug text-ink">
            {salon.fullName}
          </h3>
          <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-blush px-2.5 py-1 text-xs font-medium text-berrydark">
            <MapPin aria-hidden className="size-3" />
            {salon.area}
          </span>
        </div>
        {distance != null && <p className="mt-1 text-sm font-medium text-berry">≈ {distance.toFixed(1)} km away</p>}

        <div className="mt-3 flex flex-wrap gap-2">
          <StatusChip salon={salon} />
          <RatingChip salon={salon} />
        </div>

        {/* The fixed address slot keeps hours, phone, landmark and service areas on the same row across all cards. */}
        <div className="mt-4 text-sm leading-relaxed md:min-h-[4.5rem]">
          <address className="not-italic text-muted">{salon.address}</address>
        </div>
        <p className="mt-1 flex items-center gap-2 text-sm leading-relaxed text-muted">
          <Clock aria-hidden className="size-3.5 shrink-0 text-berry" />
          Open daily {salon.hours.label}
        </p>
        <a href={salon.phoneHref} aria-label={`Call ${salon.phone}, Xing ${salon.name}`} className="inline-flex min-h-11 items-center gap-2 text-sm text-muted transition-colors hover:text-berry">
          <Phone aria-hidden className="size-3.5 shrink-0 text-berry" />
          {salon.phone}
        </a>
        {/* Phones: the address and the map are enough; the landmark and the areas served show from 640px and stay
            in the HTML (each salon's page has them in full). */}
        {salon.landmark && (
          <p className="mt-1.5 flex min-h-[3rem] items-start gap-2.5 text-sm leading-relaxed text-muted max-sm:hidden">
            <Landmark aria-hidden className="mt-1 size-4 shrink-0 text-berry" />
            {salon.landmark}
          </p>
        )}

        {!compact && (
          <>
            <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-berry max-sm:hidden">Serving within a 5 km radius</p>
            <ul className="mt-2 flex flex-wrap gap-2 max-sm:hidden">
              {salon.areasServed.map((area) => (
                <li key={area} className="rounded-full bg-blush px-3 py-1 text-xs text-berrydark">
                  {area}
                </li>
              ))}
            </ul>
          </>
        )}

        <div className="mt-auto pt-6">
          {/* Stretched over the whole card, so a tap anywhere on it opens the salon's page. */}
          <a
            href={salon.path}
            data-branch-card=""
            className="group/link flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-berry px-4 text-[0.9375rem] font-medium md:text-sm text-cream transition-colors after:absolute after:inset-0 after:content-[''] hover:bg-berrydark"
          >
            Explore {salon.name} Salon
            <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover/link:translate-x-1 motion-reduce:transition-none" />
          </a>
          <div className="mt-3 flex items-center justify-center gap-3">
            <a href={book} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp Xing ${salon.name}`} className={ICON_ACTION}>
              <WhatsAppIcon className="size-5" />
            </a>
            <a href={salon.phoneHref} aria-label={`Call Xing ${salon.name}`} className={ICON_ACTION}>
              <Phone aria-hidden className="size-5" />
            </a>
            <a href={salon.directionsUrl} target="_blank" rel="noopener noreferrer" aria-label={`Directions to Xing ${salon.name}`} className={ICON_ACTION}>
              <Navigation aria-hidden className="size-5" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

interface BranchesSectionProps {
  /** Section anchor: "branches" on the landing page, "locations" on /about and /salons. */
  id?: string;
  /** Cream by default; the home page uses blush to alternate with Services and Offers. */
  tone?: 'cream' | 'blush';
  className?: string;
  /** Extra content under the header. */
  children?: ReactNode;
  /** The section's heading level and copy, e.g. for /salons where the page has its own H1. */
  header?: ReactNode;
  /** Home page: the cards without their area lists, and without the sister businesses. */
  compact?: boolean;
}

/**
 * All three salons, each leading to its own page. Phones: pill tabs over one large card that cross-fades (or
 * swipes) between salons. Tablets: two columns. Desktop: three cards side by side. The chosen salon
 * is remembered and shared with the branch picker and the sticky bar; links like "/#branches?b=hsr-layout"
 * choose one.
 */
export function BranchesSection({ id = 'branches', tone = 'cream', className, children, header, compact = false }: BranchesSectionProps) {
  const remembered = useBranch();
  const selectedIndex = Math.max(0, locations.findIndex((salon) => salon.id === remembered));
  const [distances, setDistances] = useState<Record<string, number>>({});
  const [notice, setNotice] = useState('');
  const isPhone = !useMediaQuery('(min-width: 768px)');
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  // A link to a salon (#hsr-layout, ?b=…) makes it the visitor's salon.
  useEffect(() => {
    const fromLink = branchFromHash(window.location.hash);
    if (fromLink) setBranch(fromLink);
    const onHashChange = () => {
      const next = branchFromHash(window.location.hash);
      if (next) setBranch(next);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const choose = (index: number) => setBranch(locations[(index + locations.length) % locations.length].id);

  // Asks for the visitor's position only when the button is tapped, never on load.
  const findNearest = () => {
    if (!navigator.geolocation) return setNotice('Choose your area above');
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const here = { lat: coords.latitude, lng: coords.longitude };
        const km = Object.fromEntries(locations.map((salon) => [salon.id, haversine(here, { lat: salon.lat!, lng: salon.lng! })]));
        setDistances(km);
        setBranch(locations.reduce((best, salon) => (km[salon.id] < km[best.id] ? salon : best)).id);
      },
      () => setNotice('Choose your area above'),
    );
  };

  const onTouchStart = (e: TouchEvent) => {
    touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };
  const onTouchEnd = (e: TouchEvent) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;
    // A sideways swipe changes salon; a mostly vertical one is just the page scrolling.
    if (Math.abs(dx) > SWIPE_THRESHOLD_PX && Math.abs(dx) > Math.abs(dy)) choose(selectedIndex + (dx < 0 ? 1 : -1));
  };

  return (
    <section id={id} data-gallery aria-labelledby={`${id}-title`} className={cn('relative py-section', tone === 'blush' ? 'bg-blush' : 'bg-cream', className)}>
      <div className="container-site">
        <div className="flex flex-wrap items-end justify-between gap-4">
          {header ?? (
            <div id={`${id}-title`}>
              <SectionHeader eyebrow={COPY.eyebrow} title={COPY.title} text={COPY.text} />
            </div>
          )}
          {hasCoordinates && (
            <Button variant="outline" onClick={findNearest} arrow={false}>
              <LocateFixed aria-hidden className="size-4" />
              Find my nearest salon
            </Button>
          )}
        </div>
        {children}
        {notice && (
          <p role="status" className="mt-4 text-sm text-muted">
            {notice}
          </p>
        )}

        {/* Phones only: one tab per salon. */}
        <div role="tablist" aria-label="Choose a salon" className="mt-8 flex gap-1 rounded-full bg-blush p-1 md:hidden">
          {locations.map((salon, i) => {
            const selected = i === selectedIndex;
            return (
              <button
                key={salon.id}
                type="button"
                role="tab"
                id={`${id}-tab-${salon.id}`}
                aria-selected={selected}
                aria-controls={`${id}-card-${salon.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => choose(i)}
                onKeyDown={(e) => onTabKeyDown(e, i, locations.length, choose)}
                className={cn(
                  'min-h-11 flex-1 whitespace-nowrap rounded-full px-1.5 text-[0.8125rem] font-medium transition-colors duration-200',
                  selected ? 'bg-berry text-cream shadow-soft' : 'text-ink hover:text-berry',
                )}
              >
                {salon.name}
              </button>
            );
          })}
        </div>

        {/* Phones: the cards share one grid cell and cross-fade, so the section keeps its height. */}
        <ul
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          className="relative mt-5 grid touch-pan-y gap-6 md:mt-10 md:grid-cols-2 lg:mt-12 lg:grid-cols-3"
        >
          {locations.map((salon, i) => {
            const hidden = isPhone && i !== selectedIndex;
            return (
              <li
                key={salon.id}
                id={`${id}-card-${salon.id}`}
                {...(isPhone && { role: 'tabpanel', 'aria-labelledby': `${id}-tab-${salon.id}` })}
                // Hidden cards stay in the page for search engines, but out of the tab order and screen readers.
                {...(hidden && { inert: '', 'aria-hidden': true })}
                className={cn(
                  'max-md:col-start-1 max-md:row-start-1 max-md:transition-opacity max-md:duration-200 max-md:ease-out motion-reduce:transition-none',
                  // By CSS width, not `hidden`: the built page shows before the app that sets it has started.
                  i !== selectedIndex && 'max-md:pointer-events-none max-md:opacity-0',
                )}
              >
                <Reveal delay={isPhone ? 0 : i * 0.08} className="h-full">
                  <BranchCard salon={salon} distance={distances[salon.id]} compact={compact} />
                </Reveal>
              </li>
            );
          })}
        </ul>


        {!compact && <SisterBusinesses />}
      </div>
    </section>
  );
}

/** The tattoo studio (same building as Brookfield) and the gym (AECS Layout): separate businesses with their own sites. */
export function SisterBusinesses({ intro, folded = false }: { intro?: string; /** Phones: the two businesses open on a tap. They stay in the HTML. */ folded?: boolean }) {
  const [open, setOpen] = useState(!folded);
  const tattooOutletName = 'Xing Premium Tattoo Studio - Brookefield, Bangalore';
  const fitnessOutletName = 'Xing Fitness Premium Gym - Brookefield';
  const tattooGmbSearch = `https://www.google.com/search?q=${encodeURIComponent(tattooOutletName)}`;
  const fitnessGmbSearch = `https://www.google.com/search?q=${encodeURIComponent(fitnessOutletName)}`;
  return (
    <div className="mt-8">
      <p className="mb-3 text-eyebrow font-medium uppercase text-berry">Other Outlets</p>
      {intro && <p className="mb-4 font-display text-xl font-medium text-ink sm:text-2xl">{intro}</p>}
      {folded && (
        <button type="button" aria-expanded={open} aria-controls="other-outlets" onClick={() => setOpen(!open)} className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-berry sm:hidden">
          {open ? 'Hide' : 'See'} the tattoo studio and gym
          <ChevronDown aria-hidden className={cn('size-4 transition-transform', open && 'rotate-180')} />
        </button>
      )}
      <div id="other-outlets" className={cn(!open && 'max-sm:hidden')}>
      <Reveal>
        <div className="svc-card flex flex-col gap-3 p-4 sm:flex-row sm:gap-4 sm:items-center sm:justify-between sm:gap-6 sm:p-6">
          <div className="flex min-w-0 flex-1 items-start gap-4">
            {/* The studio's own work, not an icon. */}
            <Picture image={tattooWork} sizes="64px" className="size-16 shrink-0 rounded-2xl object-cover" />
            <div className="min-w-0">
              <a href={tattooGmbSearch} target="_blank" rel="noopener noreferrer" className="block font-display text-xl font-medium text-ink transition-colors hover:text-berry">
                {tattooOutletName}
              </a>
              <p className="mt-1 text-sm leading-relaxed text-muted">Same building as our Brookfield salon, SV Plaza · {studio.phone}</p>
            </div>
          </div>
          <div className="cta-row shrink-0">
            <Button variant="outline" href="https://www.xingtattoo.in/offer" external rel="noopener" arrow={false}>
              Tattoo Offers
              <ArrowUpRight aria-hidden className="size-4" />
            </Button>
            <Button variant="outline" href={studio.website} external rel="noopener" arrow={false}>
              xingtattoo.in
              <ArrowUpRight aria-hidden className="size-4" />
            </Button>
          </div>
        </div>
      </Reveal>

      <Reveal className="mt-4">
        <div className="svc-card flex flex-col gap-3 p-4 sm:flex-row sm:gap-4 sm:items-center sm:justify-between sm:gap-6 sm:p-6">
          <div className="flex min-w-0 flex-1 items-start gap-4">
            <Picture image={fitnessClub} sizes="64px" className="size-16 shrink-0 rounded-2xl object-cover" />
            <div className="min-w-0">
              <a href={fitnessGmbSearch} target="_blank" rel="noopener noreferrer" className="block font-display text-xl font-medium text-ink transition-colors hover:text-berry">
                {fitnessOutletName}
              </a>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                {fitness.where} · {fitness.phone}
              </p>
            </div>
          </div>
          <div className="cta-row shrink-0">
            <Button variant="outline" href={fitness.offersUrl} external rel="noopener" arrow={false}>
              Gym Offers
              <ArrowUpRight aria-hidden className="size-4" />
            </Button>
            <Button variant="outline" href={fitness.website} external rel="noopener" arrow={false}>
              xingfitness.in
              <ArrowUpRight aria-hidden className="size-4" />
            </Button>
          </div>
        </div>
      </Reveal>
      </div>
    </div>
  );
}
