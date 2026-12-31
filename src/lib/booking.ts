// The booking cart's state, dates and request. Everything typed or chosen stays in this browser tab (sessionStorage)
// until the booking is saved by the server, so a refresh or a failed send loses nothing.
import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { locations, type Salon } from '../data/branches';
import { addToCart, bookingItem, fromLink, type BookingItem } from '../data/bookingMenu';
import { getBranch } from './branch';

export interface Draft {
  /** Item ids (data/bookingMenu.ts), in the order they were added. */
  cart: string[];
  step: 1 | 2;
  /** Salon id. */
  salon: string;
  /** YYYY-MM-DD */
  date: string;
  /** One of the salon's slots: "11 AM". */
  time: string;
  name: string;
  phone: string;
  note: string;
}
export type VisitField = 'salon' | 'date' | 'time' | 'name' | 'phone' | 'note';
export type Errors = Partial<Record<VisitField, string>>;

const EMPTY: Draft = { cart: [], step: 1, salon: '', date: '', time: '', name: '', phone: '', note: '' };
const STORE = 'xing-booking';
export const NOTE_LIMIT = 300;
export const NAME_LIMIT = 60;

export interface BookingLink {
  service?: string;
  /** A salon's id or name. */
  location?: string;
  detail?: string;
  offer?: string;
}

const salonId = (text?: string | null) => locations.find((salon) => salon.id === text || salon.name === text)?.id ?? '';

const read = (): { draft: Draft; link: string } | null => {
  try {
    const saved = JSON.parse(sessionStorage.getItem(STORE) ?? 'null');
    if (!saved?.draft) return null;
    const draft: Draft = { ...EMPTY, ...saved.draft };
    // Ids that a newer build no longer has are dropped.
    draft.cart = draft.cart.filter((id) => bookingItem(id));
    return { draft: { ...draft, step: draft.step === 2 && draft.cart.length ? 2 : 1 }, link: String(saved.link ?? '') };
  } catch {
    return null;
  }
};

