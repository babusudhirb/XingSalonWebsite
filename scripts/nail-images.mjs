// Makes the web copies of the nail photos in src/data/nailPhotos.ts from the untouched originals in
// media-originals/nails/ (kept out of Git).   node scripts/nail-images.mjs [photo id …]
//   <file>-800/-1200/-1600   the whole photo, for the lightbox
//   <file>-tile-320/-480/-800   the cropped tile
// Only crops, resizes and compresses; never enlarges. The output is sRGB, turned upright, with no EXIF (no location).
import { existsSync, mkdirSync } from 'node:fs';
import sharp from 'sharp';
import { nailPhotos } from '../src/data/nailPhotos.ts';

const FROM = 'media-originals/nails';
const OUT = 'public/images/nails/client-work';
const SHAPE = { '4:5': 5 / 4, square: 1, wide: 9 / 16 };

/** Each photo's original, and its tile: [left, top, width] as parts of the original, set by eye so no nail is cut. */
const SOURCES = {
  'nude-almond': ['IMG_1739.HEIC', [0.06, 0.12, 0.88]],
  'floral-french': ['IMG_4746.HEIC', [0.1, 0.08, 0.9]],
  'pearl-chrome': ['IMG_4465.HEIC', [0.12, 0.1, 0.84]],
  'burgundy-gloss': ['IMG_2239.HEIC', [0.05, 0.12, 0.88]],
  'pastel-florals': ['IMG_8311.HEIC', [0.09, 0.14, 0.76]],
  'silver-french': ['IMG_2231.HEIC', [0.17, 0.325, 0.62]],
  'graphic-teal': ['IMG_8636.HEIC', [0.02, 0.04, 0.94]],
  'floral-pedicure': ['IMG_7559.HEIC', [0, 0.05, 1]],
  'silver-mirror': ['IMG_1237.HEIC', [0.08, 0.08, 0.92]],
  'burnt-orange': ['IMG_8703.HEIC', [0.1, 0.1, 0.8]],
  'red-french': ['IMG_1878.HEIC', [0.16, 0.14, 0.84]],
  'red-florals': ['IMG_2166.HEIC', [0, 0.06, 0.86]],
  'daisy-nude': ['IMG_7845.HEIC', [0, 0.0625, 1]],
  'olive-gloss': ['IMG_1854.HEIC', [0.14, 0.13, 0.76]],
  'pink-glitter': ['IMG_9708.HEIC', [0.08, 0.14, 0.76]],
  'lavender-square': ['34bfa72d-029c-453f-b3aa-1ca3d5d228fa.jpg.jpeg', [0, 0, 1]],
  'festive-santa': ['IMG_3498.JPG.jpeg', [0, 0, 1]],
  'silver-mirror-2': ['IMG_1239.HEIC', [0.14, 0.14, 0.76]],
  'red-florals-2': ['IMG_2160.HEIC', [0.05, 0.08, 0.9]],
  'floral-pedicure-2': ['IMG_7558.HEIC', [0, 0.0625, 1]],
};
const HERO = ['IMG_1239.HEIC', [0.12, 0.2, 0.8]];

mkdirSync(OUT, { recursive: true });
const only = process.argv.slice(2);

async function save(image, size, file) {
  const small = image.clone().resize(size, null, { withoutEnlargement: true });
  await Promise.all([small.clone().webp({ quality: 82, effort: 5 }).toFile(`${OUT}/${file}-${size}.webp`), small.clone().avif({ quality: 58, effort: 4 }).toFile(`${OUT}/${file}-${size}.avif`)]);
}

/** The original upright and in sRGB, cut to `box`. */
async function cut(name, box, shape) {
  const path = `${FROM}/${name}`;
  if (!existsSync(path)) throw new Error(`missing original: ${path}`);
  const { data, info } = await sharp(path).rotate().toColourspace('srgb').raw().toBuffer({ resolveWithObject: true });
  const raw = () => sharp(data, { raw: { width: info.width, height: info.height, channels: info.channels } });
  if (!box) return { whole: raw(), info };
  const width = Math.round(box[2] * info.width);
  const left = Math.min(Math.round(box[0] * info.width), info.width - width);
  const top = Math.round(box[1] * info.height);
  const height = Math.min(Math.round(width * shape), info.height);
  if (top + height > info.height) throw new Error(`${name}: the crop runs off the photo`);
  return { whole: raw(), tile: raw().extract({ left, top, width, height }), info };
}

const jobs = Object.entries(nailPhotos).filter(([id]) => !only.length || only.includes(id));
async function next() {
  for (let job = jobs.shift(); job; job = jobs.shift()) {
    const [id, photo] = job;
    const [name, box] = SOURCES[id];
    const { whole, tile } = await cut(name, box, SHAPE[photo.tile ?? '4:5']);
    for (const size of [320, 480, 800]) await save(tile, size, `${photo.file}-tile`);
    for (const size of [800, 1200, photo.size[0]]) await save(whole, size, photo.file);
  }
}
if (!only.length || only.includes('hero')) {
  const { tile } = await cut(HERO[0], HERO[1], 1);
  for (const size of [480, 800, 1200]) await save(tile, size, 'xing-nail-care-hero');
}
await Promise.all([next(), next(), next()]);
console.log('Nail photos written to', OUT);
