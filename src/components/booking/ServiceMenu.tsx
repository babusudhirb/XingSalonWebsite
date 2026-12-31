import { useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { Search, X } from 'lucide-react';
import { bookingMenu, bookingTabs, coveredBy, searchMenu, type BookingGroup, type BookingItem, type BookingTab } from '../../data/bookingMenu';
import { cn } from '../../lib/cn';
import { ComboBill } from '../offers/ComboBill';

interface MenuProps {
  cart: string[];
  onToggle: (id: string) => void;
  tab: BookingTab;
  onTab: (tab: BookingTab) => void;
  /** Inside the dialog there is no site header to stay below. */
  inDialog: boolean;
}

interface ItemProps {
  item: BookingItem;
  cart: string[];
  onToggle: (id: string) => void;
}

/** One service: a tick box and its name. The whole row is the checkbox's label. */
function Row({ item, cart, onToggle, hint }: ItemProps & { hint: boolean }) {
  const checked = cart.includes(item.id);
  const covered = checked ? undefined : coveredBy(item.id, cart);
  const line = covered ? `In your ${covered.kind === 'offer' ? 'offer' : covered.kind}` : hint && item.keepLine && item.line;
  return (
    <label
      className={cn(
        'flex h-full min-h-14 cursor-pointer items-center gap-3.5 px-4 py-2 transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:-outline-offset-2 has-[:focus-visible]:outline-berry motion-reduce:transition-none',
        checked ? 'bg-blush' : 'bg-white hover:bg-cream',
      )}
    >
      <input type="checkbox" checked={checked} onChange={() => onToggle(item.id)} className="size-6 shrink-0 cursor-pointer accent-berry outline-none" />
      <span className="min-w-0 flex-1">
        <span className={cn('block text-base leading-snug text-ink', checked ? 'font-semibold' : 'font-medium')}>{item.name}</span>
        {line && <span className="block text-sm leading-snug text-muted">{line}</span>}
      </span>
    </label>
  );
}

/** An offer, package or combo: one card, added as one item. */
function DealCard({ item, cart, onToggle }: ItemProps) {
  const added = cart.includes(item.id);
  return (
    <div className={cn('flex h-full gap-3 rounded-xl border p-3 sm:flex-col sm:p-4', item.combo ? 'flex-col' : 'items-center sm:items-stretch', added ? 'border-berry bg-blush' : 'border-ink/10 bg-white')}>
      <div className="min-w-0 flex-1">
        <h4 className="font-sans text-base font-semibold leading-snug text-ink">{item.name}</h4>
        {/* On phones a combo's bill, just below, already says this. */}
        <p className={cn('mt-0.5 text-sm leading-snug text-muted', item.combo && 'max-sm:hidden')}>{item.line}</p>
      </div>
      {item.combo && <ComboBill combo={item.combo} small />}
      <button
        type="button"
        aria-pressed={added}
        aria-label={`${added ? 'Added' : 'Add'}: ${item.name}`}
        onClick={() => onToggle(item.id)}
        className={cn('min-h-12 shrink-0 whitespace-nowrap rounded-full border border-berry px-4 text-base font-medium transition-colors motion-reduce:transition-none sm:w-full', item.combo ? 'w-full' : 'min-w-[5.75rem]', added ? 'bg-berry text-cream' : 'bg-white text-berry hover:bg-blush')}
      >
        {added ? 'Added ✓' : 'Add'}
      </button>
    </div>
  );
}

function Groups({ groups, plain, cart, onToggle }: { groups: BookingGroup[]; /** One short list that needs no heading. */ plain: boolean; cart: string[]; onToggle: (id: string) => void }) {
  return (
    <div className="space-y-6">
      {groups.map((group) => {
        const list = group.items[0].kind === 'service';
        return (
          <section key={`${group.items[0].tab}-${group.title}`} aria-label={group.title}>
            <h3 className={cn('mb-2 font-sans text-base font-semibold leading-tight text-berry', plain && 'sr-only')}>{group.title}</h3>
            {/* A service list is one card: its background shows through the 1px gaps as the lines between rows. */}
            <ul className={cn('grid sm:grid-cols-2', list ? 'gap-px overflow-hidden rounded-xl border border-ink/10 bg-ink/10' : 'gap-3')}>
              {group.items.map((item) => (
                <li key={item.id} className={cn('min-w-0', list && 'sm:last:odd:col-span-2')}>
                  {list ? <Row item={item} cart={cart} onToggle={onToggle} hint={!plain} /> : <DealCard item={item} cart={cart} onToggle={onToggle} />}
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

/** Step 1: search, five categories, and every service in them, with nothing folded away. */
export function ServiceMenu({ cart, onToggle, tab, onTab, inDialog }: MenuProps) {
  const [query, setQuery] = useState('');
  const top = useRef<HTMLDivElement>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const found = useMemo(() => searchMenu(query), [query]);
  const searching = query.trim().length > 0;
  const count = found.reduce((sum, group) => sum + group.items.length, 0);

  const choose = (next: BookingTab) => {
    setQuery('');
    onTab(next);
    // From far down a long list, back to where the new one starts.
    if (top.current && top.current.getBoundingClientRect().top < 0) top.current.scrollIntoView({ block: 'start', behavior: 'instant' });
  };
  const onKeyDown = (event: KeyboardEvent) => {
    const at = bookingTabs.findIndex(({ id }) => id === tab);
    const to = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: bookingTabs.length - 1 }[event.key];
    if (to === undefined) return;
    event.preventDefault();
    const next = (to + bookingTabs.length) % bookingTabs.length;
    choose(bookingTabs[next].id);
    tabs.current?.querySelectorAll<HTMLElement>('[role=tab]')[next].focus();
  };

  return (
    <div>
      <div className="relative">
        <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted" />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => event.key === 'Enter' && event.currentTarget.blur()}
          placeholder="Search haircut, facial, nails..."
          aria-label="Search services"
          autoComplete="off"
          enterKeyHint="search"
          className="min-h-12 w-full rounded-full border border-ink/20 bg-white pl-11 pr-3 text-base text-ellipsis text-ink placeholder:text-muted focus:border-berry focus:outline-none focus:ring-2 focus:ring-berry/25 [&::-webkit-search-cancel-button]:hidden"
        />
        {query && (
          <button type="button" aria-label="Clear search" onClick={() => setQuery('')} className="absolute right-0 top-0 grid size-12 place-items-center rounded-full text-muted hover:text-berry">
            <X aria-hidden className="size-5" />
          </button>
        )}
      </div>

      <div ref={top} className={inDialog ? undefined : 'scroll-mt-header-sm lg:scroll-mt-header'} />
      <div ref={tabs} role="tablist" aria-label="Service categories" onKeyDown={onKeyDown} className={cn('sticky z-20 mt-3 grid grid-cols-5 border-b border-ink/15 bg-cream', inDialog ? 'top-0' : 'under-header')}>
        {bookingTabs.map(({ id, label }) => {
          const on = tab === id && !searching;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              id={`booking-tab-${id}`}
              aria-selected={on}
              aria-controls="booking-services"
              tabIndex={tab === id ? 0 : -1}
              onClick={() => choose(id)}
              className={cn('min-h-12 whitespace-nowrap border-b-[3px] text-[0.8125rem] transition-colors min-[360px]:text-sm sm:text-base', on ? 'border-berry font-semibold text-berry' : 'border-transparent font-medium text-ink hover:text-berry')}
            >
              {label}
            </button>
          );
        })}
      </div>

      <p role="status" className="sr-only">{searching ? `${count} ${count === 1 ? 'result' : 'results'}` : ''}</p>
      <div id="booking-services" role="tabpanel" aria-labelledby={searching ? undefined : `booking-tab-${tab}`} aria-label={searching ? 'Search results' : undefined} className="pb-5 pt-4 sm:pt-5">
        {searching && !count ? (
          <p className="rounded-lg bg-white p-4 text-base text-ink">
            Nothing matches “{query.trim()}”. Try another word, or{' '}
            <button type="button" onClick={() => setQuery('consultation')} className="font-semibold text-berry underline underline-offset-4">
              book a consultation
            </button>
            .
          </p>
        ) : (
          <Groups groups={searching ? found : bookingMenu[tab]} plain={!searching && tab === 'popular'} cart={cart} onToggle={onToggle} />
        )}
        <p className="mt-5 text-sm text-muted">Price confirmed by your salon before we start.</p>
      </div>
    </div>
  );
}
