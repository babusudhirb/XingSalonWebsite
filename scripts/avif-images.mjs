// AVIF versions of the photos that are listed by name in the data files: a small one for phones and rows, and the full
// size. Run after adding or replacing one: node scripts/avif-images.mjs (it only writes what is missing or older).
//   work-*.webp            src/data/workPhotos.ts     -> -320.avif, -600.avif
//   services/<slug>.webp   src/data/serviceImages.ts  -> -480.avif, .avif
//   reel-*-poster.webp     src/data/media.ts          -> -360.avif, -576.avif
//   offers/*-800.webp      src/data/individualOffers.ts -> -320.avif
import { existsSync, readdirSync, statSync } from 'node:fs';
import sharp from 'sharp';

const ROOT = 'public/images';
const names = (dir, test) => readdirSync(dir).filter((file) => test.test(file)).map((file) => `${dir}/${file.replace(/\.webp$/, '')}`);
const jobs = [
  ...names(ROOT, /^work-[a-z]+-\d+\.webp$/).flatMap((file) => [[file, 320, `${file}-320.avif`], [file, 600, `${file}-600.avif`]]),
  ...names(`${ROOT}/services`, /^(?!.*-480\.webp$).*\.webp$/).flatMap((file) => [[file, 480, `${file}-480.avif`], [file, 0, `${file}.avif`]]),
  ...names(ROOT, /^reel-.*-poster\.webp$/).flatMap((file) => [[file, 360, `${file}-360.avif`], [file, 576, `${file}-576.avif`]]),
  ...names(`${ROOT}/offers`, /-800\.webp$/).map((file) => [file, 320, `${file.replace(/-800$/, '')}-320.avif`]),
];

let written = 0;
async function next() {
  for (let job = jobs.shift(); job; job = jobs.shift()) {
    const [from, width, to] = job;
    const source = `${from}.webp`;
    if (existsSync(to) && statSync(to).mtimeMs >= statSync(source).mtimeMs) continue;
    const image = sharp(source);
    if (width) image.resize({ width, withoutEnlargement: true });
    await image.avif({ quality: 55, effort: 5 }).toFile(to);
    written += 1;
  }
}
await Promise.all([next(), next(), next()]);
console.log(`Wrote ${written} AVIF files.`);
