import { nailPhoto, nailTile, type NailPhotoId } from '../../data/nailPhotos';
import { cn } from '../../lib/cn';
import { Picture } from '../ui/Primitives';

const ASPECT = { '4:5': 'aspect-[4/5]', square: 'aspect-square', wide: 'aspect-video' } as const;

/** One nail photo with its design name; pressing it opens the lightbox. Used by the gallery and the service pages. */
export function NailTile({ id, sizes, views = 1, onOpen }: { id: NailPhotoId; sizes: string; views?: number; onOpen?: (button: HTMLButtonElement) => void }) {
  const { name, tile } = nailPhoto(id);
  return (
    <button
      type="button"
      data-nail-open={id}
      aria-haspopup="dialog"
      aria-label={`View ${name}${views > 1 ? `, ${views} photos` : ''}`}
      onClick={onOpen && ((e) => onOpen(e.currentTarget))}
      className="group block w-full text-left"
    >
      <span className={cn('block overflow-hidden rounded-2xl bg-blush', ASPECT[tile ?? '4:5'])}>
        <Picture image={nailTile(id)} sizes={sizes} className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100" />
      </span>
      <span className="mt-2.5 block text-base font-medium leading-snug text-ink md:text-sm">{name}</span>
    </button>
  );
}
