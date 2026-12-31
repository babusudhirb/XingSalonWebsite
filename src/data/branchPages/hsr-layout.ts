import { salonById, sundayAnswer } from '../branches';
import type { BranchPageContent } from './types';

const salon = salonById('hsr-layout')!;

// HSR Layout, the flagship. Keywords: salon in HSR Layout, unisex salon HSR Layout, beauty salon HSR Layout;
// HSR sectors, 24th Main, Nail Bar, pedicure, kids' haircuts; Koramangala, BTM Layout and Agara only as "nearby".
export const hsrLayout: BranchPageContent = {
  id: 'hsr-layout',
  seo: {
    title: 'Unisex Salon in HSR Layout, Bangalore – Xing Salon',
    description:
      'Xing HSR Layout on 24th Main: hair colour, keratin, hair spa, a Nail Bar, pedicure lounge and kids’ corner. Sectors 1–6. Open daily 10 AM – 10 PM.',
    keywords: [
      'salon in HSR Layout',
      'unisex salon HSR Layout',
      'beauty salon HSR Layout',
      'salon near 24th Main HSR',
      'nail bar HSR Layout',
      'pedicure HSR Layout',
      'kids haircut HSR Layout',
      'men’s salon HSR Layout',
    ],
  },
  hero: {
    h1: 'Premium Hair, Skin & Nail Salon in HSR Layout, Bangalore',
    sub: 'Our flagship salon at GSR Arcade on 24th Main Road: pastel interiors, a dedicated Nail Bar, a pedicure lounge and a kids’ corner, for every sector of HSR.',
    photo: 0,
    photoAlt: 'Reception with the illuminated Xing sign at Xing, a premium unisex salon in HSR Layout, Bangalore',
  },
  offers: {
    title: 'Offers at Xing HSR Layout',
    items: ['global-hair-colour', 'balayage', 'keratin', 'nanoplastia', 'anti-dandruff-scalp-treatment', 'hair-spa'],
  },
  services: {
    title: 'Popular Services at Our HSR Layout Salon',
    text: 'What HSR books most.',
    items: [
      { slug: 'manicure', label: 'Manicure & Pedicure', text: 'Relaxing mani-pedis in the pedicure lounge, from D-Lux to Detox.' },
      { slug: 'global-hair-color', label: 'Hair Colour & Balayage', text: 'Root touch-ups to full balayage, with a free colour consultation.' },
      { slug: 'keratin-treatment', label: 'Keratin & Smoothing', text: 'Keratin, smoothening and straightening for frizz-free, glossy hair.' },
      { slug: 'nanoplastia', label: 'Nanoplastia', text: 'Smoothing for softer, silkier, straighter hair.' },
      { slug: 'hair-smoothening', label: 'Straightening & Smoothening', text: 'A tailored smoother or straighter finish for your hair.' },
      { slug: 'anti-dandruff-hair-spa', label: 'Hair Spa Rituals', text: 'Targeted spas for dryness, dandruff and hair fall.' },
      { slug: 'kids-haircut', label: 'Kids’ Haircuts', text: 'Gentle, patient haircuts for children up to 10, near our kids’ corner.' },
      { slug: 'mens-haircut-beard-grooming', label: 'Men’s Salon', text: 'Fades, crops, beard shaping and men’s colour.' },
    ],
  },
  gallery: {
    title: 'Inside Xing HSR Layout',
    text: 'Pastel walls, gold-framed mirrors, the neon-lit Nail Bar and a pedicure lounge made for switching off.',
  },
  why: {
    title: 'Why HSR Layout Chooses Xing',
    atThisSalon: ['Dedicated Nail Bar', 'Pedicure lounge', 'Kids’ corner'],
  },
  reviews: { title: 'Reviews from Our HSR Layout Clients' },
  reach: {
    title: 'How to Reach Xing HSR Layout',
    notes: [
      'We’re on the first floor of GSR Arcade, at 9th Cross and 24th Main Road.',
      'Search “Xing Premium Unisex Salon HSR Layout” in Google Maps to go straight to our pin.',
    ],
  },
  areas: {
    title: 'Your Salon Across HSR Layout’s Sectors',
    paragraphs: [
      'Clients from Sectors 1, 2, 3, 4 and 6 drop in for a lunchtime threading appointment, a mani-pedi at the Nail Bar after work, or a weekend balayage. Nearby Agara, BTM Layout and Koramangala are close too, and walk-ins are welcome.',
    ],
  },
  faqTitle: 'HSR Layout Salon FAQs',
  faqs: [
    {
      q: 'Where is Xing salon in HSR Layout?',
      a: `At ${salon.address}.`,
    },
    {
      q: 'What are the timings of the HSR Layout salon?',
      a: `We’re open every day, Monday to Sunday, from ${salon.hours.opensLabel} to ${salon.hours.closesLabel}.`,
    },
    {
      q: 'Is Xing HSR Layout open on Sunday?',
      a: sundayAnswer(salon),
    },
    {
      q: 'Can I walk in, or should I book?',
      a: 'Walk-ins are welcome. For colour, smoothing treatments or nail extensions, message us on WhatsApp first so your stylist or nail artist is ready.',
    },
    {
      q: 'Is there a nail bar at Xing HSR Layout?',
      a: 'Yes, for extensions, overlays, refills and nail art, alongside a pedicure lounge for manicures, pedicures and foot care.',
    },
    {
      q: 'Do you cut kids’ hair in HSR Layout?',
      a: 'Yes, for children up to 10. The salon has a kids’ corner to keep little ones comfortable.',
    },
    {
      q: 'Which offers can I use at Xing HSR Layout?',
      campaign: true,
      a: 'Flat 25% off all services every Tuesday (minimum billing applies), savings on hair colour, a flat offer price on hair keratin for any length, a special offer price on the Hydra Facial, and memberships with up to 30% extra value. Your stylist confirms everything before starting.',
    },
    {
      q: 'Do you do balayage and highlights in HSR Layout?',
      a: 'Yes, plus global colour, crazy fashion colour and ammonia-free root touch-ups. Each starts with a free consultation, and Olaplex can be added.',
    },
    {
      q: 'Which smoothing treatments do you offer in HSR Layout?',
      a: 'Keratin, nanoplastia, smoothening and straightening. Your stylist checks your hair first and recommends one.',
    },
    {
      q: 'Is Xing HSR Layout a men’s salon too?',
      a: 'Yes, it’s a unisex salon. Men can book haircuts, creative cuts, beard trims, shaves, beard styling, beard colour and head massages.',
    },
  ],
  cta: 'Ready for your next look at Xing HSR Layout?',
};
