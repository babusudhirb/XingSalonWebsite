import { useEffect, useRef, useState, type CSSProperties, type TouchEvent } from 'react';
import { flushSync } from 'react-dom';
import { bookingPath, servicesHubPath } from '../data/paths';
import { hero, HERO_SIZES, type HeroSlide } from '../data/heroSlides';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { track } from '../lib/analytics';
import { cn } from '../lib/cn';
import { isPrerender } from '../lib/prerender';
import { Button } from './ui/Button';

const HOLD_MS = 2200;
/** The same as the .home-hero-track transition in index.css. */
const SLIDE_MS = 300;
const SWIPE_PX = 45;
const CLONE = 'clone';

const trackCta = (cta: 'book' | 'services') => track('hero_cta_click', { cta, location_on_page: 'hero', page: location.pathname });

interface SlidePhotoProps {
  slide: HeroSlide;
  /** The page's first photo: fetched ahead of everything else. */
  first?: boolean;
  /** The copy of slide 1 that closes the loop. */
  clone?: boolean;
  onReady?: () => void;
  onFail?: () => void;
}

function SlidePhoto({ slide, first = false, clone = false, onReady, onFail }: SlidePhotoProps) {
  const { image, desktop } = slide;
  return (
    <picture>
      {desktop?.avifSrcSet && <source media="(min-width: 1024px)" type="image/avif" srcSet={desktop.avifSrcSet} sizes="100vw" />}
      {desktop && <source media="(min-width: 1024px)" type="image/webp" srcSet={desktop.srcSet ?? desktop.src} sizes="100vw" />}
      {image.avifSrcSet && <source type="image/avif" srcSet={image.avifSrcSet} sizes={HERO_SIZES} />}
      <img
        src={image.src}
        srcSet={image.srcSet}
        sizes={HERO_SIZES}
        alt={clone ? '' : image.alt}
        width={image.width}
        height={image.height}
        loading="eager"
        {...({ fetchpriority: first ? 'high' : 'low' } as Record<string, string>)}
        decoding="async"
        draggable={false}
        style={{ '--position': slide.position, '--desktop-position': slide.desktopPosition } as CSSProperties}
        // Decoded before it counts as ready, so it never slides in half painted.
        onLoad={onReady && ((e) => void e.currentTarget.decode().then(onReady, onReady))}
        onError={onFail}
      />
    </picture>
  );
}

/**
 * The home page's first screen: photos sliding right to left, each with its own quote. One slide in content.ts is a
 * plain photo; from two it plays by itself. A copy of slide 1 sits after the last, so the loop never runs back.
 */
