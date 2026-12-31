import { useRef, useState } from 'react';
import { nailPhoto, type NailPhotoId } from '../../data/nailPhotos';
import type { ServicePageContent } from '../../data/pages/types';
import { cn } from '../../lib/cn';
import { Section, SectionHeader, type Tone } from '../service/SectionHeader';
import { NailLightbox } from './NailLightbox';
import { NailTile } from './NailTile';

/** Photos of finished nails on a service page: beside the words for one or two, under them for more. */
export function NailLooks({ looks, tone }: { looks: NonNullable<ServicePageContent['looks']>; tone: Tone }) {
  const [start, setStart] = useState<NailPhotoId | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const few = looks.photos.length < 3;
  return (
    <Section id="looks" tone={tone} gallery>
      <div data-cta="nail_looks" className={cn(few && 'grid gap-8 md:grid-cols-2 md:items-center md:gap-14')}>
        <div>
          <SectionHeader eyebrow={looks.eyebrow ?? 'Real Work by Xing'} title={looks.title} text={looks.text} />
          {few && (
            <a href="/services/nail-care#nail-gallery" className="mt-4 inline-flex min-h-11 items-center text-base font-medium text-berry underline-offset-4 hover:underline md:text-sm">
              See all nail designs
            </a>
          )}
        </div>
        <ul className={cn('grid items-start gap-x-3 gap-y-5 md:gap-x-5', looks.photos.length === 1 ? 'max-w-sm' : 'grid-cols-2', !few && 'mt-8 md:grid-cols-3 lg:grid-cols-4')}>
          {looks.photos.map((id) => {
            const wide = nailPhoto(id).tile === 'wide';
            return (
              <li key={id} className={cn(wide && 'col-span-2')}>
                <NailTile
                  id={id}
                  sizes={few ? '(min-width: 768px) 24rem, 90vw' : wide ? '(min-width: 1024px) 47vw, 94vw' : '(min-width: 1024px) 23vw, (min-width: 768px) 31vw, 46vw'}
                  onOpen={(button) => {
                    opener.current = button;
                    setStart(id);
                  }}
                />
              </li>
            );
          })}
        </ul>
      </div>
      <NailLightbox ids={looks.photos} start={start} onClose={() => setStart(null)} returnFocus={opener} />
    </Section>
  );
}
