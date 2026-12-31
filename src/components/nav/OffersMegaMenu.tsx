import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { categoryHref, isCategoryHere, isOfferHere } from '../../data/navMenus';
import { offerCategories } from '../../data/offerCategories';
import { offersPath } from '../../data/offers';
import { cn } from '../../lib/cn';
import { pageContact } from '../../lib/contact';
import { ICONS } from '../service/icons';
import { Button } from '../ui/Button';

const PANEL_ID = 'offers-menu';
const CLOSE_DELAY_MS = 150;
/** A click this soon after the pointer opened the menu means "open", not "close". */
const HOVER_CLICK_MS = 400;
const LINK = 'flex items-center whitespace-nowrap rounded-md px-2 transition-colors hover:bg-blush hover:text-berry focus-visible:bg-blush focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-berry';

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
          requestAnimationFrame(() => root.current?.querySelector<HTMLElement>(`#${PANEL_ID} a`)?.focus());
        }}
        className={cn('-mr-1 ml-0.5 inline-flex h-8 w-5 items-center justify-center hover:text-berry', tone)}
      >
        <ChevronDown aria-hidden className={cn('size-3.5 shrink-0 transition-transform duration-200', open && 'rotate-180')} />
      </button>

      {open && (
        // Placed against the header, not this item, so it is always inside the screen.
        <div
          id={PANEL_ID}
          className="absolute left-1/2 top-full flex max-h-[calc(100dvh-7.5rem)] w-[calc(100%-2rem)] max-w-[860px] -translate-x-1/2 flex-col rounded-b-card border border-ink/10 bg-cream shadow-lift"
        >
          <ul className="grid min-h-0 grid-cols-3 gap-x-4 gap-y-3 overflow-y-auto p-4">
            {offerCategories.map((category) => {
              const Icon = ICONS[category.icon];
              return (
                <li key={category.id} className="min-w-0">
                  <a
                    href={categoryHref(category)}
                    onClick={close}
                    aria-current={isCategoryHere(category) ? 'true' : undefined}
                    className={cn(LINK, 'min-h-10 gap-2 text-[0.9375rem] font-semibold text-berry', isCategoryHere(category) && 'bg-blush')}
                  >
                    <Icon aria-hidden className="size-5 shrink-0" strokeWidth={1.5} />
                    {category.name}
                  </a>
                  <ul>
                    {category.offers.map((offer) => (
                      <li key={offer.id}>
                        <a
                          href={offer.href}
                          onClick={close}
                          aria-current={isOfferHere(offer) ? 'page' : undefined}
                          className={cn(LINK, 'min-h-9 pl-9 text-[0.875rem]', isOfferHere(offer) ? 'bg-blush font-medium text-berry' : 'font-normal text-ink')}
                        >
                          {offer.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
          <div className="flex shrink-0 items-center justify-between gap-4 border-t border-ink/10 px-6 py-3">
            <a href={offersPath} onClick={close} className="group inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-berry underline-offset-4 hover:underline">
              View All Offers
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
            </a>
            <Button size="sm" href={pageContact().bookingHref} onClick={close} arrow={false} className="min-h-11">
              Book Appointment
            </Button>
          </div>
        </div>
      )}
    </li>
  );
}
