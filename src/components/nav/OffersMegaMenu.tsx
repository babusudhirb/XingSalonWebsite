import { Suspense, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import { offersPath } from '../../data/paths';
import { cn } from '../../lib/cn';
import { focusWhenShown, OffersPanel } from './lazyMenus';
import { LoadGuard } from '../ui/LoadGuard';
import { MenuFallback } from './MenuFallback';

const PANEL_ID = 'offers-menu';
const CLOSE_DELAY_MS = 150;
/** A click this soon after the pointer opened the menu means "open", not "close". */
const HOVER_CLICK_MS = 400;

/** Desktop "Offers": the label opens /offers; hovering, or the arrow, shows every offer under its category. */
export function OffersMegaMenu({ label, isActive, underline }: { label: string; isActive: boolean; underline: ReactNode }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLLIElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef(0);
  const hoveredAt = useRef(-Infinity);

  const set = (next: boolean) => {
    window.clearTimeout(closeTimer.current);
    setOpen(next);
  };
  const close = () => set(false);
  // Mouse only: a tap also "enters", and its click would then close what it had just opened.
  const onEnter = (e: ReactPointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    if (!open) hoveredAt.current = performance.now();
    set(true);
  };
  const onLeave = (e: ReactPointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(false), CLOSE_DELAY_MS);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      close();
      toggle.current?.focus();
    };
    // The path, not the target: inside a shadow root (the header on the campaign pages) the target is the root's host.
    const onDown = (e: PointerEvent) => !(root.current && e.composedPath().includes(root.current)) && close();
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [open]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  const tone = isActive || open ? 'text-berry' : 'text-ink';

  return (
    // Full header height, so the pointer never leaves the item on its way down to the panel.
    <li
      ref={root}
      className="flex h-full items-center"
      onPointerEnter={onEnter}
      onPointerLeave={onLeave}
      onBlur={(e) => e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && close()}
    >
      <a href={offersPath} aria-current={isActive ? 'true' : undefined} className={cn('relative whitespace-nowrap py-2 text-sm transition-colors hover:text-berry', isActive && 'font-medium', tone)}>
        {label}
        {isActive && underline}
      </a>
      <button
        ref={toggle}
        type="button"
        aria-label={`${label} menu`}
        aria-expanded={open}
        aria-controls={PANEL_ID}
        onClick={() => set(!open || performance.now() - hoveredAt.current < HOVER_CLICK_MS)}
        onKeyDown={(e) => {
          if (e.key !== 'ArrowDown') return;
          e.preventDefault();
          set(true);
          focusWhenShown(() => root.current?.querySelector<HTMLElement>(`#${PANEL_ID} a`));
        }}
        className={cn('-mr-1 ml-0.5 inline-flex h-8 w-5 items-center justify-center hover:text-berry', tone)}
      >
        <ChevronDown aria-hidden className={cn('size-3.5 shrink-0 transition-transform duration-200', open && 'rotate-180')} />
      </button>

      {open && (
        <LoadGuard fallback={<MenuFallback id={PANEL_ID} href={offersPath} label="View all offers" />}>
          <Suspense fallback={null}>
            <OffersPanel close={close} />
          </Suspense>
        </LoadGuard>
      )}
    </li>
  );
}
