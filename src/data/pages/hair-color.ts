// Hair colour: Global Hair Colour, Highlights, Balayage and Crazy Fashion Colour, one page each. They share the gallery,
// the comparison, the Olaplex add-on and the aftercare; each has its own intro, steps and FAQs. No prices.
import { footer, img, workPhotos } from '../content';
import { h1For, seoFor } from './catalogue';
import type { ServicePageContent } from './types';

const instagram = footer.socials.find((social) => social.icon === 'instagram')!;

/** The comparison table on all four pages, with this page's row highlighted. */
const compare = (current: string): ServicePageContent['compare'] => ({
  title: 'Global Colour vs Highlights vs Balayage',
  columns: ['Technique', 'Look', 'Best for', 'Grow-out', 'Maintenance'],
  rows: [
    { name: 'Global Colour', slug: 'global-hair-color', cells: ['One even shade', 'Grey coverage, full colour change', 'Visible root line, touch-ups needed', 'Root touch-ups'] },
    { name: 'Highlights', slug: 'highlights', cells: ['Brighter, defined strands', 'Adding dimension and brightness', 'Gradual', 'Regular refresh'] },
    { name: 'Balayage', slug: 'balayage', cells: ['Soft, blended, natural', 'Low-maintenance, lived-in colour', 'Softest, most blended grow-out', 'Fewer visits'] },
  ].map((row) => ({ ...row, current: row.slug === current })),
});

const shared = {
  whatsappSuffix: '',
  gallery: {
    eyebrow: 'Our Work',
    title: 'Hair Colour by Xing',
    text: 'Balayage, highlights, global and crazy fashion colour on our own clients.',
    items: workPhotos(['Balayage', 'Highlights', 'Global Colour', 'Crazy Fashion Colour'], 3),
    more: { href: instagram.href, label: 'See more on Instagram @xingpremiumsalons' },
  },
  combo: {
    badge: 'Add-on',
    title: 'Add Olaplex to Any Hair Colour',
    text: 'Colouring and lightening can weaken hair. Add an Olaplex top-up to your colour service to help protect, repair and strengthen your hair.',
    includes: ['Any colour service', 'All hair lengths', 'Men & women'],
    cta: 'Add Olaplex to my colour',
    linkTo: 'hair-spa',
  },
  aftercare: {
    title: 'How to Make Your Hair Colour Last',
    tips: [
      'Wait at least a couple of days before your first wash.',
      'Use a colour-safe, sulphate-free shampoo.',
      'Wash with cool or lukewarm water to reduce fading.',
      'Use a heat protectant before blow drying, ironing or curling.',
      'Protect your hair from strong sun and chlorinated water.',
      'Book a hair spa or Olaplex treatment to keep coloured hair healthy.',
      'First time colouring or have sensitive skin? Ask us about a patch test before your appointment.',
    ],
  },
  offerBand: {
    title: 'Hair Colour Offers',
    text: 'Pick the offer that fits your visit. Your salon will confirm which one applies when you book.',
  },
  order: ['intro', 'gallery', 'menu', 'audience', 'process', 'compare', 'combo', 'benefits', 'aftercare', 'offers', 'locations', 'faq', 'related'],
} satisfies Partial<ServicePageContent>;

const benefitsOf = (service: string): ServicePageContent['benefits'] => ({
  title: `Benefits of ${service}`,
  items: [
    { icon: 'palette', title: 'Shades matched to your skin tone' },
    { icon: 'shield', title: 'Ammonia-free options' },
    { icon: 'layers', title: 'Olaplex care for stronger hair' },
    { icon: 'users', title: 'Consultation before every colour' },
  ],
});

const chips: ServicePageContent['hero']['chips'] = [
  { icon: 'palette', label: 'Known for our hair colour' },
  { icon: 'users', label: 'Free shade consultation' },
  { icon: 'shield', label: 'Price confirmed before we start' },
];

