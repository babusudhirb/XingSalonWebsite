// Single source of truth for all site copy, links and image references: import from here. The copy itself is in one file
// per place it is shown, so a page downloads only what it uses.
// Keep these files free of React/asset imports: vite.config.ts also reads them to build SEO tags.
export { type Img, img, site, nav, cta, builtBy, footer } from './site';
export { HERO_SIZES, type HeroSlide, hero } from './heroSlides';
export { services, serviceMenu } from './homeContent';
export { transformations, workPhotos, servicePhotos } from './workPhotos';
export { reviews } from './reviews';
export { SERVICE_HERO_SIZES, seo, guides, guidePath, hairColor, serviceHero, bridalCare, signatureColor, gallery, locationsSection, faq, about, booking } from './moreContent';
// The salons themselves live in locations.ts.
export { locations, primaryLocation } from './branches';
export { faqPath, referralPath } from './paths';
