import { img, serviceHero } from '../content';
import { h1For, seoFor } from './catalogue';
import type { IconKey, ServicePageContent } from './types';

type HairCarePageConfig = {
  slug: string;
  label: string;
  eyebrow: string;
  sub: string;
  introTitle: string;
  intro: string;
  menuTitle: string;
  concern: string;
  benefits: Array<{ icon: IconKey; title: string }>;
  heroImage?: ServicePageContent['hero']['image'];
  related: Array<{ slug: string; text: string }>;
};

const standardChips: ServicePageContent['hero']['chips'] = [
  { icon: 'users', label: 'For men & women' },
  { icon: 'award', label: 'Expert consultation' },
  { icon: 'shield', label: 'Price confirmed before we start' },
];

function createHairCarePage(config: HairCarePageConfig): ServicePageContent {
  return {
    slug: config.slug,
    seo: seoFor(config.slug),
    hero: {
      eyebrow: `Hair Care · ${config.eyebrow}`,
      h1: h1For(config.slug),
      sub: config.sub,
      chips: standardChips,
      image: config.heroImage ?? serviceHero('hair-spa', 'Relaxing hair spa wash and scalp massage at Xing Salon'),
    },
    whatsappText: `Hi, I’d like to book ${config.label} at Xing`,
    whatsappSuffix: '. My hair concern is ___.',
    intro: {
      eyebrow: config.eyebrow,
      title: config.introTitle,
      // One paragraph: the hero already carries the intro on pages where the two are the same.
      paragraphs: [
        config.intro === config.sub
          ? 'Available at all three Xing salons in Bangalore. Your stylist starts with a quick consultation about your hair, routine and the result you want, then recommends the right service.'
          : config.intro,
      ],
    },
    menu: {
      title: config.menuTitle,
      askText: `Not sure whether this is right for your ${config.concern}? Ask us on WhatsApp.`,
    },
    audience: {
      title: `Who ${config.label} Is For`,
      items: [`People looking for help with ${config.concern}`],
      note: 'Your stylist checks your hair and scalp first, free of charge.',
    },
    benefits: { title: `Benefits of ${config.label}`, items: config.benefits },
    process: {
      title: 'What to Expect',
      steps: [
        { title: 'Hair check & consultation' },
        { title: 'Service chosen for your hair' },
        { title: 'Finish & aftercare advice' },
      ],
    },
    aftercare: {
      title: 'Aftercare Tips',
      tips: [
        'Use products recommended for your hair and scalp needs.',
        'Use heat protection before blow drying, ironing or curling.',
        'Book a follow-up consultation if your hair or scalp concern continues.',
      ],
    },
    offerBand: { title: 'Care for Your Hair at Xing', text: 'Ask your salon about the current offer that best fits your appointment.' },
    locationsTitle: `${config.label} Near You in Bangalore`,
    faqTitle: `${config.label} FAQs`,
    faqs: [
      { q: `Who is ${config.label} for?`, a: `It suits clients who want help with ${config.concern}. Your stylist checks your hair and recommends the right option at a free consultation.` },
      { q: `Is ${config.label} available at every Xing salon?`, a: 'Yes. Book at Xing Sarjapur Road, HSR Layout or Brookfield in Bangalore.' },
      { q: `How is the price decided?`, a: 'The price depends on your hair length, density and the care required. We confirm it with you before we begin.' },
    ],
    related: { title: 'More Hair Care Services', items: config.related },
    cta: `Ready to care for your hair? Book ${config.label} at Xing today.`,
  };
}

