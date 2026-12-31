import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { isCategoryHere, isOfferHere } from '../../data/navMenus';
import { offerCategories } from '../../data/offerCategories';
import { cn } from '../../lib/cn';
import { ICONS } from '../service/icons';

const OPEN_MS = 200;

/** The drawer's Offers panel: six categories, each opening its offers under it, one at a time. */
export function OffersAccordion({ onNavigate }: { onNavigate: () => void }) {
  const [open, setOpen] = useState(() => offerCategories.find(isCategoryHere)?.id);
  const frame = useRef(0);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  /** While one category closes and another opens, scrolls just enough to keep the tapped one, and its offers, in view. */
  const follow = (item: HTMLElement) => {
    const scroller = item.closest('nav')!;
    const until = performance.now() + OPEN_MS + 100;
    const step = () => {
      const view = scroller.getBoundingClientRect();
      const box = item.getBoundingClientRect();
      if (box.top < view.top) scroller.scrollTop += box.top - view.top;
      else if (box.bottom > view.bottom) scroller.scrollTop += Math.min(box.bottom - view.bottom, box.top - view.top);
      if (performance.now() < until) frame.current = requestAnimationFrame(step);
    };
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(step);
  };

  return (
    <ul>
      {offerCategories.map((category) => {
        const Icon = ICONS[category.icon];
        const expanded = open === category.id;
        return (
          <li key={category.id} className="border-b border-ink/10 last:border-b-0">
            <button
              type="button"
              id={`menu-${category.id}`}
              aria-expanded={expanded}
              aria-controls={`menu-${category.id}-list`}
              onClick={(e) => {
                setOpen(expanded ? undefined : category.id);
                follow(e.currentTarget.parentElement!);
              }}
              className={cn('flex h-14 w-full items-center gap-3 px-4 text-left active:bg-blush max-[389px]:gap-2 max-[389px]:px-3', expanded && 'bg-blush/50')}
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-blush text-berry max-[359px]:size-8">
                <Icon aria-hidden className="size-[1.125rem]" strokeWidth={1.75} />
              </span>
              <span className="min-w-0 flex-1 whitespace-nowrap">
                <span className={cn('block text-base font-medium leading-6', expanded ? 'text-berry' : 'text-ink')}>{category.name}</span>
                <span className="block text-[0.8125rem] leading-[1.125rem] text-muted max-[389px]:text-[0.75rem] max-[359px]:tracking-[-0.02em]">{category.line}</span>
              </span>
              <ChevronDown aria-hidden className={cn('size-5 shrink-0 text-berry transition-transform duration-200 motion-reduce:transition-none', expanded && 'rotate-180')} strokeWidth={1.75} />
            </button>
            {/* `invisible` keeps the closed links out of the tab order. */}
            <div
              id={`menu-${category.id}-list`}
              role="region"
              aria-labelledby={`menu-${category.id}`}
              className={cn('grid transition-[grid-template-rows,visibility] duration-200 ease-out motion-reduce:transition-none', expanded ? 'grid-rows-[1fr]' : 'invisible grid-rows-[0fr]')}
            >
              <ul className="min-h-0 overflow-hidden">
                {category.offers.map((offer) => {
                  const current = isOfferHere(offer);
                  return (
                    <li key={offer.id}>
                      <a
                        href={offer.href}
                        onClick={onNavigate}
                        aria-current={current ? 'page' : undefined}
                        className={cn('flex h-12 items-center whitespace-nowrap pl-16 pr-4 text-base active:bg-blush max-[389px]:pl-[3.25rem]', current ? 'bg-blush/50 font-medium text-berry' : 'text-ink')}
                      >
                        {offer.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