export const globalHairColor: ServicePageContent = {
  ...shared,
  slug: 'global-hair-color',
  benefits: benefitsOf('Global Hair Colour'),
  seo: seoFor('global-hair-color', { serviceType: 'Global Hair Colouring' }),
  hero: {
    eyebrow: 'Hair Care · Hair Colour',
    h1: h1For('global-hair-color'),
    sub: 'One rich, even shade from roots to ends, for grey coverage, a fresh tone or a complete change, with ammonia-free options.',
    cta: 'Book a Colour Consultation on WhatsApp',
    chips,
    image: img('color-global', 'Client with copper global hair colour at Xing Salon Bangalore', 640, 480),
  },
  whatsappText: 'Hi, I’d like a global hair colour consultation at Xing',
  intro: {
    eyebrow: 'Global Hair Colour',
    title: 'Global Hair Colour in Sarjapur Road, HSR Layout & Brookfield',
    paragraphs: [
      'Global hair colour in Bangalore is the simplest way to change your look: one even shade from roots to ends. It covers greys, revives faded or uneven colour and can take you warmer, cooler, richer or a few shades lighter. Choose classic or ammonia-free colour, with root touch-ups between visits.',
      'Your colourist looks at your skin tone, natural base and colour history, then recommends a shade that suits your routine and confirms the price before starting. Our salons are easy to reach from Koramangala, Bellandur, Whitefield and Marathahalli.',
    ],
  },
  menu: {
    eyebrow: 'Global Colour',
    title: 'Global Colour & Root Touch-ups',
    text: 'For all hair lengths, for women and men.',
    askText: 'Not sure which shade suits you? Send us a photo on WhatsApp.',
    moreLink: { slug: 'highlights', text: 'Want dimension instead of one shade?', label: 'Highlights', also: [{ slug: 'balayage', label: 'Balayage' }] },
  },
  audience: {
    title: 'Who Global Hair Colour Is For',
    items: ['Anyone covering greys from roots to ends', 'Faded, brassy or uneven colour that needs one fresh, even tone', 'A complete colour change, from soft brown to rich copper or burgundy'],
    note: 'Sensitive scalp or colouring for the first time? Ask for a patch test before your appointment.',
  },
  compare: compare('global-hair-color'),
  process: {
    title: 'What to Expect',
    steps: [
      { title: 'Shade consultation', text: 'Skin tone, base, colour history and the look you want.' },
      { title: 'Colour applied evenly', text: 'Roots first, then lengths and ends.' },
      { title: 'Process & rinse', text: 'With a colour-safe cleanse and conditioning.' },
      { title: 'Style & aftercare tips' },
    ],
  },
  locationsTitle: 'Global Hair Colour Near You in Bangalore',
  faqTitle: 'Global Hair Colour FAQs',
  faqs: [
    {
      q: 'What is global hair colour?',
      a: 'Global hair colour is one even shade applied to all of your hair, from roots to ends. It suits full grey coverage, refreshing faded colour or a complete change, at any hair length, for women and men.',
    },
    {
      q: 'Do you have ammonia-free global hair colour in Bangalore?',
      a: 'Yes. Xing offers ammonia-free global colour and root touch-ups at Sarjapur Road, HSR Layout and Brookfield. Your colourist will tell you during the consultation whether it can reach the shade you want.',
    },
    {
      q: 'How often will I need a root touch-up after global colour?',
      a: 'Most people book one every four to six weeks, depending on how fast their hair grows and how visible greys or regrowth are. A touch-up only colours new growth, so it is quicker than a full global colour.',
    },
    {
      q: 'How much does global hair colour cost at Xing?',
      a: 'It depends on your hair length, density and whether you choose an ammonia-free formula. Send a photo on WhatsApp, or ask at the salon, for a quote after a free consultation. We confirm it before starting.',
    },
  ],
  related: {
    title: 'More Hair Colour Services',
    items: [
      { slug: 'highlights', text: 'Foil and freehand highlights for dimension.' },
      { slug: 'balayage', text: 'Soft, hand-painted, sun-kissed colour.' },
      { slug: 'fashion-color', text: 'Vivid pinks, blues, purples and pastels.' },
    ],
  },
  cta: 'Ready for a rich, even new shade? Book your global colour consultation at Xing today.',
};

