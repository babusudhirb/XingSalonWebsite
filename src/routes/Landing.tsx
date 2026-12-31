import { Hero } from '../components/Hero';
import { Island } from '../components/ui/Island';

const deals = () => import('./home/HomeDeals');
const services = () => import('./home/HomeServices');
const proof = () => import('./home/HomeProof');
const salons = () => import('./home/HomeSalons');

/**
 * The landing page's sections. Loaded only on the home page, so other pages don't download them. Kept short on
 * purpose: Reels, SignatureColor, FromOurBlog and MembershipBanner are off the home page (their files
 * stay; the blog and membership are linked from the menu and footer).
 * Everything under the hero is in the page's HTML from the start and comes to life as the visitor nears it (ui/Island.tsx).
 */
export default function Landing() {
  return (
    <>
      <Hero />
      <Island load={deals} />
      <Island load={services} />
      <Island load={proof} />
      <Island load={salons} />
    </>
  );
}
