// The brands in the home page's "Premium Brands We Trust" strip, in the order shown. The strip stays hidden while the
// list is empty.
//
// OWNER: add only brands the salons really use. For each: save the official logo (the brand's own website or press
// kit) in public/brands/ as SVG, or as a transparent PNG/WebP at least 88px tall, and add a line such as
//   { name: 'Brand', logo: { src: '/brands/brand.svg', width: 320, height: 80 } },
// Without a `logo`, the strip shows the name as text.

export interface Brand {
  name: string;
  logo?: {
    src: string;
    /** The file's own size, so the logo is never stretched and its space is kept while it loads. */
    width: number;
    height: number;
    /** Evens out logos that look too big or small beside the others: 0.8 is smaller; 1 fills the height. */
    scale?: number;
    /** Keep the logo's own colours, where the brand doesn't allow a one-colour version. */
    original?: boolean;
  };
}

export const brandStrip = {
  title: 'Premium Brands We Trust',
  text: 'Authentic, salon-grade products for hair, skin and nails.',
  brands: [
    { name: 'Schwarzkopf Professional', logo: { src: '/brands/schwarzkopf-professional.svg', width: 100, height: 78, original: true } },
    { name: 'Olaplex', logo: { src: '/brands/olaplex.svg', width: 196, height: 32, scale: 0.5 } },
    { name: 'Moroccanoil', logo: { src: '/brands/moroccanoil.webp', width: 752, height: 62, scale: 0.34, original: true } },
    { name: 'De Fabulous', logo: { src: '/brands/de-fabulous.webp', width: 261, height: 160 } },
    { name: 'Copacabana' }, // OWNER: no official website or logo found (Brazilian HairTech); send the logo.
    { name: 'L’Oréal Professionnel', logo: { src: '/brands/loreal-professionnel.webp', width: 367, height: 128, scale: 0.86 } },
    { name: 'Jeannot Ceuticals', logo: { src: '/brands/jeannot-ceuticals.webp', width: 456, height: 160, scale: 0.9 } },
    { name: 'O3+', logo: { src: '/brands/o3plus.webp', width: 141, height: 100, original: true } },
    { name: 'FYC Professional', logo: { src: '/brands/fyc-professional.webp', width: 291, height: 160, scale: 0.86 } },
    { name: 'Rica', logo: { src: '/brands/rica.webp', width: 389, height: 160, scale: 0.8 } },
    { name: 'Xara' }, // OWNER: which brand is this? Send its logo.
  ] as Brand[],
};
