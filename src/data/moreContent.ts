// Copy for sections that are not on every page.
// Keep this file free of React/asset imports: vite.config.ts also reads it.
import { CTA } from './style';
import { allHoursText, totalReviewsRounded } from './branches';
import type { IconKey } from './pages/types';
import { serviceImage } from './serviceImages';
import { img, site } from './site';
import { transformations } from './workPhotos';
import { reviews } from './reviews';

const mapSearch = (query: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

/** How wide a service page's hero photo is shown: full width on phones, half on desktop. */
export const SERVICE_HERO_SIZES = '(min-width: 1024px) 50vw, 100vw';

export const seo = {
  // Up to 60 and 155 characters, so search results show them in full.
  title: 'Xing Unisex Salon in Bangalore | Sarjapur, HSR, Brookfield',
  description:
    'Premium hair, skin & nail salon in Bangalore. Haircuts, hair colour, keratin, hair spa, hydra facials & nails at Sarjapur Road, HSR Layout & Brookfield.',
};

export const guides = {
  eyebrow: 'Beauty Guides',
  title: 'Educate Yourself on Your Beauty Needs',
  text: 'Read our beauty guides to choose the right service, know what to expect and care for your results. Written by Xing’s professionals.',
  // Shown once the blog has a live post.
  cta: 'Explore all guides',
  featuredBadge: 'Featured guide',
  readLabel: 'Read the guide',
  consultTitle: 'Still unsure? Get a free consultation',
  bookLabel: 'Book Appointment',
  whatsappLabel: 'Chat on WhatsApp',
  whatsappText: 'Hi Xing, I’d like a free consultation at Xing ___ (location). I’m not sure which service I need.',
  // Each guide opens as a short summary on the page. Its link points at the service page it leads to
  // (`page`, plus `anchor` for a section of it), which is also the URL search engines get.
  items: [
    {
      title: 'Balayage vs Global Hair Colour',
      category: 'Hair Colour',
      page: 'global-hair-color',
      excerpt: 'One blends, one transforms. See which suits your look and upkeep.',
      points: [
        'Global colour applies one shade from root to tip, ideal for grey coverage or a complete change.',
        'Balayage is hand-painted for soft, sun-kissed dimension that grows out gracefully.',
        'Choose global for uniform impact, balayage for a low-maintenance, natural finish.',
      ],
      image: img('guide-balayage-vs-global', 'Soft bronze balayage curls at Xing Salon Bangalore', 640, 400),
    },
    {
      title: 'Keratin vs Nanoplastia',
      category: 'Hair Treatments',
      page: 'keratin-treatment',
      // The large card in the section.
      featured: true,
      teaser: 'Find out which smoothing treatment suits your hair, how long each one lasts and what upkeep to expect.',
      excerpt: 'Two smoothing treatments, two different formulas and finishes.',
      points: [
        'Keratin coats the hair to tame frizz and add shine for around three to five months.',
        'Nanoplastia uses amino acids and nutrients to repair and straighten with a softer formula.',
        'Your stylist will recommend one based on hair texture, damage and how straight you want it.',
      ],
      image: img('guide-keratin-vs-nanoplastia', 'Poker-straight, glossy hair after a smoothing treatment at Xing Salon Bangalore', 640, 400),
    },
    {
      title: 'How to Choose a Hair Colour',
      category: 'Hair Colour',
      page: 'global-hair-color',
      anchor: 'menu',
      excerpt: 'Match shade to skin undertone, lifestyle and maintenance comfort.',
      points: [
        'Warm undertones glow with caramel, honey and copper; cool undertones suit ash and mocha.',
        'Think about upkeep: the further from your natural shade, the more frequent the touch-ups.',
        'A consultation with a strand test is the surest way to preview the result.',
      ],
      image: img('guide-choose-hair-color', 'Client with copper-red global hair colour at Xing Salon Bangalore', 640, 400),
    },
    {
      title: 'How Long Does Balayage Last?',
      category: 'Hair Colour',
      page: 'global-hair-color',
      anchor: 'faq',
      excerpt: 'Typically three to four months, and longer with the right care.',
      points: [
        'Because there is no harsh regrowth line, balayage usually lasts 12 to 16 weeks.',
        'A gloss or toner every six to eight weeks keeps the tone fresh.',
        'Sulphate-free shampoo and heat protection noticeably extend the life of your colour.',
      ],
      image: img('guide-balayage-last', 'Honey balayage waves seen from behind at Xing Salon Bangalore', 640, 400),
    },
    {
      title: 'How Often Should You Get a Hair Spa?',
      category: 'Hair Spa',
      page: 'hair-spa',
      excerpt: 'Usually every three to four weeks, adjusted to your hair type.',
      points: [
        'Dry, coloured or chemically treated hair benefits from a spa every two to three weeks.',
        'Healthy hair stays nourished with one session a month.',
        'Pair spa sessions with regular trims to keep ends strong and smooth.',
      ],
      image: serviceImage('anti-hairfall-hair-spa'),
    },
  ],
};

/** Site-relative URL a guide links to. */
export const guidePath = (guide: { page: string; anchor?: string }) => `/services/${guide.page}${guide.anchor ? `#${guide.anchor}` : ''}`;

export const hairColor = {
  // The colour cards in the home page's hair colour section (SignatureColor).
  options: [
    {
      name: 'Global Hair Colour',
      caption: 'Uniform all-over colour for a classic look.',
      description:
        'A single, even shade applied from root to tip. Perfect for full grey coverage or a clean, polished change of colour.',
      idealFor: 'Grey coverage, first-time colour, a uniform finish',
      duration: '1.5 – 2 hours',
      maintenance: 'Root touch-up every 4–6 weeks',
      bookAs: 'Global Hair Colour',
      image: img('color-global', 'Client with copper global hair colour at Xing Salon Bangalore', 640, 480),
    },
    {
      name: 'Balayage',
      caption: 'Hand-painted highlights for a natural, blended look.',
      description:
        'Freehand-painted lightness that melts into your natural shade, giving soft dimension and an easy grow-out.',
      idealFor: 'Low-maintenance, sun-kissed dimension',
      duration: '3 – 4 hours',
      maintenance: 'Gloss or toner every 6–8 weeks',
      bookAs: 'Balayage',
      image: img('color-balayage', 'Golden copper balayage waves at Xing Salon Bangalore', 640, 480),
    },
    {
      name: 'Highlights',
      caption: 'Lighter strands for brightness and dimension.',
      description:
        'Lighter strands woven through your hair with foils, or painted freehand, so your natural base still shows through. Go full, or add a few face-framing pieces.',
      idealFor: 'Brightness and movement without a full colour change',
      duration: '2 – 3 hours',
      maintenance: 'Refresh every 2–3 months',
      bookAs: 'Highlights',
      image: img('work-highlights-1', 'Hair highlights at Xing Salon Bangalore', 640, 480),
    },
    {
      name: 'Crazy Fashion Colour',
      caption: 'Vibrant and expressive shades.',
      description:
        'Pastels, vivids and creative placements — from rose gold to electric blue — crafted to express your personality.',
      idealFor: 'Statement looks and creative expression',
      duration: '3 – 5 hours',
      maintenance: 'Colour refresh every 4–6 weeks',
      bookAs: 'Crazy Fashion Colour',
      image: img('color-fashion', 'Purple and lilac crazy fashion colour streaks at Xing Salon Bangalore', 640, 480),
    },
  ],
};

/** A service page's hero photo: /images/svc-<slug>-hero.webp (800 × 600), with a 480px version. */
export const serviceHero = (slug: string, alt: string) => ({
  src: `/images/svc-${slug}-hero.webp`,
  srcSet: `/images/svc-${slug}-hero-480.webp 480w, /images/svc-${slug}-hero.webp 800w`,
  alt,
  width: 800,
  height: 600,
});

/**
 * Bridal hair care and pre-wedding salon services. Each card links to an existing service page; there is
 * no bridal package. Shown on the landing page and on some service pages.
 */
export const bridalCare = {
  eyebrow: 'For Brides & Guests',
  title: 'Bridal Hair Care & Pre-Wedding Salon Services in Bangalore',
  text: 'Your wedding look starts weeks before the big day. At Xing Premium Unisex Salon, we help brides, grooms and wedding guests prepare with bridal hair styling, hair spas and treatments, glowing facials, body polishing, waxing, manicures, pedicures and nail art, at our salons in Sarjapur Road, HSR Layout and Brookfield.',
  cards: [
    {
      id: 'hair-styling',
      title: 'Bridal Hair Styling',
      text: 'Blow dries, sleek ironed looks and soft curls for the bride and her guests.',
      slug: 'womens-haircut-styling',
      icon: 'crown',
    },
    {
      id: 'hair-spa',
      title: 'Hair Spa & Treatments',
      text: 'Hair spas, Olaplex and smoothing treatments for soft, glossy hair.',
      slug: 'hair-spa',
      icon: 'droplets',
    },
    {
      id: 'glow',
      title: 'Pre-Wedding Glow',
      text: 'A 7-Step Hydra Facial series for fresh, glowing skin.',
      slug: 'hydra-facial',
      icon: 'sparkles',
    },
    {
      id: 'body-polish',
      title: 'Body Polish',
      text: 'Scrub, polish and nourishing lotion for soft, glowing skin. For women.',
      slug: 'body-polish',
      icon: 'heart',
    },
    {
      id: 'waxing',
      title: 'Waxing & Threading',
      text: 'Smooth skin and neat brows before the celebrations.',
      slug: 'waxing',
      icon: 'brush',
    },
    {
      id: 'nails',
      title: 'Wedding Nails',
      text: 'Manicures, extensions and bridal nail art to finish your look.',
      slug: 'nail-art',
      icon: 'star',
    },
  ],
  timelineTitle: 'Suggested timeline',
  timeline: [
    { title: '6–8 weeks before', text: 'Hair treatments & colour' },
    { title: '3–4 weeks before', text: 'Hydra facial series, hair spa' },
    { title: '1 week before', text: 'Waxing, threading, de-tan' },
    { title: '1–3 days before', text: 'Body polish, mani-pedi, nail art' },
    { title: 'Wedding day', text: 'Hair styling' },
  ],
  cta: 'Plan My Wedding Prep on WhatsApp',
  whatsappText: 'Hi, I’m planning my wedding prep at Xing ___ (location). Wedding date: ___ Services I’m interested in: ___',
} as const satisfies {
  cards: ReadonlyArray<{ id: string; title: string; text: string; slug: string; icon: IconKey }>;
  [key: string]: unknown;
};

/**
 * "Signature Service: Hair Colour" on the landing page. The colour cards come from `hairColor.options`, the
 * photo from `transformations`, the rating from `site` and the offer from offers.ts. `faqs` is also sent to
 * search engines (seo.ts), so keep it free of prices and of promises the salon can't keep.
 */
export const signatureColor = {
  eyebrow: 'Our Signature Service',
  title: 'Hair Colour in Bangalore, Done Right the First Time',
  text: 'Walk out with the colour you pictured. We consult first, confirm the price before we start, and offer Olaplex to protect your hair.',
  // Three balayage results from the Transformations section.
  featured: transformations.categories[0].items.slice(0, 3),
  // Icon and a few words each: the consultation, the steps and the FAQs below say the rest.
  benefits: [
    { icon: 'users', title: 'Free colour consultation' },
    { icon: 'shield', title: 'Olaplex bond protection' },
    { icon: 'heart', title: 'Patch test & hair-health check' },
    { icon: 'palette', title: 'Shade matched to your skin tone' },
  ],
  offerSuffix: 'on hair colours',
  cardsTitle: 'Choose your colour',
  labels: { bestFor: 'Best for', duration: 'Duration', maintenance: 'Upkeep', book: 'Book this' },
  cta: 'Book Hair Colour',
  bookAs: 'Hair Colour',
  whatsappCta: 'Chat on WhatsApp',
  whatsappLabel: 'Chat on WhatsApp about hair colour',
  areasLink: { label: 'Find your nearest salon', href: '/salons' },
  stepsTitle: 'How it works',
  steps: [
    { title: 'Consult', text: 'Free chat. Price confirmed.' },
    { title: 'Patch test', text: 'Hair-health check first.' },
    { title: 'Colour', text: 'Your shade, Olaplex optional.' },
    { title: 'Aftercare plan', text: 'Care tips and a touch-up date.' },
  ],
  // The hair-colour review from the Reviews section.
  review: reviews.items[0],
  faqTitle: 'Hair colour questions, answered',
  faqs: [
    {
      q: 'How long does balayage last?',
      a: 'Usually 12 to 16 weeks, because it grows out softly with no harsh line at the roots. A gloss or toner every six to eight weeks keeps the tone fresh.',
    },
    {
      q: 'How much does hair colour cost?',
      a: 'It depends on the technique and on the length and thickness of your hair. We confirm the price after your free consultation and before we start, with no hidden charges.',
    },
    {
      q: 'Will colour damage my hair?',
      a: 'Colouring and lightening can weaken hair. So we check your hair’s health first and offer Olaplex, a treatment that protects the bonds inside each strand, as an add-on to any colour.',
    },
    {
      q: 'Which colour suits my skin tone?',
      a: 'Warm undertones glow with caramel, honey and copper, while cool undertones suit ash and mocha. Your colourist matches the shade to your skin tone during the consultation.',
    },
  ],
  pageLink: { label: 'All hair colour, highlights and balayage services', slug: 'global-hair-color' },
} as const satisfies { benefits: ReadonlyArray<{ icon: IconKey; title: string }>; [key: string]: unknown };

export const gallery = {
  eyebrow: 'Inside Xing',
  // One slide per salon; each salon's description, address and photos come from locations.ts.
  title: (branch: string) => `Step Inside Our ${branch} Salon`,
  cta: CTA.book,
  whatsappText: (branch: string) => `Hi Xing, I’d like to book a visit at Xing ${branch}.`,
  directions: 'Get Directions',
  call: 'Call',
  tabsLabel: 'Choose a salon',
};

export const locationsSection = {
  eyebrow: 'Find Your Nearest Xing Salon',
  cta: 'View All Locations',
  allUrl: mapSearch('Xing Premium Unisex Salon Bengaluru'),
  viewLabel: 'View Location',
  directionsLabel: 'Get Directions',
  bookLabel: 'Book at',
  whatsappLabel: 'WhatsApp',
};

export const faq = {
  eyebrow: 'Frequently Asked Questions',
  items: [
    {
      q: 'What services does Xing offer?',
      a: 'Haircuts, styling, hair colour, treatments and hair spa, plus skin care, body polish, waxing, threading, de-tan, manicures, pedicures, nail services and men’s grooming. Every visit starts with a consultation.',
    },
    {
      q: 'How do I choose the right hair colour?',
      a: 'Start with a consultation. Our colourists look at your skin undertone, natural shade, hair health and preferred upkeep, then recommend options that suit you.',
    },
    {
      q: 'Does Xing have multiple locations?',
      a: `Yes. You can visit us at Sarjapur Road, HSR Layout and AECS Layout, Brookfield in Bangalore. ${allHoursText}`,
    },
    {
      q: 'Can I book a consultation first?',
      a: 'Yes. Choose “Consultation” when booking, and one of our experts will recommend the right service.',
    },
    {
      q: 'How long does a salon appointment usually take?',
      a: 'It depends on the service and your hair or skin. Haircuts and grooming are usually shorter, while colour, keratin and smoothing take longer. Each service page shows a guide.',
    },
    {
      q: 'How can I see the latest offers?',
      a: 'See the Offers section on our home page or our offers page. Offers can vary by location, so your salon confirms the final offer.',
    },
  ],
};

export const about = {
  eyebrow: 'About Xing Premium Unisex Salon',
  paragraphs: [
    'Xing Premium Unisex Salon is a modern beauty destination for hair, skin, nails and bridal hair care. With expert professionals, premium products and personalised care, we help you look and feel your best at every stage.',
    'Established in 2020, with three salons across Bangalore and a strong focus on education and guidance, Xing is more than a salon — it’s a space where beauty, care and confidence come together.',
  ],
  stats: [
    { value: 3, suffix: '', decimals: 0, label: 'Locations' },
    { value: totalReviewsRounded, suffix: '+', decimals: 0, label: 'Google Reviews' },
    { value: 100, suffix: '+', decimals: 0, label: 'Services' },
    { value: site.rating, suffix: '', decimals: 1, label: 'Top Google Rating' },
  ],
};

export const booking = {
  /** The names booking links may use (`bookAs`); data/bookingMenu.ts turns each into a cart item. */
  services: ['Haircut & Styling', 'Hair Colour', 'Global Hair Colour', 'Balayage', 'Highlights', 'Crazy Fashion Colour', 'Hair Treatment', 'Keratin Treatment', 'Hair Spa', 'Skin & Facial', 'Body Polish', 'Waxing', 'Threading & De-tan', 'Manicure & Pedicure', 'Nails', 'Men Grooming', 'Consultation'],
};
