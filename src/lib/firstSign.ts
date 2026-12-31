const QUIET_MS = 6000;
const SIGNS = ['pointermove', 'pointerdown', 'touchstart', 'wheel', 'scroll', 'keydown', 'focusin', 'click'] as const;

/**
 * Resolves on the visitor's first move, touch, scroll or key press, or after a quiet while: the moment to fetch what the first screen can do
 * without (the menus, the animation engine, the sections further down).
 */
export const firstSign: Promise<void> = new Promise((resolve) => {
  if (typeof window === 'undefined') return;
  // The page's loader (startAfterPaint.ts) may have started the app on that first touch already.
  if (window.scrollY > 0 || navigator.userActivation?.hasBeenActive) return resolve();
  const done = (event?: Event) => {
    // A row on the first screen that slides by itself is not the visitor.
    if (event?.type === 'scroll' && event.target !== document) return;
    for (const type of SIGNS) window.removeEventListener(type, done, true);
    resolve();
  };
  for (const type of SIGNS) window.addEventListener(type, done, { passive: true, capture: true });
  window.setTimeout(done, QUIET_MS);
});
