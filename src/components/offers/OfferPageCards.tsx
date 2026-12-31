import { Fragment } from 'react';
import { ArrowRight } from 'lucide-react';
import { offersPath } from '../../data/paths';
import { salonById } from '../../data/branches';
import { individualOfferById, individualOfferPath, OFFER_CARD_SIZES, OFFER_IMAGE_FRAME, rotatedIndividualOffers, type IndividualOffer } from '../../data/individualOffers';
import type { OfferCategoryName } from '../../data/offerCategories';
import { type BranchId } from '../../data/offers';
import { cn } from '../../lib/cn';
import { Section, SectionHeader } from '../service/SectionHeader';
import { Button } from '../ui/Button';
import { Picture } from '../ui/Primitives';
import { SnapRow } from '../ui/SnapRow';

/**
 * An offer's price line. It wraps only between its parts, so an amount always stays with its label:
 * "₹3,999" / "any length" / "₹5,999" struck through / "Save ₹2,000".
 */
export function OfferValue({ offer, className }: { offer: IndividualOffer; className?: string }) {
  return (
    <p className={className}>
      {offer.value.split(/ (?=any length|\(was|· )/).map((part, i) => (
        <Fragment key={part}>
          {i > 0 && ' '}
          {part.startsWith('· ') ? (
            <span className="inline-block whitespace-nowrap rounded-full bg-blush px-2 py-0.5 text-[0.8125rem]">
              <span className="sr-only">· </span>
              {part.slice(2)}
            </span>
          ) : part.startsWith('(was ') ? (
            <s className="inline-block text-[0.875em] font-normal text-muted">
              <span className="sr-only">was </span>
              {part.slice(5, -1)}
            </s>          ) : (
            <span className="inline-block">{part}</span>
          )}
        </Fragment>
      ))}
    </p>
  );
}

/** A shared offer card: name, price and why to book it. Its whole surface opens the offer's own evergreen page. */
function OfferPageCard({ offer, className }: { offer: IndividualOffer; className?: string }) {
  return (
    <a href={individualOfferPath(offer.id)} data-cta={`offer-card-${offer.id}`} className={cn('svc-card svc-card-hover group flex h-full flex-col overflow-hidden', className)}>
      <Picture image={offer.image} sizes={OFFER_CARD_SIZES} className={OFFER_IMAGE_FRAME} />
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="font-display text-2xl font-medium leading-tight text-ink">{offer.title}</h3>
        <OfferValue offer={offer} className="mt-1.5 text-base font-semibold leading-snug text-berry" />
        {offer.condition && <p className="mt-1 text-sm text-ink">{offer.condition}</p>}
        <p className="mt-1.5 text-sm leading-relaxed text-muted">{offer.description}</p>
        <span className="mt-auto hidden items-center gap-2 pt-3 sm:inline-flex text-sm font-medium text-berry">
          View offer
          <ArrowRight aria-hidden className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1.5 motion-reduce:transition-none" />
        </span>
      </div>
    </a>
  );
}

interface OfferPagesSectionProps {
  /** One salon's offers (its own page). Without it, tabs switch between the three salons. */
  salon?: BranchId;
  /** Optional category focus for category landing pages. */
  only?: OfferCategoryName[];
  /** Just these offers, in this order, with a button to the rest. */
  ids?: string[];
  id?: string;
  tone?: 'white' | 'tint';
  title?: string;
  /** Kept for existing call sites; individual offers always link directly to their own page. */
  hideSalonTabs?: boolean;
}

/** Existing offer slots all use the same evergreen offer catalogue. */
export function OfferPagesSection({ salon, only, ids, id = 'offers', tone = 'tint', title, hideSalonTabs = false }: OfferPagesSectionProps) {
  // Retained while older page call sites transition; direct offer pages no longer need salon tabs.
  void hideSalonTabs;
  // Every established placement exposes the same full offer set. `only` remains accepted so older category
  // call sites do not break, but it no longer hides the other offers from a visitor.
  void only;
  const offers = ids ? ids.map((offerId) => individualOfferById(offerId)!) : rotatedIndividualOffers(`${id}-${salon ?? title ?? 'all'}`);
  return (
    <Section tone={tone} id={id}>
      <SectionHeader eyebrow="Offers" title={title ?? (salon ? `Offers at Xing ${salonById(salon)!.name}` : 'Offers at Your Salon')} />
      <div className="mt-6 lg:mt-8">
        {offers.length > 1 ? (
          <SnapRow carousel autoPlayMs={4_000} itemWidth="w-[88%] sm:w-[24rem] lg:w-[23rem]" label={`${title ?? 'Current'} offers`}>
            {offers.map((offer) => (
              <OfferPageCard key={offer.id} offer={offer} />
            ))}
          </SnapRow>
        ) : (
          <OfferPageCard offer={offers[0]} className="max-w-sm" />
        )}
      </div>
      <p className="mt-4 text-xs text-muted">Terms apply. We confirm the offer and the price before we start.</p>
      {ids && (
        <Button href={offersPath} className="mt-5 w-full sm:w-auto">
          View All Offers
        </Button>
      )}
    </Section>
  );
}
