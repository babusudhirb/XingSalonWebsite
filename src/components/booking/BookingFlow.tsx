import { useEffect, useRef, useState } from 'react';
import { CircleCheckBig, MapPin, Pencil, Phone } from 'lucide-react';
import { locations } from '../../data/branches';
import { addToCart, bookingItem, bookingItems, type BookingTab } from '../../data/bookingMenu';
import { rupees } from '../../data/officeReady';
import { track } from '../../lib/analytics';
import { BookingError, longDay, useDraft, useSend, type BookingLink, type Draft, type SavedBooking, type VisitField } from '../../lib/booking';
import { cn } from '../../lib/cn';
import { whatsappLink } from '../../lib/whatsapp';
import { Button } from '../ui/Button';
import { WhatsAppIcon } from '../ui/Decor';
import { Modal } from '../ui/Modal';
import { CartItems, countLabel } from './CartItems';
import { ServiceMenu } from './ServiceMenu';
import { VisitForm } from './VisitForm';

const NEXT = 'min-h-12 rounded-full bg-berry px-6 text-base font-medium text-cream transition-colors hover:bg-berrydark disabled:cursor-not-allowed disabled:bg-ink/10 disabled:text-muted motion-reduce:transition-none';
const CONTACT = 'min-h-12 w-full text-base md:text-base';
const EMPTY_CART = 'Select at least one service';

/** The booking written out for the salon's WhatsApp. */
const message = (draft: Pick<Draft, 'cart' | 'date' | 'time' | 'name' | 'note'>, salon: string, id = '') =>
  [
    `Hi Xing ${salon}! ${id ? `Please confirm my booking ${id}.` : 'I’d like to book an appointment.'}`,
    `Services: ${bookingItems(draft.cart).map((item) => `${item.fullName}${item.combo ? ` – ${item.combo.percent}% off, ₹${item.combo.price.toLocaleString('en-IN')}` : ''}`).join(', ')}`,
    draft.date && `Date: ${longDay(draft.date)}${draft.time ? `, ${draft.time}` : ''}`,
    draft.name.trim() && `Name: ${draft.name.trim()}`,
    draft.note.trim() && `Note: ${draft.note.trim()}`,
  ]
    .filter(Boolean)
    .join('\n');

interface BookingFlowProps extends BookingLink {
  active?: boolean;
  /** Set inside the dialog: it scrolls by itself and can be closed. */
  onDone?: () => void;
}

