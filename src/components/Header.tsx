import { Suspense, useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { ChevronDown, MapPin, Menu, Phone, X } from 'lucide-react';
import { locations, salonMenuName, salonsPath } from '../data/branches';
import { nav } from '../data/content';
import { faqPath, offersPath, servicesHubPath } from '../data/paths';
import { useHistoryClose } from '../hooks/useHistoryClose';
import { useScrollSpy } from '../hooks/useScrollSpy';
import { cn } from '../lib/cn';
import { blogRoute, currentSalon, hasBlog, homeHref, isAbout, isCelebrationOffers, isFaq, isHome, isOfficeReady, isMembership, isOffers, isReferral, isSalons, isStaticPage } from '../lib/route';
import { pageContact } from '../lib/contact';
import { StatusPill } from './branch/StatusChip';
import { Button } from './ui/Button';

/** The nav item that stays highlighted on the offers pages, Office Ready and Refer a Friend. */
const OFFERS_ID = 'offers';

import { MobileMenu, preloadMenus } from './nav/lazyMenus';
import { OffersMegaMenu } from './nav/OffersMegaMenu';
import { ServicesMegaMenu } from './nav/ServicesMegaMenu';
import { Logo, WhatsAppIcon } from './ui/Decor';
import { UtilityBar } from './UtilityBar';
import { LoadGuard } from './ui/LoadGuard';
import { Modal } from './ui/Modal';

const NAV_IDS = nav.map((item) => item.id);
const GUIDES_ID = 'guides';
/** The "Blogs" item opens the blog once a post is live; before that it scrolls to the landing guides. */
const ABOUT_ID = 'about';
/** The "Salons" item: spied as the salons section on the home page, and a page of its own (/salons) as a link. */
const SALONS_ID = 'branches';
const FAQ_ID = 'faq';
// "Home" is the home page itself (/), never /#home: a hash link would land below the header.
const navHref = (id: string) =>
  id === 'home'
    ? '/'
    : id === ABOUT_ID
    ? '/about'
    : id === FAQ_ID
      ? faqPath
      : id === OFFERS_ID
        ? offersPath
      : id === GUIDES_ID && hasBlog
        ? '/blog'
        : id === SALONS_ID
          ? salonsPath
          : id === SERVICES_ID
            ? servicesHubPath
            : homeHref(`#${id}`);
const SHRINK_AFTER_PX = 24;
const HIDE_AFTER_PX = 200;
const SCROLL_JITTER_PX = 6;
const SERVICES_ID = 'services';

const NAV_LINK = 'relative whitespace-nowrap py-2 text-sm transition-colors hover:text-berry';
const UNDERLINE = <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-berry" />;

/**
 * A desktop nav item with a dropdown: opens on hover or from its button, Esc closes it and returns to that button.
 * With `href` the label is a link to the section's page and the chevron is the button.
 */
function NavDropdown({ id, label, href, isActive, children, wide = false }: { id: string; label: string; href?: string; isActive: boolean; children: ReactNode; wide?: boolean }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef(0);
  const chevron = <ChevronDown aria-hidden className={cn('size-3.5 shrink-0 transition-transform duration-200', open && 'rotate-180')} />;
  const tone = isActive ? 'font-medium text-berry' : 'text-ink';
  const show = () => {
    window.clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const hideSoon = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(false), 350);
  };

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  return (
    <li
      className="relative flex h-full items-center"
      onMouseEnter={show}
      onMouseLeave={hideSoon}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
      onKeyDown={(e) => {
        if (e.key !== 'Escape' || !open) return;
        setOpen(false);
        toggle.current?.focus();
      }}
    >
      {href ? (
        <>
          <a href={href} aria-current={isActive ? 'true' : undefined} className={cn(NAV_LINK, tone)}>
            {label}
            {isActive && UNDERLINE}
          </a>
          <button
            ref={toggle}
            type="button"
            aria-label={`${label} menu`}
            aria-expanded={open}
            aria-controls={`${id}-menu`}
            onClick={() => setOpen((value) => !value)}
            className={cn('-mr-1 ml-0.5 inline-flex h-8 w-5 items-center justify-center hover:text-berry', tone)}
          >
            {chevron}
          </button>
        </>
      ) : (
        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-menu`}
          onClick={() => setOpen((value) => !value)}
          className={cn(NAV_LINK, 'inline-flex items-center gap-1', tone)}
        >
          {label}
          {chevron}
          {isActive && UNDERLINE}
        </button>
      )}
      {open && (
        <div id={`${id}-menu`} className={cn('absolute left-1/2 top-full max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-card border border-ink/10 bg-cream p-2 shadow-lift', wide ? 'w-[26.25rem]' : 'w-80')}>
          {children}
        </div>
      )}
    </li>
  );
}

/** A compact, hover-stable topic dropdown for Blogs and FAQ. */
function TopicMenu({ id, label, href, isActive, items, viewAll }: { id: string; label: string; href: string; isActive: boolean; items: Array<{ label: string; href: string; note?: string }>; viewAll: string }) {
  return (
    <NavDropdown id={id} label={label} href={href} isActive={isActive}>
      <ul>
        {items.map((item) => (
          <li key={`${item.href}-${item.label}`}>
            <a href={item.href} className="flex min-h-11 items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm text-ink transition-colors hover:bg-blush hover:text-berry">
              <span>{item.label}</span>
              {item.note && <span className="shrink-0 text-xs text-muted">{item.note}</span>}
            </a>
          </li>
        ))}
      </ul>
      <a href={href} className="mt-1 flex min-h-11 items-center justify-center border-t border-ink/10 text-sm font-medium text-berry underline-offset-4 hover:underline">
        {viewAll} →
      </a>
    </NavDropdown>
  );
}

/** Desktop "Salons" item: a small dropdown with one row per salon and whether it is open. */
function SalonsMenu({ label, isActive }: { label: string; isActive: boolean }) {
  return (
    <NavDropdown id="salons" label={label} isActive={isActive} wide>
          <ul>
            {locations.map((salon) => (
              <li key={salon.id}>
                <a
                  href={salon.path}
                  aria-current={currentSalon?.id === salon.id ? 'page' : undefined}
                  className="flex h-16 items-center gap-3 rounded-lg px-3 transition-colors hover:bg-blush"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-blush text-berry">
                    <MapPin aria-hidden className="size-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block whitespace-nowrap text-[0.9375rem] font-semibold leading-snug text-ink">{salonMenuName(salon)}</span>
                    <span className="mt-0.5 block truncate text-[0.8125rem] leading-snug text-muted">{salon.area}</span>
                  </span>
                  <StatusPill salon={salon} />
                </a>
              </li>
            ))}
          </ul>
          <a
            href={salonsPath}
            className="mt-1 flex min-h-11 items-center justify-center border-t border-ink/10 text-sm font-medium text-berry underline-offset-4 hover:underline"
          >
            Compare all salons
          </a>
    </NavDropdown>
  );
}

/** The drawer for the moment its menu is still arriving, on a slow connection: the same top row, so Close works at once. With `links`, for a menu that couldn't be fetched, the main pages under it. */
function MenuLoading({ onClose, links = false }: { onClose: () => void; links?: boolean }) {
  return (
    <>
      <div className="safe-top border-b border-ink/10">
        <div className="flex h-header-sm items-center justify-between px-4">
          <Logo priority />
          <button type="button" aria-label="Close menu" onClick={onClose} className="-mr-2.5 grid size-11 place-items-center rounded-full text-ink active:bg-blush">
            <X aria-hidden className="size-6" strokeWidth={1.75} />
          </button>
        </div>
      </div>
      {links && (
        <nav aria-label="Mobile">
          {nav.map((item) => (
            <a key={item.id} href={navHref(item.id)} className="flex min-h-12 items-center px-4 text-base font-medium text-ink active:bg-blush">
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </>
  );
}

/** `utilityBar={false}` leaves out the desktop bar with every salon's number (the offer pages). */
export function Header({ utilityBar = true }: { utilityBar?: boolean } = {}) {
  const contact = pageContact();
  const spied = useScrollSpy(NAV_IDS);
  // Service pages have no landing sections to spy on: they sit under Services.
  const active = isHome
    ? spied
    : blogRoute
      ? GUIDES_ID
      : isAbout
        ? ABOUT_ID
        : isFaq
          ? FAQ_ID
        : isReferral || isOfficeReady || isOffers || isMembership || isCelebrationOffers || isStaticPage
          ? OFFERS_ID
            : isSalons || currentSalon
              ? SALONS_ID
              : SERVICES_ID;
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => void preloadMenus(), []);
  const menuButton = useRef<HTMLButtonElement>(null);
  // Where the visitor is in the drawer: [] the first screen, ['services'], then ['services', <category>].
  const [menuPath, setMenuPath] = useState<string[]>([]);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  // Back goes up a level, then closes the drawer. A link tap closes it without stepping back, so the link isn't undone.
  const menuHistory = useHistoryClose(menuOpen, closeMenu, () => setMenuPath((path) => path.slice(0, -1)));
  const navigate = useCallback(() => {
    menuHistory.leaving();
    setMenuOpen(false);
  }, [menuHistory]);
  const openMenu = () => {
    setMenuPath([]);
    setMenuOpen(true);
  };
  const blogTopics = [
    { label: 'Hair Treatments', href: '/blog/category/hair-treatments' },
    { label: 'Hair Colour', href: '/blog/category/hair-colour' },
    { label: 'Hair Care', href: '/blog/category/hair-care' },
    { label: 'Skin & Beauty', href: '/blog/category/skin-and-beauty' },
    { label: 'Bangalore Concerns', href: '/blog/category/bangalore-concerns' },
    { label: 'Salon Guides', href: '/blog/category/salon-guides' },
    { label: 'Aftercare', href: '/blog/category/aftercare' },
  ];
  const faqTopics = [
    { label: 'Smoothing & Treatments', href: `${faqPath}#treatments` },
    { label: 'Hair Colour', href: `${faqPath}#hair-colour` },
    { label: 'Gift Cards & Membership', href: `${faqPath}#gifts` },
    { label: 'Nails & Grooming', href: `${faqPath}#skin-nails` },
  ];

  // Only one bar at the foot of the screen: the quick-actions bar steps aside while the drawer is open.
  useEffect(() => {
    if (!menuOpen) return;
    document.documentElement.dataset.sheetOpen = '';
    return () => {
      delete document.documentElement.dataset.sheetOpen;
    };
  }, [menuOpen]);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > SHRINK_AFTER_PX);
      // Small screens: slide away while reading down the page, come back on the first scroll up.
      if (Math.abs(y - lastY) > SCROLL_JITTER_PX) {
        setHidden(y > lastY && y > HIDE_AFTER_PX);
        lastY = y;
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Sticky rows (the service tabs) read this to move up into the space the header leaves.
  useEffect(() => {
    document.documentElement.classList.toggle('header-hidden', hidden);
  }, [hidden]);

  return (
    <>
      {utilityBar && <UtilityBar hidden={scrolled} />}
      <header
        className={cn(
          'safe-top fixed inset-x-0 top-0 z-40 transition-all duration-300 motion-reduce:transition-none',
          scrolled ? 'bg-cream/80 shadow-soft backdrop-blur-md' : cn('bg-cream', utilityBar && 'lg:top-8'),
          hidden && !menuOpen && 'max-lg:-translate-y-full',
        )}
      >
        <div
          className={cn(
            'container-site flex h-header-sm items-center justify-between gap-4 transition-all duration-300',
            !scrolled && 'lg:h-header',
          )}
        >
          <Logo priority className={cn('origin-left transition-transform duration-300', scrolled && 'lg:scale-90')} />

          <nav aria-label="Primary" className="hidden h-full lg:block">
            <ul className="flex h-full items-center gap-4 xl:gap-6 2xl:gap-8">
              {nav.map((item) => {
                const isActive = active === item.id;
                if (item.id === SERVICES_ID) return <ServicesMegaMenu key={item.id} label={item.label} isActive={isActive} underline={UNDERLINE} />;
                if (item.id === SALONS_ID) return <SalonsMenu key={item.id} label={item.label} isActive={isActive} />;
                if (item.id === OFFERS_ID) return <OffersMegaMenu key={item.id} label={item.label} isActive={isActive} underline={UNDERLINE} />;
                if (item.id === GUIDES_ID && hasBlog) return <TopicMenu key={item.id} id="blogs" label={item.label} href="/blog" isActive={isActive} items={blogTopics} viewAll="Explore all blogs" />;
                if (item.id === FAQ_ID) return <TopicMenu key={item.id} id="faq" label={item.label} href={faqPath} isActive={isActive} items={faqTopics} viewAll="Explore all FAQs" />;
                return (
                  <li key={item.id}>
                    <a
                      href={navHref(item.id)}
                      aria-current={isActive ? 'true' : undefined}
                      className={cn(NAV_LINK, isActive ? 'font-medium text-berry' : 'text-ink')}
                    >
                      {item.label}
                      {isActive && UNDERLINE}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-1 md:gap-5">
            <a
              href={contact.callHref}
              aria-label={`Call ${contact.callName}`}
              className="hidden min-h-11 items-center gap-2 whitespace-nowrap text-sm font-medium text-ink hover:text-berry md:inline-flex lg:hidden xl:inline-flex"
            >
              <Phone aria-hidden className="size-4 text-berry" />
              {contact.phone ?? 'Call Salon'}
            </a>
            <Button size="sm" href={contact.bookingHref} className="hidden min-h-11 md:inline-flex">
              Book Appointment
            </Button>
            <a
              href={contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Chat with ${contact.whatsappName} on WhatsApp`}
              className="grid size-11 place-items-center rounded-full text-berry hover:bg-blush md:hidden"
            >
              <WhatsAppIcon className="size-6" />
            </a>
            <button
              ref={menuButton}
              type="button"
              aria-label="Open menu"
              aria-haspopup="dialog"
              aria-expanded={menuOpen}
              onClick={openMenu}
              className="-mr-2 grid size-11 place-items-center rounded-md text-ink hover:text-berry lg:hidden"
            >
              <Menu aria-hidden className="size-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Outside <header>: its backdrop-filter would otherwise trap the fixed drawer. */}
      <Modal open={menuOpen} onClose={closeMenu} label="Site menu" layout="drawer" returnFocus={menuButton}>
        <LoadGuard fallback={<MenuLoading onClose={closeMenu} links />}>
          <Suspense fallback={<MenuLoading onClose={closeMenu} />}>
            <MobileMenu
              path={menuPath}
              onEnter={(level) => {
                menuHistory.push();
                setMenuPath((path) => [...path, level]);
              }}
              onUp={menuHistory.back}
              onClose={closeMenu}
              onNavigate={navigate}
              contact={contact}
            />
          </Suspense>
        </LoadGuard>
      </Modal>
    </>
  );
}
