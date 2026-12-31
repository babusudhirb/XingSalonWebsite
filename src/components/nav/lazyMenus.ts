// The header's menus, each in its own chunk with the services and offers it lists: they are closed when a page opens, so
// its first load doesn't wait for them. They are fetched as soon as the visitor first moves, scrolls or taps, so by the
// time a menu is opened it is there; opening one sooner fetches it at once.
import { readyLazy } from '../../lib/prerender';
import { isSlowConnection } from '../../lib/connection';
import { firstSign } from '../../lib/firstSign';

export const ServicesPanel = readyLazy(() => import('./ServicesPanel'));
export const OffersPanel = readyLazy(() => import('./OffersPanel'));
export const MobileMenu = readyLazy(() => import('./MobileMenu'));

const WIDE = '(min-width: 1024px)';

/** Fetches this screen size's menus on the first sign of the visitor. */
export async function preloadMenus() {
  await firstSign;
  if (isSlowConnection()) return;
  const menus = window.matchMedia(WIDE).matches ? [ServicesPanel, OffersPanel] : [MobileMenu];
  // A failed fetch is tried again when the menu opens.
  for (const menu of menus) menu.preload().catch(() => {});
}

/** Focuses an element of a menu that is opening, once it is on the page. */
export function focusWhenShown(find: () => HTMLElement | null | undefined, until = performance.now() + 5000) {
  requestAnimationFrame(() => {
    const element = find();
    if (element) element.focus();
    else if (performance.now() < until) focusWhenShown(find, until);
  });
}
