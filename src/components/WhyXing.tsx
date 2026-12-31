import type { ComponentType } from 'react';
import { Gem, Globe, HeartHandshake, MessagesSquare, Scissors, ShieldCheck, type LucideProps } from 'lucide-react';
import { whyXing, type WhyXingIcon } from '../data/whyXing';
import { cn } from '../lib/cn';

const ICON: Record<WhyXingIcon, ComponentType<LucideProps>> = {
  consult: MessagesSquare,
  global: Globe,
  expert: Scissors,
  product: Gem,
  care: HeartHandshake,
  hygiene: ShieldCheck,
};

interface WhyXingProps {
  heading?: string;
  tone?: 'blush' | 'cream';
  /** One salon's own features, as a chip row under the promises. */
  atThisSalon?: string[];
  /** Less space and smaller icons from 768px; the words are the same. */
  compact?: boolean;
}

/**
 * The six Xing promises (data/whyXing.ts), the same on every page and shown once per page. Plain HTML and CSS, never
 * animated in: the build also writes it into the category pages and the three offer pages without any script. Nothing
 * here is under 13px, and only utility classes and `heavy` are used, as the offer pages get just those
 * (lib/whyXingHtml.ts).
 */
export function WhyXing({ heading = whyXing.heading, tone = 'blush', atThisSalon, compact = false }: WhyXingProps) {
  return (
    <section id="why-xing" data-why-xing="" aria-labelledby="why-xing-title" className={cn(compact ? 'relative py-8 md:py-12' : 'relative py-8 md:py-section', tone === 'blush' ? 'bg-blush' : 'bg-cream')}>
      <div className="mx-auto w-full max-w-site px-gutter">
        <div className="max-w-3xl md:mx-auto md:text-center">
          <p className="text-sm font-medium uppercase leading-snug tracking-[0.22em] text-berry">{whyXing.eyebrow}</p>
          <h2 id="why-xing-title" className="mt-1 text-balance font-display text-h2 font-medium lining-nums text-ink md:mt-3">
            {heading}
          </h2>
          <p className="heavy mt-1.5 text-balance text-[1.0625rem] leading-snug tracking-[-0.02em] text-ink max-[389px]:tracking-[-0.04em] md:mt-3 md:tracking-normal md:text-[1.375rem]">{whyXing.vision}</p>
        </div>

        <ul className={cn('m-0 mt-5 grid list-none grid-cols-2 gap-3 p-0 md:grid-cols-3 md:gap-x-8', compact ? 'md:mt-8 md:gap-y-6' : 'md:mt-12 md:gap-y-12')}>
          {whyXing.items.map((item) => {
            const Icon = ICON[item.icon];
            return (
              <li key={item.title} className="min-w-0 md:text-center">
                <Icon aria-hidden className={cn('block size-6 text-berry md:mx-auto', compact ? 'md:size-8' : 'md:size-10')} strokeWidth={1.5} />
                <h3 className="heavy mt-1.5 text-balance text-[1rem] leading-[1.2] text-ink md:mt-4 md:text-[1.125rem] lg:text-[1.25rem]">{item.title}</h3>
                <p className="mt-0.5 text-balance text-[0.8125rem] leading-[1.35] text-muted md:mt-1.5 md:text-[0.9375rem]">{item.text}</p>
              </li>
            );
          })}
        </ul>

        {atThisSalon && atThisSalon.length > 0 && (
          <div className="mt-5 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-2">
            <h3 className="font-display sm:mr-1 text-lg font-medium text-ink">At This Salon</h3>
            <ul className="-mx-gutter m-0 mt-2 flex list-none gap-2 overflow-x-auto p-0 px-gutter [scrollbar-width:none] sm:mx-0 sm:mt-0 sm:flex-wrap sm:justify-center sm:px-0">
              {atThisSalon.map((fact) => (
                <li key={fact} className="shrink-0 whitespace-nowrap rounded-full border border-solid border-berry/15 bg-white px-3 py-1.5 text-[0.8125rem] leading-snug text-berrydark">
                  {fact}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
