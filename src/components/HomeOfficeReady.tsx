import { ArrowRight, Briefcase } from 'lucide-react';
import { officeReady, officeReadyPath } from '../data/officeReady';
import { Button } from './ui/Button';
import { Picture } from './ui/Primitives';
import { Section, SectionHeader } from './service/SectionHeader';

const [men, women] = officeReady.hero.images;
/** "For Men, from ₹1,999": each package, with its price from the data. */
const packageLinks = officeReady.packages.map((pkg) => ({
  href: `${officeReadyPath}#${pkg.id}`,
  label: `For ${pkg.category === 'men' ? 'Men' : 'Women'}${pkg.price ? `, ${pkg.price.replace(/^From/, 'from')}` : ''}`,
}));

/** Home page introduction to XING Office Ready, using the same campaign photos as its page. */
export function HomeOfficeReady() {
  return (
    <Section tone="white" id="office-ready" className="scroll-mt-20">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <SectionHeader eyebrow="XING Office Ready" title="Grooming Packages for Your Workday" text="Men's and women's packages for interviews, meetings and every office day." />
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2" aria-label="Office Ready packages">
            {packageLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="flex min-h-12 items-center justify-between gap-3 rounded-card border border-berry/25 bg-white px-4 py-3 font-semibold text-ink transition-colors hover:border-berry hover:text-berry">
                  {link.label}
                  <ArrowRight aria-hidden className="size-4 shrink-0 text-berry" />
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={`${officeReadyPath}#packages`} arrow={false} className="min-w-0 flex-1 sm:flex-none">
              Explore Packages
              <ArrowRight aria-hidden className="size-4" />
            </Button>
            <Button variant="outline" href={`${officeReadyPath}#corporate`} arrow={false} className="min-w-0 flex-1 sm:flex-none">
              <Briefcase aria-hidden className="size-4" />
              For Teams
            </Button>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-6">
          {[men, women].map((image, i) => (
            <Picture key={image.src} image={image} sizes="(min-width:1024px) 18rem, 45vw" className={`aspect-[3/4] w-full rounded-card object-cover object-top ${i === 1 ? 'mt-8' : ''}`} />
          ))}
        </div>
      </div>
    </Section>
  );
}