export const highlights: ServicePageContent = {
  ...shared,
  slug: 'highlights',
  benefits: benefitsOf('Highlights'),
  seo: seoFor('highlights', { serviceType: 'Hair Highlights' }),
  hero: {
    eyebrow: 'Hair Care · Hair Colour',
    h1: h1For('highlights'),
    sub: 'Brightness and dimension woven through your hair, from soft face-framing pieces to full, sun-lit highlights.',
    cta: 'Book a Colour Consultation on WhatsApp',
    chips,
    image: img('work-highlights-1', 'Golden blonde highlights at Xing Salon Bangalore', 600, 800),
  },
  whatsappText: 'Hi, I’d like a highlights consultation at Xing',
  intro: {
    eyebrow: 'Highlights',
    title: 'Hair Highlights in Sarjapur Road, HSR Layout & Brookfield',
    paragraphs: [
      'Hair highlights in Bangalore add brightness and dimension without changing your whole colour. Lighter strands are woven through with foils, or painted freehand, so your natural base still shows. Choose full highlights, or a few foils for face-framing pieces and subtle pops of colour.',
      'Your colourist plans placement and tone around your skin tone, base and colour history, from soft caramel to golden blonde, and confirms the price before starting. Ask about Olaplex to protect lightened hair. Our salons are close to Koramangala, Bellandur and Whitefield.',
    ],
  },
  menu: {
    eyebrow: 'Highlights',
    title: 'Full Highlights or Per Foil',
    text: 'For all hair lengths, for women and men. Pre-lightening may be needed for some shades.',
    askText: 'Have an inspiration photo? Send it to us on WhatsApp.',
    moreLink: { slug: 'balayage', text: 'Prefer a softer, blended look?', label: 'Balayage' },
  },
  audience: {
    title: 'Who Highlights Are For',
    items: ['Anyone who wants brightness and dimension without a full colour change', 'Flat or one-tone hair that needs movement and texture', 'Face-framing pieces or subtle pops of colour exactly where you want them'],
    note: 'Lightened recently, or had henna or keratin? Tell your colourist before the appointment.',
  },
  compare: compare('highlights'),
  process: {
    title: 'What to Expect',
    steps: [
      { title: 'Shade & placement consultation' },
      { title: 'Sectioning & foils', text: 'Or freehand painting for softer pieces.' },
      { title: 'Lighten, tone & rinse' },
      { title: 'Style & aftercare tips' },
    ],
  },
  locationsTitle: 'Hair Highlights Near You in Bangalore',
  faqTitle: 'Hair Highlights FAQs',
  faqs: [
    {
      q: 'What is the difference between highlights and balayage?',
      a: 'Highlights are placed with foils for brighter, more defined strands, while balayage is painted by hand for a softer, blended finish that grows out more gradually. Your colourist can combine both if you want brightness with a soft root.',
    },
    {
      q: 'Can I get just a few highlights instead of a full head?',
      a: 'Yes, you can book highlights per foil at Xing. It suits face-framing pieces, a few bright strands around the parting or a subtle pop of colour. Your colourist suggests how many foils you need.',
    },
    {
      q: 'Do highlights damage your hair?',
      a: 'Any lightening can weaken hair, so your colourist checks its condition first and we recommend adding Olaplex to protect the bonds. Regular hair spas, colour-safe shampoo and a heat protectant keep highlighted hair soft.',
    },
    {
      q: 'How long do hair highlights last?',
      a: 'Highlights do not wash out; they grow out with your hair. Most people refresh them every two to three months. A toner or gloss between visits keeps blonde and caramel shades from looking brassy.',
    },
  ],
  related: {
    title: 'More Hair Colour Services',
    items: [
      { slug: 'balayage', text: 'Soft, hand-painted, sun-kissed colour.' },
      { slug: 'global-hair-color', text: 'Rich, even all-over colour and grey coverage.' },
      { slug: 'fashion-color', text: 'Vivid pinks, blues, purples and pastels.' },
    ],
  },
  cta: 'Ready for brighter, dimensional hair? Book your highlights consultation at Xing today.',
};

