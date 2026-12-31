// Nail work done at Xing, photographed in the salons: one entry per photo, used by the Nail Care gallery and the nail
// service pages. The files and crops are made by scripts/nail-images.mjs, which also names each original.
//
// Rules: `name` and `alt` say what is visible. Never name a product (acrylic, hard gel, poly gel…) or a salon branch:
// neither is recorded for these photos.
// Keep this file free of React/asset imports: scripts/nail-images.mjs and vite.config.ts read it.
import type { Img } from './content';

export const NAIL_TAGS = ['Minimal & Nude', 'Chrome & Gloss', 'French Tips', 'Designer Art', 'Glitter & Party', 'Pedicure'] as const;
export type NailTag = (typeof NAIL_TAGS)[number];

interface NailPhoto {
  /** /images/nails/client-work/<file>-… */
  file: string;
  name: string;
  alt: string;
  tags: NailTag[];
  /** Size of the whole photo (the lightbox shows it uncropped). */
  size: [width: number, height: number];
  /** Shape of the cropped tile; 4:5 unless the photo needs its own. */
  tile?: 'square' | 'wide';
}

const PORTRAIT: [number, number] = [1600, 2133];

export const nailPhotos = {
  'nude-almond': { file: 'xing-nude-almond-nails', name: 'Nude Almond', alt: 'Long nude-pink almond nails with a glossy finish', tags: ['Minimal & Nude'], size: PORTRAIT },
  'floral-french': { file: 'xing-floral-french-tips', name: 'Floral French', alt: 'White French tips with delicate floral nail art', tags: ['French Tips'], size: PORTRAIT },
  'pearl-chrome': { file: 'xing-pearl-pink-chrome-nails', name: 'Pearl Chrome', alt: 'Iridescent pink chrome nails at Xing Salon Bangalore', tags: ['Chrome & Gloss'], size: PORTRAIT },
  'burgundy-gloss': { file: 'xing-burgundy-glossy-nails', name: 'Burgundy Gloss', alt: 'Deep burgundy almond nails with a glossy finish', tags: ['Chrome & Gloss'], size: PORTRAIT },
  'pastel-florals': { file: 'xing-pastel-floral-nail-art', name: 'Pastel Florals', alt: 'Pastel floral nail art with dimensional details and silver glitter', tags: ['Designer Art'], size: PORTRAIT },
  'silver-french': { file: 'xing-silver-glitter-french-tips', name: 'Silver French', alt: 'Silver glitter French tips on a nude nail base', tags: ['French Tips'], size: PORTRAIT },
  'graphic-teal': { file: 'xing-graphic-teal-nail-art', name: 'Graphic Teal', alt: 'Turquoise and black nail art with fine lines and gold accents', tags: ['Designer Art'], size: PORTRAIT },
  'floral-pedicure': { file: 'xing-floral-pedicure', name: 'Floral Pedicure', alt: 'Pink floral pedicure with nail polish colour samples', tags: ['Pedicure'], size: PORTRAIT },
  'silver-mirror': { file: 'xing-white-silver-chrome-nails', name: 'White & Silver Chrome', alt: 'White manicure with silver mirror chrome accent nails', tags: ['Chrome & Gloss'], size: PORTRAIT },
  'burnt-orange': { file: 'xing-burnt-orange-glossy-nails', name: 'Burnt Orange', alt: 'Burnt-orange nails with a high-gloss finish', tags: ['Chrome & Gloss'], size: PORTRAIT },
  'red-french': { file: 'xing-red-french-tips', name: 'Red French Tips', alt: 'Red manicure with curved French accent tips', tags: ['French Tips'], size: PORTRAIT },
  'red-florals': { file: 'xing-red-floral-nail-art', name: 'Red Florals', alt: 'Glossy red nails with delicate white flower accents', tags: ['Designer Art'], size: PORTRAIT },
  'daisy-nude': { file: 'xing-nude-daisy-nails', name: 'Daisy Nude', alt: 'Soft nude manicure with delicate daisy nail art', tags: ['Minimal & Nude'], size: PORTRAIT },
  'olive-gloss': { file: 'xing-olive-green-glossy-nails', name: 'Olive Gloss', alt: 'Glossy olive-green manicure at Xing Salon', tags: ['Chrome & Gloss'], size: PORTRAIT },
  'pink-glitter': { file: 'xing-pink-glitter-nails', name: 'Pink Glitter', alt: 'Pink glitter nails with a sparkling gradient finish', tags: ['Glitter & Party'], size: PORTRAIT },
  'lavender-square': { file: 'xing-lavender-square-glitter-nails', name: 'Lavender Square Nails', alt: 'Square lavender and nude nails with glitter accents', tags: ['Glitter & Party'], size: [1280, 1280], tile: 'square' },
  'festive-santa': { file: 'xing-christmas-nail-art', name: 'Festive Santa', alt: 'Christmas nail art with Santa and festive ornaments', tags: ['Designer Art'], size: [1600, 899], tile: 'wide' },
  // Second views of a design above.
  'silver-mirror-2': { file: 'xing-white-silver-chrome-nails-both-hands', name: 'White & Silver Chrome', alt: 'White nails with silver chrome accents at Xing Salon Bangalore', tags: ['Chrome & Gloss'], size: PORTRAIT },
  'red-florals-2': { file: 'xing-red-floral-nail-art-close-up', name: 'Red Florals', alt: 'Red nails with small white flowers, hands resting on a wooden table', tags: ['Designer Art'], size: PORTRAIT },
  'floral-pedicure-2': { file: 'xing-floral-french-pedicure-close-up', name: 'Floral Pedicure', alt: 'French pedicure with pink polish and white floral details', tags: ['Pedicure'], size: PORTRAIT },
} satisfies Record<string, NailPhoto>;

