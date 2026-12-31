/** Retired URLs and the page that replaced them. The server answers each with a 301; the site also redirects. */
export const redirects: Record<string, string> = {
  // Tattoo offers now live on the tattoo studio's own site.
  '/services/tattoo': 'https://www.xingtattoo.in/offer',
  '/services/uv-builder-extensions': '/services/nail-care',
  // Blow dry, ironing and curls live on the women's haircut page, so only one page targets those searches.
  '/services/hair-styling': '/services/womens-haircut-styling',
  // Category addresses people may guess.
  '/services/hair': '/services/hair-care',
  '/services/nails': '/services/nail-care',
  // Pages renamed or split when the menu was restructured (Oct 2026).
  '/services/mens-haircut-grooming': '/services/mens-haircut-beard-grooming',
  '/services/hair-color': '/services/global-hair-color',
  '/services/keratin-hair-treatment': '/services/keratin-treatment',
  // Old and retired offer addresses, each one step to its offer page (src/data/staticOfferPages.ts). reports/launch/old-urls.md lists them. The six per-salon pages (Nov 2026) became one page per
  // offer for all three salons.
  '/offers/hair-colour': '/hair-colour-offers',
  '/offers/hair-treatment': '/hair-treatment-offers',
  '/offers/skin-care': '/skin-care-offers',
  '/offers/november': '/hair-colour-offers',
  '/sarjapaurahaircoloroffers': '/hair-colour-offers',
  '/sarjapurahaircoloroffers': '/hair-colour-offers',
  '/hsrhaircoloroffers': '/hair-colour-offers',
  '/hair-color-offer': '/hair-colour-offers',
  '/sarjapurahairtreatmentoffers': '/hair-treatment-offers',
  '/hsrhairtreatmentoffers': '/hair-treatment-offers',
  '/hsrhirtreatmentoffers': '/hair-treatment-offers',
  '/sarjapurahirtreatmentoffers': '/hair-treatment-offers',
  '/hair-treatment-offer': '/hair-treatment-offers',
  '/sarjapuraskincareoffers': '/skin-care-offers',
  '/hsrskincareoffers': '/skin-care-offers',
  // The old aftercare guides: the blog's own aftercare posts cover them.
  '/haircolorcare': '/blog/make-hair-colour-last',
  '/hairtreatmentacare': '/blog/keratin-aftercare-tips',
  // Retired hair treatment pages (Nov 2026): the combined page was split into nanoplastia and cysteine.
  '/services/hair-botox-nanoplastia': '/services/nanoplastia',
  '/services/hair-botox': '/services/nanoplastia',
  '/services/nanoplastia-cysteine': '/services/nanoplastia',
  '/services/cysteine': '/services/hair-smoothening',
  '/services/hair-straightening': '/services/hair-smoothening',
  '/services/hair-spa': '/services/hair-care',
  '/services/root-touch-up': '/services/global-hair-color',
  '/blog/hair-botox-vs-keratin': '/blog/what-is-nanoplastia',
  // Its main search term was "manicure"; the manicure page links straight to pedicure.
  '/services/manicure-pedicure': '/services/manicure',
};