/** The draft booking. `link` is what the page's address or the button asked for: added once, so removing it lasts. */
export function useDraft(link: BookingLink, active: boolean) {
  const [draft, setDraft] = useState<Draft>(EMPTY);
  const [ready, setReady] = useState(false);
  const linkKey = JSON.stringify([link.service, link.offer, link.detail, link.location].map((part) => part ?? ''));

  // Before the first paint in the browser, but after hydration: the prerendered page has an empty cart.
  useLayoutEffect(() => {
    if (!active) return;
    const saved = read();
    const next = { ...(saved?.draft ?? EMPTY) };
    // A refresh (or Back) keeps the cart as it was; following the link again asks for it again.
    const revisit = (performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined)?.type !== 'navigate';
    if (saved?.link !== linkKey || !revisit) {
      const asked = fromLink(link);
      for (const id of asked.cart) next.cart = addToCart(next.cart, id).cart;
      if (asked.note && !next.note.includes(asked.note)) next.note = [next.note, asked.note].filter(Boolean).join('. ').slice(0, NOTE_LIMIT);
      next.salon = salonId(link.location) || next.salon;
      if (asked.cart.length) next.step = 1;
    }
    next.salon ||= salonId(getBranch());
    setDraft(next);
    setReady(true);
    // `link` is covered by `linkKey`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, linkKey]);

  useLayoutEffect(() => {
    if (!ready) return;
    try {
      sessionStorage.setItem(STORE, JSON.stringify({ draft, link: linkKey }));
    } catch {
      // Private mode or full storage: the booking still works, it just isn't remembered.
    }
  }, [draft, ready, linkKey]);

  const update = useCallback((change: Partial<Draft>) => setDraft((previous) => ({ ...previous, ...change })), []);
  /** After a saved booking. The salon stays, as it is remembered across visits anyway. */
  const clear = useCallback(() => setDraft((previous) => ({ ...EMPTY, salon: previous.salon })), []);
  return { draft, update, clear };
}

// ---------- Dates and times, always in the salons' own time zone

const parts = () => {
  const text = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
  const part = (type: string) => text.find((item) => item.type === type)!.value;
  return { today: `${part('year')}-${part('month')}-${part('day')}`, hour: Number(part('hour')) };
};
export const salonToday = () => parts().today;
export const addDays = (date: string, days: number) => new Date(Date.parse(`${date}T00:00:00Z`) + days * 86_400_000).toISOString().slice(0, 10);
const format = (date: string, options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-IN', { timeZone: 'UTC', ...options }).format(new Date(`${date}T00:00:00Z`));
export const shortDay = (date: string) => ({ weekday: date === salonToday() ? 'Today' : format(date, { weekday: 'short' }), day: format(date, { day: 'numeric', month: 'short' }) });
/** "Friday, 1 January 2027" */
export const longDay = (date: string) => format(date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
/** "2 PM" → 14 */
export const slotHour = (slot: string) => (Number.parseInt(slot, 10) % 12) + (slot.endsWith('PM') ? 12 : 0);
export const isPast = (date: string, slot: string) => {
  const now = parts();
  return date < now.today || (date === now.today && slotHour(slot) <= now.hour);
};
/** The furthest date the form and the server take. */
export const lastDate = () => addDays(salonToday(), 365);

// ---------- Checks (the server repeats every one)

/** "+91 98765 43210", "098765 43210" → "9876543210"; anything else → "". */
export const normalPhone = (phone: string) => /^(?:\+?91|0)?([6-9]\d{9})$/.exec(phone.replace(/[\s().-]/g, ''))?.[1] ?? '';

export function check(draft: Draft): Errors {
  const errors: Errors = {};
  if (!draft.salon) errors.salon = 'Please choose a salon.';
  if (!draft.date) errors.date = 'Please choose a date.';
  else if (draft.date < salonToday() || draft.date > lastDate()) errors.date = 'Please choose today or a later date.';
  if (!draft.time) errors.time = 'Please choose a time.';
  else if (!errors.date && draft.date && isPast(draft.date, draft.time)) errors.time = 'That time has passed. Please choose a later one.';
  const name = draft.name.trim();
  if (name.length < 2) errors.name = 'Please enter your name.';
  else if (/[<>]/.test(name)) errors.name = 'Please use letters only.';
  if (!normalPhone(draft.phone)) errors.phone = 'Please enter a valid 10-digit mobile number.';
  if (/[<>]/.test(draft.note)) errors.note = 'Please leave out the < and > signs.';
  return errors;
}

// ---------- Sending

export interface SavedBooking {
  id: string;
  salon: Salon;
  items: BookingItem[];
  date: string;
  time: string;
}
export class BookingError extends Error {
  constructor(readonly field?: VisitField) {
    super('booking_failed');
  }
}
const TIMEOUT_MS = 40_000;

const newKey = () => (crypto.randomUUID ? crypto.randomUUID() : Array.from(crypto.getRandomValues(new Uint8Array(16)), (byte) => byte.toString(16).padStart(2, '0')).join(''));

/**
 * Sends the booking. A retry of the same booking carries the same key, so the server keeps one booking and one email
 * however often it arrives; changing anything makes it a new booking. Resolves only when the server says it is saved.
 */
export function useSend() {
  const last = useRef({ body: '', key: '' });
  return useCallback(async (draft: Draft, trap: string): Promise<string> => {
    const body = { type: 'appointment', items: draft.cart, salonId: draft.salon, date: draft.date, time: draft.time, name: draft.name.trim(), phone: normalPhone(draft.phone), note: draft.note.trim(), company_website: trap };
    const text = JSON.stringify(body);
    if (last.current.body !== text) last.current = { body: text, key: newKey() };
    const abort = new AbortController();
    const timer = setTimeout(() => abort.abort(), TIMEOUT_MS);
    try {
      const response = await fetch('/api/form-submit.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...body, bookingKey: last.current.key }),
        signal: abort.signal,
      });
      const answer = await response.json().catch(() => ({}));
      if (!response.ok || !answer.ok || !answer.bookingId) throw new BookingError(answer.field);
      return String(answer.bookingId);
    } catch (error) {
      throw error instanceof BookingError ? error : new BookingError();
    } finally {
      clearTimeout(timer);
    }
  }, []);
}
