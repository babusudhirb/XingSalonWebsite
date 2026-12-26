import { BadgeCheck, Briefcase, CalendarDays, Check, Clock, MapPin, MessagesSquare, Phone } from 'lucide-react';
import { BranchesSection } from '../components/BranchesSection';
import { QuickEnquiry } from '../components/offers/QuickEnquiry';
import { FAQAccordion } from '../components/service/FAQAccordion';
import { Section, SectionHeader } from '../components/service/SectionHeader';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Button } from '../components/ui/Button';
import { WhatsAppIcon } from '../components/ui/Decor';
import { Eyebrow, Picture, Reveal } from '../components/ui/Primitives';
import { officeReady, officeReadyBookingHref, officeReadyWhatsappText, type OfficeReadyPackage } from '../data/officeReady';
import { track } from '../lib/analytics';
import { useBranch } from '../lib/branch';
import { cn } from '../lib/cn';
import { PICK_CALL, whatsappLink } from '../lib/whatsapp';

const { seo, hero, packagesIntro, packages, occasions, why, corporate, faqs, faqTitle, finalCta } = officeReady;
const WHY_ICONS = [MessagesSquare, CalendarDays, BadgeCheck, MapPin];

/** One package: photo, name, price, one line, what's included, then Call now, WhatsApp and a "Book online" link. */
function PackageCard({ pkg, salonId }: { pkg: OfficeReadyPackage; salonId: string }) {
  return (
    <article id={pkg.id} aria-labelledby={`${pkg.id}-title`} className="svc-card flex h-full scroll-mt-28 flex-col overflow-hidden bg-white">
      <Picture image={pkg.image} sizes="(min-width:768px) 28rem, 90vw" className="aspect-[4/5] w-full object-cover object-top" />
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 id={`${pkg.id}-title`} className="font-display text-3xl font-medium leading-tight text-ink">{pkg.title}</h3>
        {(pkg.price || pkg.duration) && (
          <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
            {pkg.price && <span className="text-lg font-semibold text-berry">{pkg.price}</span>}
            {pkg.duration && (
              <span className="inline-flex items-center gap-1.5 text-muted">
                <Clock aria-hidden className="size-4" />
                {pkg.duration}
              </span>
            )}
          </p>
        )}
        <p className="mt-2 text-sm leading-relaxed text-muted">{pkg.description}</p>
        <ul className="mt-5 grid gap-2 border-t border-ink/10 pt-5" aria-label={`${pkg.title} includes`}>
          {pkg.includes.map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm text-ink">
              <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-berry" />
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-auto grid grid-cols-2 gap-3 pt-6">
          <Button href={PICK_CALL} arrow={false} className="w-full">
            <Phone aria-hidden className="size-4" />
            Call now
          </Button>
          <Button variant="outline" href={whatsappLink(officeReadyWhatsappText(pkg))} external arrow={false} className="w-full">
            <WhatsAppIcon className="size-4" />
            WhatsApp
          </Button>
        </div>
        <a
          href={officeReadyBookingHref(pkg, salonId)}
          onClick={() => track('office_ready_package_click', { package: pkg.id, category: pkg.category, placement: 'package_card' })}
          className="mx-auto mt-2 inline-flex min-h-11 items-center text-sm font-medium text-berry underline underline-offset-4 hover:text-ink"
        >
          Book online
        </a>
      </div>
    </article>
  );
}

/** /office-ready-packages: grooming packages for working professionals, plus enquiries from companies. */
export default function OfficeReadyPage() {
  // The visitor's salon, when they have chosen one (salon cards, booking): booking opens with it selected.
  const salonId = useBranch() ?? '';

  return (
    <>
      <section data-cta="office_ready_hero" className="overflow-hidden bg-blush pb-12 pt-header-sm lg:pb-20 lg:pt-header">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-6">
            <Breadcrumbs trail={[{ label: 'Home', href: '/' }, { label: 'Offers', href: '/offers' }]} current={seo.crumb} />
            <Eyebrow className="mt-4">{hero.eyebrow}</Eyebrow>
            <h1 className="mt-3 text-balance font-display text-hero font-medium leading-[1.02] text-ink">{hero.title}</h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted sm:text-lg">{hero.text}</p>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:max-w-md">
              <Button href="#packages" arrow={false} className="w-full">{hero.explore}</Button>
              <Button variant="outline" href={officeReadyBookingHref(undefined, salonId)} arrow={false} className="w-full">{hero.book}</Button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:col-span-6">
            {hero.images.map((image, i) => (
              <Picture
                key={image.src}
                image={image}
                eager
                priority={i === 0}
                sizes="(min-width:1024px) 24vw, 45vw"
                className={cn('aspect-[4/5] w-full rounded-card object-cover object-top shadow-lift', i === 1 && 'lg:translate-y-10')}
              />
            ))}
          </div>
        </div>
      </section>

      <Section tone="white" id="packages" className="scroll-mt-20">
        <SectionHeader eyebrow={packagesIntro.eyebrow} title={packagesIntro.title} text={packagesIntro.text} align="center" />
        <ul className="mx-auto mt-10 grid max-w-4xl gap-6 md:grid-cols-2">
          {packages.map((pkg) => (
            <li key={pkg.id}>
              <PackageCard pkg={pkg} salonId={salonId} />
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="tint">
        <SectionHeader eyebrow={occasions.eyebrow} title={occasions.title} />
        <ol className="mt-10 grid border-t border-ink/10 sm:grid-cols-2 lg:grid-cols-5">
          {occasions.items.map((item, i) => (
            <li key={item.title} className="border-b border-ink/10 py-6 sm:pr-6 lg:border-b-0 lg:border-r lg:px-6 lg:first:pl-0 lg:last:border-r-0">
              <Reveal delay={i * 0.05}>
                <span className="font-display text-3xl text-berry">0{i + 1}</span>
                <h3 className="mt-2 font-semibold text-ink">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{item.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="white">
        <SectionHeader eyebrow={why.eyebrow} title={why.title} />
        <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {why.items.map((item, i) => {
            const Icon = WHY_ICONS[i];
            return (
              <li key={item.title}>
                <span className="grid size-12 place-items-center rounded-full bg-blush text-berry">
                  <Icon aria-hidden className="size-5" />
                </span>
                <h3 className="mt-4 font-semibold text-ink">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{item.text}</p>
              </li>
            );
          })}
        </ul>
      </Section>

      <section id="corporate" data-cta="office_ready_corporate" aria-labelledby="corporate-title" className="scroll-mt-20 bg-ink py-14 text-cream lg:py-24">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-gold">
              <Briefcase aria-hidden className="size-4" />
              {corporate.eyebrow}
            </p>
            <h2 id="corporate-title" className="mt-3 font-display text-4xl font-medium leading-tight sm:text-5xl">{corporate.title}</h2>
            <p className="mt-4 max-w-md text-base text-cream/80">{corporate.text}</p>
            <Picture image={corporate.image} sizes="(min-width:1024px) 45vw, 90vw" className="mt-8 aspect-[16/10] w-full rounded-card object-cover object-[center_35%]" />
            <ul className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {corporate.items.map((item) => (
                <li key={item.title} className="border-t border-cream/15 pt-4">
                  <h3 className="font-semibold text-cream">{item.title}</h3>
                  <p className="mt-1 text-sm text-cream/70">{item.text}</p>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <a href={whatsappLink(corporate.whatsappText)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 font-medium text-cream underline underline-offset-4 hover:text-gold">
                <WhatsAppIcon className="size-4" />
                Or WhatsApp us
              </a>
              <a href={corporate.giftCards.href} className="inline-flex min-h-11 items-center font-medium text-cream underline underline-offset-4 hover:text-gold">
                {corporate.giftCards.label}
              </a>
            </div>
          </div>
          <div id="corporate-enquiry" className="scroll-mt-24 lg:col-span-6">
            <h3 className="font-display text-3xl font-medium">{corporate.formTitle}</h3>
            <p className="mb-5 mt-1 text-sm text-cream/75">{corporate.formText}</p>
            <QuickEnquiry
              type="corporate"
              services={corporate.interests}
              serviceLabel="Interested in"
              submitLabel={corporate.cta}
              source="Office Ready page — corporate enquiry"
            />
          </div>
        </div>
      </section>

      <BranchesSection id="locations" tone="cream" compact />

      <FAQAccordion title={faqTitle} items={faqs} askHref={whatsappLink('Hi Xing! I have a question about Office Ready packages.')} idPrefix="office-faq" />

      <section data-cta="office_ready_final" aria-labelledby="office-final-title" className="bg-berry py-14 text-center text-cream lg:py-20">
        <div className="container-site">
          <h2 id="office-final-title" className="mx-auto max-w-2xl text-balance font-display text-4xl font-medium leading-tight sm:text-5xl">{finalCta.title}</h2>
          <p className="mt-3 text-cream/85">{finalCta.text}</p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Button variant="light" href={officeReadyBookingHref(undefined, salonId)} arrow={false}>
              <CalendarDays aria-hidden className="size-4" />
              {finalCta.book}
            </Button>
            <Button variant="outlineLight" href={whatsappLink('Hi Xing! I’d like to book an Office Ready package.')} external arrow={false}>
              <WhatsAppIcon className="size-4" />
              WhatsApp
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
