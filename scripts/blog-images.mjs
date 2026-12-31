// Blog photos. Lists each post (slug, category, primary keyword, image now) with the candidate photos from
// public/images for its topic, and makes the crops for the photos chosen in BLOG_IMAGES below.
//   node scripts/blog-images.mjs            list posts and candidates
//   node scripts/blog-images.mjs --write    make public/og/blog/<slug>.{webp,jpg} (1200 × 630) and
//                                           public/images/blog/<slug>-card.webp (640 × 400), and set each post's
//                                           featuredImage and featuredImageAlt
// Rules: one relevant photo per post, used by one post only; only client photos already on the site; never the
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
  // Hair Treatments
  'best-hair-treatments-bangalore': ['work-smoothing-7.webp', 'Long, straight, smooth hair seen from behind after a smoothing service at Xing Salon Bangalore', 0.45],
  'keratin-vs-nanoplastia': ['work-nanoplastia-7.webp', 'Long, straight, glossy dark hair after nanoplastia at Xing Salon Bangalore', 0.45],
  'keratin-treatment-cost-bangalore': ['reel-keratin-1-poster.webp', 'Smooth, straight lengths after a keratin treatment at Xing Salon Bangalore', 0.45],
  'what-is-nanoplastia': ['work-nanoplastia-1.webp', 'Smooth, shiny dark hair after a nanoplastia treatment at Xing Salon Bangalore', 0.4],
  'hair-botox-vs-keratin': ['ba-keratin-1-after.webp', 'Smooth dark hair falling straight after a keratin treatment at Xing Salon Bangalore', 0.45],
  // Hair Colour
  'hair-colour-options-bangalore': ['work-highlights-8.webp', 'Layered hair with warm copper-brown highlights at Xing Salon Bangalore', 0.4],
  'balayage-vs-highlights': ['work-balayage-1.webp', 'Caramel balayage on long wavy hair at Xing Salon Bangalore', 0.4],
  'hair-colour-cost-bangalore': ['work-global-4.webp', 'Copper global hair colour on long layered hair at Xing Salon Bangalore', 0.45],
  'hair-colour-indian-skin-tone': ['work-global-2.webp', 'Warm reddish-brown global hair colour in long waves at Xing Salon Bangalore', 0.45],
  'grey-hair-coverage-options': ['work-global-7.webp', 'Even warm brown global hair colour on layered hair at Xing Salon Bangalore', 0.4],
  'low-maintenance-hair-colour': ['work-balayage-6.webp', 'Subtle dark brown balayage in soft waves at Xing Salon Bangalore', 0.45],
  // Hair Care
  'hair-damage-after-colouring': ['ba-haircolor-1-after.webp', 'Dark roots blending into deep red lengths after a colour service at Xing Salon Bangalore', 0.45],
  'hair-spa-vs-olaplex-vs-bond-repair': ['loc-brookfield-3.webp', 'Reclining wash chairs and basins used for hair treatments at Xing Brookfield', 0.5],
  'haircut-for-face-shape-women': ['work-haircut-4.webp', 'Layered shoulder-length haircut with face-framing pieces at Xing Salon Bangalore', 0.35],
  // Skin & Beauty
  'hydra-facial-benefits': ['loc-brookfield-4.webp', 'Treatment room with two beds at Xing Brookfield', 0.55],
  'hydra-facial-vs-facial-vs-cleanup': ['loc-hsr-6.webp', 'Reception and salon floor at Xing HSR Layout', 0.5],
  'best-facials-skin-concerns': ['loc-brookfield-2.webp', 'Shelves of professional products at Xing Brookfield', 0.5],
  'what-is-detan-treatment': ['loc-brookfield-1.webp', 'Reception desk and teal sofa at Xing Brookfield', 0.5],
  'pre-bridal-skin-hair-timeline': ['loc-brookfield-6.webp', 'Salon floor with a green plant wall at Xing Brookfield', 0.5],
  'body-polishing-benefits': ['loc-brookfield-5.webp', 'Lounge with garden-facing windows at Xing Brookfield', 0.45],
  'salon-facial-vs-daily-skincare': ['loc-hsr-5.webp', 'Wall of professional products beside the wash area at Xing HSR Layout', 0.5],
  // Bangalore Concerns
  'hard-water-hair-damage-bangalore': ['loc-sarjapur-6.webp', 'Hair wash station with a teal chair at Xing Sarjapur Road', 0.5],
  'hair-care-bangalore-weather': ['work-smoothing-1.webp', 'Long smooth hair with copper ends after a smoothing service at Xing Salon Bangalore', 0.4],
  'skin-care-pollution-bangalore': ['loc-sarjapur-5.webp', 'Glass-fronted waiting area overlooking the road at Xing Sarjapur Road', 0.5],
  'monsoon-hair-care-bangalore': ['work-smoothing-3.webp', 'Long, smooth dark hair after a smoothing service at Xing Salon Bangalore', 0.45],
  // Salon Guides
  'how-to-choose-hair-salon-bangalore': ['loc-sarjapur-2.webp', 'Styling floor with teal chairs and sculpted mirrors at Xing Sarjapur Road', 0.5],
  'first-time-hair-colour-consultation-questions': ['reel-colour-1-poster.webp', 'Xing stylist standing behind a client with freshly coloured waves at the salon', 0.55],
  'how-often-visit-salon': ['work-haircut-5.webp', 'Freshly cut mid-length layers seen from the back at Xing Salon Bangalore', 0.45],
  'salon-hsr-sarjapur-brookfield': ['loc-hsr-1.webp', 'Pink reception desk and lit Xing sign at the HSR Layout salon', 0.45],
  // Aftercare
  'make-hair-colour-last': ['work-highlights-2.webp', 'Deep brown coloured hair in loose waves at Xing Salon Bangalore', 0.4],
  'keratin-aftercare-tips': ['work-nanoplastia-2.webp', 'Waist-length straight hair after nanoplastia at Xing Salon Bangalore', 0.45],
  'hydra-facial-aftercare': ['loc-sarjapur-1.webp', 'Reception desk and illuminated Xing sign at Xing Sarjapur Road', 0.45],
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
    if (uses[source] > 1) throw new Error(`${source} is on more than one post`);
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
