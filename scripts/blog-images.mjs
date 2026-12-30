// Blog photos. Lists each post (slug, category, primary keyword, image now) with the candidate photos from
// public/images for its topic, and makes the crops for the photos chosen in BLOG_IMAGES below.
//   node scripts/blog-images.mjs            list posts and candidates
//   node scripts/blog-images.mjs --write    make public/og/blog/<slug>.{webp,jpg} (1200 × 630) and
//                                           public/images/blog/<slug>-card.webp (640 × 400), and set each post's
//                                           featuredImage and featuredImageAlt
// Rules: one relevant photo per post, used by 2 posts at most; only client photos already on the site; never the
// facialfeedback chat screenshots, AI images or stock. The stock-style files (gal-hair-spa-*, gal-facial-*, gal-body-*,
// gal-manicure-*, gal-nail-art-*, gal-nail-extensions-*, gal-threading-*, gal-waxing-*, gal-kids-*, svc-*-hero) are not
// Xing work, so no post uses them: where we have no photo of the service, the post shows the salon itself.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

const BLOG = 'content/blog';
const IMAGES = 'public/images';
const PREFIXES = ['work-', 'ba-', 'color-', 'svc-', 'gal-', 'nail-', 'men-', 'kids-', 'facial-', 'tattoo-'];
const FOLDERS = ['xinghaircolor', 'xinghairtreatment', 'skincareoffers'];

/**
 * The photo for each post: [source in public/images, what it shows, focus from the top (0–1) for the crops].
 * Alt text says what is in the photo and the topic, in plain words.
 */
