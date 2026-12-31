import type { ReactNode } from 'react';
import { LazyMotion, MotionConfig } from 'framer-motion';
import { BookingProvider } from '../context/booking';
import { firstSign } from '../lib/firstSign';
import { afterHydration } from '../lib/hydration';
import { motionLoaded } from '../lib/motionReady';
import { isPrerender } from '../lib/prerender';

const RETRY_MS = 4000;

/**
 * The animation engine. Nothing moves until the visitor does something, so it waits for that, and for the page to have
 * taken over its prerendered HTML: arriving in the middle, it would update elements React is still working on.
 */
async function loadMotion() {
  if (!isPrerender) await firstSign;
  await afterHydration();
  for (;;) {
    try {
      const features = (await import('../lib/motionFeatures')).default;
      motionLoaded();
      return features;
    } catch {
      // Menus and accordions open through it: keep trying while the connection is down.
      await new Promise((resolve) => setTimeout(resolve, RETRY_MS));
    }
  }
}

/** What every part of the page needs around it: the app itself, and each section that starts later (ui/Island.tsx). */
export function Providers({ children }: { children: ReactNode }) {
  return (
    // reducedMotion="user" drops transform animations for visitors who prefer reduced motion.
    <LazyMotion features={loadMotion}>
      <MotionConfig reducedMotion={isPrerender ? 'always' : 'user'}>
        <BookingProvider>{children}</BookingProvider>
      </MotionConfig>
    </LazyMotion>
  );
}
