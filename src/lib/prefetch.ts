import { isSlowConnection } from './connection';

/** A pointer only passing over a link is not about to open it. */
const HOVER_MS = 65;

/**
 * Fetches a page of this site as soon as the visitor points at a link to it or touches it, so it opens at once. Nothing is
 * fetched on a slow connection or with the data saver on. Returns the clean-up.
 */
export function prefetchOnIntent() {
  if (isSlowConnection()) return () => {};
  const seen = new Set([window.location.pathname]);
  let timer = 0;

  const fetchPage = (link: HTMLAnchorElement) => {
    const path = link.pathname;
    if (seen.has(path)) return;
    seen.add(path);
    const hint = document.createElement('link');
    hint.rel = 'prefetch';
    hint.href = path;
    document.head.append(hint);
  };
  /** The link under the pointer, if it opens another page of this site in this tab. */
  const pageLink = (event: Event) => {
    const link = (event.target as Element).closest?.<HTMLAnchorElement>('a[href]');
    const isPage = link && link.origin === window.location.origin && !link.target && !link.hasAttribute('download') && !/\.\w+$|^\/api\//.test(link.pathname);
    return isPage ? link : null;
  };
  const onOver = (event: PointerEvent) => {
    window.clearTimeout(timer);
    const link = event.pointerType === 'mouse' && pageLink(event);
    if (link) timer = window.setTimeout(() => fetchPage(link), HOVER_MS);
  };
  const onTouch = (event: Event) => {
    const link = pageLink(event);
    if (link) fetchPage(link);
  };

  document.addEventListener('pointerover', onOver, { passive: true });
  document.addEventListener('touchstart', onTouch, { passive: true });
  return () => {
    window.clearTimeout(timer);
    document.removeEventListener('pointerover', onOver);
    document.removeEventListener('touchstart', onTouch);
  };
}