export function Hero() {
  const [failed, setFailed] = useState<string[]>([]);
  const slides = hero.slides.filter((slide) => !failed.includes(slide.image.src));
  const count = slides.length;
  const many = count > 1;

  // 0 … count - 1, or `count`: the copy of slide 1, swapped for the real one as soon as it has arrived.
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(false);
  const [loadRest, setLoadRest] = useState(false);
  const [ready, setReady] = useState<string[]>([]);
  const [tabVisible, setTabVisible] = useState(true);
  const [onScreen, setOnScreen] = useState(true);
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');

  const stage = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const movedAt = useRef(-Infinity);
  const touch = useRef<{ x: number; y: number } | null>(null);

  const isReady = (i: number) => i === 0 || ready.includes(i === count ? CLONE : slides[i]?.image.src);
  const markReady = (key: string) => setReady((keys) => (keys.includes(key) ? keys : [...keys, key]));
  const drop = (i: number) => {
    setFailed((list) => [...list, slides[i].image.src]);
    setAnimate(false);
    setIndex((now) => (i < now ? now - 1 : now));
  };

  const move = (to: number) => {
    if (!isReady(to)) return;
    movedAt.current = performance.now();
    setAnimate(true);
    setIndex(to);
  };
  /** Jumps without a transition; the reflow makes the next move start from here. */
  const place = (to: number) => {
    flushSync(() => {
      setAnimate(false);
      setIndex(to);
    });
    trackRef.current?.getBoundingClientRect();
  };
  const goTo = (to: number) => {
    if (index === count) place(0);
    move(to);
  };
  const next = () => goTo(index === count ? 1 : index + 1);
  const previous = () => {
    if (index > 0 && index < count) return move(index - 1);
    if (!isReady(count) || !isReady(count - 1)) return;
    if (index === 0) place(count);
    move(count - 1);
  };

  // The other photos wait until the page itself has loaded and has nothing left to do.
  useEffect(() => {
    if (!many || isPrerender) return;
    // Safari has no requestIdleCallback.
    const idle = window.requestIdleCallback ?? ((done: () => void) => window.setTimeout(done, 200));
    const cancel = window.cancelIdleCallback ?? window.clearTimeout;
    let waiting = 0;
    const start = () => {
      waiting = idle(() => setLoadRest(true), { timeout: 2000 });
    };
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start);
    return () => {
      window.removeEventListener('load', start);
      cancel(waiting);
    };
  }, [many]);

  useEffect(() => {
    if (!many) return;
    const onVisibility = () => setTabVisible(!document.hidden);
    onVisibility();
    document.addEventListener('visibilitychange', onVisibility);
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting));
    observer.observe(stage.current!);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      observer.disconnect();
    };
  }, [many]);

  const playing = many && loadRest && !reduced && tabVisible && onScreen;
  const nextReady = many && index < count && isReady(index + 1);
  useEffect(() => {
    if (!playing || !nextReady) return;
    const stillMoving = Math.max(0, movedAt.current + SLIDE_MS - performance.now());
    const timer = window.setTimeout(() => move(index + 1), stillMoving + HOLD_MS);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, nextReady, index]);

  // On the copy of slide 1: once it has arrived, swap to the real one unseen.
  useEffect(() => {
    if (!many || index !== count) return;
    const timer = window.setTimeout(() => {
      setAnimate(false);
      setIndex(0);
    }, SLIDE_MS + 30);
    return () => window.clearTimeout(timer);
  }, [many, index, count]);

  const onTouchStart = (e: TouchEvent) => {
    touch.current = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
  };
  const onTouchEnd = (e: TouchEvent) => {
    if (!touch.current) return;
    const dx = e.changedTouches[0].clientX - touch.current.x;
    const dy = e.changedTouches[0].clientY - touch.current.y;
    touch.current = null;
    if (Math.abs(dx) < SWIPE_PX || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    if (dx < 0) next();
    else previous();
  };

  return (
    <section id="home" data-cta="hero" className="home-hero pt-header-sm lg:pt-header">
      <div
        ref={stage}
        className={cn('home-hero-stage', many && 'touch-pan-y')}
        {...(many && { onTouchStart, onTouchEnd, onTouchCancel: () => (touch.current = null) })}
      >
        <div ref={trackRef} className={cn('home-hero-track', animate && 'is-moving')} style={many ? { transform: `translateX(${-100 * index}%)` } : undefined}>
          {slides.map((slide, i) => (
            <div key={slide.image.src} className="home-hero-slide" aria-hidden={(many && i !== index % count) || undefined}>
              {(i === 0 || loadRest) && <SlidePhoto slide={slide} first={i === 0} onReady={i > 0 ? () => markReady(slide.image.src) : undefined} onFail={i > 0 ? () => drop(i) : undefined} />}
            </div>
          ))}
          {many && (
            <div className="home-hero-slide" aria-hidden>
              {loadRest && <SlidePhoto slide={slides[0]} clone onReady={() => markReady(CLONE)} />}
            </div>
          )}
        </div>

        <div className="home-hero-copy">
          <div className="container-site">
            <div className="home-hero-quotes font-display text-cream">
              {slides.map((slide, i) => {
                const shown = i === index % count;
                // Slide 1's quote is the page's heading.
                const Quote = i === 0 ? 'h1' : 'p';
                return (
                  <Quote key={slide.image.src} aria-hidden={(i > 0 && !shown) || undefined} className={cn('home-hero-title', shown && 'is-shown')}>
                    <span className="block font-semibold">{slide.lines[0]}</span>
                    <span className="block font-medium italic"> {slide.lines[1]}</span>
                  </Quote>
                );
              })}
            </div>
            <p className="mt-4 text-base text-cream lg:mt-6 lg:text-lg">{hero.text}</p>
            <div className="mt-5 flex items-center gap-6 lg:mt-7">
              <Button href={bookingPath} arrow={false} onClick={() => trackCta('book')} className="min-h-12 px-7">
                {hero.primaryCta}
              </Button>
              <a
                href={servicesHubPath}
                onClick={() => trackCta('services')}
                className="inline-flex min-h-12 items-center whitespace-nowrap text-sm font-medium text-cream underline decoration-cream/60 underline-offset-8 transition-colors hover:decoration-cream"
              >
                {hero.secondaryCta}
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
