// "Nails by Xing" on /services/nail-care. The build writes this section as plain HTML with the rest of the page (SHELLS
// in vite.config.ts), so the markup holds no state; NailGalleryScript below adds the filters, "View all" and the lightbox.
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { contactLabel } from '../../data/branches';
import { NAIL_GALLERY_FIRST, NAIL_TAGS, nailGallery, nailPhoto, type NailPhotoId } from '../../data/nailPhotos';
import { track } from '../../lib/analytics';
import { cn } from '../../lib/cn';
import { whatsappLink } from '../../lib/whatsapp';
import { Button } from '../ui/Button';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';
import { NailTile } from './NailTile';

// Fetched on the first tap. It also needs a browser from the moment it loads, and the build runs this file in Node.
const NailLightbox = lazy(() => import('./NailLightbox').then((module) => ({ default: module.NailLightbox })));

const ALL = 'All';
const FILTER = 'inline-flex min-h-11 shrink-0 items-center rounded-full border px-4 text-base font-medium transition-colors duration-150 motion-reduce:transition-none md:text-sm';
const FILTER_ON = 'border-berry bg-berry text-cream';
const FILTER_OFF = 'border-ink/15 bg-white text-ink hover:border-berry';
const TILE_SIZES = '(min-width: 1280px) 18rem, (min-width: 1024px) 23vw, (min-width: 768px) 31vw, 46vw';
const WIDE_SIZES = '(min-width: 1280px) 37rem, (min-width: 1024px) 47vw, (min-width: 768px) 63vw, 94vw';

const bookHref = whatsappLink('Hi Xing! I’d like to book a nail appointment. I’ll share a design I like.');

export function NailGallery() {
  return (
    <section id="nail-gallery" data-gallery data-cta="nail_gallery" aria-labelledby="nail-gallery-title" className="scroll-mt-16 bg-cream py-section">
      <div className="container-site">
        <p className="text-eyebrow font-medium uppercase text-berry">The Xing Nail Edit</p>
        <h2 id="nail-gallery-title" className="heading mt-3 text-balance text-ink">
          Nails by Xing
        </h2>
        <p className="mt-3 text-base text-muted">Real clients. Real designs. Find your next look.</p>

        <div role="group" aria-label="Filter nail designs" className="no-scrollbar -mx-gutter mt-6 flex gap-2 overflow-x-auto px-gutter py-1 md:mx-0 md:flex-wrap md:px-0">
          {[ALL, ...NAIL_TAGS].map((tag) => (
            <button key={tag} type="button" data-nail-filter={tag} aria-pressed={tag === ALL} className={cn(FILTER, tag === ALL ? FILTER_ON : FILTER_OFF)}>
              {tag}
            </button>
          ))}
        </div>
        <p data-nail-status role="status" className="sr-only" />

        <ul className="mt-6 grid grid-cols-2 items-start gap-x-3 gap-y-5 md:grid-cols-3 md:gap-x-5 md:gap-y-7 lg:grid-cols-4">
          {nailGallery.map(({ id, also }, i) => {
            const wide = nailPhoto(id).tile === 'wide';
            return (
              <li key={id} data-nail={id} hidden={i >= NAIL_GALLERY_FIRST} className={cn(wide && 'col-span-2')}>
                <NailTile id={id} sizes={wide ? WIDE_SIZES : TILE_SIZES} views={also ? 2 : 1} />
              </li>
            );
          })}
        </ul>

        <div data-nail-more className="mt-8 text-center">
          <Button variant="outline" arrow={false}>
            View All Nail Designs
          </Button>
        </div>

        <div className="mt-10 flex flex-col gap-5 rounded-card border border-berry/10 bg-blush p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h3 className="font-display text-2xl font-medium text-ink">Found a look you love?</h3>
            <p className="mt-1 text-base text-muted">Share your favourite design with our nail artists.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={bookHref}
              aria-label={contactLabel(bookHref, 'Book on WhatsApp')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-berry px-6 text-base font-semibold text-cream transition hover:bg-berrydark md:text-sm"
            >
              <WhatsAppIcon className="size-5" />
              Book on WhatsApp
            </a>
            <Button variant="outline" href="#file-polish" arrow={false}>
              Explore Nail Services
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Every photo of the designs that match, second views next to their first. */
const matching = (tag: string) => nailGallery.filter(({ id }) => tag === ALL || (nailPhoto(id).tags as string[]).includes(tag));
const photosOf = (tag: string) => matching(tag).flatMap(({ id, also }) => (also ? [id, also] : [id]));

/** Brings the section above to life. Works on the page's own elements, whether the build or the app wrote them. */
export function NailGalleryScript() {
  const [ids, setIds] = useState<NailPhotoId[]>(() => photosOf(ALL));
  const [start, setStart] = useState<NailPhotoId | null>(null);
  const [used, setUsed] = useState(false);
  const opener = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = document.getElementById('nail-gallery');
    if (!section) return;
    const tiles = [...section.querySelectorAll<HTMLElement>('[data-nail]')];
    const filters = [...section.querySelectorAll<HTMLElement>('[data-nail-filter]')];
    const more = section.querySelector<HTMLElement>('[data-nail-more]')!;
    const status = section.querySelector<HTMLElement>('[data-nail-status]')!;
    let tag = ALL;
    let expanded = false;

    const show = () => {
      const wanted = new Set<string>(matching(tag).map(({ id }) => id));
      const cut = tag === ALL && !expanded;
      tiles.forEach((tile, i) => (tile.hidden = !wanted.has(tile.dataset.nail!) || (cut && i >= NAIL_GALLERY_FIRST)));
      more.hidden = !cut;
      status.textContent = `${tiles.filter((tile) => !tile.hidden).length} designs shown`;
      for (const filter of filters) {
        const on = filter.dataset.nailFilter === tag;
        filter.setAttribute('aria-pressed', String(on));
        filter.className = cn(FILTER, on ? FILTER_ON : FILTER_OFF);
      }
      setIds(photosOf(tag));
    };

    const onClick = (e: MouseEvent) => {
      const target = e.target as Element;
      const tile = target.closest<HTMLElement>('[data-nail-open]');
      const filter = target.closest<HTMLElement>('[data-nail-filter]');
      if (tile) {
        opener.current = tile;
        setUsed(true);
        setStart(tile.dataset.nailOpen as NailPhotoId);
      } else if (filter) {
        tag = filter.dataset.nailFilter!;
        show();
        filter.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
        track('filter_select', { filter: tag, location_on_page: 'nail_gallery' });
      } else if (target.closest('[data-nail-more]')) {
        expanded = true;
        show();
        tiles[NAIL_GALLERY_FIRST].querySelector('button')?.focus({ preventScroll: true });
      }
    };
    section.addEventListener('click', onClick);
    return () => section.removeEventListener('click', onClick);
  }, []);

  return used ? (
    <Suspense fallback={null}>
      <NailLightbox ids={ids} start={start} onClose={() => setStart(null)} returnFocus={opener} />
    </Suspense>
  ) : null;
}
