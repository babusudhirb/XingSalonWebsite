import { Suspense, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import { servicesHubPath } from '../../data/paths';
import { cn } from '../../lib/cn';
import { focusWhenShown, ServicesPanel } from './lazyMenus';
import { LoadGuard } from '../ui/LoadGuard';
import { MenuFallback } from './MenuFallback';

const NAV_LINK = 'relative whitespace-nowrap py-2 text-sm transition-colors hover:text-berry';
const PANEL_ID = 'services-menu';
/** Pointer leaving the item: wait this long before closing, so a diagonal move to the panel doesn't close it. */
// Gives visitors enough time to move from the header to the panel without losing it.
const CLOSE_DELAY_MS = 350;

/** Desktop "Services": a panel under the header with the categories down the left and their services on the right. */
export function ServicesMegaMenu({ label, isActive, underline }: { label: string; isActive: boolean; underline: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState(0);
  const root = useRef<HTMLLIElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef(0);

  const show = () => {
    window.clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const hideSoon = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(false), CLOSE_DELAY_MS);
  };
  const close = () => {
    window.clearTimeout(closeTimer.current);
    setOpen(false);
  };

  // Esc closes and returns to the button; a click anywhere else closes.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      close();
      button.current?.focus();
    };
    // The path, not the target: inside a shadow root (the header on the offer pages) the target is the root's host.
    const onDown = (e: PointerEvent) => !(root.current && e.composedPath().includes(root.current)) && close();
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [open]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  const tabButton = (index: number) => root.current?.querySelectorAll<HTMLElement>('[role="tab"]')[index];
  const focusTab = (index: number) => tabButton(index)?.focus();

  const onButtonKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== 'ArrowDown') return;
    e.preventDefault();
    show();
    focusWhenShown(() => tabButton(tab));
  };

  return (
    // Full header height, so the pointer never leaves the item on its way down to the panel.
    <li ref={root} className="flex h-full items-center" onMouseEnter={show} onMouseLeave={hideSoon}>
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={PANEL_ID}
        onClick={() => (open ? close() : show())}
        onKeyDown={onButtonKey}
        className={cn(NAV_LINK, 'inline-flex items-center gap-1', isActive || open ? 'font-medium text-berry' : 'text-ink')}
      >
        {label}
        <ChevronDown aria-hidden className={cn('size-3.5 shrink-0 transition-transform duration-200', open && 'rotate-180')} />
        {isActive && underline}
      </button>

      {open && (
        <LoadGuard fallback={<MenuFallback id={PANEL_ID} href={servicesHubPath} label="View all services" />}>
          <Suspense fallback={null}>
            <ServicesPanel tab={tab} setTab={setTab} focusTab={focusTab} show={show} hideSoon={hideSoon} close={close} />
          </Suspense>
        </LoadGuard>
      )}
    </li>
  );
}
