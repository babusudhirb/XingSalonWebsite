import { StrictMode, startTransition, useEffect, useRef, useState, type ComponentType, type ReactNode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { firstSign } from '../../lib/firstSign';
import { isPrerender } from '../../lib/prerender';
import { SnapshotScope } from '../../lib/snapshotScope';
import { Providers } from '../Providers';

/** Before the visitor does anything, only what fills a good part of the screen starts, not a heading peeking in. */
const REST = '0px 0px -30% 0px';
/** How far below or above the screen a section starts, once the visitor is moving. */
const NEAR = '800px 0px';
const started = new WeakSet<Element>();

function Live({ hydrates, onReady, children }: { hydrates: boolean; onReady: () => void; children: ReactNode }) {
  const [snapshot, setSnapshot] = useState(hydrates);
  useEffect(() => {
    startTransition(() => setSnapshot(false));
    onReady();
  }, [onReady]);
  return <SnapshotScope.Provider value={snapshot}>{children}</SnapshotScope.Provider>;
}

/**
 * Sections below the first screen. Their HTML is in the page from the start; their code is fetched, and takes over that
 * HTML, only as they come near the screen. Each is a React root of its own, so nothing the rest of the page does can
 * disturb the HTML while it waits. Links in it work all along; a button tapped early is pressed again once it is ready.
 */
export function Island({ load }: { load: () => Promise<{ default: ComponentType }> }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current!;
    if (started.has(el)) return;
    const hydrates = !!el.firstElementChild;
    let tapped: HTMLElement | null = null;
    let observer: IntersectionObserver | undefined;
    let loading = false;

    const start = async () => {
      if (loading || started.has(el)) return;
      loading = true;
      try {
        const { default: Section } = await load();
        started.add(el);
        stop();
        const ready = () => {
          el.removeEventListener('click', hold, true);
          if (tapped?.isConnected) tapped.click();
          tapped = null;
        };
        const app = (
          <StrictMode>
            <Providers>
              <Live hydrates={hydrates} onReady={ready}>
                <Section />
              </Live>
            </Providers>
          </StrictMode>
        );
        if (hydrates) hydrateRoot(el, app);
        else createRoot(el).render(app);
      } catch {
        // Offline: the section stays as it is, and is tried again at the next touch or scroll into view.
        loading = false;
      }
    };
    const hold = (event: Event) => {
      const button = (event.target as Element).closest('button');
      if (!button) return;
      event.preventDefault();
      tapped = button;
      void start();
    };
    const watch = (rootMargin: string) => {
      observer?.disconnect();
      observer = new IntersectionObserver((entries) => entries.some((entry) => entry.isIntersecting) && void start(), { rootMargin });
      for (const section of el.children) observer.observe(section);
    };
    const stop = () => {
      observer?.disconnect();
      el.removeEventListener('pointerdown', start);
      el.removeEventListener('focusin', start);
    };

    if (isPrerender || !hydrates) {
      void start();
      return;
    }
    let gone = false;
    watch(REST);
    void firstSign.then(() => !gone && !started.has(el) && watch(NEAR));
    el.addEventListener('click', hold, true);
    el.addEventListener('pointerdown', start);
    el.addEventListener('focusin', start);
    return () => {
      gone = true;
      stop();
      if (!started.has(el)) el.removeEventListener('click', hold, true);
    };
  }, [load]);

  // React leaves the HTML inside alone, whatever it is: that belongs to the section's own root.
  return <div ref={host} data-island="" className="contents" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: '' }} />;
}