export const balayage: ServicePageContent = {
  ...shared,
  slug: 'balayage',
  benefits: benefitsOf('Balayage'),
  seo: seoFor('balayage', { serviceType: 'Balayage Hair Colouring' }),
  hero: {
    eyebrow: 'Hair Care · Hair Colour',
    h1: h1For('balayage'),
    sub: 'Soft, hand-painted, sun-kissed colour that blends from root to tip and grows out beautifully.',
    cta: 'Book a Balayage Consultation on WhatsApp',
    chips,
    image: { src: '/images/balayage-hair-colour-bangalore.webp', alt: 'Blonde face-framing balayage hair colour at Xing Premium Salon Bangalore', width: 800, height: 600 },
  },
  whatsappText: 'Hi, I’d like a balayage consultation at Xing',
  intro: {
    eyebrow: 'Balayage',
    title: 'Balayage in Sarjapur Road, HSR Layout & Brookfield',
    paragraphs: [
      'Balayage in Bangalore is one of our most requested colour services: lighter colour painted by hand so it melts from a deeper root into brighter lengths. It looks soft and lived-in, never stripy, and grows out without a harsh line, so you need fewer appointments.',
      'Your colourist studies your skin tone, base, haircut and inspiration photos, then plans placement and tone, from caramel and honey to cool ash. The price is confirmed before starting, and Olaplex can be added to protect lightened hair. Clients visit from Koramangala, Bellandur, Whitefield and Marathahalli.',
    ],
  },
  menu: {
    eyebrow: 'Balayage',
    title: 'Hand-Painted Balayage',
    text: 'For all hair lengths. Pre-lightening may be needed for lighter shades on dark hair.',
    askText: 'Send us your inspiration photo on WhatsApp and we’ll tell you what’s possible.',
    moreLink: { slug: 'highlights', text: 'Prefer brighter, more defined strands?', label: 'Highlights' },
  },
  audience: {
    title: 'Who Balayage Is For',
    items: ['Anyone who wants soft, natural-looking brightness', 'Busy schedules: it grows out gracefully with fewer touch-ups', 'Dark hair that wants caramel, honey or bronze tones without a stark contrast'],
    note: 'Had henna, box dye or keratin recently? Tell your colourist so they can plan the right approach.',
  },
  compare: compare('balayage'),
  process: {
    title: 'What to Expect',
    steps: [
      { title: 'Consultation & inspiration review' },
      { title: 'Hand-painted placement', text: 'Section by section, softer at the root.' },
      { title: 'Lighten, tone & rinse' },
      { title: 'Style & aftercare tips' },
    ],
  },
  locationsTitle: 'Balayage Near You in Bangalore',
  faqTitle: 'Balayage FAQs',
  faqs: [
    {
      q: 'How long does balayage last?',
      a: 'Balayage grows out softly, without a sharp regrowth line, so many clients refresh it only every three to four months. A toner between visits, colour-safe shampoo and regular hair spas keep it fresh.',
    },
    {
      q: 'Does balayage work on dark Indian hair?',
      a: 'Yes. Caramel, honey, chocolate and bronze tones blend naturally with a dark base. Your colourist recommends a shade for your skin tone, and may suggest building lighter colour over two visits to keep your hair healthy.',
    },
    {
      q: 'Is balayage better than highlights?',
      a: 'Neither is better for everyone. Balayage gives a softer, blended, low-maintenance result, while highlights give brighter, more defined strands from the root. Your colourist will help you choose, or combine both.',
    },
    {
      q: 'Where can I get balayage in Bangalore?',
      a: 'At Xing Premium Unisex Salon in Sarjapur Road, HSR Layout and Brookfield. Book a free consultation on WhatsApp or at the salon, and bring an inspiration photo.',
    },
  ],
  related: {
    title: 'More Hair Colour Services',
    items: [
      { slug: 'highlights', text: 'Foil and freehand highlights for dimension.' },
      { slug: 'global-hair-color', text: 'Rich, even all-over colour and grey coverage.' },
      { slug: 'fashion-color', text: 'Vivid pinks, blues, purples and pastels.' },
    ],
  },
  cta: 'Ready for soft, sun-kissed colour? Book your balayage consultation at Xing today.',
};