export const blowDryingStyling = createHairCarePage({
  slug: 'blow-drying-styling', label: 'Blow Drying & Styling', eyebrow: 'Haircuts & Styling',
  sub: 'Professional blow dries, ironing, curls and waves for a polished everyday or event-ready finish.',
  introTitle: 'Blow Drying & Hair Styling in Sarjapur Road, HSR Layout & Brookfield',
  intro: 'Choose smooth volume, sleek straight hair, soft waves or defined curls. Xing stylists create a finish that suits your hair texture and your plans for the day.',
  menuTitle: 'Blow Drying & Styling Services', concern: 'desired finish',
  heroImage: img('svc-hair', 'Professional blow dry and hair styling at Xing Salon Bangalore', 640, 480),
  benefits: [{ icon: 'sun', title: 'Smooth volume' }, { icon: 'waves', title: 'Curls and waves' }, { icon: 'sparkles', title: 'Event-ready finish' }],
  related: [{ slug: 'womens-haircut-styling', text: 'Haircuts, layers and complete styling.' }, { slug: 'keratin-treatment', text: 'Frizz control and glossy manageability.' }],
});

export const olaplexBondRepair = createHairCarePage({
  slug: 'olaplex-bond-repair', label: 'Olaplex Bond Repair', eyebrow: 'Hair Treatments',
  sub: 'Bond-building care for hair affected by colouring, bleaching, heat styling or dryness.',
  introTitle: 'Olaplex Bond Repair in Sarjapur Road, HSR Layout & Brookfield',
  intro: 'Designed for hair stressed by chemical colour, bleaching or frequent heat styling. Your stylist advises whether it works best as a focused treatment or alongside another service.',
  menuTitle: 'Olaplex Bond Repair Treatment', concern: 'colour or heat-stressed hair',
  benefits: [{ icon: 'layers', title: 'Bond-building care' }, { icon: 'shield', title: 'Supports colour-treated hair' }, { icon: 'sparkles', title: 'Softer-feeling lengths' }],
  related: [{ slug: 'moroccan-hair-spa', text: 'Nourishing care for dry or frizzy hair.' }, { slug: 'global-hair-color', text: 'Global colour with optional bond care.' }],
});

const spaPage = (slug: string, label: string, concern: string, intro: string, benefits: HairCarePageConfig['benefits']) =>
  createHairCarePage({
    slug, label, eyebrow: 'Hair Spa', sub: intro, introTitle: `${label} in Sarjapur Road, HSR Layout & Brookfield`, intro,
    menuTitle: label, concern, benefits,
    related: [{ slug: 'olaplex-bond-repair', text: 'Bond-building care for stressed hair.' }, { slug: 'moroccan-hair-spa', text: 'Nourishing care for dry or frizzy hair.' }],
  });

export const antiDandruffHairSpa = spaPage('anti-dandruff-hair-spa', 'Anti-Dandruff Hair Spa', 'flakes and scalp discomfort', 'A clarifying, scalp-focused hair spa that helps leave flakes and itchiness feeling more cared for.', [{ icon: 'wind', title: 'Fresh-feeling scalp' }, { icon: 'droplets', title: 'Targeted scalp care' }, { icon: 'sparkles', title: 'Clean, refreshed finish' }]);
export const antiHairfallHairSpa = spaPage('anti-hairfall-hair-spa', 'Anti-Hairfall Hair Spa', 'weak hair and breakage', 'A nourishing scalp and length ritual for hair that feels weak or is prone to breakage-related hair fall.', [{ icon: 'heart', title: 'Root-focused care' }, { icon: 'shield', title: 'Helps reduce breakage' }, { icon: 'droplets', title: 'Nourishing ritual' }]);
export const moroccanHairSpa = spaPage('moroccan-hair-spa', 'Moroccan Hair Spa', 'dryness and frizz', 'A nourishing hair spa to soften dry lengths, tame frizz and bring out a smoother, glossier finish.', [{ icon: 'sparkles', title: 'Glossy finish' }, { icon: 'droplets', title: 'Deep nourishment' }, { icon: 'waves', title: 'Softer movement' }]);
export const tribondHairSpa = spaPage('tribond-hair-spa', 'Tribond Hair Spa', 'weak, brittle or over-styled hair', 'A strengthening spa for hair that feels weak, brittle or stressed by regular styling.', [{ icon: 'shield', title: 'Strengthening care' }, { icon: 'layers', title: 'Supports stressed hair' }, { icon: 'heart', title: 'Soft, cared-for feel' }]);
