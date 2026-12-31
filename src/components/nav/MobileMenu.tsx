import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent, type ReactNode, type TouchEvent } from 'react';
import { ArrowLeft, ArrowRight, BadgePercent, Briefcase, ChevronRight, Gift, MapPin, Navigation, Phone, Scissors, X, type LucideProps } from 'lucide-react';
import type { ComponentType } from 'react';
import { contactLabel, salonsPath } from '../../data/branches';
import { faqPath } from '../../data/content';
import { membershipPath } from '../../data/membershipLinks';
import { popularLinks, salonsMenu, serviceNotes } from '../../data/navMenus';
import { offersPath } from '../../data/offers';
import { officeReadyPath } from '../../data/officeReady';
import { menuName, menuOrder, popularServices, servicesHubPath, visibleCategories, type ServiceCategory } from '../../data/services';
import { cn } from '../../lib/cn';
import type { PageContact } from '../../lib/contact';
import { blogRoute, currentCategory, currentPage, currentSalon, hasBlog, homeHref, isAbout, isCelebrationOffers, isFaq, isHome, isIndividualOffer, isMembership, isOffers, isOfficeReady, isReferral, isSalons, isServicePage, isServicesHub, isStaticPage, serviceHref } from '../../lib/route';
import { StatusPill } from '../branch/StatusChip';
import { OffersAccordion } from './OffersAccordion';
import { ICONS } from '../service/icons';
import { Button } from '../ui/Button';
import { Logo, WhatsAppIcon } from '../ui/Decor';

interface MobileMenuProps {
  /** Where the visitor is: [] the first screen, ['services'], then ['services', <category>]. */
  path: string[];
  /** Steps into a level (adds a history entry, so Back comes up again). */
  onEnter: (level: string) => void;
  /** Goes up one level: the on-screen Back, a swipe right, or the phone's Back. */
  onUp: () => void;
  onClose: () => void;
  /** For a link tap: closes without stepping back through history. */
  onNavigate: () => void;
  contact: PageContact;
}

/** How long a panel slides; `menu-in` in index.css and the duration classes below match it. */
const SLIDE_MS = 220;
const SWIPE_PX = 60;
const PDF_MENU = '/menu/xing-salons-menu-catalog-2026.pdf';

/** 'page' is the page being shown; 'true' marks the item it belongs under. */
type Current = 'page' | 'true' | undefined;
const here = (exact: boolean, under = false): Current => (exact ? 'page' : under ? 'true' : undefined);

const GROUP_LABEL = 'text-[0.75rem] font-semibold uppercase leading-4 tracking-[0.06em] text-muted';
/** A thin rule between two rows, none after the last. */
const DIVIDED = "relative [&+li]:before:absolute [&+li]:before:inset-x-4 [&+li]:before:top-0 [&+li]:before:h-px [&+li]:before:bg-ink/10";
const CHIP = 'inline-flex min-h-11 items-center whitespace-nowrap rounded-full border border-berry/25 px-[var(--chip-x,1rem)] text-[0.875rem] font-medium active:bg-blush';
const CONCERN = 'flex min-h-12 items-center gap-1.5 whitespace-nowrap rounded-xl bg-blush px-2.5 text-[0.875rem] font-medium leading-tight tracking-[-0.01em] text-ink transition-colors duration-100 active:bg-berry/20 min-[390px]:gap-2 min-[390px]:px-3 max-[359px]:gap-1 max-[359px]:px-1.5';
const TEXT_LINK = 'inline-flex min-h-12 items-center gap-1.5 text-[0.9375rem] font-semibold text-berry active:opacity-60';

interface MenuRowProps {
  label: string;
  note?: string;
  icon?: ComponentType<LucideProps>;
  /** First-screen rows are taller, with larger labels. */
  main?: boolean;
  current?: Current;
  /** Opens a panel (a button with a chevron) instead of linking. */
  panel?: { id: string; open: boolean; onOpen: () => void };
  href?: string;
  onNavigate?: () => void;
  /** At the right edge: a "Popular" or "Open" pill. */
  end?: ReactNode;
  ariaLabel?: string;
}

