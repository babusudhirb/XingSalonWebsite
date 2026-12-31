// "Why Xing": the six promises, written once. Every page shows them through components/WhyXing.tsx, and the three
// offer pages in content/offer-pages/ get the same component at build time. Never copy these lines anywhere else.
// No prices, awards, statistics or certifications here.
// Keep this file free of React/asset imports: vite.config.ts also reads it.

export type WhyXingIcon = 'consult' | 'global' | 'expert' | 'product' | 'care' | 'hygiene';

export const whyXing: {
  eyebrow: string;
  heading: string;
  /** The bold line under the heading. */
  vision: string;
  items: Array<{ icon: WhyXingIcon; title: string; text: string }>;
} = {
  eyebrow: 'Why Xing',
  heading: 'Why Bangalore Chooses Xing',
  vision: 'Expert care. Honest prices. Every visit.',
  items: [
    { icon: 'consult', title: 'Personal Consultation', text: 'Clear price before we start.' },
    { icon: 'global', title: 'International Procedures', text: 'Global techniques, made for you.' },
    { icon: 'expert', title: 'Expert-Led Services', text: 'Skilled hands, every step.' },
    { icon: 'product', title: 'Premium Products', text: 'Only authentic, salon-grade care.' },
    { icon: 'care', title: 'Pre & Post Care', text: 'Support before and after.' },
    { icon: 'hygiene', title: 'Highest Hygiene Standards', text: 'Clean tools. Clean stations.' },
  ],
};

/** A service page's heading: "Why Choose Xing for Balayage in Bangalore". */
export const whyXingForService = (service: string) => `Why Choose Xing for ${service} in Bangalore`;
