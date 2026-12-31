import { ArrowRight, Briefcase, Check, Clock, Phone, Star } from 'lucide-react';
import { BranchesSection } from '../components/BranchesSection';
import { ComboCard } from '../components/offers/ComboCard';
import { QuickEnquiry } from '../components/offers/QuickEnquiry';
import { Reviews } from '../components/Reviews';
import { WhyXing } from '../components/WhyXing';
import { FAQAccordion } from '../components/service/FAQAccordion';
import { Section, SectionHeader } from '../components/service/SectionHeader';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Button } from '../components/ui/Button';
import { WhatsAppIcon } from '../components/ui/Decor';
import { Eyebrow, Picture } from '../components/ui/Primitives';
import { bookingHref } from '../data/bookingLinks';
import { getContact, ratingHeadline } from '../data/branches';
import { corporateCombos, officeReady, officeReadyBookingHref, officeReadyWhatsappText, rupees, type CorporateCombo, type OfficeReadyPackage } from '../data/officeReady';
import { track } from '../lib/analytics';
import { useBranch } from '../lib/branch';
import { cn } from '../lib/cn';
import { PICK_CALL, whatsappLink } from '../lib/whatsapp';

const { seo, hero, offers, packagesIntro, packages, how, corporate, faqs, faqTitle, finalCta, whatsappText } = officeReady;

/** One gentle zoom on hover, none for reduced motion. */
const ZOOM = 'transition-transform duration-300 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100';
const CTA = 'min-h-12 w-full px-3 text-sm sm:text-base';

/** The packages' call-to-action pair: Call now (filled, first) and WhatsApp (outlined, second). */
function ContactButtons({ message, className }: { message: string; className?: string }) {
  return (
    <div className={cn('grid grid-cols-2 gap-3', className)}>
      <Button href={PICK_CALL} variant="primary" arrow={false} className={CTA}>
        <Phone aria-hidden className="size-5" />
        Call now
      </Button>
      <Button href={whatsappLink(message)} variant="outline" external arrow={false} className={CTA}>
        <WhatsAppIcon className="size-5" />
        WhatsApp
      </Button>
    </div>
  );
}

/** Claim Your Offer (to the combo cards) and WhatsApp, on a burgundy background. */
function ClaimButtons({ className }: { className?: string }) {
  return (
    <div className={cn('grid gap-3 sm:grid-cols-2', className)}>
      <Button href="#corporate-offers" variant="light" arrow={false} className={cn(CTA, 'text-base md:text-base')}>
        Claim Your Offer
        <ArrowRight aria-hidden className="size-4" />
      </Button>
      <Button href={whatsappLink(whatsappText)} variant="outlineLight" external arrow={false} className={cn(CTA, 'text-base md:text-base')}>
        <WhatsAppIcon className="size-5" />
        WhatsApp
      </Button>
    </div>
  );
}

/** A hero tile: photo, then the offer under it (never over the photo). The whole tile is one link to the combo's card. */
function OfferTile({ combo, index }: { combo: CorporateCombo; index: number }) {
  return (
    <a
      href={`#${combo.id}`}
      data-primary-cta
      onClick={() => track('office_ready_package_click', { package: combo.id, category: combo.category, placement: 'hero_tile' })}
      className="group block overflow-hidden rounded-card border border-gold/60 bg-cream text-ink shadow-lift"
    >
      <span className="block overflow-hidden">
        <Picture
          image={combo.image}
          eager
          priority={index === 0}
          sizes="(min-width:1024px) 17rem, 46vw"
          className={cn('aspect-[4/5] w-full object-cover', combo.focus, ZOOM)}
        />
      </span>
      <span className="block border-t-2 border-gold px-3 py-3 sm:px-4">
        <span className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5">
          <span className="whitespace-nowrap font-display text-2xl font-medium leading-none lg:text-[1.75rem]">{combo.label}</span>
          <span className="whitespace-nowrap rounded-full bg-gold px-2.5 py-1.5 text-sm font-bold leading-none">{combo.percent}% OFF</span>
        </span>
        <span className="mt-2 flex flex-wrap items-baseline gap-x-2">
          <span className="whitespace-nowrap text-[1.625rem] font-bold leading-tight text-berrydark lg:text-3xl">{rupees(combo.price)}</span>{' '}
          <s className="whitespace-nowrap text-sm text-muted sm:text-base">{rupees(combo.total)}</s>
        </span>
        <span className="mt-1 flex flex-wrap items-center justify-between gap-x-2 text-sm">
          <span className="whitespace-nowrap text-muted">{combo.items.length} services</span>
          <span className="whitespace-nowrap font-semibold text-success">Save {rupees(combo.saving)}</span>
        </span>
      </span>
    </a>
  );
}

