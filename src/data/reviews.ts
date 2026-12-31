// The Google reviews shown on the home, offers and gift pages.
// Keep this file free of React/asset imports: vite.config.ts also reads it.
import { site } from './site';

export const reviews = {
  eyebrow: 'What Our Clients Say',
  rating: site.rating,
  ratingLabel: `Up to, on Google · ${site.reviewCount} reviews`,
  source: 'Google review',
  // Client feedback as published on xingsalons.com. `highlight` is an exact piece of the quote, shown in berry.
  items: [
    {
      quote: 'Went for a hair colour and cut — extremely professional and the outcome was exactly what I showed.',
      name: 'Ananya Misra',
      service: 'Hair Colour',
      highlight: 'exactly what I showed',
    },
    {
      quote: 'I’ve done keratin at other salons and it always wore off in 6 weeks. This one lasted nearly 4 months.',
      name: 'Priya S.',
      service: 'Keratin',
      highlight: 'lasted nearly 4 months',
    },
    {
      quote: 'Expert advice led to a result I love, plus a classy haircut that complements my personality.',
      name: 'Alina Jana',
      service: 'Haircut',
      highlight: 'a result I love',
    },
    {
      quote:
        'They told me my hair wasn’t ready for smoothening and recommended a repair treatment first. I appreciated the honesty.',
      name: 'Kavitha R.',
      service: 'Hair Treatment',
      highlight: 'I appreciated the honesty',
    },
    {
      quote:
        'Got Nanoplastia done here. My hair feels so natural and soft — nothing like the stiff straightened look elsewhere.',
      name: 'Ritu K.',
      service: 'Nanoplastia',
      highlight: 'so natural and soft',
    },
  ],
};
