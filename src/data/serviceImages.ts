// One photo per service: the only place a service's photo is chosen. Service heroes, listing cards, related links,
// salon pages, blog service cards, link previews and the home page's category cards all read from here.
//
// To change one: edit its line, run `node scripts/service-images.mjs`, and look at the result. `box` is the 4:3 part
// of the source to keep, [left, top, width] in the source's own pixels; leave it out when the source is already 4:3.
//
// Rules: the photo shows the service named beside it, no photo twice within a category, no text or watermark in the
// crop. `alt` says what is visible; only photos marked `xing` were taken in a Xing salon, so only those may say so.
import type { Img } from './content';

interface ServicePhoto {
  /** File in public/images. */
  from: string;
  box?: [left: number, top: number, width: number];
  /** Width of the finished 4:3 photo. */
  width: number;
  alt: string;
  /** What must stay in view when a frame is wider or taller than 4:3 (CSS object-position). */
  focus?: string;
  xing?: true;
  /** The finished file's name, when it isn't the slug. Give a replaced photo a new one: browsers keep the old for a week. */
  file?: string;
}

export const servicePhotoMap: Record<string, ServicePhoto> = {
  // Category cards on the home page and /services
  'hair-care': { from: 'work-highlights-3.webp', box: [0, 150, 600], width: 600, alt: 'Long, glossy brown waves with soft highlights at Xing Salon Bangalore', xing: true },
  'skin-body': { from: 'svc-facial-cleanup-hero.webp', width: 800, alt: 'Facial mask being brushed onto a woman’s cheek' },
  'nail-care': { from: 'nails/client-work/xing-floral-french-tips-1600.webp', box: [0, 315, 1600], width: 800, alt: 'White French tips with delicate floral nail art at Xing Salon Bangalore', file: 'nail-care-floral-french', xing: true },

  // Hair care
  'womens-haircut-styling': { from: 'womens-haircut-blow-dry-bangalore.webp', width: 800, alt: 'Women’s layered haircut with a blow dry at Xing Salon Bangalore', xing: true },
  'blow-drying-styling': { from: 'guide-hair-spa.webp', box: [60, 0, 533], width: 533, alt: 'Stylist blow-drying a client’s hair' },
  'mens-haircut-beard-grooming': { from: 'svc-mens-haircut-grooming-hero.webp', width: 800, alt: 'Man with a textured fringe and a low taper haircut', focus: '50% 20%' },
  'kids-haircut': { from: 'svc-kids-haircut-hero.webp', box: [10, 8, 780], width: 780, alt: 'Boy with a textured cut and faded sides', focus: '50% 30%' },
  balayage: { from: 'balayage-hair-colour-bangalore.webp', width: 800, alt: 'Blonde face-framing balayage at Xing Salon Bangalore', focus: '50% 60%', xing: true },
  highlights: { from: 'work-highlights-1.webp', box: [0, 200, 600], width: 600, alt: 'Golden blonde highlights in loose waves at Xing Salon Bangalore', xing: true },
  'global-hair-color': { from: 'color-global.webp', width: 640, alt: 'Client with copper-red global hair colour at Xing Salon Bangalore', focus: '50% 30%', xing: true },
  'fashion-color': { from: 'color-fashion.webp', width: 640, alt: 'Purple and lilac fashion colour streaks at Xing Salon Bangalore', xing: true },
  'keratin-treatment': { from: 'keratin-hair-treatment-bangalore.webp', width: 800, alt: 'Sleek, glossy straight hair after a keratin treatment at Xing Salon Bangalore', xing: true },
  'hair-smoothening': { from: 'work-smoothing-1.webp', box: [0, 210, 600], width: 600, alt: 'Straight, smooth lengths with brown ends at Xing Salon Bangalore', xing: true },
  nanoplastia: { from: 'work-nanoplastia-1.webp', box: [0, 180, 600], width: 600, alt: 'Sleek black lengths in a V-cut at Xing Salon Bangalore', xing: true },
  'olaplex-bond-repair': { from: 'work-balayage-2.webp', box: [0, 200, 600], width: 600, alt: 'Soft, shiny colour-treated waves at Xing Salon Bangalore', xing: true },
  'moroccan-hair-spa': { from: 'gal-hair-spa-4.webp', box: [0, 100, 600], width: 600, alt: 'Creamy hair mask being worked through long hair' },
  'tribond-hair-spa': { from: 'gal-hair-spa-2.webp', box: [0, 60, 600], width: 600, alt: 'Long hair being rinsed at a salon basin' },
  'anti-dandruff-hair-spa': { from: 'gal-hair-spa-1.webp', box: [0, 30, 600], width: 600, alt: 'Scalp being washed with a rich lather at a salon basin' },
  'anti-hairfall-hair-spa': { from: 'svc-hair-spa-hero.webp', width: 800, alt: 'Relaxing scalp massage during a hair wash', focus: '50% 35%' },

  // Skin care
  'de-tan': { from: 'gal-threading-detan-7.webp', box: [0, 80, 600], width: 600, alt: 'Clay de-tan mask on a client’s face, eyes covered with cotton pads' },
  waxing: { from: 'svc-waxing-hero.webp', width: 800, alt: 'Warm wax being spread on a leg' },
  'facial-cleanup': { from: 'svc-facial-cleanup-hero.webp', width: 800, alt: 'Facial mask being brushed onto a woman’s cheek' },
  'threading-detan': { from: 'svc-threading-detan-hero.webp', width: 800, alt: 'Eyebrow being shaped with thread' },
  'ultra-premium-facial': { from: 'gal-threading-detan-8.webp', box: [0, 20, 600], width: 600, alt: 'Therapist applying a treatment along a client’s jaw during a facial' },
  'hydra-facial': { from: 'svc-hydra-facial-hero.webp', width: 800, alt: 'Hydra facial device gliding over a client’s cheek' },
  'premium-facial': { from: 'gal-threading-detan-6.webp', box: [0, 50, 600], width: 600, alt: 'Creamy face mask being smoothed on with a fan brush' },
  'express-facial': { from: 'gal-facial-cleanup-3.webp', box: [0, 100, 600], width: 600, alt: 'Clear gel being massaged over a client’s face' },
  'body-polish': { from: 'svc-body-polish-hero.webp', width: 800, alt: 'Body scrub being massaged over the back' },
  // PHOTO NEEDED: a scrub or polish on arms or legs.
  'arms-legs-body-polish': { from: 'gal-body-polish-1.webp', box: [0, 100, 600], width: 600, alt: 'Golden sugar scrub being massaged into the shoulder and upper arm' },
  // PHOTO NEEDED: a close-up of heel care. (Shown as "Heel Peel Treatment".)
  pedicure: { from: 'gal-manicure-pedicure-5.webp', box: [0, 60, 600], width: 600, alt: 'Feet resting on a towel during a pedicure' },
  'alga-mani-pedi': { from: 'gal-manicure-pedicure-8.webp', box: [0, 150, 600], width: 600, alt: 'Pink polish being painted on toenails beside a foot bath' },
  manicure: { from: 'svc-manicure-pedicure-hero.webp', width: 800, alt: 'Cuticle care on a hand resting on a white towel' },
  // The Deluxe card on /services/skin-body only; the page itself opens with the photo above.
  'manicure-card': { from: 'nails/client-work/xing-floral-pedicure-1600.webp', box: [0, 491, 1600], width: 800, alt: 'Pink floral pedicure with nail polish colour samples', file: 'manicure-floral-pedicure', xing: true },
  'crystal-mani-pedi': { from: 'gal-manicure-pedicure-7.webp', box: [0, 100, 600], width: 600, alt: 'Toenails being polished with toe separators in place' },

  // Nail care
  'nail-cutting-filing': { from: 'gal-manicure-pedicure-6.webp', box: [0, 130, 600], width: 600, alt: 'Toenail being neatly trimmed by a gloved technician' },
  'nail-polish': { from: 'gal-manicure-pedicure-1.webp', box: [0, 90, 600], width: 600, alt: 'Pink polish being tidied on a hand beside rows of polish bottles' },
  'gel-polish': { from: 'nails/client-work/xing-burgundy-glossy-nails-1600.webp', box: [80, 533, 1440], width: 800, alt: 'Deep burgundy almond nails with a glossy finish', file: 'gel-polish-burgundy-gloss', xing: true },
  'quick-nail-care': { from: 'gal-manicure-pedicure-4.webp', box: [0, 50, 600], width: 600, alt: 'Neatly shaped hands with soft nude polish' },
  'nail-extensions': { from: 'nails/client-work/xing-nude-almond-nails-1600.webp', box: [0, 341, 1600], width: 800, alt: 'Long nude-pink almond nails with a glossy finish', file: 'nail-extensions-nude-almond', focus: '30% 40%', xing: true },
  'temporary-nail-extensions': { from: 'gal-nail-extensions-2.webp', box: [0, 150, 600], width: 600, alt: 'Long red party nails with gold trim and mehndi' },
  'hard-gel-extensions': { from: 'gal-nail-extensions-3.webp', box: [0, 100, 600], width: 600, alt: 'Structured deep red extensions with sculpted flowers and gold beads' },
  'extension-removal': { from: 'gal-manicure-pedicure-2.webp', box: [0, 60, 600], width: 600, alt: 'Gloved nail technician working on a client’s nails' },
  'uv-builder-overlay': { from: 'gal-nails-13.webp', box: [10, 445, 740], width: 740, alt: 'Smooth, glossy white gel nails at Xing Salon Bangalore', focus: '50% 0%', xing: true },
  'hard-gel-overlay': { from: 'gal-nails-8.webp', box: [70, 400, 690], width: 690, alt: 'Burnt orange gel nails at Xing Salon Bangalore', xing: true },
  'nail-refilling': { from: 'gal-nails-3.webp', box: [70, 340, 700], width: 700, alt: 'Fresh lilac almond nails at Xing Salon Bangalore', xing: true },
  'poly-gel-overlay': { from: 'gal-nails-16.webp', box: [180, 440, 580], width: 580, alt: 'Glossy deep red nails with a chrome accent at Xing Salon Bangalore', xing: true },
  'nail-art': { from: 'nails/client-work/xing-white-silver-chrome-nails-1600.webp', box: [0, 560, 1600], width: 800, alt: 'White manicure with silver mirror chrome accent nails', file: 'nail-art-white-silver-chrome', xing: true },
  // The Chrome Nail Art card on /services/nail-care only.
  'nail-art-card': { from: 'nails/client-work/xing-pearl-pink-chrome-nails-1600.webp', box: [240, 832, 1040], width: 800, alt: 'Iridescent pink chrome nails at Xing Salon Bangalore', file: 'nail-art-pearl-chrome', xing: true },
  // PHOTO NEEDED: a full cat eye set.
  'cat-eye-nail-art': { from: 'gal-nail-extensions-4.webp', box: [150, 262, 450], width: 450, alt: 'Plum almond nails with a cat eye shimmer and crystal details', focus: '80% 70%' },
  'marble-nail-art': { from: 'gal-nail-art-2.webp', box: [0, 150, 600], width: 600, alt: 'Brown marble-effect nails with gold veining' },
  'french-nail-art': { from: 'nails/client-work/xing-floral-french-tips-1600.webp', box: [0, 315, 1600], width: 800, alt: 'White French tips with delicate floral nail art', file: 'nail-care-floral-french', xing: true },
};

/** A service's photo, 4:3, with a 480px version: /images/services/<slug>.webp. Falls over at build time if missing. */
export function serviceImage(slug: string): Img {
  const photo = servicePhotoMap[slug];
  if (!photo) throw new Error(`serviceImages: "${slug}" has no photo`);
  const file = `/images/services/${photo.file ?? slug}`;
  return {
    src: `${file}.webp`,
    // From scripts/avif-images.mjs.
    avifSrcSet: `${photo.width > 480 ? `${file}-480.avif 480w, ` : ''}${file}.avif ${photo.width}w`,
    srcSet: photo.width > 480 ? `${file}-480.webp 480w, ${file}.webp ${photo.width}w` : undefined,
    alt: photo.alt,
    width: photo.width,
    height: Math.round((photo.width * 3) / 4),
    focus: photo.focus,
  };
}

/** The photo on a service's listing card: its own when it has one, otherwise its page's. */
export const serviceCardImage = (slug: string) => (`${slug}-card` in servicePhotoMap ? serviceImage(`${slug}-card`) : undefined);
