import { ArrowRight } from 'lucide-react';
import { offerBookingHref } from '../data/bookingLinks';
import { individualOfferPath, individualOffers, OFFER_CARD_SIZES, OFFER_IMAGE_FRAME, type IndividualOffer } from '../data/individualOffers';
import { OfferValue } from './offers/OfferPageCards';
import { Button } from './ui/Button';
import { Picture } from './ui/Primitives';
import { Section, SectionHeader } from './service/SectionHeader';
import { SnapRow } from './ui/SnapRow';

const offerLabel = (offer: IndividualOffer) => offer.category;

/** The six offers the home page shows; "View all offers" leads to the rest. */
const HOME_OFFER_IDS = ['global-hair-colour', 'highlights', 'balayage', 'keratin', 'hydra-facial', 'hair-spa'];
const homeOffers = HOME_OFFER_IDS.map((id) => individualOffers.find((offer) => offer.id === id)).filter((offer): offer is IndividualOffer => !!offer);

/** Homepage offer gallery: the best six, each with its price and a way to book. */
export function HomepageOffers() {
  return (
    <Section tone="tint" id="offers">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <SectionHeader eyebrow="Current Offers" title="Our Best Offers" text="Prices your salon confirms before you book." />
        <Button variant="outline" href="/offers" arrow={false} className="shrink-0">
          View All Offers
          <ArrowRight aria-hidden className="size-4" />
        </Button>
      </div>
      <div className="mt-8">
        <SnapRow carousel autoPlayMs={4_000} itemWidth="w-[88%] sm:w-[24rem] lg:w-[23rem]" label="Current salon offers">
        {homeOffers.map((offer) => (
          <article key={offer.id} className="svc-card flex h-full flex-col overflow-hidden bg-white">
            <Picture image={offer.image} sizes={OFFER_CARD_SIZES} className={OFFER_IMAGE_FRAME} />
            <div className="flex flex-1 flex-col p-4 sm:p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-berry">{offerLabel(offer)}</p>
              <h3 className="mt-2 font-display text-2xl font-medium leading-tight sm:text-3xl text-ink">{offer.title}</h3>
              <OfferValue offer={offer} className="mt-2 text-base font-semibold leading-snug text-berry sm:text-lg" />
              {offer.condition && <p className="mt-1 text-sm text-ink">{offer.condition}</p>}
              <p className="mt-2 text-sm leading-relaxed text-muted">{offer.description}</p>
              {/* Stacked, booking first, until the card has room for two equal columns (480px screens and up). */}
              <div className="mt-auto grid gap-2.5 pt-5 min-[480px]:grid-cols-2 [&>*]:min-w-0 [&>*]:!px-3">
                <Button href={offerBookingHref(offer)} arrow={false}>
                  Book Appointment
                </Button>
                <Button variant="outline" href={individualOfferPath(offer.id)} arrow={false}>
                  View Offer
                </Button>
              </div>
            </div>
          </article>
        ))}
        </SnapRow>
      </div>
      <p className="mt-4 text-xs sm:text-center text-muted">Terms apply. Your salon confirms final details.</p>
    </Section>
  );
}
