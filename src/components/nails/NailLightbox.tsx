import { useEffect, useRef, useState, type RefObject } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { nailFull, nailPhoto, type NailPhotoId } from '../../data/nailPhotos';
import { site } from '../../data/site';
import { useHistoryClose } from '../../hooks/useHistoryClose';
import { PICK_WHATSAPP, whatsappLink } from '../../lib/whatsapp';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { Picture } from '../ui/Primitives';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';

const SWIPE_PX = 45;

/** The enquiry for one design, with a link to its photo on the live site (never the address of a test copy). */
export function nailEnquiry(id: NailPhotoId) {
  const { name } = nailPhoto(id);
  return whatsappLink(
    `Hi Xing, I would like to enquire about the ${name} nail design I saw on your website. Could you please share the price, appointment availability and suitable options for my nails?\n\nDesign: ${site.url}${nailFull(id).src}\n\nPreferred salon: `,
    PICK_WHATSAPP,
  );
}

const ARROW = 'absolute top-1/2 z-10 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-ink/60 text-cream transition-colors hover:bg-berry';

interface NailLightboxProps {
  /** The photos to step through. */
  ids: NailPhotoId[];
  /** The one to open on; null when closed. */
  start: NailPhotoId | null;
  onClose: () => void;
  returnFocus?: RefObject<HTMLElement>;
}

/** A nail photo, whole, on the full screen: arrows, arrow keys or a swipe to move, and a button to ask about it. */
export function NailLightbox({ ids, start, onClose, returnFocus }: NailLightboxProps) {
  const open = start !== null;
  const [index, setIndex] = useState(0);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const count = ids.length;
  const id = ids[Math.min(index, count - 1)];
  const step = (by: number) => setIndex((i) => (i + by + count) % count);

  useHistoryClose(open, onClose);

  useEffect(() => {
    if (start !== null) setIndex(Math.max(0, ids.indexOf(start)));
  }, [start, ids]);

  useEffect(() => {
    if (!open || count < 2) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') setIndex((i) => (i + 1) % count);
      if (e.key === 'ArrowLeft') setIndex((i) => (i - 1 + count) % count);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, count]);

  return (
    <Modal open={open} onClose={onClose} labelledBy="nail-photo-name" layout="video" returnFocus={returnFocus}>
      <div data-cta="nail_gallery" className="on-dark flex h-full flex-col">
        <div className="flex items-center justify-between gap-4 px-gutter py-3">
          <p className="text-sm text-cream/80">
            {index + 1} / {count}
          </p>
          <button type="button" onClick={onClose} aria-label="Close photo" className="-mr-2 grid size-12 place-items-center rounded-full text-cream transition-colors hover:bg-cream/15">
            <X aria-hidden className="size-6" />
          </button>
        </div>

        <div
          className="relative min-h-0 flex-1 touch-pan-y"
          onTouchStart={(e) => {
            touch.current = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
          }}
          onTouchEnd={(e) => {
            if (!touch.current || count < 2) return;
            const dx = e.changedTouches[0].clientX - touch.current.x;
            const dy = e.changedTouches[0].clientY - touch.current.y;
            touch.current = null;
            if (Math.abs(dx) > SWIPE_PX && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
          }}
        >
          {/* Keyed, so a slow photo never leaves the last one under a new name. */}
          <Picture key={id} image={nailFull(id)} eager sizes="(min-width: 1024px) 60vw, 100vw" className="absolute inset-0 size-full object-contain" />
          {count > 1 && (
            <>
              <button type="button" onClick={() => step(-1)} aria-label="Previous design" className={`${ARROW} left-2 sm:left-6`}>
                <ChevronLeft aria-hidden className="size-6" />
              </button>
              <button type="button" onClick={() => step(1)} aria-label="Next design" className={`${ARROW} right-2 sm:right-6`}>
                <ChevronRight aria-hidden className="size-6" />
              </button>
            </>
          )}
        </div>

        <div className="safe-bottom flex flex-col items-center gap-3 px-gutter py-4 sm:flex-row sm:justify-center sm:gap-8">
          <h2 id="nail-photo-name" aria-live="polite" className="font-display text-2xl font-medium text-cream">
            {nailPhoto(id).name}
          </h2>
          <Button href={nailEnquiry(id)} external arrow={false} className="w-full sm:w-auto">
            <WhatsAppIcon className="size-5" />
            Book This Look
          </Button>
        </div>
      </div>
    </Modal>
  );
}
