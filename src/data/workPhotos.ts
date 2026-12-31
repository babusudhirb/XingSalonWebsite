// Photos of the salons' own work, for the home page's gallery and the service pages.
// Keep this file free of React/asset imports: vite.config.ts also reads it.
import { img } from './site';

/** A photo of the salon's own work, named by what it shows. Files are 600 × 800 portraits in /public/images, with AVIF versions from scripts/avif-images.mjs. */
const work = (name: string, caption: string) => ({
  caption,
  image: { ...img(name, `${caption} at Xing Salon Bangalore`, 600, 800), avifSrcSet: `/images/${name}-320.avif 320w, /images/${name}-600.avif 600w` },
});

// Real client results only: no stock photos here. Service pages show these too, through `workPhotos`.
export const transformations = {
  eyebrow: 'Real Transformations',
  title: 'Signature Transformations',
  cta: 'View More',
  categories: [
    {
      label: 'Balayage',
      items: [
        work('work-balayage-1', 'Caramel balayage curls'),
        work('work-balayage-2', 'Honey balayage waves'),
        work('work-balayage-4', 'Golden copper balayage'),
        work('work-balayage-5', 'Blonde face-framing balayage'),
        work('work-balayage-3', 'Soft bronze balayage'),
        work('work-balayage-6', 'Chestnut balayage'),
        work('work-balayage-7', 'Caramel melt on dark hair'),
        work('work-balayage-8', 'Mocha balayage with bouncy layers'),
      ],
    },
    {
      label: 'Highlights',
      items: [
        work('work-highlights-1', 'Golden blonde highlights'),
        work('work-highlights-2', 'Ash blonde highlights'),
        work('work-highlights-3', 'Copper ribbon highlights'),
        work('work-highlights-4', 'Honey highlights on dark hair'),
        work('work-highlights-5', 'Soft ash-brown highlights'),
        work('work-highlights-6', 'Sun-kissed caramel highlights'),
        work('work-highlights-7', 'Mahogany highlights'),
        work('work-highlights-8', 'Warm copper-blonde highlights'),
      ],
    },
    {
      label: 'Haircuts & Styling',
      items: [
        work('work-haircut-2', 'Long layers with a soft blow-dry'),
        work('work-haircut-6', 'Face-framing layers'),
        work('work-haircut-1', 'Bouncy layered curls'),
        work('work-haircut-4', 'Shoulder-length layered cut'),
        work('work-haircut-7', 'Layers with golden highlights'),
        work('work-haircut-3', 'Side-swept layers'),
        work('work-haircut-5', 'Layered cut, back view'),
        work('work-haircut-8', 'Soft layered cut with a polished blow-dry'),
      ],
    },
    {
      label: 'Global Colour',
      items: [
        work('work-global-1', 'Copper global colour'),
        work('work-global-2', 'Rose-brown global colour'),
        work('work-global-3', 'Vivid copper-red'),
        work('work-global-4', 'Burnt copper layers'),
        work('work-global-5', 'Golden brown curls'),
        work('work-global-6', 'Chocolate brown waves'),
        work('work-global-7', 'Light chestnut brown'),
        work('work-global-8', 'Rosewood brown layers'),
      ],
    },
    {
      label: 'Crazy Fashion Colour',
      items: [
        work('work-fashion-3', 'Plum with a purple money piece'),
        work('work-fashion-1', 'Teal green waves'),
        work('work-fashion-8', 'Fiery red dip-dye'),
        work('work-fashion-4', 'Purple and lilac streaks'),
        work('work-fashion-5', 'Lilac face-framing colour'),
        work('work-fashion-6', 'Red colour-fade bob'),
        work('work-fashion-2', 'Violet panels'),
        work('work-fashion-7', 'Deep burgundy'),
      ],
    },
    {
      label: 'Keratin & Smoothening',
      items: [
        work('work-smoothing-2', 'Glass-smooth straight hair'),
        work('work-smoothing-3', 'Smooth, glossy finish'),
        work('work-smoothing-1', 'Sleek, frizz-free lengths'),
        work('work-smoothing-4', 'Extra-long hair, smooth from root to tip'),
        work('work-smoothing-5', 'Soft, natural-looking smoothness'),
        work('work-smoothing-6', 'Extra-long hair, sleek back view'),
        work('work-smoothing-7', 'Silky, glossy keratin finish'),
        work('work-smoothing-8', 'Smooth, polished keratin lengths'),
      ],
    },
    {
      label: 'Nanoplastia',
      items: [
        work('work-nanoplastia-3', 'Poker-straight, glossy finish'),
        work('work-nanoplastia-1', 'Sleek V-cut lengths'),
        work('work-nanoplastia-2', 'Mirror-shine straight hair'),
        work('work-nanoplastia-4', 'Smooth mid-length hair'),
        work('work-nanoplastia-5', 'Long, frizz-free lengths'),
        work('work-nanoplastia-6', 'Smoothed coloured hair'),
        work('work-nanoplastia-7', 'Silky straight hair'),
        work('work-nanoplastia-8', 'Sleek waist-length hair'),
      ],
    },
    {
      label: 'Men’s Grooming',
      items: [
        work('work-men-1', 'Textured quiff with skin fade and beard'),
        work('work-men-2', 'Brushed-up quiff with taper fade'),
        work('work-men-3', 'Mid fade with full beard'),
        work('work-men-4', 'Side-swept top with low fade'),
        work('work-men-6', 'Tapered side-part with a shaped beard'),
        work('work-men-7', 'Classic groomed look with beard'),
        work('work-men-8', 'Skin fade with line detail'),
      ],
    },
  ],
};

/** The first `count` photos of each named Transformations category, in the shape a service page gallery takes. */
export const workPhotos = (labels: string[], count = Infinity) =>
  transformations.categories
    .filter((category) => labels.includes(category.label))
    .flatMap((category) => category.items.slice(0, count).map((item) => ({ ...item.image, design: item.caption })));

/** Treatment photos for a service page gallery: /images/gal-<slug>-<n>.webp (600 × 600), each with a 400px version. */
export const servicePhotos = (slug: string, items: Array<[design: string, alt: string]>) =>
  items.map(([design, alt], i) => {
    const file = `/images/gal-${slug}-${i + 1}`;
    return { src: `${file}.webp`, srcSet: `${file}-400.webp 400w, ${file}.webp 600w`, alt, width: 600, height: 600, design };
  });