/** Every row in the drawer: icon, label, a short note, and a chevron only when it opens a panel. */
function MenuRow({ label, note, icon: Icon, main, current, panel, href, onNavigate, end, ariaLabel }: MenuRowProps) {
  const classes = cn(
    'flex w-full items-center gap-3 px-4 py-2 text-left active:bg-blush',
    main || note ? 'min-h-14' : 'min-h-12',
    current && 'bg-blush/50',
  );
  const content = (
    <>
      {Icon && (
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-blush text-berry">
          <Icon aria-hidden className="size-[1.125rem]" strokeWidth={1.75} />
        </span>
      )}
      <span className="min-w-0 flex-1">
        <span className={cn('block whitespace-nowrap leading-6', main ? 'text-[1.0625rem] font-semibold' : 'text-base font-medium', current ? 'text-berry' : 'text-ink')}>{label}</span>
        {note && <span className="block text-[0.8125rem] leading-[1.125rem] text-muted">{note}</span>}
      </span>
      {end}
      {panel && <ChevronRight aria-hidden className="size-5 shrink-0 text-berry" strokeWidth={1.75} />}
    </>
  );
  return panel ? (
    <button type="button" data-opens={panel.id} aria-expanded={panel.open} aria-current={current} onClick={panel.onOpen} className={classes}>
      {content}
    </button>
  ) : (
    <a href={href} onClick={onNavigate} aria-current={current} aria-label={ariaLabel} className={classes}>
      {content}
    </a>
  );
}

/** The top of every screen: the logo, or Back and the panel's title; then Close. It stays put while the rows scroll. */
function PanelHeader({ title, onBack, onClose }: { title: string; onBack?: () => void; onClose: () => void }) {
  return (
    <div className="safe-top shrink-0 border-b border-ink/10">
      <div className="grid h-header-sm grid-cols-[1fr_auto_1fr] items-center px-4">
        {onBack ? (
          <button type="button" onClick={onBack} className="-ml-2 inline-flex min-h-11 items-center gap-1.5 justify-self-start rounded-full px-2 text-[0.9375rem] font-medium text-berry active:bg-blush">
            <ArrowLeft aria-hidden className="size-5" strokeWidth={1.75} />
            Back
          </button>
        ) : (
          <Logo priority className="justify-self-start" />
        )}
        <h2 tabIndex={-1} className={cn('whitespace-nowrap font-sans text-[1.0625rem] font-semibold leading-6 text-ink outline-none', !onBack && 'sr-only')}>
          {title}
        </h2>
        <button type="button" aria-label="Close menu" onClick={onClose} className="col-start-3 -mr-2.5 grid size-11 place-items-center justify-self-end rounded-full text-ink active:bg-blush">
          <X aria-hidden className="size-6" strokeWidth={1.75} />
        </button>
      </div>
    </div>
  );
}

const FOOTER = 'shrink-0 border-t border-ink/10 px-4 pt-3 [padding-bottom:max(0.75rem,env(safe-area-inset-bottom))]';

/** Side padding to try, in pixels, until the last chip in view is clearly cut by the screen's edge. */
const CHIP_PADDING = [16, 14, 18, 12, 20, 22, 10];

