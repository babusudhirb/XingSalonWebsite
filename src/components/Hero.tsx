import type { MouseEvent } from 'react';
import { m, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { Star } from 'lucide-react';
import { hero, HERO_SIZES } from '../data/content';
import { ratingHeadline } from '../data/branches';
import { bookingWhatsappHref } from '../lib/whatsapp';
import { bookingPath } from '../data/bookingLinks';
import { isPrerender, wasPrerendered } from '../lib/prerender';
import { Button } from './ui/Button';
import { WhatsAppIcon } from './ui/Decor';
import { Picture } from './ui/Primitives';

// How far (px) each layer drifts as the pointer crosses the hero.
const PARALLAX = { image: -14, arch: 18 } as const;

// A prerendered hero is on screen before the app starts, and the snapshot must save it as it is shown: neither
// plays an entrance (no opacity 0 on the first screen, nothing for hydration to disagree with).
const entrance = !isPrerender && !wasPrerendered;

const container = { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } } };
// The copy only slides: it is readable from the first frame, even if the animation never runs.
const item = { hidden: { y: 16 }, show: { y: 0, transition: { duration: 0.6, ease: 'easeOut' } } };

export function Hero() {
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, { stiffness: 60, damping: 18 });
  const y = useSpring(pointerY, { stiffness: 60, damping: 18 });
  const imageX = useTransform(x, (v) => v * PARALLAX.image);
  const imageY = useTransform(y, (v) => v * PARALLAX.image);
  const archX = useTransform(x, (v) => v * PARALLAX.arch);
  const archY = useTransform(y, (v) => v * PARALLAX.arch);

  const onMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (reduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const onMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      id="home"
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="relative overflow-hidden bg-blush pt-header-sm lg:pt-header"
    >

      {/* Portrait: stacked under the copy on small screens, bleeding off the right edge on desktop. */}
      <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-3/5 lg:pt-header">
        <div className="relative hidden h-full lg:block">
          <m.div style={{ x: imageX, y: imageY }} className="absolute -inset-4">
            <Picture image={hero.image} eager priority sizes={HERO_SIZES} className="mask-fade-l size-full object-cover object-top" />
          </m.div>
          <m.div
            style={{ x: archX, y: archY }}
            initial={entrance ? { opacity: 0, y: 60 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease: 'easeOut' }}
            className="absolute bottom-0 right-8 h-5/6 w-52 xl:w-60"
          >
            <div className="size-full overflow-hidden rounded-t-full border-4 border-cream/80 shadow-lift">
              {/* Not eager: this arch is hidden on phones, where an eager image would still download. */}
              <Picture image={hero.archImage} className="size-full object-cover" />
              <div className="absolute inset-0 rounded-t-full bg-gradient-to-t from-ink/60 via-transparent" />
            </div>
            <p aria-hidden className="absolute -left-10 bottom-6 -rotate-6 font-script text-5xl leading-none text-cream drop-shadow-md">
              {hero.script.map((line, i) => (
                <span key={line} className="block" style={{ paddingLeft: `${i}rem` }}>
                  {line}
                </span>
              ))}
            </p>
          </m.div>
        </div>
      </div>

      <div className="container-site relative">
        <m.div
          variants={container}
          initial={entrance ? 'hidden' : false}
          animate="show"
          className="pb-6 md:pb-14 lg:w-1/2 lg:py-16 xl:w-5/12"
        >
          {/* Phones and tablets: the heading sits on the photo. The photo fills the right of this band, shifted
              so the reception desk and sign show beside the text, and fades into the pink on the left, where a
              soft wash keeps the heading readable. Desktop has its own photo, placed above. */}
          <div className="relative -mx-4 flex min-h-80 flex-col justify-center overflow-hidden px-4 py-8 md:-mx-8 md:min-h-96 md:px-8 lg:mx-0 lg:block lg:min-h-0 lg:overflow-visible lg:p-0">
            <div className="absolute inset-y-0 right-0 w-[62%] lg:hidden">
              <Picture image={hero.image} eager priority sizes={HERO_SIZES} className="mask-fade-l size-full object-cover object-[30%_center]" />
            </div>
            <div aria-hidden className="absolute inset-y-0 left-0 w-3/5 bg-gradient-to-r from-blush via-blush/80 to-transparent lg:hidden" />
            <div className="relative max-w-[58%] sm:max-w-[50%] lg:max-w-none">
              <m.h1 variants={item} className="font-display text-hero font-medium text-ink">
                {hero.titleLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
                <em className="block text-berry">{hero.titleAccent}</em>
                <span className="sr-only"> At Xing Salon in Bangalore</span>
              </m.h1>
              <m.p variants={item} className="mt-4 max-w-sm text-sm leading-relaxed text-ink/80 sm:text-base lg:mt-5 lg:text-muted">
                {hero.text}
              </m.p>
            </div>
          </div>
          <m.div variants={item} className="mt-5 grid grid-cols-2 gap-3 sm:max-w-md sm:gap-4 lg:mt-8">
            <Button href={bookingPath} className="w-full">{hero.primaryCta}</Button>
            <Button variant="outline" href={bookingWhatsappHref} external arrow={false} className="w-full">
              <WhatsAppIcon className="size-5 text-whatsapp" />
              {hero.secondaryCta}
            </Button>
          </m.div>
          <m.p variants={item} className="mt-3 text-sm font-medium text-berry">{hero.primaryCaption}</m.p>
          <m.p variants={item} className="mt-4 flex items-center gap-2 text-sm text-ink">
            <Star aria-hidden className="size-4 shrink-0 fill-gold text-gold" />
            {ratingHeadline}
          </m.p>
        </m.div>
      </div>

    </section>
  );
}
