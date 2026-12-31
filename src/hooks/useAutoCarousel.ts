import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { isPrerender } from '../lib/prerender';
import { useMediaQuery } from './useMediaQuery';

const SLIDE_MS = 500;
/** A next card whose photos are still loading holds the row this much longer, at most. */
const MAX_WAIT_MS = 3000;
/** How long the row rests after the visitor has touched, swiped, hovered or focused it. */
const RESUME_MS = 5000;
/** Rows start their loop (and add its clones) this close to the screen. */
const NEAR = '400px';
const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

interface AutoCarouselOptions {
  /** Milliseconds from one slide to the next. */
  interval?: number;
  enabled?: boolean;
  /** How many real cards the row has. */
  count: number;
  /** Clones on each side while the row loops: at least as many as are ever in view, plus one. */
  clones: number;
}

/**
 * Moves a native scroll-snap row one card at a time, without end. It runs only while at least half of the row is on
 * screen and the tab is visible, and rests while the visitor uses it. The caller renders `clones` cards before and
 * after the real ones while `looping`; resting on a clone swaps to its twin unseen. Only the row itself ever scrolls.
 */
export function useAutoCarousel({ interval, enabled = true, count, clones }: AutoCarouselOptions) {
  const track = useRef<HTMLUListElement>(null);
  const move = useRef<((by: number) => void) | null>(null);
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  const [looping, setLooping] = useState(false);
  const active = useRef(0);

  const on = enabled && !!interval && count > 1 && !reduced && !isPrerender;
  const holdMs = (interval ?? 0) - SLIDE_MS;

  useEffect(() => {
    if (!on) setLooping(false);
  }, [on]);

  // The clones have just come or gone: keep the same card in view, before the browser paints.
  useIsomorphicLayoutEffect(() => {
    const el = track.current;
    const cards = el?.children as HTMLCollectionOf<HTMLElement> | undefined;
    if (!el || !cards?.length || (!looping && !el.scrollLeft)) return;
    el.scrollLeft = cards[(looping ? clones : 0) + active.current].offsetLeft - cards[0].offsetLeft;
  }, [looping, clones]);

  useEffect(() => {
    const el = track.current;
    if (!el || !on) return;
    const box = el.parentElement!;
    const cards = el.children as HTMLCollectionOf<HTMLElement>;
    const first = looping ? clones : 0;
    let at = first + active.current;
    let waited = 0;
    let timer = 0;
    let frame = 0;
    let near = false;
    let visible = false;
    let hovered = false;
    let focused = false;
    let touching = false;
    let resumeAt = 0;

    const left = (i: number) => cards[i].offsetLeft - cards[0].offsetLeft;
    const nearest = () => {
      let best = 0;
      for (let i = 1; i < cards.length; i++) if (Math.abs(left(i) - el.scrollLeft) < Math.abs(left(best) - el.scrollLeft)) best = i;
      return best;
    };
    /** Fetches a card's photos now, and says whether they are all in. */
    const loaded = (i: number) =>
      [...(cards[i]?.querySelectorAll('img') ?? [])].map((img) => {
        if (img.loading === 'lazy') img.loading = 'eager';
        return img.complete;
      }).every(Boolean);

    const schedule = () => {
      window.clearTimeout(timer);
      if (frame) return;
      // Still between two cards after a swipe.
      if (!looping) return;
      if (Math.abs(el.scrollLeft - left(at)) > 3) {
        timer = window.setTimeout(settle, 140);
        return;
      }
      if (!visible || document.hidden || hovered || focused || touching) return;
      // This card's photos, and those of every card the next slide can bring into view.
      for (let i = 0; i <= clones; i++) loaded(at + i);
      timer = window.setTimeout(tick, Math.max(holdMs, resumeAt - Date.now()));
    };
    const tick = () => {
      // A slow connection: hold this card until the next photo is there, but not for good.
      if (!loaded(at + 1) && waited < MAX_WAIT_MS) {
        waited += 250;
        timer = window.setTimeout(tick, 250);
      } else {
        slide(at + 1);
      }
    };
    /** The row has come to rest on `i`: swap a clone for its twin, and start that card. */
    const rest = (i: number) => {
      const real = first + ((((i - first) % count) + count) % count);
      waited = 0;
      at = real;
      active.current = at - first;
      if (real !== i) el.scrollLeft = left(real);
      schedule();
    };
    const settle = () => {
      const i = nearest();
      if (touching) timer = window.setTimeout(settle, 140);
      // The browser left the row between two cards: finish the move.
      else if (looping && Math.abs(el.scrollLeft - left(i)) > 3) slide(i);
      else rest(i);
    };
    const slide = (to: number) => {
      window.clearTimeout(timer);
      const from = el.scrollLeft;
      const distance = left(to) - from;
      const start = performance.now();
      el.style.scrollSnapType = 'none';
      const draw = (now: number) => {
        // By the clock, not by frames, so a slow phone takes no longer than a fast one.
        const t = Math.min(1, Math.max(0, now - start) / SLIDE_MS);
        el.scrollLeft = from + distance * ease(t);
        if (t < 1) {
          frame = requestAnimationFrame(draw);
          return;
        }
        frame = 0;
        el.style.scrollSnapType = '';
        rest(to);
      };
      frame = requestAnimationFrame(draw);
    };
    const stopSlide = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    move.current = (by) => {
      resumeAt = Date.now() + RESUME_MS;
      if (!looping) return;
      if (frame) {
        stopSlide();
        rest(nearest());
      }
      slide(at + by);
    };

    const release = () => {
      resumeAt = Date.now() + RESUME_MS;
      schedule();
    };
    const onScroll = () => {
      if (frame || Math.abs(el.scrollLeft - left(at)) <= 3) return;
      resumeAt = Date.now() + RESUME_MS;
      window.clearTimeout(timer);
      timer = window.setTimeout(settle, 140);
    };
    const onTouchStart = () => {
      touching = true;
      // Caught in mid-slide: the finger has it now, and letting go finishes the move.
      if (frame) stopSlide();
      schedule();
    };
    const onTouchEnd = (e: TouchEvent) => {
      touching = e.touches.length > 0;
      if (!touching && el.style.scrollSnapType) slide(nearest());
      release();
    };
    const onEnter = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      hovered = true;
      schedule();
    };
    const onLeave = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      hovered = false;
      release();
    };
    // Keyboard focus only: a clicked arrow keeps its focus, and would hold the row for good.
    const onFocusIn = (e: FocusEvent) => {
      focused = (e.target as HTMLElement).matches(':focus-visible');
      schedule();
    };
    const onFocusOut = () => {
      if (!focused) return;
      focused = false;
      release();
    };

    const wantLoop = () => {
      if (near && !looping && el.scrollWidth > el.clientWidth + 4) setLooping(true);
    };
    const nearby = new IntersectionObserver(([entry]) => {
      near = entry.isIntersecting;
      wantLoop();
    }, { rootMargin: NEAR });
    const inView = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.5;
      schedule();
    }, { threshold: [0, 0.5, 0.51] });
    const resized = new ResizeObserver(() => {
      wantLoop();
      if (looping && !frame && !touching) el.scrollLeft = left(at);
    });
    nearby.observe(el);
    inView.observe(el);
    resized.observe(el);
    const passive = { passive: true } as const;
    el.addEventListener('scroll', onScroll, passive);
    el.addEventListener('touchstart', onTouchStart, passive);
    el.addEventListener('touchend', onTouchEnd, passive);
    el.addEventListener('touchcancel', onTouchEnd, passive);
    box.addEventListener('pointerenter', onEnter);
    box.addEventListener('pointerleave', onLeave);
    box.addEventListener('focusin', onFocusIn);
    box.addEventListener('focusout', onFocusOut);
    document.addEventListener('visibilitychange', schedule);
    return () => {
      window.clearTimeout(timer);
      stopSlide();
      el.style.scrollSnapType = '';
      move.current = null;
      nearby.disconnect();
      inView.disconnect();
      resized.disconnect();
      el.removeEventListener('scroll', onScroll);
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchend', onTouchEnd);
      el.removeEventListener('touchcancel', onTouchEnd);
      box.removeEventListener('pointerenter', onEnter);
      box.removeEventListener('pointerleave', onLeave);
      box.removeEventListener('focusin', onFocusIn);
      box.removeEventListener('focusout', onFocusOut);
      document.removeEventListener('visibilitychange', schedule);
    };
  }, [on, looping, clones, count, holdMs]);

  return { track, looping, move };
}
