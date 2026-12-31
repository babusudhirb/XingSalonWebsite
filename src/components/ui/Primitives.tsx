import { useLayoutEffect, useRef, type ReactNode } from 'react';
import type { Img } from '../../data/content';
import { cn } from '../../lib/cn';
import { isPrerender } from '../../lib/prerender';

interface EyebrowProps {
  children: ReactNode;
  as?: 'p' | 'h2' | 'h3';
  tone?: 'light' | 'dark';
  className?: string;
}

/** Small uppercase, letter-spaced label that sits above headings. */
export function Eyebrow({ children, as: Tag = 'p', tone = 'light', className }: EyebrowProps) {
  return (
    <Tag
      className={cn(
        'font-sans text-eyebrow font-medium uppercase',
        tone === 'light' ? 'text-berry' : 'text-gold',
        className,
      )}
    >
      {children}
    </Tag>
  );
}

interface RevealProps {
  children: ReactNode;
  delay?: number;
  from?: 'bottom' | 'left' | 'right';
  className?: string;
}

const EASE = 'cubic-bezier(0, 0, 0.58, 1)';
const SECONDS = 0.3;

/** Fades and slides its children in the first time they scroll into view. */
export function Reveal({ children, delay = 0, from = 'bottom', className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  // Only what starts below the screen waits to come in: anything already in view stays put, so the prerendered
  // page doesn't blink as the app takes over. Plain styles: it works before the animation engine has loaded.
  useLayoutEffect(() => {
    const el = ref.current!;
    if (isPrerender || el.getBoundingClientRect().top < window.innerHeight) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let timer = 0;
    const clear = () => {
      for (const name of ['opacity', 'transform', 'transition']) el.style.removeProperty(name);
    };
    el.style.transition = 'none';
    el.style.opacity = '0';
    // Side reveals rise too: starting 28px to one side pushed content past the 16px phone gutter, out of the screen.
    if (!reduced) el.style.transform = `translateY(${from === 'bottom' ? 28 : 20}px)`;
    // Vertical margin only: a card peeking in from the side of a swipeable row should already be visible.
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        el.style.transition = ['opacity', 'transform'].map((name) => `${name} ${SECONDS}s ${EASE} ${delay}s`).join(', ');
        el.style.opacity = '1';
        if (!reduced) el.style.transform = 'none';
        timer = window.setTimeout(clear, (SECONDS + delay) * 1000 + 50);
      },
      { rootMargin: '-60px 0px' },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      clear();
    };
  }, [from, delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

interface PictureProps {
  image: Img;
  eager?: boolean;
  /** Decorative images get an empty alt so screen readers skip them. */
  decorative?: boolean;
  /** Display width for images that have a `srcSet`, e.g. "100vw". */
  sizes?: string;
  /** The page's main image: fetched ahead of everything else. */
  priority?: boolean;
  className?: string;
}

/** Image with intrinsic size set (no layout shift) and lazy loading by default. */
export function Picture({ image, eager = false, decorative = false, sizes, priority = false, className }: PictureProps) {
  const img = (
    <img
      src={image.src}
      srcSet={image.srcSet}
      sizes={image.srcSet ? sizes : undefined}
      alt={decorative ? '' : image.alt}
      aria-hidden={decorative || undefined}
      width={image.width}
      height={image.height}
      loading={eager ? 'eager' : 'lazy'}
      // Lower-case, as React 18 passes it to the HTML unchanged.
      {...(priority && ({ fetchpriority: 'high' } as Record<string, string>))}
      decoding="async"
      draggable={false}
      style={image.focus ? { objectPosition: image.focus } : undefined}
      className={className}
    />
  );
  if (!image.avifSrcSet) return img;
  return (
    <picture className="contents">
      <source type="image/avif" srcSet={image.avifSrcSet} sizes={sizes} />
      {img}
    </picture>
  );
}

interface SectionIntroProps {
  eyebrow: string;
  title: ReactNode;
  text?: string;
  tone?: 'light' | 'dark';
  children?: ReactNode;
  className?: string;
}

/** The eyebrow + heading + copy + CTA block used on the left of most sections. */
export function SectionIntro({ eyebrow, title, text, tone = 'light', children, className }: SectionIntroProps) {
  const dark = tone === 'dark';
  return (
    <Reveal from="left" className={className}>
      <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      <h2 className={cn('heading mt-3 text-balance', dark ? 'text-cream' : 'text-ink')}>{title}</h2>
      {text && <p className={cn('mt-4 max-w-md text-sm leading-relaxed', dark ? 'text-cream/75' : 'text-muted')}>{text}</p>}
      {children && <div className="mt-6">{children}</div>}
    </Reveal>
  );
}
