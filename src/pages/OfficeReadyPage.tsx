import { ArrowRight, Briefcase, Check, Clock, Phone, Star } from 'lucide-react';
import { BranchesSection } from '../components/BranchesSection';
import { QuickEnquiry } from '../components/offers/QuickEnquiry';
import { Reviews } from '../components/Reviews';
import { WhyXing } from '../components/WhyXing';
import { FAQAccordion } from '../components/service/FAQAccordion';
import { Section, SectionHeader } from '../components/service/SectionHeader';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Button } from '../components/ui/Button';
import { WhatsAppIcon } from '../components/ui/Decor';
import { Eyebrow, Picture, Reveal } from '../components/ui/Primitives';
import { getContact, ratingHeadline } from '../data/branches';
import { officeReady, officeReadyBookingHref, officeReadyWhatsappText, type OfficeReadyPackage } from '../data/officeReady';
import { track } from '../lib/analytics';
import { useBranch } from '../lib/branch';
import { cn } from '../lib/cn';
import { PICK_CALL, whatsappLink } from '../lib/whatsapp';

const { seo, hero, packagesIntro, packages, how, corporate, faqs, faqTitle, finalCta, whatsappText } = officeReady;

/** One gentle zoom on hover, none for reduced motion. */
const ZOOM = 'transition-transform duration-300 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100';
const CTA = 'min-h-12 w-full px-3 text-sm sm:text-base';

/**
 * The page's one call-to-action pair: Call now (filled, first) and WhatsApp (outlined, second). `dark` swaps the
 * colours for the berry section so they stay readable; the order, words and icons never change.
 */
function ContactButtons({ message, dark = false, className }: { message: string; dark?: boolean; className?: string }) {
  return (
    <div className={cn('grid grid-cols-2 gap-3', className)}>
      <Button href={PICK_CALL} variant={dark ? 'light' : 'primary'} arrow={false} className={CTA}>
        <Phone aria-hidden className="size-5" />
        Call now
      </Button>
      <Button href={whatsappLink(message)} variant={dark ? 'outlineLight' : 'outline'} external arrow={false} className={CTA}>
        <WhatsAppIcon className="size-5" />
        WhatsApp
      </Button>
    </div>
  );
}

/** A hero tile: the whole photo and its label are one link to the package card. */
function HeroTile({ pkg, index }: { pkg: OfficeReadyPackage; index: number }) {
  return (
    <a
      href={`#${pkg.id}`}
      data-primary-cta
      onClick={() => track('office_ready_package_click', { package: pkg.id, category: pkg.category, placement: 'hero_tile' })}
      className="group block overflow-hidden rounded-card border border-ink/10 bg-white shadow-soft transition-shadow hover:shadow-lift"
    >
      <span className="block overflow-hidden">
        <Picture
          image={hero.images[index]}
          eager
          priority={index === 0}
          sizes="(min-width:1024px) 17rem, 46vw"
          className={cn('aspect-[4/5] w-full object-cover', hero.focus[index], ZOOM)}
        />
      </span>
      <span className="flex items-center justify-between gap-2 border-t border-ink/10 px-3 py-3 sm:px-4">
        <span>
          <span className="block font-display text-2xl font-medium leading-none text-ink sm:text-3xl">{pkg.label}</span>
          <span className="mt-1 block text-sm font-semibold text-berry sm:text-base">{pkg.price}</span>
        </span>
        <ArrowRight aria-hidden className="size-5 shrink-0 text-berry transition-transform group-hover:translate-x-0.5" />
      </span>
    </a>
  );
}

