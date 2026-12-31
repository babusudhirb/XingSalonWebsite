// Home hero photos: node scripts/hero-images.mjs <folder with "Picture 1.jpg" to "Picture 5.jpg">
import sharp from 'sharp';
const [from, out = 'public/images'] = process.argv.slice(2);
const W = 2400, H = 1266;
// name, file, photo width on the wide canvas, px cut from the top, left fade, backdrop (none: the photo's own edge)
const PHOTOS = [
  ['portrait', 'media-originals/home-hero/portrait.png', 1300, 130, 220],
  ['turn', `${from}/Picture 1.jpg`, 1300, 80, 160],
  ['flow', `${from}/Picture 2.jpg`, 1300, 60, 460, '#26161a'],
  ['quiet', `${from}/Picture 3.jpg`, 1400, 0, 120],
  ['mood', `${from}/Picture 4.jpg`, 1400, 0, 160],
  ['glow', `${from}/Picture 5.jpg`, 1300, 85, 120],
];
const save = (input, name, widths) =>
  Promise.all(widths.flatMap((w) => [
    sharp(input).resize({ width: w }).webp({ quality: 82 }).toFile(`${out}/${name}-${w}.webp`),
    sharp(input).resize({ width: w }).avif({ quality: 60 }).toFile(`${out}/${name}-${w}.avif`),
  ]));
for (const [name, file, w, cut, fade, colour] of PHOTOS) {
  const photo = await sharp(file).rotate().removeAlpha().toBuffer();
  if (name !== 'portrait') await save(photo, `home-hero-${name}`, [480, 736]);
  const placed = await sharp(photo).resize({ width: w }).extract({ left: 0, top: cut, width: w, height: H }).png().toBuffer();
  const edge = await sharp(placed).extract({ left: 0, top: 0, width: 12, height: H }).resize(1, H, { fit: 'fill' }).png().toBuffer();
  const back = colour
    ? await sharp({ create: { width: W, height: H, channels: 3, background: colour } }).png().toBuffer()
    : await sharp(await sharp(edge).resize(W, H, { fit: 'fill' }).png().toBuffer()).blur(40).png().toBuffer();
  const mask = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${H}"><linearGradient id="g"><stop stop-color="#fff" stop-opacity="0"/><stop offset="${fade / w}" stop-color="#fff"/></linearGradient><rect width="100%" height="100%" fill="url(#g)"/></svg>`);
  const model = await sharp(placed).ensureAlpha().composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();
  const wide = await sharp(back).composite([{ input: model, left: W - w, top: 0 }]).png().toBuffer();
  await save(wide, `home-hero-${name}-wide`, [1280, 1920, 2400]);
}
