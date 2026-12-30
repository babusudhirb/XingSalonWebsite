import { useState, type ReactNode } from 'react';
import { ArrowUp, ChevronDown, Dumbbell, Facebook, Instagram, Mail, Navigation, Phone } from 'lucide-react';
import { bookingPath } from '../data/bookingLinks';
import { builtBy, cta, footer, locations, site } from '../data/content';
import { fitness } from '../data/fitness';
import { GRIEVANCES, salonsPath } from '../data/branches';
import { studio } from '../data/pages/tattoo';
import { cn } from '../lib/cn';
import { hasBlog, homeHref } from '../lib/route';
import { Button } from './ui/Button';
import { Floral, Logo } from './ui/Decor';
import { Reveal } from './ui/Primitives';
import { SalonNap } from './SalonNap';

const SOCIAL_ICONS = { instagram: Instagram, facebook: Facebook } as const;
type SocialIcon = keyof typeof SOCIAL_ICONS;

export function CtaBand() {
  return (
    <section aria-labelledby="cta-title" className="on-dark relative overflow-hidden border-b border-cream/10 bg-ink py-12">
      <Floral className="-left-10 -top-10 h-56 rotate-180 text-berry" />
      <Floral flip className="-right-10 -top-10 h-56 rotate-180 text-berry" />
      <Reveal className="container-site relative flex flex-col items-center gap-6 lg:flex-row lg:justify-center lg:gap-10">
        <h2 id="cta-title" className="heading text-center text-cream">
          {cta.title}
        </h2>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:justify-center">
          <Button href={bookingPath}>{cta.book}</Button>
          <Button variant="outlineLight" href={salonsPath} arrow={false}>
            {cta.find}
          </Button>
          <Button variant="outlineLight" href={homeHref('#services')} arrow={false}>
            {cta.explore}
          </Button>
        </div>
      </Reveal>
    </section>
  );
}

/** A link column: always open from tablet up, an accordion on phones so the footer stays short. */
function FooterColumn({ title, href, children }: { title: string; href?: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <nav aria-label={title} className="border-b border-cream/10 md:border-0">
      <h2 className="text-sm font-semibold text-cream">
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="flex min-h-12 w-full items-center justify-between text-left md:hidden"
        >
          {title}
          <ChevronDown aria-hidden className={cn('size-4 transition-transform duration-200', open && 'rotate-180')} />
        </button>
        {href ? (
          <a href={href} className="hidden min-h-11 items-center transition-colors hover:text-gold md:inline-flex lg:min-h-0">
            {title}
          </a>
        ) : (
          <span className="hidden md:block">{title}</span>
        )}
      </h2>
      {/* Collapsed, not removed: the links stay in the page for search engines and screen readers. */}
      <div className={cn('pb-3 md:mt-4 md:block md:pb-0', !open && 'hidden')}>{children}</div>
    </nav>
  );
}

const FOOTER_LINK = 'inline-flex min-h-11 min-w-11 items-center text-xs text-cream/70 transition-colors hover:text-gold lg:min-h-0';

