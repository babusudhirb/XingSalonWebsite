import { useContext } from 'react';
import type { BeforeAfterPair } from '../data/media';
import { cn } from '../lib/cn';
import { serviceHref } from '../lib/route';
import { Picture } from './ui/Primitives';
import { CardPhase, SnapRow } from './ui/SnapRow';

/** Before for 2s; then the 0.4s fade and After for 2s. Then the row moves on. */
const PHASES = [2000, 2400] as const;
const PHOTO = 'h-full w-full object-cover';
const LABEL = 'absolute left-3 top-3 rounded-full px-3 py-1 text-[0.875rem] font-bold leading-snug text-white';

/** Two photos of the same client in one square frame. The After photo fades in over the Before one, label and all. */
function BeforeAfter({ pair, sizes }: { pair: BeforeAfterPair; sizes: string }) {
  const after = useContext(CardPhase) === 1;
  return (
    <figure className="flex h-full flex-col">
      {/* Reduced motion: both photos side by side instead. */}
      <div data-before-after={after ? 'after' : 'before'} className="relative aspect-square overflow-hidden rounded-card bg-blush shadow-soft motion-reduce:grid motion-reduce:aspect-[3/2] motion-reduce:grid-cols-2 motion-reduce:gap-0.5">
        <div data-side="before" className="absolute inset-0 motion-reduce:relative">
          <Picture image={{ ...pair.before, alt: `Before: ${pair.caption}` }} sizes={sizes} className={PHOTO} />
          <span aria-hidden className={cn(LABEL, 'bg-ink/75')}>
            Before
          </span>
        </div>
        <div data-side="after" className={cn('absolute inset-0 transition-opacity duration-[400ms] ease-linear motion-reduce:relative motion-reduce:opacity-100 motion-reduce:transition-none', !after && 'opacity-0')}>
          <Picture image={{ ...pair.after, alt: `After: ${pair.caption}` }} sizes={sizes} className={PHOTO} />
          <span aria-hidden className={cn(LABEL, 'bg-berry/95')}>
            After
          </span>
        </div>
      </div>
      <figcaption className="mt-3">
        <span className="block text-[0.9375rem] font-medium leading-snug text-ink">{pair.caption}</span>
        <a href={serviceHref(pair.slug)} className="-mb-2 inline-flex min-h-11 items-center text-[0.8125rem] font-medium text-berry underline-offset-4 hover:underline">
          {pair.service}
        </a>
      </figcaption>
    </figure>
  );
}

/** Before & after results: a sliding row on phones, a grid from tablet up. One card at a time shows its two photos. */
export function BeforeAfterRow({ pairs, className }: { pairs: readonly BeforeAfterPair[]; className: string }) {
  return (
    <SnapRow phases={PHASES} className={className}>
      {pairs.map((pair) => (
        <BeforeAfter key={pair.before.src} pair={pair} sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 85vw" />
      ))}
    </SnapRow>
  );
}