/** One package: photo, name, price, one line, what's included, then Call now, WhatsApp and a "Book online" link. */
function PackageCard({ pkg, salonId }: { pkg: OfficeReadyPackage; salonId: string }) {
  return (
    <article id={pkg.id} aria-labelledby={`${pkg.id}-title`} className="group flex h-full scroll-mt-32 flex-col overflow-hidden rounded-card border border-ink/10 bg-white shadow-soft">
      <div className="overflow-hidden">
        <Picture image={pkg.image} sizes="(min-width:768px) 28rem, 92vw" className={cn('aspect-[4/3] w-full object-cover md:aspect-[4/5]', pkg.focus, ZOOM)} />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-7">
        <h3 id={`${pkg.id}-title`} className="font-display text-3xl font-medium leading-tight text-ink">{pkg.title}</h3>
        <p className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1">
          {pkg.price && <span className="text-3xl font-semibold text-berry">{pkg.price}</span>}
          {pkg.duration && (
            <span className="inline-flex items-center gap-1.5 text-sm text-muted">
              <Clock aria-hidden className="size-4" />
              {pkg.duration}
            </span>
          )}
        </p>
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

/** /office-ready-packages: pick a package on the first screen, then call or WhatsApp. Companies enquire below. */
export default function OfficeReadyPage() {
  // The visitor's salon, when they have chosen one (salon cards, booking): booking opens with it selected.
  const salonId = useBranch() ?? '';

  return (
    <>
      <section data-cta="office_ready_hero" className="bg-blush pb-10 pt-header-sm lg:pb-20 lg:pt-header">
        <div className="container-site grid gap-6 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="lg:col-span-6">
            <Breadcrumbs trail={[{ label: 'Home', href: '/' }, { label: 'Offers', href: '/offers' }]} current={seo.crumb} />
            <Eyebrow className="mt-3">{hero.eyebrow}</Eyebrow>
            <h1 className="mt-2 text-balance font-display text-4xl font-medium leading-[1.05] text-ink sm:text-5xl lg:text-hero">{hero.title}</h1>
            <p className="mt-3 max-w-md text-base leading-relaxed text-muted sm:text-lg">{hero.text}</p>
            {/* Phones have the sticky bar for these. */}
            <ContactButtons message={whatsappText} className="mt-8 hidden max-w-md md:grid" />
            <p className="mt-6 hidden items-center gap-2 text-sm text-ink lg:flex">
              <Star aria-hidden className="size-4 shrink-0 fill-gold text-gold" />
              {ratingHeadline}
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="grid max-w-xl grid-cols-2 gap-3 sm:gap-5 lg:ml-auto">
              {packages.map((pkg, i) => (
                <HeroTile key={pkg.id} pkg={pkg} index={i} />
              ))}
            </div>
            <p className="mt-4 flex items-center gap-2 text-sm text-ink lg:hidden">
              <Star aria-hidden className="size-4 shrink-0 fill-gold text-gold" />
              {ratingHeadline}
            </p>
          </div>
        </div>
      </section>

      <Section tone="white" id="packages" className="scroll-mt-20">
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

      <Section tone="tint">
        {/* Phones: the photo beside the steps. From 768px: the photo on the left, everything else on the right. */}
        <div data-cta="office_ready_how" className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-x-5 gap-y-6 md:grid-cols-2 md:grid-rows-[1fr_auto_auto_1fr] md:gap-x-16">
          <h2 className="heading col-span-2 text-balance text-ink md:col-span-1 md:col-start-2 md:row-start-2">{how.title}</h2>
          <Reveal className="group overflow-hidden rounded-card md:row-span-4 md:row-start-1 md:self-center">
            <Picture image={how.photo.image} sizes="(min-width:768px) 28rem, 36vw" className={cn('aspect-[3/4] w-full object-cover md:aspect-[4/5]', how.photo.focus, ZOOM)} />
          </Reveal>
          <ol className="grid gap-4 md:col-start-2 md:row-start-3 md:gap-6">
            {how.steps.map((step, i) => (
              <li key={step.title} className="flex gap-3 border-t border-ink/10 pt-3 md:gap-4 md:pt-5">
                <span className="font-display text-2xl leading-none text-berry md:text-3xl">{i + 1}</span>
                <span>
                  <span className="block text-base font-semibold text-ink md:text-lg">{step.title}</span>
                  <span className="mt-0.5 block text-base text-muted">{step.text}</span>
                </span>
              </li>
            ))}
          </ol>
          <ContactButtons message={whatsappText} className="col-span-2 max-w-md md:col-span-1 md:col-start-2 md:row-start-4 md:self-start" />
        </div>
      </Section>

      <WhyXing tone="cream" />

      <Reviews />

      <section id="corporate" data-cta="office_ready_corporate" aria-labelledby="corporate-title" className="scroll-mt-20 bg-ink py-14 text-cream lg:py-24">
        <div className="container-site grid gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-gold">
              <Briefcase aria-hidden className="size-4" />
              {corporate.eyebrow}
            </p>
            <h2 id="corporate-title" className="mt-3 text-balance font-display text-3xl font-medium leading-tight sm:text-5xl">{corporate.title}</h2>
            <p className="mt-4 max-w-md text-base text-cream/80">{corporate.text}</p>
            <Picture image={corporate.photo.image} sizes="(min-width:1024px) 35rem, 92vw" className={cn('mt-8 aspect-[16/10] w-full max-w-xl rounded-card object-cover', corporate.photo.focus)} />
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
          <div id="corporate-enquiry" className="scroll-mt-24 lg:col-span-6 lg:self-center">
            <QuickEnquiry type="corporate" services={corporate.interests} serviceLabel="Interested in" submitLabel={corporate.cta} source="Office Ready page — corporate enquiry" />
          </div>
        </div>
      </section>

      <BranchesSection id="locations" tone="cream" compact />

      <Section tone="tint" id="faq">
        <FAQAccordion title={faqTitle} items={faqs} askHref={whatsappLink('Hi Xing! I have a question about Office Ready packages.')} idPrefix="office-faq" />
      </Section>

      <section data-cta="office_ready_final" aria-labelledby="office-final-title" className="bg-berry py-14 text-center text-cream lg:py-20">
        <div className="container-site">
          <h2 id="office-final-title" className="mx-auto max-w-2xl text-balance font-display text-4xl font-medium leading-tight sm:text-5xl">{finalCta.title}</h2>
          <ContactButtons message={whatsappText} dark className="mx-auto mt-7 max-w-md" />
        </div>
      </section>
    </>
  );
}
