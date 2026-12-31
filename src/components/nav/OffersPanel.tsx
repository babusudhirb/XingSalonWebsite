import { ArrowRight } from 'lucide-react';
import { categoryHref, isCategoryHere, isOfferHere } from '../../data/navMenus';
import { offerCategories } from '../../data/offerCategories';
import { offersPath } from '../../data/paths';
import { cn } from '../../lib/cn';
import { pageContact } from '../../lib/contact';
import { ICONS } from '../service/icons';
import { Button } from '../ui/Button';

const PANEL_ID = 'offers-menu';
const LINK = 'flex items-center whitespace-nowrap rounded-md px-2 transition-colors hover:bg-blush hover:text-berry focus-visible:bg-blush focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-berry';

/** The open Offers menu, every offer under its category. In its own chunk (see lazyMenus.ts). */
export default function OffersPanel({ close }: { close: () => void }) {
  return (
    // Placed against the header, not this item, so it is always inside the screen.
    <div
      id={PANEL_ID}
      className="absolute left-1/2 top-full flex max-h-[calc(100dvh-7.5rem)] w-[calc(100%-2rem)] max-w-[860px] -translate-x-1/2 flex-col rounded-b-card border border-ink/10 bg-cream shadow-lift"
    >
      <ul className="grid min-h-0 grid-cols-3 gap-x-4 gap-y-3 overflow-y-auto p-4">
        {offerCategories.map((category) => {
          const Icon = ICONS[category.icon];
          return (
            <li key={category.id} className="min-w-0">
              <a
                href={categoryHref(category)}
                onClick={close}
                aria-current={isCategoryHere(category) ? 'true' : undefined}
                className={cn(LINK, 'min-h-10 gap-2 text-[0.9375rem] font-semibold text-berry', isCategoryHere(category) && 'bg-blush')}
              >
                <Icon aria-hidden className="size-5 shrink-0" strokeWidth={1.5} />
                {category.name}
              </a>
              <ul>
                {category.offers.map((offer) => (
                  <li key={offer.id}>
                    <a
                      href={offer.href}
                      onClick={close}
                      aria-current={isOfferHere(offer) ? 'page' : undefined}
                      className={cn(LINK, 'min-h-9 pl-9 text-[0.875rem]', isOfferHere(offer) ? 'bg-blush font-medium text-berry' : 'font-normal text-ink')}
                    >
                      {offer.label}
                    </a>
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
      <div className="flex shrink-0 items-center justify-between gap-4 border-t border-ink/10 px-6 py-3">
        <a href={offersPath} onClick={close} className="group inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-berry underline-offset-4 hover:underline">
          View All Offers
          <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
        </a>
        <Button size="sm" href={pageContact().bookingHref} onClick={close} arrow={false} className="min-h-11">
          Book Appointment
        </Button>
      </div>
    </div>
  );
}