export const fashionColor: ServicePageContent = {
  ...shared,
  slug: 'fashion-color',
  benefits: benefitsOf('Crazy Fashion Colour'),
  seo: seoFor('fashion-color', { serviceType: 'Fashion Hair Colouring' }),
  hero: {
    eyebrow: 'Hair Care · Hair Colour',
    h1: h1For('fashion-color'),
    sub: 'Vivid pinks, blues, purples, reds and pastels, from a peek-a-boo strand to a bold statement, done with care.',
    cta: 'Book a Colour Consultation on WhatsApp',
    chips,
    image: img('color-fashion', 'Purple and lilac crazy fashion colour streaks at Xing Salon Bangalore', 640, 480),
  },
  whatsappText: 'Hi, I’d like a crazy fashion colour consultation at Xing',
  intro: {
    eyebrow: 'Crazy Fashion Colour',
    title: 'Crazy Fashion Colour in Sarjapur Road, HSR Layout & Brookfield',
    paragraphs: [
      'Fashion hair colour in Bangalore is for hair that makes a statement. We create vivid and pastel shades, including electric blue, hot pink, lilac, teal, red and purple, as hidden peek-a-boo strands, face-framing streaks or bold sections. It is priced per foil, so you can start small.',
      'Bright shades usually need lightened hair to show true. Your colourist checks your hair’s condition, plans any pre-lightening, adds bond protection and confirms the price before starting. Clients visit from Koramangala, Bellandur and Whitefield.',
    ],
  },
  menu: {
    eyebrow: 'Crazy Fashion Colour',
    title: 'Vivid & Pastel Shades',
    text: 'Priced per foil, for all hair lengths. Pre-lightening is usually needed on dark hair.',
    askText: 'Have a shade in mind? Send us a photo on WhatsApp.',
    moreLink: { slug: 'highlights', text: 'Want something brighter but more natural?', label: 'Highlights' },
  },
  audience: {
    title: 'Who Crazy Fashion Colour Is For',
    items: ['Anyone who wants a bold, playful or creative look', 'First-timers who want to try a hidden peek-a-boo streak', 'Events, festivals and photoshoots that call for a statement'],
    note: 'Vivid shades fade faster than natural tones; your colourist will share tips to make them last.',
  },
  compare: compare(''),
  process: {
    title: 'What to Expect',
    steps: [
      { title: 'Shade & placement consultation' },
      { title: 'Pre-lightening with bond protection', text: 'Only where the shade needs it.' },
      { title: 'Vivid colour applied & rinsed' },
      { title: 'Style & aftercare tips' },
    ],
  },
  locationsTitle: 'Fashion Hair Colour Near You in Bangalore',
  faqTitle: 'Crazy Fashion Colour FAQs',
  faqs: [
    {
      q: 'Do I need to bleach my hair for crazy fashion colour?',
      a: 'Usually yes. Bright and pastel shades need lighter hair underneath, especially on dark Indian hair. Your colourist pre-lightens only the sections that need it and adds bond protection. Darker vivid shades sometimes need less.',
    },
    {
      q: 'How long does crazy fashion colour last?',
      a: 'Vivid and pastel colours fade faster than natural shades, often within four to eight weeks, depending on the shade and how often you wash. Cool water, sulphate-free shampoo and less heat keep them bright for longer.',
    },
    {
      q: 'Can I try crazy fashion colour on just a few strands?',
      a: 'Yes. It is priced per foil, so you can start with one or two hidden peek-a-boo streaks or face-framing pieces before committing to a full head of colour.',
    },
    {
      q: 'Where can I get fashion hair colour in Bangalore?',
      a: 'At Xing Premium Unisex Salon in Sarjapur Road, HSR Layout and Brookfield. Send your shade inspiration on WhatsApp or visit for a free consultation on placement, lightening and price.',
    },
  ],
  related: {
    title: 'More Hair Colour Services',
    items: [
      { slug: 'highlights', text: 'Foil and freehand highlights for dimension.' },
      { slug: 'balayage', text: 'Soft, hand-painted, sun-kissed colour.' },
      { slug: 'global-hair-color', text: 'Rich, even all-over colour and grey coverage.' },
    ],
  },
  cta: 'Ready to go bold? Book your crazy fashion colour consultation at Xing today.',
};
