import { footer, transformations } from '../data/content';
import { beforeAfter } from '../data/media';
import { BeforeAfterRow } from './BeforeAfter';
import { ArrowLink } from './ui/Button';
import { Reveal } from './ui/Primitives';
import { SectionHeader } from './service/SectionHeader';

const INSTAGRAM_URL = footer.socials[0].href;

/**
 * Home page: the transformations and the before & after comparisons as one section, 8 photos at most (4 pairs),
 * with the link to more on Instagram.
 */
export function HomeResults() {
  return (
    <section id="transformations" className="scroll-mt-24 bg-cream py-section">
      <div className="container-site">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-5">
            <SectionHeader eyebrow={beforeAfter.eyebrow} title="Real Clients, Real Results" text="Photographed in our salons, on the day." />
            <ArrowLink href={INSTAGRAM_URL} external className="hidden lg:inline-flex">
              {transformations.cta}
            </ArrowLink>
          </div>
        </Reveal>
        <div className="mt-8">
          <BeforeAfterRow pairs={beforeAfter.pairs.slice(0, 4)} className="md:grid-cols-2 md:gap-6 lg:grid-cols-4" />
        </div>
        <div className="mt-8 text-center lg:hidden">
          <ArrowLink href={INSTAGRAM_URL} external>
            {transformations.cta}
          </ArrowLink>
        </div>
      </div>
    </section>
  );
}
