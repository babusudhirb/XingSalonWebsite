// The home page's first screen.
// Keep this file free of React/asset imports: vite.config.ts also reads it.
import { img, type Img } from './site';

/** How wide the home hero's upright photo is drawn: it covers the screen, so tall screens draw it wider than they are. Shared with the preload hint. */
export const HERO_SIZES = '(max-width: 1023px) max(100vw, 67svh), 100vw';

export interface HeroSlide {
  /** The slide's quote: the first line upright, the second in italics. */
  lines: [string, string];
  /** The upright photo. */
  image: Img;
  /** An optional wide photo, used from 1024px. */
  desktop?: Img;
  /** The part of the photo to keep in view (object-position): below 1024px, and from 1024px. */
  position: string;
  desktopPosition: string;
}

const heroPhoto = (name: string, widths: number[], width: number, height: number, alt: string): Img => ({
  ...img(`home-hero-${name}-${widths.at(-1)}`, alt, width, height),
  srcSet: widths.map((w) => `/images/home-hero-${name}-${w}.webp ${w}w`).join(', '),
  avifSrcSet: widths.map((w) => `/images/home-hero-${name}-${w}.avif ${w}w`).join(', '),
});

/** A slide's upright and wide photos, as scripts/hero-images.mjs saves them. */
const heroSlide = (name: string, lines: HeroSlide['lines'], position: string, height: number, alt: string): HeroSlide => ({
  lines,
  image: heroPhoto(name, [480, 736], 736, height, alt),
  desktop: heroPhoto(`${name}-wide`, [1280, 1920, 2400], 2400, 1266, alt),
  position,
  desktopPosition: '100% 30%',
});

/**
 * The home hero's slides, in order: with two or more the slider starts by itself. To add one, add its photo to
 * PHOTOS in scripts/hero-images.mjs, run the script (upright 480 and 736 px, wide 2400x1266, WebP + AVIF), then add
 * a line here. Keep the face clear of the lower left, where the quote sits.
 */
const heroSlides: HeroSlide[] = [
  heroSlide('quiet', ['Quietly', 'unforgettable.'], '50% 0%', 1104, 'Woman with voluminous chestnut waves and a side-swept fringe, wearing black'),
  heroSlide('mood', ['Good hair.', 'Great mood.'], '45% 0%', 1104, 'Laughing woman with long, layered brunette hair in a black top'),
  heroSlide('glow', ['Glow like', 'you mean it.'], '60% 0%', 1104, 'Smiling woman with closed eyes and highlighted brunette waves in a cream knit'),
];

export const hero = {
  text: 'Sarjapur, HSR & Brookfield.',
  primaryCta: 'Book Now',
  secondaryCta: 'Explore Services',
  slides: heroSlides,
  /** The HSR Layout reception photo: no longer in the hero, still the About page's. */
  image: {
    ...img('hero', 'Reception desk and illuminated sign at Xing HSR Layout', 1200, 858),
    srcSet: '/images/hero-480.webp 480w, /images/hero-800.webp 800w, /images/hero.webp 1200w',
  },
} as const;