/** The booking journey keeps its footer focused on salon services, without routing a visitor to a separate outlet. */
export function Footer({ bookingOnly = false }: { bookingOnly?: boolean }) {
  return (
    <footer className="clear-action-bar on-dark bg-ink text-cream">
      <div className="container-site grid gap-x-6 gap-y-4 py-8 sm:grid-cols-2 md:gap-8 md:py-12 lg:grid-cols-12 lg:gap-8">
        <div className="sm:col-span-2 lg:col-span-3">
          <div className="flex flex-wrap items-center justify-between gap-4 lg:block">
          <Logo tone="dark" size="h-13 md:h-[3.625rem] lg:h-16" />
          <ul className="flex gap-3 lg:mt-6">
            {footer.socials.map((social) => {
              const Icon = SOCIAL_ICONS[social.icon as SocialIcon];
              return (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${site.name} on ${social.label}`}
                    className="grid size-11 place-items-center rounded-full border border-cream/30 transition-colors hover:border-gold hover:bg-gold hover:text-ink"
                  >
                    <Icon aria-hidden className="size-4" />
                  </a>
                </li>
              );
            })}
          </ul>
          </div>
          {!bookingOnly && (
            <a
              href={studio.instagram.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-11 items-center gap-2 text-xs text-cream/70 transition-colors hover:text-gold"
            >
              <Instagram aria-hidden className="size-3.5 text-gold" />
              Tattoo studio: {studio.instagram.handle}
            </a>
          )}
          {/* The group's gym, a separate business with its own site. */}
          <a
            href={fitness.website}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-11 items-center gap-2 text-xs text-cream/70 transition-colors hover:text-gold"
          >
            <Dumbbell aria-hidden className="size-3.5 shrink-0 text-gold" />
            {fitness.footerLabel}
          </a>
        </div>

        <div className="sm:col-span-2 md:grid md:grid-cols-4 md:gap-8 lg:col-span-5">
          {footer.columns.map((column) => (
            <FooterColumn key={column.title} title={column.title}>
              <ul className="md:space-y-2.5">
                {column.links.filter((link) => (hasBlog || link.href !== '/blog') && (!bookingOnly || !/bridal|tattoo/i.test(`${link.label} ${link.href}`))).map((link) => (
                  <li key={link.label}>
                    <a href={homeHref(link.href)} className={FOOTER_LINK}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </FooterColumn>
          ))}
        </div>

        {/* Name, address and phone for each salon, as plain text with tap-to-call and directions. */}
        <div className="max-md:-mt-4 sm:col-span-2 lg:col-span-4">
          <FooterColumn title={footer.contactTitle} href={salonsPath}>
          <ul className="space-y-4 md:space-y-5 text-xs text-cream/70">
            {locations.map((loc) => (
              <li key={loc.id}>
                <SalonNap salon={loc} tone="dark" linked className="!text-xs">
                <p className="flex flex-wrap gap-x-5">
                  {loc.email && (
                    <a href={`mailto:${loc.email}`} className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-gold lg:min-h-8">
                      <Mail aria-hidden className="size-3.5 shrink-0 text-gold" />
                      {loc.email}
                    </a>
                  )}
                  <a
                    href={loc.directionsUrl}
                    aria-label={`Directions to Xing ${loc.name}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-gold"
                  >
                    <Navigation aria-hidden className="size-3.5 shrink-0 text-gold" />
                    Directions
                    <span className="sr-only"> to {loc.name}</span>
                  </a>
                </p>
                </SalonNap>
              </li>
            ))}
            {/* Escalations only; bookings go to each salon's own number. */}
            <li>
              <a href={GRIEVANCES.phoneHref} className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-gold lg:min-h-8">
                <Phone aria-hidden className="size-3.5 shrink-0 text-gold" />
                Grievances: {GRIEVANCES.phone}
              </a>
            </li>
          </ul>
          </FooterColumn>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="container-site flex flex-col items-center justify-between gap-1 py-3 text-xs md:py-5 text-cream/70 sm:flex-row sm:gap-3">
          <p>{site.copyright}</p>
          <a href="#page-top" className="hidden min-h-11 items-center gap-2 transition-colors hover:text-gold sm:inline-flex">
            {footer.backToTop}
            <ArrowUp aria-hidden className="size-3.5" />
          </a>
        </div>
      </div>

      {/* Credit to the agency that built the site, with a followed link back to it. */}
      <div data-no-track className="border-t border-cream/10">
        <div className="container-site flex flex-col items-center gap-1 py-3 text-center text-[0.8125rem] leading-relaxed text-cream/60 md:py-4 md:text-xs md:flex-row md:justify-center md:gap-4">
          <a
            href={builtBy.url}
            target="_blank"
            rel="noopener"
            className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-gold lg:min-h-0"
          >
            <span className="whitespace-nowrap">{builtBy.label}</span>
            <span className="inline-flex items-center rounded-full bg-white px-2.5 py-1">
              <img
                src={builtBy.logo.src}
                alt={builtBy.logo.alt}
                width={builtBy.logo.width}
                height={builtBy.logo.height}
                loading="lazy"
                decoding="async"
                className="h-5 w-auto"
              />
            </span>
          </a>
          <p className="flex flex-wrap items-center justify-center gap-x-3">
            <a href={builtBy.phoneHref} className="inline-flex min-h-11 items-center transition-colors hover:text-gold lg:min-h-0">
              {builtBy.phone}
            </a>
            <a href={`mailto:${builtBy.email}`} className="inline-flex min-h-11 items-center transition-colors hover:text-gold lg:min-h-0">
              {builtBy.email}
            </a>
            <span>{builtBy.address}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