/** A row of chips that swipes sideways, to the edges of the screen. */
function ChipRow({ id, label, links, onNavigate }: { id: string; label: string; links: { label: string; href: string }[]; onNavigate: () => void }) {
  const row = useRef<HTMLUListElement>(null);
  useLayoutEffect(() => {
    const el = row.current!;
    const peeks = () => {
      const edge = el.clientWidth;
      const cut = ([...el.children] as HTMLElement[]).find((chip) => chip.offsetLeft + chip.offsetWidth > edge);
      const shown = cut ? (edge - cut.offsetLeft) / cut.offsetWidth : 0;
      return shown > 0.25 && shown < 0.8;
    };
    for (const pad of CHIP_PADDING) {
      el.style.setProperty('--chip-x', `${pad}px`);
      if (peeks()) return;
    }
    el.style.removeProperty('--chip-x');
  }, []);

  return (
    <div className="pb-3 pt-4">
      <p id={id} className={cn(GROUP_LABEL, 'px-4')}>
        {label}
      </p>
      <ul ref={row} aria-labelledby={id} data-chips className="no-scrollbar relative mt-2 flex gap-2 overflow-x-auto overscroll-x-contain px-4">
        {links.map((link) => {
          const current = here(link.href === `/services/${currentPage?.slug}`);
          return (
            <li key={link.label} className="shrink-0">
              <a href={link.href} onClick={onNavigate} aria-current={current} className={cn(CHIP, current ? 'bg-blush/50 text-berry' : 'text-ink')}>
                {link.label}
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Every concern in a category, two to a row; an odd last one takes the whole row. */
function ConcernGrid({ id, links, onNavigate }: { id: string; links: ServiceCategory['needs']; onNavigate: () => void }) {
  return (
    <div className="px-4 pb-3 pt-4">
      <p id={id} className={GROUP_LABEL}>
        Find by concern
      </p>
      <ul aria-labelledby={id} data-concerns className="mt-2 grid grid-cols-2 gap-2 max-[359px]:-mx-1">
        {links.map((link) => {
          const Icon = ICONS[link.icon];
          const current = here(link.href === `/services/${currentPage?.slug}`);
          return (
            <li key={link.label} className="min-w-0 last:odd:col-span-2">
              <a href={link.href} onClick={onNavigate} aria-current={current} className={cn(CONCERN, current && 'ring-1 ring-berry/40')}>
                <Icon aria-hidden className="size-[1.125rem] shrink-0 text-berry max-[359px]:size-4" strokeWidth={1.75} />
                {link.label}
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

const inCategory = (category: ServiceCategory) => category.groups.some((group) => group.services.some((service) => service.slug === currentPage?.slug));

/** The site menu on phones and tablets: a first screen, then one panel at a time over it. */
export function MobileMenu({ path, onEnter, onUp, onClose, onNavigate, contact }: MobileMenuProps) {
  const root = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  // The panels on screen: a panel gone back from stays until it has slid away. The ones under it keep their scroll.
  const [panels, setPanels] = useState(path);
  if (path.some((level, i) => panels[i] !== level)) setPanels(path);
  const depth = path.length;

  useEffect(() => {
    if (panels.length <= depth) return;
    const timer = window.setTimeout(() => setPanels(path), SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [panels, path, depth]);

  // A second quick tap lands on whatever has just slid under the finger: while a panel moves, taps do nothing.
  const heldUntil = useRef(0);
  const hold = () => {
    heldUntil.current = performance.now() + SLIDE_MS + 30;
  };
  useLayoutEffect(hold, [path]);
  const ignoreWhileMoving = (e: MouseEvent) => {
    // Keyboard and screen-reader presses (detail 0) are never a stray second tap.
    if (e.detail === 0 || performance.now() >= heldUntil.current) return;
    e.preventDefault();
    e.stopPropagation();
  };
  const up = () => {
    hold();
    onUp();
  };

  // Into a panel: focus its title. Back: the row that opened it.
  const last = useRef(path);
  useEffect(() => {
    const before = last.current;
    last.current = path;
    if (before.length === path.length) return;
    const panel = root.current?.children[path.length];
    const target = path.length > before.length ? panel?.querySelector<HTMLElement>('h2') : panel?.querySelector<HTMLElement>(`[data-opens="${before[path.length]}"]`);
    target?.focus({ preventScroll: true });
  }, [path]);

  const onTouchStart = (e: TouchEvent) => {
    const onChips = (e.target as HTMLElement).closest('[data-chips]');
    touch.current = onChips ? null : { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };
  const onTouchEnd = (e: TouchEvent) => {
    if (!touch.current) return;
    const dx = e.changedTouches[0].clientX - touch.current.x;
    const dy = e.changedTouches[0].clientY - touch.current.y;
    touch.current = null;
    if (depth > 0 && dx > SWIPE_PX && Math.abs(dx) > Math.abs(dy) * 1.5 && performance.now() >= heldUntil.current) up();
  };

  const opens = (id: string, level: number) => ({ id, open: path[level] === id, onOpen: () => onEnter(id) });

  const firstScreen = () => {
    const secondary: { label: string; href: string; current: Current }[] = [
      { label: 'Home', href: '/', current: here(isHome) },
      { label: 'About Us', href: '/about', current: here(isAbout) },
      { label: 'Blogs', href: hasBlog ? '/blog' : homeHref('#guides'), current: here(blogRoute?.kind === 'list' && !blogRoute.category, !!blogRoute) },
      { label: 'FAQ', href: faqPath, current: here(isFaq) },
    ];
    return (
      <>
        <nav aria-label="Mobile" className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <ChipRow id="menu-popular" label="Popular" links={popularLinks} onNavigate={onNavigate} />
          <ul>
            <li className={DIVIDED}>
              <MenuRow main icon={Scissors} label="Services" note="Hair, skin and nails" panel={opens('services', 0)} current={here(false, isServicesHub || !!currentCategory || isServicePage)} />
            </li>
            <li className={DIVIDED}>
              <MenuRow main icon={BadgePercent} label="Offers" note="Current salon offers" panel={opens('offers', 0)} current={here(false, isOffers || isIndividualOffer || isCelebrationOffers || isStaticPage || isReferral)} />
            </li>
            <li className={DIVIDED}>
              <MenuRow main icon={MapPin} label="Salons" note="Sarjapur, HSR, Brookfield" panel={opens('salons', 0)} current={here(false, isSalons || !!currentSalon)} />
            </li>
            <li className={DIVIDED}>
              <MenuRow main icon={Briefcase} label="Office Ready Packages" note="Workday grooming" href={officeReadyPath} onNavigate={onNavigate} current={here(isOfficeReady)} />
            </li>
            <li className={DIVIDED}>
              <MenuRow main icon={Gift} label="Gift Cards & Membership" note="Gift or save" href={membershipPath} onNavigate={onNavigate} current={here(isMembership)} />
            </li>
          </ul>
          <ul className="mx-4 grid grid-cols-2 gap-x-4 border-t border-ink/10 py-2">
            {secondary.map((link) => (
              <li key={link.label}>
                <a href={link.href} onClick={onNavigate} aria-current={link.current} className={cn('-mx-2 flex min-h-11 items-center rounded-lg px-2 text-base font-medium active:bg-blush', link.current ? 'bg-blush/50 text-berry' : 'text-ink')}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className={cn(FOOTER, 'grid grid-cols-2 gap-2')}>
          <Button href={contact.bookingHref} onClick={onNavigate} arrow={false} className="col-span-2">
            Book Appointment
          </Button>
          <Button variant="outline" href={contact.whatsappHref} external arrow={false}>
            <WhatsAppIcon className="size-5" />
            WhatsApp
          </Button>
          <Button variant="outline" href={contact.callHref} arrow={false}>
            <Phone aria-hidden className="size-[1.125rem]" strokeWidth={1.75} />
            Call
          </Button>
        </div>
      </>
    );
  };

  const servicesPanel = () => (
    <>
      <ul>
        {visibleCategories.map((entry) => (
          <li key={entry.key} className={DIVIDED}>
            <MenuRow icon={ICONS[entry.icon]} label={entry.title} note={serviceNotes[entry.key]} panel={opens(entry.key, 1)} current={here(false, currentCategory?.key === entry.key || inCategory(entry))} />
          </li>
        ))}
      </ul>
      <div className="mx-4 flex flex-col items-start border-t border-ink/10 py-2">
        <a href={servicesHubPath} onClick={onNavigate} aria-current={here(isServicesHub)} className={TEXT_LINK}>
          View All Services
          <ArrowRight aria-hidden className="size-4" />
        </a>
        <a href={PDF_MENU} target="_blank" rel="noopener noreferrer" onClick={onClose} className={TEXT_LINK}>
          Full Menu (PDF)
        </a>
      </div>
    </>
  );

  const categoryPanel = (category: ServiceCategory) => (
    <>
      <div className="px-4">
        <a href={category.path} onClick={onNavigate} aria-current={here(currentCategory?.key === category.key)} className={TEXT_LINK}>
          View all {category.title}
          <ArrowRight aria-hidden className="size-4" />
        </a>
      </div>
      <div className="mx-4 border-t border-ink/10" />
      <ConcernGrid id={`menu-concern-${category.key}`} links={category.needs} onNavigate={onNavigate} />
      {category.groups.map((group) => (
        <section key={group.key} aria-label={group.title ?? category.title}>
          {/* Group names stay at the top of the panel while their services scroll under them. */}
          <h3 className={cn(GROUP_LABEL, 'sticky top-0 z-10 bg-cream px-4 pb-2 pt-4 font-sans')}>{group.menuTitle}</h3>
          <ul>
            {menuOrder(group.services).map((service) => {
              const popular = popularServices.has(service.slug);
              return (
                <li key={service.slug} className={DIVIDED}>
                  <MenuRow
                    label={menuName(service)}
                    href={serviceHref(service.slug)}
                    onNavigate={onNavigate}
                    ariaLabel={popular ? `${service.menuLabel}, popular` : service.menuLabel}
                    current={here(currentPage?.slug === service.slug)}
                    end={popular && <span className="shrink-0 rounded-full bg-blush px-2.5 py-1 text-[0.75rem] font-medium leading-none text-berry">Popular</span>}
                  />
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </>
  );

  const offersPanel = () => (
    <>
      <OffersAccordion onNavigate={onNavigate} />
      <div className="mx-4 border-t border-ink/10 py-2">
        <a href={offersPath} onClick={onNavigate} aria-current={here(isOffers)} className={TEXT_LINK}>
          View All Offers
          <ArrowRight aria-hidden className="size-4" />
        </a>
      </div>
    </>
  );

  const salonsPanel = () => (
    <>
      <ul>
        {salonsMenu.items.map(({ label, note, href, salon }) => (
          <li key={label} className={DIVIDED}>
            <MenuRow icon={MapPin} label={label} note={note} href={href} onNavigate={onNavigate} current={here(currentSalon?.id === salon!.id)} end={<StatusPill salon={salon!} />} />
            <div className="grid grid-cols-2 gap-2 px-4 pb-3 pt-1">
              {[
                { text: 'Call', to: salon!.phoneHref, Icon: Phone },
                { text: 'Directions', to: salon!.directionsUrl, Icon: Navigation },
              ].map(({ text, to, Icon }) => (
                <a
                  key={text}
                  href={to}
                  aria-label={contactLabel(to, text) ?? text}
                  {...(text === 'Directions' && { target: '_blank', rel: 'noopener noreferrer' })}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-berry/25 text-[0.875rem] font-medium text-berry active:bg-blush"
                >
                  <Icon aria-hidden className="size-4" strokeWidth={1.75} />
                  {text}
                </a>
              ))}
            </div>
          </li>
        ))}
      </ul>
      <div className="mx-4 border-t border-ink/10 py-2">
        <a href={salonsPath} onClick={onNavigate} aria-current={here(isSalons)} className={TEXT_LINK}>
          Compare all salons
          <ArrowRight aria-hidden className="size-4" />
        </a>
      </div>
    </>
  );

  const panelFor = (trail: string[]): { title: string; body: ReactNode } => {
    const category = trail.length === 2 ? visibleCategories.find((entry) => entry.key === trail[1]) : undefined;
    if (category) return { title: category.title, body: categoryPanel(category) };
    if (trail[0] === 'offers') return { title: 'Offers', body: offersPanel() };
    if (trail[0] === 'salons') return { title: 'Salons', body: salonsPanel() };
    return { title: 'Services', body: servicesPanel() };
  };

  /** Under the open panel a screen waits a little to the left; a panel gone back from slides off to the right. */
  const screen = (level: number) =>
    cn(
      'absolute inset-0 flex flex-col bg-cream duration-[220ms] ease-out motion-reduce:transition-none',
      // Visible at once on the way back, so its row can take focus.
      level < depth ? 'invisible -translate-x-1/4 transition-[transform,visibility]' : 'transition-transform',
      level > depth && 'translate-x-full',
      level > 0 && 'animate-[menu-in_220ms_ease-out] motion-reduce:animate-none',
    );
  const inert = (level: number) => (level !== depth && ({ inert: '' } as object)) || {};

  return (
    <div ref={root} className="relative h-full overflow-hidden" onClickCapture={ignoreWhileMoving} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      <div className={screen(0)} {...inert(0)}>
        <PanelHeader title="Menu" onClose={onClose} />
        {firstScreen()}
      </div>
      {panels.map((_, index) => {
        const trail = panels.slice(0, index + 1);
        const { title, body } = panelFor(trail);
        return (
          <div key={trail.join('/')} className={screen(index + 1)} {...inert(index + 1)}>
            <PanelHeader title={title} onBack={up} onClose={onClose} />
            <nav aria-label={title} className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
              {body}
            </nav>
            <div className={cn(FOOTER, 'flex gap-2')}>
              <Button href={contact.bookingHref} onClick={onNavigate} arrow={false} className="flex-1">
                Book Appointment
              </Button>
              <a
                href={contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Chat with ${contact.whatsappName} on WhatsApp`}
                className="grid size-12 shrink-0 place-items-center rounded-full border border-berry text-berry active:bg-blush"
              >
                <WhatsAppIcon className="size-5" />
              </a>
            </div>
          </div>
        );
      })}
    </div>
  );
}