/** The booking cart: choose services, then your visit, then the saved booking. The page and the dialog both show this. */
export function BookingFlow({ service, location, detail, offer, active = true, onDone }: BookingFlowProps) {
  const { draft, update, clear } = useDraft({ service, location, detail, offer }, active);
  const send = useSend();
  const [tab, setTab] = useState<BookingTab>('popular');
  const [sheet, setSheet] = useState(false);
  const [notice, setNotice] = useState('');
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  const [rejected, setRejected] = useState<VisitField>();
  const [saved, setSaved] = useState<SavedBooking & { whatsapp: string }>();
  const root = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const busy = useRef(false);
  const inDialog = Boolean(onDone);

  const items = bookingItems(draft.cart);
  const salon = locations.find(({ id }) => id === draft.salon);

  // A link to an offer or a nail service opens where that choice is, so it is seen ticked.
  const linked = [service, offer].join('|');
  useEffect(() => {
    if (!active || linked === '|' || !draft.cart.length) return;
    const last = bookingItem(draft.cart[draft.cart.length - 1])!;
    if (last.id !== 'waxing') setTab(last.tab);
    // Only when the link itself changes, not on every tick of a box.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, linked, draft.cart.length > 0]);

  /** Shows a new step from its top and tells screen readers, by focusing its heading. */
  const show = () =>
    requestAnimationFrame(() => {
      if (inDialog) root.current?.closest('[role=dialog]')?.scrollTo({ top: 0 });
      else window.scrollTo({ top: 0, behavior: 'instant' });
      heading.current?.focus({ preventScroll: true });
    });
  const go = (step: Draft['step']) => {
    setSheet(false);
    setNotice('');
    update({ step });
    // The phone's Back button returns to the services instead of leaving the page.
    if (!inDialog && step === 2) history.pushState({ ...history.state, bookingStep: 2 }, '');
    show();
  };
  useEffect(() => {
    if (inDialog) return;
    const onBack = () => {
      update({ step: 1 });
      setFailed(false);
    };
    window.addEventListener('popstate', onBack);
    return () => window.removeEventListener('popstate', onBack);
  }, [inDialog, update]);

  const remove = (id: string) => {
    update({ cart: draft.cart.filter((other) => other !== id) });
    setNotice('');
    if (draft.cart.length === 1) setSheet(false);
  };
  const toggle = (id: string) => {
    if (draft.cart.includes(id)) return remove(id);
    const added = addToCart(draft.cart, id);
    const name = bookingItem(id)!.fullName;
    if (added.blockedBy) return setNotice(`${name} is already in your ${added.blockedBy.fullName}.`);
    update({ cart: added.cart });
    setNotice(added.removed.length ? `${added.removed.map((item) => item.fullName).join(', ')} ${added.removed.length === 1 ? 'is' : 'are'} already in ${name}, so you won’t book twice.` : '');
  };

  const book = async (trap: string) => {
    // A double tap is stopped here before React has redrawn the button.
    if (busy.current || !salon) return;
    busy.current = true;
    setSending(true);
    setFailed(false);
    setRejected(undefined);
    try {
      const id = await send(draft, trap);
      setSaved({ id, salon, items, date: draft.date, time: draft.time, whatsapp: message(draft, salon.name, id) });
      track('booking_submit', { salon: salon.id, services: items.length });
      clear();
      show();
    } catch (error) {
      setRejected(error instanceof BookingError ? error.field : undefined);
      setFailed(true);
    } finally {
      busy.current = false;
      setSending(false);
    }
  };

  const title = 'font-display text-2xl font-medium leading-tight text-ink outline-none sm:text-3xl';

  if (saved) {
    return (
      <div ref={root} className="mx-auto max-w-xl py-8 text-center">
        <CircleCheckBig aria-hidden className="mx-auto size-14 text-success" strokeWidth={1.5} />
        <h2 ref={heading} tabIndex={-1} className={cn(title, 'mt-4 text-balance')}>
          Request sent to Xing {saved.salon.name}!
        </h2>
        <p className="mt-2 text-base text-muted">Your salon will contact you to confirm.</p>
        <dl className="mt-6 space-y-3 rounded-card bg-blush p-5 text-left text-base">
          {[
            ['Booking ID', saved.id],
            ['Services', saved.items.map((item) => item.fullName).join(', ')],
            ['Date', longDay(saved.date)],
            ['Time', saved.time],
          ].map(([term, value]) => (
            <div key={term} className="flex justify-between gap-5">
              <dt className="shrink-0 text-muted">{term}</dt>
              <dd className="min-w-0 text-right font-medium text-ink">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <Button href={whatsappLink(saved.whatsapp, saved.salon.whatsappHref)} external arrow={false} className={cn(CONTACT, 'sm:col-span-2')}>
            <WhatsAppIcon className="size-5" />
            Confirm on WhatsApp
          </Button>
          <Button href={saved.salon.phoneHref} variant="outline" arrow={false} className={CONTACT}>
            <Phone aria-hidden className="size-5" />
            Call Salon
          </Button>
          <Button href={saved.salon.directionsUrl} variant="outline" external arrow={false} className={CONTACT}>
            <MapPin aria-hidden className="size-5" />
            Get Directions
          </Button>
        </div>
        {onDone && (
          <button type="button" onClick={onDone} className="mt-4 min-h-12 px-4 text-base font-medium text-berry underline underline-offset-4">
            Close
          </button>
        )}
      </div>
    );
  }

  const live = (
    <p role="status" className="sr-only">
      {countLabel(items.length)}
    </p>
  );
  const continueButton = (className?: string) => (
    <button type="button" disabled={!items.length} onClick={() => go(2)} className={cn(NEXT, className)}>
      Continue
    </button>
  );

  if (draft.step === 2) {
    return (
      <div ref={root} className="py-5 lg:py-8">
        <div className="flex items-baseline justify-between gap-3">
          <h2 ref={heading} tabIndex={-1} className={title}>
            Your visit
          </h2>
          <p className="text-sm text-muted">Step 2 of 2</p>
        </div>
        <div className="mt-3 grid lg:mt-5 grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-10">
          <aside aria-label="Your services" className="h-fit rounded-card border border-ink/10 bg-white px-4 py-1 lg:order-2 lg:py-2 lg:sticky lg:top-32">
            <div className="flex items-center justify-between gap-1 min-[360px]:gap-3">
              <p className="whitespace-nowrap text-[0.8125rem] font-semibold text-ink min-[360px]:text-base">{countLabel(items.length)}</p>
              <button type="button" onClick={() => go(1)} className="-mr-2 inline-flex min-h-12 items-center gap-1.5 whitespace-nowrap px-2 text-[0.8125rem] font-medium text-berry underline underline-offset-4 min-[360px]:text-base">
                <Pencil aria-hidden className="hidden size-4 min-[360px]:block lg:hidden" />
                Edit services
              </button>
            </div>
            {/* Phones: the names on a line or two. Larger screens have room for the list. */}
            <p className="-mt-1.5 pb-2.5 text-sm leading-snug text-muted lg:hidden">{items.map((item) => `${item.fullName}${item.combo ? ` (${rupees(item.combo.price)})` : ''}`).join(', ')}</p>
            <div className="max-lg:hidden">
              <CartItems items={items} />
            </div>
          </aside>
          <VisitForm draft={draft} update={update} sending={sending} rejected={rejected} onSend={book}>
            {failed && salon && (
              <div role="alert" className="rounded-card border border-berry/30 bg-blush p-4">
                <p className="text-base font-medium text-ink">We couldn’t send your booking. Try again or send it on WhatsApp.</p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <button type="submit" className={cn(NEXT, 'w-full')}>
                    Try again
                  </button>
                  <Button href={whatsappLink(message(draft, salon.name), salon.whatsappHref)} variant="outline" external arrow={false} className={cn(CONTACT, 'bg-white')}>
                    <WhatsAppIcon className="size-5" />
                    WhatsApp
                  </Button>
                </div>
              </div>
            )}
          </VisitForm>
        </div>
      </div>
    );
  }

  return (
    <div ref={root}>
      {live}
      <div className={cn('grid grid-cols-[minmax(0,1fr)] gap-10', !inDialog && 'lg:grid-cols-[minmax(0,1fr)_20rem]')}>
        <div className="min-h-[60svh] pt-4 lg:pt-8">
          <h2 ref={heading} tabIndex={-1} className="sr-only">
            Step 1 of 2: choose services
          </h2>
          <ServiceMenu cart={draft.cart} onToggle={toggle} tab={tab} onTab={setTab} inDialog={inDialog} />
        </div>

        {!inDialog && (
          <aside aria-label="Your cart" className="hidden pt-8 lg:block">
            <div className="sticky top-32 flex max-h-[calc(100svh-9rem)] flex-col rounded-card border border-ink/10 bg-white p-5 shadow-soft">
              <p className="font-display text-2xl font-medium text-ink">Your Cart</p>
              <p className="mt-0.5 text-sm text-muted">{items.length ? countLabel(items.length) : EMPTY_CART}</p>
              <div className={cn('my-3 min-h-0 overflow-y-auto', items.length > 0 && 'border-y border-ink/10')}>{items.length > 0 && <CartItems items={items} onRemove={remove} />}</div>
              {notice && <p role="status" className="mb-3 rounded-lg bg-blush p-3 text-sm text-ink">{notice}</p>}
              {continueButton('w-full')}
            </div>
          </aside>
        )}
      </div>

      {/* Phones and tablets: always at the foot of the screen, and after the last service, so it covers nothing. */}
      <div data-booking-bar className={cn('safe-bottom sticky bottom-0 z-30 border-t border-ink/10 bg-cream shadow-[0_-6px_20px_-12px_rgb(28_20_22/0.25)]', inDialog ? '-mx-5' : '-mx-gutter lg:hidden')}>
        {notice && <p role="status" className="bg-blush px-4 py-2.5 text-sm text-ink">{notice}</p>}
        <div className="flex items-center justify-between gap-3 px-4 py-2.5">
          {items.length ? (
            <button type="button" onClick={() => setSheet(true)} className="flex min-h-12 min-w-0 items-center gap-2 whitespace-nowrap text-left text-[0.8125rem] font-medium leading-tight text-ink min-[360px]:text-base">
              <span>{countLabel(items.length)}</span>
              <span aria-hidden className="text-ink/30">|</span>
              <span className="text-berry underline underline-offset-4">View</span>
            </button>
          ) : (
            <p className="text-sm font-medium leading-tight text-ink min-[360px]:text-base">{EMPTY_CART}</p>
          )}
          {continueButton('shrink-0 !px-4 min-[360px]:!px-5')}
        </div>
      </div>
      <Modal open={sheet} onClose={() => setSheet(false)} labelledBy="booking-cart-title" layout="sheet">
        <div className="flex max-h-[60svh] flex-col px-5 pt-4">
          <div className="flex items-center justify-between">
            <h2 id="booking-cart-title" className="font-display text-2xl font-medium text-ink">Your Cart</h2>
            <button type="button" onClick={() => setSheet(false)} className="-mr-2 min-h-12 px-2 text-base font-medium text-berry underline underline-offset-4">
              Add more
            </button>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto">
            <CartItems items={items} onRemove={remove} />
          </div>
          <div className="py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">{continueButton('w-full')}</div>
        </div>
      </Modal>
    </div>
  );
}
