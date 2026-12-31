import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { BeforeAfterPair } from '../data/media';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { cn } from '../lib/cn';
import { isPrerender } from '../lib/prerender';
import { serviceHref } from '../lib/route';
import { Picture } from './ui/Primitives';
import { SnapRow } from './ui/SnapRow';

/** Every card shows Before for this long, then After for this long. */
const SWAP_MS = 2000;
/** Phones: the row moves on after two full before/after turns. */
const SLIDE_EVERY_MS = 8000;
const PHOTO = 'h-full w-full object-cover';
const LABEL = 'absolute left-3 top-3 rounded-full px-3 py-1 text-[0.875rem] font-bold leading-snug text-white';

/** What every card in a row shares, loop clones included: which photo is up, and whether to fetch the photos yet. */
const Swap = createContext({ showAfter: false, near: false });

/** One timer for the whole row. It runs while any of the row is on screen and the tab is visible; touching or hovering never stops it. */
function SwapTogether({ children }: { children: ReactNode }) {
  const row = useRef<HTMLDivElement>(null);
  const [showAfter, setShowAfter] = useState(false);
  const [near, setNear] = useState(false);
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');

  useEffect(() => {
    if (isPrerender) return;
    const nearby = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setNear(true);
      nearby.disconnect();
    }, { rootMargin: '400px' });
    nearby.observe(row.current!);
    return () => nearby.disconnect();
  }, []);

  useEffect(() => {
    if (isPrerender || reduced) return;
    let timer = 0;
    let onScreen = false;
    const stop = () => {
      window.clearInterval(timer);
      timer = 0;
      setShowAfter(false);
    };
    const update = () => {
      if (!onScreen || document.hidden) stop();
      else if (!timer) timer = window.setInterval(() => setShowAfter((after) => !after), SWAP_MS);
    };
    const inView = new IntersectionObserver((entries) => {
      onScreen = entries[entries.length - 1].isIntersecting;
      update();
    });
    inView.observe(row.current!);
    document.addEventListener('visibilitychange', update);
    return () => {
      stop();
      inView.disconnect();
      document.removeEventListener('visibilitychange', update);
    };
  }, [reduced]);

  const shared = useMemo(() => ({ showAfter, near }), [showAfter, near]);
  return (
    <div ref={row} className="min-w-0">
      <Swap.Provider value={shared}>{children}</Swap.Provider>
    </div>
  );
}

/** Two photos of the same client in one square frame. The After photo fades in over the Before one, label and all. */
function BeforeAfter({ pair, sizes }: { pair: BeforeAfterPair; sizes: string }) {
  const { showAfter, near } = useContext(Swap);
  const afterSide = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  // Until its After photo is in, and decoded, a card stays on Before rather than fade to a blank.
  const after = showAfter && ready;

  useEffect(() => {
    const img = afterSide.current!.querySelector('img')!;
    let gone = false;
    const check = () => {
      if (!img.complete || !img.naturalWidth) return;
      const done = () => !gone && setReady(true);
      img.decode().then(done, done);
    };
    check();
    img.addEventListener('load', check);
    return () => {
      gone = true;
      img.removeEventListener('load', check);
    };
  }, []);

  return (
    <figure className="flex h-full flex-col">
      {/* Reduced motion: both photos side by side instead. */}
      <div data-before-after={after ? 'after' : 'before'} className="relative aspect-square overflow-hidden rounded-card bg-blush shadow-soft motion-reduce:grid motion-reduce:aspect-[3/2] motion-reduce:grid-cols-2 motion-reduce:gap-0.5">
        <div data-side="before" className="absolute inset-0 motion-reduce:relative">
          <Picture image={{ ...pair.before, alt: `Before: ${pair.caption}` }} eager={near} sizes={sizes} className={PHOTO} />
          <span aria-hidden className={cn(LABEL, 'bg-ink/75')}>
            Before
          </span>
        </div>
        <div ref={afterSide} data-side="after" className={cn('absolute inset-0 transition-opacity duration-[400ms] ease-linear motion-reduce:relative motion-reduce:opacity-100 motion-reduce:transition-none', !after && 'opacity-0')}>
          <Picture image={{ ...pair.after, alt: `After: ${pair.caption}` }} eager={near} sizes={sizes} className={PHOTO} />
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

/** Before & after results: a sliding row on phones, a grid from tablet up. All cards swap their photos together. */
export function BeforeAfterRow({ pairs, className }: { pairs: readonly BeforeAfterPair[]; className: string }) {
  return (
    <SwapTogether>
      <SnapRow autoPlayMs={SLIDE_EVERY_MS} className={className}>
        {pairs.map((pair) => (
          <BeforeAfter key={pair.before.src} pair={pair} sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 85vw" />
        ))}
      </SnapRow>
    </SwapTogether>
  );
}
