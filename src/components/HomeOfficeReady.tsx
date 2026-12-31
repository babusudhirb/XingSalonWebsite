import { ArrowRight, Briefcase } from 'lucide-react';
import { officeReadyPath } from '../data/paths';
import { officeReady } from '../data/officeReady';
import { Button } from './ui/Button';
import { Picture } from './ui/Primitives';
import { Section, SectionHeader } from './service/SectionHeader';

const [men, women] = officeReady.hero.images;
/** "For Men" and "For Women": each package's card. */
const packageLinks = officeReady.packages.map((pkg) => ({
  href: `${officeReadyPath}#${pkg.id}`,
  label: pkg.label,
}));

/** Home page introduction to XING Office Ready, using the same campaign photos as its page. */
export function HomeOfficeReady() {
  return (
    <Section tone="white" id="office-ready">
      {/* Phones: heading, photos, packages, buttons. From 1024px the photos stand beside the rest. */}
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-x-14 lg:gap-y-6">
        <SectionHeader eyebrow="XING Office Ready" title="Grooming Packages for Your Workday" text="Men's and women's packages for interviews, meetings and every office day." className="lg:col-span-6 lg:self-end" />
        <div className="grid grid-cols-2 items-start gap-3 sm:gap-4 lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1 lg:self-center">
          {[men, women].map((image) => (
            <Picture key={image.src} image={image} sizes="(min-width:1024px) 18rem, 45vw" className="aspect-portrait w-full rounded-card object-cover object-top" />
          ))}
        </div>
        <div className="lg:col-span-6 lg:self-start">
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2" aria-label="Office Ready packages">
            {packageLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="flex min-h-12 items-center justify-between gap-3 rounded-card border border-berry/25 bg-white px-4 py-3 font-semibold text-ink transition-colors hover:border-berry hover:text-berry">
                  {link.label}
                  <ArrowRight aria-hidden className="size-4 shrink-0 text-berry" />
                </a>
              </li>
            ))}
          </ul>
          <div className="cta-row mt-5">
            <Button href={`${officeReadyPath}#packages`} arrow={false}>
              Explore Packages
              <ArrowRight aria-hidden className="size-4" />
            </Button>
            <Button variant="outline" href={`${officeReadyPath}#corporate`} arrow={false}>
              <Briefcase aria-hidden className="size-4" />
              For Teams
            </Button>
          </div>
          <a href={`${officeReadyPath}#corporate-offers`} className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-berry underline-offset-4 hover:underline">
            See Corporate Offers
            <ArrowRight aria-hidden className="size-4" />
          </a>
        </div>
      </div>
    </Section>
  );
}
