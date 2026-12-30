import { salonById, sundayAnswer } from '../branches';
import type { BranchPageContent } from './types';

const salon = salonById('brookfield')!;

// Brookfield (AECS Layout). Keywords: salon in Brookfield Bangalore, unisex salon Brookfield, beauty salon
// Brookfield; nearby searches for Whitefield, Kundalahalli, Marathahalli and ITPL.
export const brookfield: BranchPageContent = {
  id: 'brookfield',
  seo: {
    title: 'Unisex Salon in Brookfield, Bangalore – Xing Salon',
    description:
      'Premium hair, skin & nail salon in Brookfield, AECS Layout near Whitefield. Hair colour, keratin, hair spa & nails. Open daily 9 AM – 9:30 PM.',
    keywords: [
      'salon in Brookfield Bangalore',
      'unisex salon Brookfield',
      'beauty salon Brookfield',
      'salon in AECS Layout',
      'salon near Whitefield',
      'salon in Kundalahalli',
      'salon near Marathahalli',
      'salon near ITPL',
    ],
  },
  hero: {
    h1: 'Premium Hair, Skin & Nail Salon in Brookfield, Bangalore',
    sub: 'Hair, skin, nails and bridal hair care on 60 Feet Road, AECS Layout, near DMart Ready. A short drive from Whitefield, Kundalahalli and Marathahalli.',
    photo: 5,
    photoAlt: 'Styling floor with a green plant wall at Xing, a premium unisex salon in Brookfield, Bangalore',
  },
  offers: {
    title: 'Offers at Xing Brookfield',
    items: ['balayage', 'keratin', 'hair-spa', 'hydra-facial', 'global-hair-colour', 'nanoplastia'],
  },
  services: {
    title: 'Popular Services at Our Brookfield Salon',
    text: 'What our Brookfield clients book most.',
    items: [
      { slug: 'global-hair-color', label: 'Hair Colour & Balayage', text: 'Global colour, highlights and hand-painted balayage, matched to your skin tone.' },
      { slug: 'keratin-treatment', label: 'Keratin & Nanoplastia', text: 'Smooth, frizz-free hair, with the right treatment chosen for your hair type.' },
      { slug: 'moroccan-hair-spa', label: 'Hair Spa Rituals', text: 'Nourishing, anti-dandruff, anti-hairfall and bond-repair spas for soft, healthy hair.' },
      { slug: 'womens-haircut-styling', label: 'Haircuts & Styling', text: 'Layers, face-framing cuts, blow-dries, ironing and curls.' },
      { slug: 'hydra-facial', label: 'Hydra Facial & Skin Care', text: 'Deep cleansing and hydration for fresh, glowing skin.' },
      { slug: 'mens-haircut-beard-grooming', label: 'Men’s Grooming', text: 'Fades, textured cuts, beard trims and styling, and men’s hair colour.' },
      { slug: 'womens-haircut-styling', hash: '#bridal', label: 'Bridal Hair', text: 'Wedding-day hair styling, plus the hair spas and treatments that lead up to it.' },
    ],
  },
  gallery: {
    title: 'Inside Xing Brookfield',
    text: 'Teal lounge seating, a green plant wall and a quiet treatment room on the first floor of SV Plaza.',
  },
  why: {
    title: 'Why Whitefield & Kundalahalli Choose Xing',
    atThisSalon: ['Tattoo studio in the same building', 'Xing Fitness Club nearby in AECS Layout', 'Men, women and kids'],
  },
  reviews: { title: 'Reviews from Our Brookfield Clients' },
  reach: {
    title: 'How to Reach Xing Brookfield (AECS Layout)',
    notes: [
      'We’re on the first floor of SV Plaza on 60 Feet Road, AECS Layout.',
      'Look for DMart Ready: SV Plaza is the same building.',
      'Xing Premium Tattoo Studio is in the same building, so you’re in the right place when you see its sign.',
    ],
  },
  areas: {
    title: 'Your Salon Near Whitefield, Kundalahalli & AECS Layout',
    paragraphs: [
      'Clients come from Brookfield, Kundalahalli, Whitefield, ITPL and Marathahalli for hair colour and balayage, keratin and nanoplastia, hair spas, nail extensions and men’s grooming. Walk-ins are welcome.',
    ],
  },
  faqTitle: 'Brookfield Salon FAQs',
  faqs: [
    {
      q: 'Where exactly is Xing salon in Brookfield?',
      a: `We’re at ${salon.address}, on 60 Feet Road in AECS Layout near DMart Ready.`,
    },
    {
      q: 'What are the timings of the Brookfield salon?',
      a: `Xing Brookfield is open every day, Monday to Sunday, from ${salon.hours.opensLabel} to ${salon.hours.closesLabel}.`,
    },
    {
      q: 'Is Xing Brookfield open on Sunday?',
      a: sundayAnswer(salon),
    },
    {
      q: 'Do I need an appointment, or can I walk in?',
      a: 'Walk-ins are welcome. For colour, balayage, keratin or nanoplastia, message us on WhatsApp first so a stylist is free.',
    },
    {
      q: 'Which offers are running at Xing Brookfield?',
      campaign: true,
      a: 'Flat 25% off all services every Tuesday (minimum billing applies), savings on hair colour, a flat offer price on hair keratin for any length, a special offer price on the Hydra Facial, and memberships with up to 30% extra value. Your stylist confirms the offer and the price before starting.',
    },
    {
      q: 'Do you do balayage and hair colour in Brookfield?',
      a: 'Yes: global colour, root touch-ups (including ammonia-free), highlights, balayage and crazy fashion colour. Each starts with a free consultation, and Olaplex can be added.',
    },
    {
      q: 'Do you offer keratin and nanoplastia near Whitefield?',
      a: 'Yes. Our AECS Layout salon does both, plus smoothening and straightening. Your stylist checks your hair first and recommends one.',
    },
    {
      q: 'Do you have nail extensions and nail art?',
      a: 'Yes: acrylic, poly gel and builder gel extensions, overlays and refills, nail art from chrome and cat-eye to French, ombre and 3D, plus manicures and pedicures.',
    },
    {
      q: 'Is it a unisex salon? Do you have men’s grooming and kids’ haircuts?',
      a: 'Yes, Xing is a unisex salon. Men can book haircuts, beard trims, shaves, beard styling and hair colour, and we cut kids’ hair for children up to 10.',
    },
  ],
  cta: 'Ready for your next look at Xing Brookfield?',
  sister: 'Make it a Xing day: salon, tattoo studio and gym, all in AECS Layout.',
};