export const BLOG_IMAGES = {
  // Hair colour
  'balayage-vs-highlights': ['work-balayage-1.webp', 'Soft caramel balayage on long wavy hair, done at Xing Salon Bangalore', 0.4],
  'what-is-olaplex': ['work-balayage-2.webp', 'Long wavy hair with caramel balayage, coloured at Xing Salon Bangalore', 0.4],
  'make-hair-colour-last': ['work-highlights-2.webp', 'Fresh hair highlights on dark waves at Xing Salon Bangalore', 0.4],
  'hair-colour-indian-skin-tone': ['work-global-2.webp', 'Warm reddish-brown global hair colour in long waves at Xing Salon Bangalore', 0.4],
  'root-touch-up-frequency': ['work-global-3.webp', 'Even copper-red global hair colour from root to tip at Xing Salon Bangalore', 0.4],
  'ammonia-free-hair-colour': ['work-global-6.webp', 'Rich dark brown global hair colour in loose curls at Xing Salon Bangalore', 0.4],
  'grey-hair-coverage-options': ['work-global-7.webp', 'Warm brown global hair colour on layered hair at Xing Salon Bangalore', 0.4],
  'fashion-hair-colour-guide': ['work-fashion-4.webp', 'Purple fashion colour streaks through dark hair at Xing Salon Bangalore', 0.45],
  'client-case-study-colour-consultation-bangalore': ['work-balayage-7.webp', 'Soft brown balayage with a dark root on long wavy hair, done at Xing Salon Bangalore', 0.45],
  'balayage-cost-bangalore': ['work-balayage-4.webp', 'Copper-caramel balayage on long wavy hair, done at Xing Salon Bangalore', 0.45],
  'hair-highlights-cost-bangalore': ['work-highlights-4.webp', 'Light brown highlights through long dark curls at Xing Salon Bangalore', 0.45],
  'global-hair-colour-price-bangalore': ['work-global-4.webp', 'Copper global hair colour on long layered hair at Xing Salon Bangalore', 0.45],
  'first-time-hair-colour-consultation-questions': ['reel-colour-1-poster.webp', 'Xing stylist checking a client’s freshly coloured waves at the salon', 0.55],
  'balayage-on-dark-hair': ['work-balayage-3.webp', 'Brown balayage blended into a naturally dark base at Xing Salon Bangalore', 0.45],
  'full-vs-partial-highlights': ['work-highlights-6.webp', 'Fine brown highlights woven through dark wavy hair at Xing Salon Bangalore', 0.45],
  'balayage-maintenance': ['work-balayage-8.webp', 'Shoulder-length layered hair with caramel balayage ends at Xing Salon Bangalore', 0.45],
  'balayage-vs-ombre-vs-babylights': ['color-ombre.webp', 'Dark hair fading into light copper ends in an ombre at Xing Salon Bangalore', 0.55],
  'low-maintenance-hair-colour': ['work-balayage-6.webp', 'Subtle dark brown balayage in soft waves at Xing Salon Bangalore', 0.45],
  'recolour-previously-coloured-hair': ['ba-haircolor-1-after.webp', 'Dark roots blended into deep red lengths after a colour service at Xing Salon Bangalore', 0.45],
  'hair-colour-without-bleach': ['work-global-8.webp', 'Deep plum-brown global hair colour on layered hair at Xing Salon Bangalore', 0.45],
  'hair-colour-patch-test': ['loc-hsr-5.webp', 'Hair wash stations beside the professional product wall at Xing HSR Layout', 0.5],
  'hair-colour-appointment-duration': ['reel-highlights-1-poster.webp', 'Xing stylist finishing a client’s highlighted hair at the styling station', 0.5],
  'hair-colour-appointments-near-work-bangalore': ['reel-colour-2-poster.webp', 'Plum-brown coloured waves after a colour service at Xing Salon Bangalore', 0.45],
  // Smoothing and treatments
  'what-is-nanoplastia': ['work-nanoplastia-1.webp', 'Smooth, shiny hair after a nanoplastia treatment at Xing Salon Bangalore', 0.4],
  'keratin-aftercare-tips': ['ba-keratin-1-after.webp', 'Smooth hair after a keratin treatment at Xing Salon Bangalore', 0.4],
  'keratin-vs-smoothening-vs-straightening': ['work-smoothing-2.webp', 'Sleek, straight hair after smoothening at Xing Salon Bangalore', 0.4],
  'hard-water-hair-damage-bangalore': ['work-smoothing-1.webp', 'Long smooth hair with copper ends after a smoothing service at Xing Salon Bangalore', 0.4],
  'frizzy-hair-treatment-guide': ['ba-smoothening-1-after.webp', 'Straight, frizz-free hair after smoothening at Xing Salon Bangalore', 0.45],
  'monsoon-hair-care-bangalore': ['work-smoothing-3.webp', 'Long, smooth dark hair after a smoothing service at Xing Salon Bangalore', 0.45],
  'colour-after-keratin': ['gal-hair-15.webp', 'Straight, smooth hair with lighter coloured lengths at Xing Salon Bangalore', 0.45],
  'cysteine-hair-treatment': ['loc-sarjapur-2.webp', 'Styling floor with teal chairs and sculpted mirrors at Xing Sarjapur Road', 0.5],
  'keratin-treatment-cost-bangalore': ['reel-keratin-1-poster.webp', 'Smooth, straight lengths after a keratin treatment at Xing Salon Bangalore', 0.45],
  'hair-smoothening-cost-bangalore': ['work-smoothing-5.webp', 'Long, straight hair after a smoothening service at Xing Salon Bangalore', 0.45],
  'nanoplastia-price-bangalore': ['work-nanoplastia-2.webp', 'Waist-length straight hair after nanoplastia at Xing Salon Bangalore', 0.45],
  'keratin-vs-nanoplastia': ['work-nanoplastia-7.webp', 'Long, straight, glossy hair after nanoplastia at Xing Salon Bangalore', 0.45],
  'hair-spa-vs-keratin': ['reel-keratin-2-poster.webp', 'Smooth hair ends after a keratin treatment at Xing Salon Bangalore', 0.5],
  'first-keratin-appointment': ['ba-keratin-1-before.webp', 'A client’s frizzy, uneven hair before a keratin treatment at Xing Salon Bangalore', 0.5],
  'how-long-hair-smoothing-lasts': ['work-smoothing-7.webp', 'Smooth, straight hair falling down the back after a smoothing service at Xing Salon Bangalore', 0.45],
  'smoothing-treatment-on-coloured-hair': ['work-nanoplastia-6.webp', 'Colour-treated hair with copper lengths, straight after nanoplastia at Xing Salon Bangalore', 0.45],
  'how-stylists-assess-hair': ['reel-haircut-2-poster.webp', 'Xing stylist sectioning a client’s hair at the styling chair', 0.5],
  'hair-repair-vs-conditioning': ['work-highlights-5.webp', 'Highlighted wavy hair held up to show its lengths at Xing Salon Bangalore', 0.45],
  'hair-care-for-swimmers-bangalore': ['gal-hair-23.webp', 'Long, straight, well-kept dark hair at Xing Salon Bangalore', 0.45],
  'hair-care-for-helmet-wearers-bangalore': ['gal-men-1.webp', 'Short, neat men’s haircut with a side fade at Xing Salon Bangalore', 0.4],
  // Hair spa and scalp: the wash stations and products, until there are photos of our own spa services.
  'hair-spa-benefits': ['loc-brookfield-3.webp', 'Hair wash stations with reclining chairs at Xing Brookfield', 0.5],
  'types-of-hair-spa': ['loc-brookfield-3.webp', 'Reclining wash chairs used for hair spas at Xing Brookfield', 0.6],
  'dandruff-causes-treatment-bangalore': ['loc-hsr-5.webp', 'Hair wash area and professional hair-care products at Xing HSR Layout', 0.5],
  'hair-fall-salon-treatment': ['loc-brookfield-2.webp', 'Shelves of professional hair-care products at Xing Brookfield', 0.5],
  'hair-spa-price-bangalore': ['loc-sarjapur-6.webp', 'Hair wash station with a teal chair at Xing Sarjapur Road', 0.5],
  'hair-spa-appointment-checklist': ['loc-sarjapur-6.webp', 'Teal wash chair and basin ready for a hair spa at Xing Sarjapur Road', 0.6],
  // Haircuts and styling
  'blow-dry-vs-ironing-vs-curls': ['ba-styling-1-after.webp', 'Soft, bouncy waves after a styling service at Xing Salon Bangalore', 0.45],
  'haircut-for-face-shape-women': ['work-haircut-4.webp', 'Layered shoulder-length haircut with face-framing at Xing Salon Bangalore', 0.35],
  'layered-haircut-guide': ['work-haircut-1.webp', 'Long layered haircut with soft movement at Xing Salon Bangalore', 0.4],
  'how-often-haircut-women': ['work-haircut-5.webp', 'Freshly cut mid-length layers seen from the back at Xing Salon Bangalore', 0.45],
  'split-ends-causes-treatment': ['ba-haircut-1-after.webp', 'Neat layered ends after a haircut at Xing Salon Bangalore', 0.45],
  'heat-styling-hair-damage': ['gal-hair-20.webp', 'Styled waves on long dark hair in the salon chair at Xing Salon Bangalore', 0.45],
  'mens-haircut-face-shape': ['gal-men-5.webp', 'Men’s side-parted haircut with tapered sides at Xing Salon Bangalore', 0.35],
  'beard-care-routine': ['gal-men-6.webp', 'Full, shaped beard with a faded haircut at Xing Salon Bangalore', 0.45],
  'beard-trim-vs-shave-vs-styling': ['work-men-1.webp', 'Trimmed beard and high-volume haircut at Xing HSR Layout', 0.4],
  'mens-grooming-guide': ['work-men-3.webp', 'Men’s haircut with a sharp fade and shaped beard at Xing Salon Bangalore', 0.45],
  'mens-hair-colour-grey': ['loc-sarjapur-3.webp', 'Styling stations with lit mirrors at Xing Sarjapur Road', 0.5],
  'mens-first-salon-consultation': ['work-men-4.webp', 'Men’s textured haircut with a clean side fade at Xing Salon Bangalore', 0.55],
  'office-ready-grooming-appointment': ['work-men-5.webp', 'Neat men’s haircut with tapered sides at Xing Salon Bangalore', 0.6],
  // Nails
  'acrylic-vs-gel-vs-polygel': ['gal-nails-4.webp', 'Long nails with soft pink and white French tips, done at Xing Salon Bangalore', 0.5],
  'nail-art-ideas-occasions': ['gal-nails-14.webp', 'Black and white patterned nail art at Xing Salon Bangalore', 0.5],
  'nail-extension-aftercare': ['gal-nails-3.webp', 'Long lilac nails, done at Xing Salon Bangalore', 0.5],
  'manicure-pedicure-benefits': ['loc-hsr-4.webp', 'Pedicure lounge with armchairs at Xing HSR Layout', 0.5],
  'rough-heels-pedicure-care': ['gal-nails-1.webp', 'Neatly polished toenails after a visit to Xing Salon Bangalore', 0.6],
  'manicure-pedicure-price-bangalore': ['gal-nails-12.webp', 'Bright pink manicure at Xing Salon Bangalore', 0.55],
  'nail-extension-price-bangalore': ['gal-nails-7.webp', 'Long glittered French-tip nails at Xing Salon Bangalore', 0.45],
  'gel-manicure-vs-regular-manicure': ['gal-nails-5.webp', 'Glossy coral-pink nails at Xing Salon Bangalore', 0.55],
  'how-long-gel-manicure-lasts': ['gal-nails-10.webp', 'Metallic teal nail colour at Xing Salon Bangalore', 0.5],
  'nail-extension-refills': ['gal-nails-13.webp', 'Long white nails at Xing Salon Bangalore', 0.6],
  'choosing-nail-art-work-festivals': ['gal-nails-9.webp', 'Red and gold festive nails with mehendi at Xing Salon Bangalore', 0.55],
  'hygienic-nail-salon-checklist-bangalore': ['loc-hsr-3.webp', 'The Nail Bar table and chairs at Xing HSR Layout', 0.5],
  'nail-salon-appointments-hsr-layout': ['loc-hsr-3.webp', 'The Nail Bar with its neon sign at Xing HSR Layout', 0.4],
  // Skin and body: real rooms, until there are photos of our own facials, waxing and polish.
  'hydra-facial-benefits': ['loc-brookfield-4.webp', 'Treatment room with two beds at Xing Brookfield', 0.55],
  'first-facial-appointment': ['loc-brookfield-4.webp', 'Private treatment room set up for skin services at Xing Brookfield', 0.65],
  'hydra-facial-vs-facial-vs-cleanup': ['loc-hsr-6.webp', 'Reception and salon floor at Xing HSR Layout', 0.5],
  'gentle-facial-sensitive-skin': ['loc-hsr-6.webp', 'Calm pastel salon floor at Xing HSR Layout', 0.4],
  'salon-facial-vs-daily-skincare': ['loc-brookfield-2.webp', 'Professional product display at Xing Brookfield', 0.4],
  'pre-event-skin-prep-timeline': ['loc-brookfield-6.webp', 'Salon floor with a green plant wall at Xing Brookfield', 0.5],
  'skin-care-pollution-bangalore': ['loc-sarjapur-5.webp', 'Glass-fronted waiting area overlooking the road at Xing Sarjapur Road', 0.5],
  'what-is-detan-treatment': ['loc-brookfield-1.webp', 'Reception desk and lounge at Xing Brookfield', 0.5],
  'eyebrow-threading-guide': ['loc-sarjapur-4.webp', 'Reception counter and styling chairs at Xing Sarjapur Road', 0.5],
  'body-polishing-benefits': ['loc-brookfield-5.webp', 'Lounge and garden-facing windows at Xing Brookfield', 0.5],
  'types-of-waxing': ['loc-sarjapur-1.webp', 'Reception desk and illuminated sign at Xing Sarjapur Road', 0.45],
  'waxing-aftercare-ingrown-hairs': ['loc-hsr-4.webp', 'Lounge armchairs at Xing HSR Layout', 0.4],
  // The salons
  'why-choose-xing-salon-bangalore': ['loc-sarjapur-2.webp', 'Styling chairs and mirrors at Xing Sarjapur Road, Bangalore', 0.4],
  'compare-salon-offers-bangalore': ['loc-hsr-1.webp', 'Reception desk at Xing HSR Layout, Bangalore', 0.5],
  'unisex-salon-hsr-layout-24th-main-checklist': ['loc-hsr-1.webp', 'Pink reception desk and lit Xing sign at the HSR Layout salon on 24th Main Road', 0.45],
  'salon-appointment-kasavanahalli-sarjapur-road': ['loc-sarjapur-1.webp', 'Reception and Xing sign at the Kasavanahalli salon on Sarjapur Road', 0.5],
  'salon-near-brookfield-aecs-layout-whitefield': ['loc-brookfield-1.webp', 'Reception desk and teal sofa at the Xing salon in AECS Layout, Brookfield', 0.45],
  'salon-visits-working-professionals-whitefield': ['loc-brookfield-6.webp', 'Styling floor with grey chairs beside the plant wall at Xing Brookfield', 0.45],
  'weekend-salon-appointments-bangalore': ['loc-sarjapur-4.webp', 'Row of styling chairs ready for clients at Xing Sarjapur Road', 0.55],
  'first-visit-xing-salon': ['loc-sarjapur-5.webp', 'Waiting sofa and reception by the glass front at Xing Sarjapur Road', 0.55],
  'professional-salon-consultation': ['reel-haircut-4-poster.webp', 'Xing stylist working with a client at the styling chair', 0.5],
  'how-to-book-xing-salon-appointment': ['loc-brookfield-5.webp', 'Lounge area where clients wait at Xing Brookfield', 0.55],
};

