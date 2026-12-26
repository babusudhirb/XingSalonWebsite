import { useEffect, useState } from 'react';
import { ChevronRight, MapPin, Navigation, X } from 'lucide-react';
import { locations, type Salon } from '../data/branches';
import { getBranch, setBranch } from '../lib/branch';
import { PICK_DIRECTIONS } from '../lib/whatsapp';
import { Modal } from './ui/Modal';

/**
 * Bottom sheet that asks which salon, for general "Directions" buttons only (PICK_DIRECTIONS). Call and WhatsApp
 * buttons never ask: they go straight to their number (lib/whatsapp). The chosen salon is remembered: the sheet
 * marks it, and the sticky bar then goes straight to it without asking.
 */
export function BranchPicker() {
  const [open, setOpen] = useState(false);
  const [lastId, setLastId] = useState<string | null>(null);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
      // The real target, also from inside a shadow root (the header mounted on the copied offer pages).
      const link = ((event.composedPath?.()[0] ?? event.target) as Element | null)?.closest?.('a[href]');
      const href = link?.getAttribute('href') ?? '';
      if (href !== PICK_DIRECTIONS) return;
      event.preventDefault();

      const remembered = locations.find((salon) => salon.id === getBranch());
      // The sticky bar is the one-tap shortcut: once a salon is chosen, it skips the question.
      if (remembered && link?.closest('nav[aria-label="Quick actions"]')) {
        window.open(remembered.directionsUrl, '_blank', 'noopener');
        return;
      }
      setLastId(remembered?.id ?? null);
      setOpen(true);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  const close = () => setOpen(false);

  return (
    <>
      {/* Target for the "Directions" marker link, so it points somewhere without JavaScript too. */}
      <span id={PICK_DIRECTIONS.slice(1)} />
    <Modal open={open} onClose={close} labelledBy="branch-picker-title">
      <div className="safe-bottom p-6">
        <div className="flex items-start justify-between gap-4">
          <h2 id="branch-picker-title" className="font-display text-2xl font-medium text-ink">
            Directions to which salon?
          </h2>
          <button
            type="button"
            aria-label="Close"
            onClick={close}
            className="-mr-2 -mt-1 grid size-11 shrink-0 place-items-center rounded-full text-ink hover:bg-blush hover:text-berry"
          >
            <X aria-hidden className="size-5" />
          </button>
        </div>
        <ul className="mt-4 divide-y divide-ink/10">
          {locations.map((salon: Salon) => {
            return (
              <li key={salon.id}>
                <a
                  href={salon.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    setBranch(salon.id);
                    close();
                  }}
                  className="group flex min-h-16 items-center gap-4 py-4"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-blush text-berry">
                    <Navigation aria-hidden className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-x-2 gap-y-1 text-base font-semibold text-ink">
                      Xing {salon.name}
                      {salon.id === lastId && (
                        <span className="shrink-0 whitespace-nowrap rounded-full bg-gold px-2 py-0.5 text-xs font-semibold text-ink">Last used</span>
                      )}
                    </span>
                    <span className="mt-0.5 flex items-center gap-1.5 text-sm text-muted">
                      <MapPin aria-hidden className="size-3.5 shrink-0" />
                      <span className="truncate">{salon.areasServed.slice(0, 3).join(', ')}</span>
                    </span>
                  </span>
                  <ChevronRight aria-hidden className="size-5 shrink-0 text-berry transition-transform group-hover:translate-x-1" />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </Modal>
    </>
  );
}