/** One package: photo, name, one line, what's included, then Call now, WhatsApp and a "Book online" link. */
function PackageCard({ pkg, salonId }: { pkg: OfficeReadyPackage; salonId: string }) {
  return (
    <article id={pkg.id} aria-labelledby={`${pkg.id}-title`} className="group flex h-full scroll-mt-32 flex-col overflow-hidden rounded-card border border-ink/10 bg-white shadow-soft">
      <div className="overflow-hidden">
        <Picture image={pkg.image} sizes="(min-width:768px) 28rem, 92vw" className={cn('aspect-[4/3] w-full object-cover md:aspect-[4/5]', pkg.focus, ZOOM)} />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-7">
        <h3 id={`${pkg.id}-title`} className="font-display text-3xl font-medium leading-tight text-ink">{pkg.title}</h3>
        {pkg.duration && (
          <p className="mt-2 flex items-center gap-1.5 text-sm text-muted">
            <Clock aria-hidden className="size-4" />
            {pkg.duration}
          </p>
        )}
        <p className="mt-2 text-base leading-relaxed text-muted">{pkg.description}</p>
        <ul className="mt-4 grid gap-1.5 border-t border-ink/10 pt-4 sm:gap-2.5 sm:pt-5" aria-label={`${pkg.title} includes`}>
          {pkg.includes.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-base text-ink">
              <Check aria-hidden className="mt-1 size-4 shrink-0 text-berry" />
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-6">
          <ContactButtons message={officeReadyWhatsappText(pkg)} />
          <a
            href={officeReadyBookingHref(pkg, salonId)}
            onClick={() => track('office_ready_package_click', { package: pkg.id, category: pkg.category, placement: 'package_card' })}
            className="mx-auto mt-2 flex min-h-11 w-fit items-center text-sm font-medium text-berry underline underline-offset-4 hover:text-ink"
          >
            Book online
          </a>
        </div>
      </div>
    </article>
  );
}

/** /office-ready-packages, the corporate offer: the two combos and their bills first, then the packages, teams and salons. */
export default function OfficeReadyPage() {
  // The visitor's salon, when they have chosen one (salon cards, booking): booking opens with it selected.
  const salonId = useBranch() ?? '';

  return (
    // 16px at the sides on every phone.
    <div className="max-md:[--gutter:1rem]">
      <section data-cta="office_ready_hero" className="bg-gradient-to-br from-plum to-berrydark pb-10 pt-header-sm text-cream lg:pb-12 lg:pt-[calc(theme(spacing.header)+3.5rem)]">
        <div className="container-site grid gap-7 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-6">
            <div className="[&_[aria-current]]:text-cream [&_a:hover]:text-gold [&_ol]:text-cream/80">
              <Breadcrumbs trail={[{ label: 'Home', href: '/' }, { label: 'Offers', href: '/offers' }]} current={seo.crumb} />
            </div>
            <Eyebrow tone="dark" className="mt-3 lg:mt-4">{hero.eyebrow}</Eyebrow>
            <h1 className="mt-2 text-balance font-display text-4xl font-medium leading-[1.05] sm:text-5xl lg:text-hero">{hero.title}</h1>
            <p className="mt-3 text-balance text-xl font-bold leading-snug text-gold sm:text-2xl">{hero.lead}</p>
            <p className="mt-2 max-w-md text-base leading-relaxed text-cream/90 sm:text-lg">{hero.text}</p>
            <ClaimButtons className="mt-5 max-w-md lg:mt-7" />
            <p className="mt-5 hidden items-center gap-2 text-sm lg:flex">
              <Star aria-hidden className="size-4 shrink-0 fill-gold text-gold" />
              {ratingHeadline}
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="grid max-w-xl grid-cols-2 gap-3 sm:gap-5 lg:ml-auto">
              {corporateCombos.map((combo, i) => (
                <OfferTile key={combo.id} combo={combo} index={i} />
              ))}
            </div>
            <p className="mt-4 flex items-center gap-2 text-sm lg:hidden">
              <Star aria-hidden className="size-4 shrink-0 fill-gold text-gold" />
              {ratingHeadline}
            </p>
          </div>
        </div>
      </section>

      <Section tone="tint" id="corporate-offers" className="scroll-mt-16 lg:scroll-mt-20">
        <div data-cta="office_ready_corporate">
          <SectionHeader eyebrow={offers.eyebrow} title={offers.title} align="center" />
          <p className="mt-2.5 text-base text-muted sm:mt-4 sm:text-center">{offers.text}</p>
          <ul className="mx-auto mt-8 grid max-w-5xl gap-6 md:grid-cols-2 lg:mt-10 lg:gap-8">
            {corporateCombos.map((combo) => (
              <li key={combo.id} className="min-w-0">
                <ComboCard combo={combo} salonId={salonId} />
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="white" id="how-to-claim">
        <div data-cta="office_ready_how" className="mx-auto max-w-5xl">
          <h2 className="heading text-balance text-ink md:text-center">{how.title}</h2>
          <ol className="mt-6 grid gap-4 md:mt-10 md:grid-cols-3 md:gap-8">
            {how.steps.map((step, i) => (
              <li key={step.title} className="flex gap-4 border-t border-gold pt-4 md:block md:text-center">
                <span className="font-display text-4xl font-medium lining-nums leading-none text-berry md:text-5xl">{i + 1}</span>
                <span className="block md:mt-3">
                  <span className="block text-lg font-semibold leading-snug text-ink">{step.title}</span>
                  <span className="mt-0.5 block text-base text-muted">{step.text}</span>
                </span>
              </li>
            ))}
          </ol>
          <div className="mt-7 md:mt-10 md:text-center">
            <Button href={bookingHref('', salonId)} className="min-h-12 w-full text-base md:w-auto md:px-8 md:text-base">Book Appointment</Button>
          </div>
        </div>
      </Section>

      <Section tone="tint" id="packages" className="scroll-mt-20">
        <div data-cta="office_ready_packages">
          <SectionHeader eyebrow={packagesIntro.eyebrow} title={packagesIntro.title} text={packagesIntro.text} align="center" />
          <ul className="mx-auto mt-10 grid max-w-4xl gap-6 md:grid-cols-2 lg:gap-8">
            {packages.map((pkg) => (
              <li key={pkg.id}>
                <PackageCard pkg={pkg} salonId={salonId} />
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-xl text-base sm:mx-auto sm:mt-8 sm:text-center text-muted">{packagesIntro.note}</p>
        </div>
      </Section>

      <WhyXing tone="cream" compact />

      <Reviews />

      <section id="corporate" data-cta="office_ready_team" aria-labelledby="corporate-title" className="scroll-mt-20 bg-ink py-14 text-cream lg:py-20">
        <div className="container-site">
          <div className="mx-auto max-w-3xl">
            <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-gold">
              <Briefcase aria-hidden className="size-4" />
              {corporate.eyebrow}
            </p>
            <h2 id="corporate-title" className="mt-3 text-balance font-display text-3xl font-medium leading-tight sm:text-5xl">{corporate.title}</h2>
            <p className="mt-4 text-base text-cream/80 sm:text-lg">{corporate.text}</p>
            <div id="corporate-enquiry" className="mt-8 scroll-mt-24">
              <QuickEnquiry type="corporate" services={corporate.interests} serviceLabel="Interested in" submitLabel={corporate.cta} source="Office Ready page — corporate enquiry" />
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm">
                <a href={whatsappLink(corporate.whatsappText)} aria-label={`Or WhatsApp us, ${getContact().whatsappName}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 font-medium text-cream underline underline-offset-4 hover:text-gold">
                  <WhatsAppIcon className="size-4" />
                  Or WhatsApp us
                </a>
                <a href={corporate.giftCards.href} className="inline-flex min-h-11 items-center font-medium text-cream underline underline-offset-4 hover:text-gold">
                  {corporate.giftCards.label}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BranchesSection id="locations" tone="cream" compact />

      <Section tone="tint" id="faq">
        <FAQAccordion title={faqTitle} items={faqs} askHref={whatsappLink('Hi Xing! I have a question about the corporate offers.')} idPrefix="office-faq" />
      </Section>

      <section data-cta="office_ready_final" aria-labelledby="office-final-title" className="bg-berry py-14 text-center text-cream lg:py-20">
        <div className="container-site">
          <h2 id="office-final-title" className="mx-auto max-w-2xl text-balance font-display text-4xl font-medium leading-tight sm:text-5xl">{finalCta.title}</h2>
          <ClaimButtons className="mx-auto mt-7 max-w-md" />
        </div>
      </section>
    </div>
  );
}