const front = (text) => text.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
const field = (fm, name) => fm.match(new RegExp(`^${name}:\\s*"?([^"\\n]*)"?`, 'm'))?.[1] ?? '';

const posts = readdirSync(BLOG)
  .filter((file) => file.endsWith('.md'))
  .map((file) => {
    const text = readFileSync(join(BLOG, file), 'utf8').replace(/\r\n/g, '\n');
    const fm = front(text);
    return { file, slug: field(fm, 'slug'), category: field(fm, 'category'), keyword: field(fm, 'primaryKeyword'), draft: field(fm, 'draft') === 'true', image: fm.match(/featuredImage:\s*\{\s*src:\s*"([^"]+)"/)?.[1] ?? '' };
  });

const candidates = [
  ...readdirSync(IMAGES).filter((file) => PREFIXES.some((prefix) => file.startsWith(prefix)) && /\.(webp|jpg|png)$/.test(file) && !/-\d{3}\.(webp|avif)$/.test(file)),
  ...FOLDERS.flatMap((folder) => (existsSync(join(IMAGES, folder)) ? readdirSync(join(IMAGES, folder)).map((file) => `${folder}/${file}`) : [])),
];

if (!process.argv.includes('--write')) {
  for (const post of posts) {
    const words = `${post.slug} ${post.category} ${post.keyword}`.toLowerCase().split(/[^a-z]+/).filter((word) => word.length > 3);
    const matches = candidates.filter((file) => words.some((word) => file.toLowerCase().includes(word.slice(0, 5))));
    console.log(`${post.draft ? 'draft' : 'live '} ${post.slug} [${post.category}] "${post.keyword}" now ${post.image}`);
    console.log(`      ${matches.slice(0, 8).join(', ') || '(no topic match)'}`);
  }
  console.log(`\n${candidates.length} candidate images.`);
} else {
  mkdirSync('public/og/blog', { recursive: true });
  mkdirSync(join(IMAGES, 'blog'), { recursive: true });
  const uses = {};
  for (const [slug, [source, alt, focus = 0.5]] of Object.entries(BLOG_IMAGES)) {
    uses[source] = (uses[source] ?? 0) + 1;
    if (uses[source] > 2) throw new Error(`${source} is on more than 2 posts`);
    const file = join(IMAGES, source);
    const { width, height } = await sharp(file).metadata();
    const crop = (ratio) => {
      // The widest box of this ratio, centred on the focus line.
      const w = Math.min(width, Math.round(height * ratio));
      const h = Math.round(w / ratio);
      const top = Math.max(0, Math.min(height - h, Math.round(height * focus - h / 2)));
      return { left: Math.round((width - w) / 2), top, width: w, height: h };
    };
    const og = sharp(file).extract(crop(1200 / 630)).resize(1200, 630);
    await og.clone().webp({ quality: 78 }).toFile(`public/og/blog/${slug}.webp`);
    await og.clone().jpeg({ quality: 82, mozjpeg: true }).toFile(`public/og/blog/${slug}.jpg`);
    await sharp(file).extract(crop(640 / 400)).resize(640, 400).webp({ quality: 78 }).toFile(join(IMAGES, 'blog', `${slug}-card.webp`));

    const post = posts.find((entry) => entry.slug === slug);
    if (!post) throw new Error(`no post ${slug}`);
    const path = join(BLOG, post.file);
    const raw = readFileSync(path, 'utf8');
    const next = raw
      .replace(/^featuredImage:.*$/m, `featuredImage: { src: "/og/blog/${slug}.webp", width: 1200, height: 630, srcSet: "/images/blog/${slug}-card.webp 640w, /og/blog/${slug}.webp 1200w" }`)
      .replace(/^featuredImageAlt:.*$/m, `featuredImageAlt: "${alt}"`);
    writeFileSync(path, next);
    console.log(`${slug} <- ${source}`);
  }
}
