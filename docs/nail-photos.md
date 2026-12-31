# Nail photos

Real client nails, photographed at Xing. The untouched originals are in `media-originals/nails/`, which is **not in Git**: keep a backup.
Web copies are in `public/images/nails/client-work/`. Remake them with `node scripts/nail-images.mjs`.

Rules: crop, resize and compress only. No AI edits, no stock photos. Don't name a product (acrylic, hard gel) or a salon branch: neither is recorded for these photos.

| Original | Web name | Also used on (besides the Nail Care gallery) |
|---|---|---|
| IMG_1739.HEIC | xing-nude-almond-nails | Nail Extensions: card, main photo, looks |
| IMG_4746.HEIC | xing-floral-french-tips | Nail Care thumbnail; French Nail Art: card, main photo; Nail Art: French Tips |
| IMG_4465.HEIC | xing-pearl-pink-chrome-nails | Chrome Nail Art card; Nail Art: Chrome |
| IMG_2239.HEIC | xing-burgundy-glossy-nails | Gel Polish: card, main photo |
| IMG_8311.HEIC | xing-pastel-floral-nail-art | Nail Art: 3D Art |
| IMG_2231.HEIC | xing-silver-glitter-french-tips | looks: French Nail Art, Nail Art |
| IMG_8636.HEIC | xing-graphic-teal-nail-art | Nail Art: Liner Art |
| IMG_7559.HEIC | xing-floral-pedicure | Deluxe Mani & Pedi card |
| IMG_1237.HEIC | xing-white-silver-chrome-nails | Nail Art: main photo, looks; looks: Hard Gel Overlay |
| IMG_8703.HEIC | xing-burnt-orange-glossy-nails | looks: Gel Polish; Nail Art: Gel Polish |
| IMG_1878.HEIC | xing-red-french-tips | looks: French Nail Art, Nail Art |
| IMG_2166.HEIC | xing-red-floral-nail-art | looks: Nail Art |
| IMG_7845.HEIC | xing-nude-daisy-nails | looks: UV Builder Overlay, Nail Art |
| IMG_1854.HEIC | xing-olive-green-glossy-nails | looks: Nail Polish |
| IMG_9708.HEIC | xing-pink-glitter-nails | looks: Temporary Nail Extensions, Nail Art |
| 34bfa72d-029c-453f-b3aa-1ca3d5d228fa.jpg.jpeg | xing-lavender-square-glitter-nails | looks: Nail Extensions; Nail Art: Glitter |
| IMG_3498.JPG.jpeg | xing-christmas-nail-art | looks: Nail Art |
| IMG_1239.HEIC | xing-white-silver-chrome-nails-both-hands, xing-nail-care-hero | Nail Care main photo; second view in the gallery |
| IMG_2160.HEIC | xing-red-floral-nail-art-close-up | second view in the gallery |
| IMG_7558.HEIC | xing-floral-french-pedicure-close-up | second view in the gallery; looks: Manicure |

To add a photo: put the original in `media-originals/nails/`, add it to `src/data/nailPhotos.ts` and to `SOURCES` in `scripts/nail-images.mjs`, then run the script.
The host caches images for 7 days, so a replaced photo needs a new file name.
