import { BranchesSection } from '../components/BranchesSection';
import { CtaBand } from '../components/Footer';
import { Hero } from '../components/Hero';
import { HomeOfficeReady } from '../components/HomeOfficeReady';
import { HomepageOffers } from '../components/HomepageOffers';
import { Reviews } from '../components/Reviews';
import { Services } from '../components/Services';
import { HomeResults } from '../components/Transformations';

/**
 * The landing page's sections. Loaded only on the home page, so other pages don't download them. Kept short on
 * purpose: WhyChoose, Reels, SignatureColor, FromOurBlog and MembershipBanner are off the home page (their files
 * stay; the blog and membership are linked from the menu and footer).
 */
export default function Landing() {
  return (
    <>
      <Hero />
      <HomepageOffers />
      <HomeOfficeReady />
      <Services />
      <HomeResults />
      <Reviews limit={3} />
      <BranchesSection id="branches" tone="cream" compact />
      <CtaBand />
    </>
  );
}
