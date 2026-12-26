import { Phone, Star } from 'lucide-react';
import { bookingPath } from '../data/bookingLinks';
import { ratingHeadline } from '../data/branches';
import { offersPage } from '../data/offersPage';
import { individualOfferPath, individualOffers, OFFER_IMAGE_FRAME, type IndividualOffer } from '../data/individualOffers';
import { BranchesSection } from '../components/BranchesSection';
import { QuickEnquiry } from '../components/offers/QuickEnquiry';
import { Reviews } from '../components/Reviews';
import { FAQAccordion } from '../components/service/FAQAccordion';
import { HomeResults } from '../components/Transformations';
import { Button } from '../components/ui/Button';
import { WhatsAppIcon } from '../components/ui/Decor';
import { Eyebrow, Picture } from '../components/ui/Primitives';
import { PICK_CALL, whatsappLink } from '../lib/whatsapp';

const offerWhatsapp = (offer: IndividualOffer) => whatsappLink(`Hi Xing! I’d like to book the ${offer.title} offer.`);
const bookHref = (offer: IndividualOffer) => `${bookingPath}?offer=${encodeURIComponent(offer.title)}${offer.service ? `&service=${encodeURIComponent(offer.service)}` : ''}`;
/** One short line per card: who the offer suits, from the offer's own data. */
const oneLine = (offer: IndividualOffer) => `Best for ${offer.bestFor.slice(0, 2).join(' and ').toLowerCase()}.`;
const FAQ_KEEP = ['How long are these offers valid?', 'Which salons have these offers?', 'Can I combine two offers?', 'Do I pay anything online?'];
const STEPS = [
  { title: 'Call or WhatsApp', text: 'Tell us the offer you want, or book online.' },
  { title: 'We confirm', text: 'Your salon confirms the time and price before starting.' },
  { title: 'Visit and pay at the salon', text: 'Nothing is charged online.' },
];

/** /offers: one screen to choose, then call or WhatsApp. Shareable for GBP, campaigns and direct links. */
export default function OffersPage() {
  return (
    <>
      <section className="bg-blush pb-10 pt-header-sm lg:pb-16 lg:pt-header">
        <div className="container-site max-w-3xl">
          <h1 className="text-balance font-display text-hero font-medium leading-[1.05] text-ink">Offers worth making time for in Bangalore.</h1>
          <p className="mt-4 text-lg text-ink">Offers from <strong className="text-2xl text-berry">₹399</strong></p>
          <p className="mt-2 text-base text-muted">Price confirmed with you before we start, at all 3 salons.</p>
          <p className="mt-3 flex items-center gap-2 text-sm text-ink">
            <Star aria-hidden className="size-4 shrink-0 fill-gold text-gold" />
            {ratingHeadline}
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:max-w-md">
            <Button href={PICK_CALL} arrow={false} className="w-full">
              <Phone aria-hidden className="size-5" />
              Call now
            </Button>
            <Button variant="outline" href={whatsappLink('Hi Xing! I’d like to book an offer.')} external arrow={false} className="w-full">
              <WhatsAppIcon className="size-5 text-whatsapp" />
              WhatsApp
            </Button>
          </div>
        </div>
      </section>

      <section id="current-offers" className="bg-cream py-12 lg:py-20">
        <div className="container-site">
          <Eyebrow>Current offers</Eyebrow>
          <h2 className="heading mt-3 text-ink">Pick your offer</h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {individualOffers.map((offer) => (
              <li key={offer.id} id={offer.id} className="flex h-full flex-col overflow-hidden rounded-card border border-ink/10 bg-white shadow-soft">
                <Picture image={offer.image} sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 90vw" className={OFFER_IMAGE_FRAME} />
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-3xl font-medium text-ink">
                    <a href={individualOfferPath(offer.id)} className="hover:text-berry">{offer.title}</a>
                  </h3>
                  <p className="mt-2 text-base font-semibold text-berry">{offer.value}</p>
                  <p className="mt-2 text-sm text-muted">{oneLine(offer)}</p>
                  <div className="mt-auto grid grid-cols-2 gap-3 pt-5">
                    <Button href={PICK_CALL} arrow={false} className="w-full whitespace-nowrap">
                      <Phone aria-hidden className="size-4" />
                      Call now
                    </Button>
                    <Button variant="outline" href={offerWhatsapp(offer)} external arrow={false} className="w-full whitespace-nowrap">
                      <WhatsAppIcon className="size-4 text-whatsapp" />
                      WhatsApp
                    </Button>
                  </div>
                  <a href={bookHref(offer)} className="mt-3 inline-flex min-h-11 items-center justify-center text-sm font-medium text-berry underline underline-offset-4">
                    Book online
                  </a>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-muted">{offersPage.smallPrint}</p>
        </div>
      </section>

      <HomeResults />
      <Reviews limit={3} />

      <section className="bg-cream py-12 lg:py-20">
        <div className="container-site">
          <Eyebrow>{offersPage.steps.eyebrow}</Eyebrow>
          <h2 className="heading mt-3 text-ink">{offersPage.steps.title}</h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {STEPS.map((step, i) => (
              <li key={step.title} className="rounded-card border border-berry/15 bg-white p-5">
                <span className="font-display text-3xl text-berry">0{i + 1}</span>
                <h3 className="mt-2 font-semibold text-ink">{step.title}</h3>
                <p className="mt-1 text-sm text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="enquire" className="bg-blush py-12 lg:py-20">
        <div className="container-site grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <Eyebrow>Prefer a callback?</Eyebrow>
            <h2 className="heading mt-3 text-ink">We’ll call you back</h2>
            <p className="mt-3 text-base text-muted">Leave your number. Your salon confirms the offer and a time.</p>
          </div>
          <QuickEnquiry services={individualOffers.map((offer) => offer.title)} source="Offers page — callback form" />
        </div>
      </section>

      <FAQAccordion title={offersPage.faqTitle} items={offersPage.faqs.filter((faq) => FAQ_KEEP.includes(faq.q))} askHref={whatsappLink('Hi Xing! I have a question about an offer.')} />
      <BranchesSection id="locations" tone="cream" compact />
    </>
  );
}
