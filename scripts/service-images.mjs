// Makes public/images/services/<slug>.webp (4:3, with a 480px version) from the photos chosen in
// src/data/serviceImages.ts. Never enlarges a photo.   node scripts/service-images.mjs [slug …]
import { mkdirSync } from 'node:fs';
import sharp from 'sharp';
import { servicePhotoMap } from '../src/data/serviceImages.ts';

const OUT = 'public/images/services';
mkdirSync(OUT, { recursive: true });
const only = process.argv.slice(2);

await Promise.all(
  Object.entries(servicePhotoMap)
    .filter(([slug]) => !only.length || only.includes(slug))
    .map(async ([slug, { from, box, width, file = slug }]) => {
      const source = sharp(`public/images/${from}`);
      const meta = await source.metadata();
      const [left, top, w] = box ?? [0, 0, meta.width];
      const h = Math.round((w * 3) / 4);
      if (width > w || left + w > meta.width || top + h > meta.height) throw new Error(`${slug}: the box is outside ${from} (${meta.width}×${meta.height})`);
      const crop = source.extract({ left, top, width: w, height: h });
      const save = (size, name) => crop.clone().resize(size, Math.round((size * 3) / 4)).webp({ quality: 84, effort: 6 }).toFile(`${OUT}/${name}.webp`);
      await save(width, file);
      if (width > 480) await save(480, `${file}-480`);
    }),
);
console.log('Service photos written to', OUT);
