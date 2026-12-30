import { Children, createContext, useEffect, type MouseEvent, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useAutoCarousel } from '../../hooks/useAutoCarousel';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { cn } from '../../lib/cn';

interface SnapRowProps {
  children: ReactNode;
  /** Grid columns from tablet up, e.g. "md:grid-cols-4". Ignored by a `carousel` row. */
  className?: string;
  /** Card width while the row swipes: on phones, leave 10-15% of the screen for the next one. */
  itemWidth?: string;
  /** Slide to the next card by itself every this many milliseconds, without end (see useAutoCarousel). */
  autoPlayMs?: number;
  /** Steps each card goes through before the row moves on, in milliseconds. A card reads its step from CardPhase. */
  phases?: readonly number[];
  /** Stay a sliding row on every screen size, with arrows from tablet up, instead of becoming a grid. */
  carousel?: boolean;
  /** Names the row for screen readers when it is a carousel. */
  label?: string;
  /** The card the row opens on. */
  startIndex?: number;
}

/** The step a card is at in a row with `phases`; 0 for every card but the active one. */
export const CardPhase = createContext(0);

const ARROW =
  'grid size-11 place-items-center rounded-full border border-berry/30 text-berry transition-colors duration-200 hover:bg-berry hover:text-cream motion-reduce:transition-none';

/** A click on a clone, which is inert, goes to the same link or button in the real card. */
function clickThrough(e: MouseEvent<HTMLUListElement>) {
  if (e.target !== e.currentTarget) return;
  const inside = (el: Element) => {
    const r = el.getBoundingClientRect();
    return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
  };
  const clone = [...e.currentTarget.children].find((li) => li.hasAttribute('data-clone') && inside(li));
  if (!clone) return;
  const targets = [...clone.querySelectorAll('a, button')];
  // A card that is one big link has its link's hit area stretched over it, so it counts as hit anywhere.
  const hit = targets.findIndex(inside);
  const real = e.currentTarget.querySelector(`[data-card="${clone.getAttribute('data-clone')}"]`);
  if (hit < 0 && targets.length > 1) return;
  (real?.querySelectorAll('a, button')[Math.max(0, hit)] as HTMLElement | undefined)?.click();
}

/**
 * A row of cards that snaps card by card. Default: swipeable on phones, with the next card peeking in, and a normal
 * grid from tablet up (one or two cards simply stack on phones). `carousel`: a sliding row at every size.
 */
export function SnapRow({ children, className, itemWidth = 'w-[88%]', autoPlayMs, phases, carousel = false, label, startIndex = 0 }: SnapRowProps) {
  const items = Children.toArray(children);
  const swipes = carousel || items.length > 2;
  const isPhone = !useMediaQuery('(min-width: 768px)');
  const loop = swipes && (carousel || isPhone);
  // Phones show one card and a bit; wider carousels up to three and a bit.
  const clones = carousel ? 4 : 2;
  const { track, looping, move, active, phase } = useAutoCarousel({ interval: autoPlayMs, phases, count: items.length, clones, loop, enabled: loop || !!phases });

  // Open on the chosen card, without animating there.
  useEffect(() => {
    const el = track.current;
    const card = el?.children[startIndex] as HTMLElement | undefined;
    if (el && card && startIndex) el.scrollTo({ left: card.offsetLeft - (el.children[0] as HTMLElement).offsetLeft, behavior: 'instant' });
  }, [startIndex, track]);

  const step = (by: number) => {
    const el = track.current;
    if (!el || el.children.length < 2) return;
    if (looping && move.current) return move.current(by);
    const width = (el.children[1] as HTMLElement).offsetLeft - (el.children[0] as HTMLElement).offsetLeft;
    el.scrollBy({ left: by * width, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  };

  const card = (i: number, clone?: string) => (
    <li
      key={clone ?? i}
      {...(clone ? ({ 'data-clone': i, 'aria-hidden': true, inert: '' } as object) : { 'data-card': i })}
      className={cn(swipes && `${itemWidth} shrink-0 snap-start`, !carousel && 'md:w-auto')}
    >
      <CardPhase.Provider value={i === active ? phase : 0}>{items[i]}</CardPhase.Provider>
    </li>
  );
  /** `clones` cards that carry on from the row's end (side 0) or run up to its start (side -1). */
  const copies = (side: 0 | -1) => looping && Array.from({ length: clones }, (_, n) => card((((n + side * clones) % items.length) + items.length) % items.length, `${side}:${n}`));

  return (
    <div className="min-w-0" {...(carousel && { role: 'group', 'aria-roledescription': 'carousel', 'aria-label': label })}>
      <ul
        data-swipe={swipes || undefined}
        ref={track}
        onClick={looping ? clickThrough : undefined}
        className={cn(
          // `relative` keeps screen-reader-only labels inside the cards within the row. Without it they are
          // placed against the page, and those in off-screen cards make the whole page wider than the phone.
          'relative gap-4',
          swipes && 'no-scrollbar flex snap-x snap-mandatory overflow-x-auto [overflow-anchor:none]',
          carousel
            ? // The padding leaves room for the cards' shadows inside the clipped row.
              cn('pb-3', itemWidth !== 'w-full' && '-mx-gutter scroll-px-gutter px-gutter md:mx-0 md:scroll-px-0 md:px-0')
            : cn('md:grid', swipes ? '-mx-gutter scroll-px-gutter px-gutter pb-1 md:mx-0 md:overflow-visible md:px-0 md:pb-0' : 'flex flex-col'),
          !carousel && className,
        )}
      >
        {copies(-1)}
        {items.map((_, i) => card(i))}
        {copies(0)}
      </ul>
      {carousel && items.length > 1 && (
        <div className="mt-2 hidden justify-center gap-3 md:flex">
          <button type="button" aria-label="Previous" onClick={() => step(-1)} className={ARROW}>
            <ChevronLeft aria-hidden className="size-5" />
          </button>
          <button type="button" aria-label="Next" onClick={() => step(1)} className={ARROW}>
            <ChevronRight aria-hidden className="size-5" />
          </button>
        </div>
      )}
    </div>
  );
}