export type NailPhotoId = keyof typeof nailPhotos;

const PATH = '/images/nails/client-work';
const TILE = { '4:5': [800, 1000], square: [800, 800], wide: [800, 450] } as const;
const set = (file: string, widths: number[], type: string) => widths.map((w) => `${file}-${w}.${type} ${w}w`).join(', ');

export const nailPhoto = (id: NailPhotoId): NailPhoto => nailPhotos[id];

/** The cropped photo for a tile or card. */
export function nailTile(id: NailPhotoId): Img {
  const { file, alt, tile } = nailPhoto(id);
  const [width, height] = TILE[tile ?? '4:5'];
  const base = `${PATH}/${file}-tile`;
  return { src: `${base}-800.webp`, srcSet: set(base, [320, 480, 800], 'webp'), avifSrcSet: set(base, [320, 480, 800], 'avif'), alt, width, height };
}

/** The whole photo, for the lightbox. Never larger than the original. */
export function nailFull(id: NailPhotoId): Img {
  const { file, alt, size } = nailPhoto(id);
  const base = `${PATH}/${file}`;
  const widths = [800, 1200, size[0]];
  return { src: `${base}-1200.webp`, srcSet: set(base, widths, 'webp'), avifSrcSet: set(base, widths, 'avif'), alt, width: size[0], height: size[1] };
}

/** The Nail Care page's opening photo: both hands, near-square. */
export const nailCareHero: Img = {
  src: `${PATH}/xing-nail-care-hero-800.webp`,
  srcSet: set(`${PATH}/xing-nail-care-hero`, [480, 800, 1200], 'webp'),
  avifSrcSet: set(`${PATH}/xing-nail-care-hero`, [480, 800, 1200], 'avif'),
  alt: nailPhotos['silver-mirror-2'].alt,
  width: 1200,
  height: 1200,
};
export const NAIL_HERO_SIZES = '(min-width: 1280px) 40rem, (min-width: 1024px) 50vw, 100vw';

/** The Nail Care gallery, in order. `also` is another photo of the same design, shown next to it in the lightbox. */
export const nailGallery: Array<{ id: NailPhotoId; also?: NailPhotoId }> = [
  { id: 'nude-almond' },
  { id: 'floral-french' },
  { id: 'pearl-chrome' },
  { id: 'burgundy-gloss' },
  { id: 'pastel-florals' },
  { id: 'silver-french' },
  { id: 'graphic-teal' },
  { id: 'floral-pedicure', also: 'floral-pedicure-2' },
  // Behind "View All Nail Designs".
  { id: 'silver-mirror', also: 'silver-mirror-2' },
  { id: 'red-french' },
  { id: 'burnt-orange' },
  { id: 'daisy-nude' },
  { id: 'red-florals', also: 'red-florals-2' },
  { id: 'olive-gloss' },
  { id: 'pink-glitter' },
  { id: 'lavender-square' },
  { id: 'festive-santa' },
];
export const NAIL_GALLERY_FIRST = 8;
