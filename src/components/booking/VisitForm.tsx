import { useRef, useState, type FormEvent, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { bookingSlots, locations } from '../../data/branches';
import { setBranch } from '../../lib/branch';
import { addDays, check, isPast, lastDate, NAME_LIMIT, NOTE_LIMIT, salonToday, shortDay, slotHour, type Draft, type Errors, type VisitField } from '../../lib/booking';
import { cn } from '../../lib/cn';

const ORDER: VisitField[] = ['salon', 'date', 'time', 'name', 'phone', 'note'];
const PERIODS = [
  { label: 'Morning', from: 0, to: 12 },
  { label: 'Afternoon', from: 12, to: 17 },
  { label: 'Evening', from: 17, to: 24 },
];
const INPUT = 'mt-1.5 block min-h-12 w-full scroll-mb-28 rounded-lg border bg-white px-4 py-3 text-base text-ink placeholder:text-muted focus:border-berry focus:outline-none focus:ring-2 focus:ring-berry/25';
const CHIP =
  'flex min-h-12 cursor-pointer flex-col items-center justify-center rounded-lg border px-1 py-1.5 text-center leading-tight transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-berry motion-reduce:transition-none';
const chip = (on: boolean) => cn(CHIP, on ? 'border-berry bg-berry text-cream' : 'border-ink/20 bg-white text-ink hover:border-berry');

function FieldError({ field, message }: { field: VisitField; message?: string }) {
  return message ? (
    <p id={`booking-${field}-error`} className="mt-1.5 text-sm font-medium text-berrydark">
      {message}
    </p>
  ) : null;
}

/** A question answered by picking one of several radio buttons. */
function Choice({ field, legend, error, children }: { field: VisitField; legend: string; error?: string; children: ReactNode }) {
  return (
    <fieldset id={`booking-${field}`} aria-describedby={error ? `booking-${field}-error` : undefined} className="min-w-0 scroll-mt-28">
      <legend className="mb-1.5 text-base font-semibold text-ink">{legend}</legend>
      {children}
      <FieldError field={field} message={error} />
    </fieldset>
  );
}

interface VisitFormProps {
  draft: Draft;
  update: (change: Partial<Draft>) => void;
  sending: boolean;
  /** A field the server turned down. */
  rejected?: VisitField;
  onSend: (trap: string) => void;
  /** The failed-send message, between the fields and the button. */
  children?: ReactNode;
}

/** Step 2: salon, date, time, name and number, on one screen. */
export function VisitForm({ draft, update, sending, rejected, onSend, children }: VisitFormProps) {
  // A field is checked once it has been left or the form sent, then again on every change until it is right.
  const [touched, setTouched] = useState<Partial<Record<VisitField, boolean>>>({});
  const today = salonToday();
  const week = Array.from({ length: 7 }, (_, i) => addDays(today, i));
  const [otherDate, setOtherDate] = useState(false);
  const showPicker = otherDate || (draft.date !== '' && !week.includes(draft.date));

  const [addNote, setAddNote] = useState(false);
  const noteField = useRef<HTMLTextAreaElement>(null);
  // Open from the start when a link brought a note with it.
  const noteOpen = addNote || draft.note !== '';

  const found = check(draft);
  const errors: Errors = Object.fromEntries(ORDER.filter((field) => touched[field] && found[field]).map((field) => [field, found[field]]));
  if (rejected && !errors[rejected]) errors[rejected] = 'Please check this and try again.';

  const touch = (field: VisitField) => setTouched((previous) => ({ ...previous, [field]: true }));
  const slots = bookingSlots(locations.find((salon) => salon.id === draft.salon));
  const open = draft.date ? slots.filter((slot) => !isPast(draft.date, slot)) : slots;
  /** A time that no longer fits the new day or salon is taken off, so it can't be sent. */
  const keepTime = (date: string) => (draft.time && isPast(date, draft.time) ? '' : draft.time);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;
    setTouched(Object.fromEntries(ORDER.map((field) => [field, true])));
    const first = ORDER.find((field) => found[field]);
    if (first) {
      const target = document.getElementById(`booking-${first}`);
      const control = target?.matches('fieldset') ? target.querySelector<HTMLElement>('input:checked, input') : target;
      control?.focus({ preventScroll: true });
      target?.scrollIntoView({ block: 'center', behavior: 'instant' });
      return;
    }
    onSend(String(new FormData(event.currentTarget).get('company_website') ?? ''));
  };

  const text = (field: 'name' | 'phone' | 'note') => ({
    id: `booking-${field}`,
    name: field,
    value: draft[field],
    onBlur: () => draft[field] && touch(field),
    'aria-invalid': Boolean(errors[field]),
    'aria-describedby': errors[field] ? `booking-${field}-error` : undefined,
    className: cn(INPUT, errors[field] ? 'border-berrydark' : 'border-ink/20'),
    'data-clarity-mask': 'true',
  });

  return (
    <form noValidate onSubmit={submit} className="space-y-5 sm:space-y-7">
      <Choice field="salon" legend="Salon" error={errors.salon}>
        <div className="grid grid-cols-3 gap-2">
          {locations.map((salon) => (
            <label key={salon.id} className={cn('flex min-h-14 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl border px-1 py-2.5 text-center has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-berry sm:flex-row sm:justify-start sm:gap-3 sm:px-3 sm:text-left', draft.salon === salon.id ? 'border-berry bg-blush' : 'border-ink/20 bg-white hover:border-berry')}>
              <input
                type="radio"
                name="salon"
                value={salon.id}
                checked={draft.salon === salon.id}
                onChange={() => {
                  const fits = bookingSlots(salon).includes(draft.time);
                  update({ salon: salon.id, time: fits ? draft.time : '' });
                  setBranch(salon.id);
                }}
                className="size-5 shrink-0 accent-berry outline-none"
              />
              <span className="text-[0.8125rem] font-medium leading-tight text-ink min-[360px]:text-sm sm:text-base">{salon.name}</span>
            </label>
          ))}
        </div>
      </Choice>

      <Choice field="date" legend="Date" error={errors.date}>
        <div className="grid grid-cols-4 gap-2 md:grid-cols-8">
          {week.map((date) => {
            const { weekday, day } = shortDay(date);
            const on = draft.date === date && !showPicker;
            const over = slots.every((slot) => isPast(date, slot));
            return (
              <label key={date} className={cn(chip(on), over && 'pointer-events-none opacity-45')}>
                <input
                  type="radio"
                  name="date"
                  value={date}
                  checked={on}
                  disabled={over}
                  onChange={() => {
                    setOtherDate(false);
                    update({ date, time: keepTime(date) });
                  }}
                  className="sr-only"
                />
                <span className="text-sm font-semibold">{weekday}</span>
                <span className="text-sm">{day}</span>
              </label>
            );
          })}
          <label className={chip(showPicker)}>
            <input type="radio" name="date" value="other" checked={showPicker} onChange={() => setOtherDate(true)} className="sr-only" />
            <span className="text-[0.8125rem] font-semibold leading-tight min-[360px]:text-sm">Other date</span>
          </label>
        </div>
        {showPicker && (
          <label className="mt-3 block text-sm font-medium text-ink">
            Your date
            <input
              type="date"
              min={today}
              max={lastDate()}
              value={draft.date}
              onChange={(event) => update({ date: event.target.value, time: event.target.value ? keepTime(event.target.value) : draft.time })}
              onBlur={() => draft.date && touch('date')}
              aria-invalid={Boolean(errors.date)}
              className={cn(INPUT, 'max-w-xs', errors.date ? 'border-berrydark' : 'border-ink/20')}
            />
          </label>
        )}
      </Choice>

      <Choice field="time" legend="Time" error={errors.time}>
        <div className="space-y-3">
          {PERIODS.map(({ label, from, to }) => {
            const times = open.filter((slot) => slotHour(slot) >= from && slotHour(slot) < to);
            if (!times.length) return null;
            return (
              <div key={label} role="group" aria-label={label}>
                <p className="mb-1.5 text-sm font-medium text-muted">{label}</p>
                <div className="grid grid-cols-5 gap-1.5 md:grid-cols-6 md:gap-2">
                  {times.map((slot) => (
                    <label key={slot} className={cn(chip(draft.time === slot), 'whitespace-nowrap')}>
                      <input type="radio" name="time" value={slot} checked={draft.time === slot} onChange={() => update({ time: slot })} className="sr-only" />
                      <span className="text-sm font-medium sm:text-base">{slot}</span>
                    </label>
                  ))}
                </div>
              </div>
            );
          })}
          {!open.length && <p className="text-base text-ink">No times left on this day. Please choose another date.</p>}
        </div>
      </Choice>

      <div className="grid gap-4 md:grid-cols-2 md:gap-5">
        <div>
          <label htmlFor="booking-name" className="text-base font-semibold text-ink">Name</label>
          <input {...text('name')} type="text" autoComplete="name" maxLength={NAME_LIMIT} required onChange={(event) => update({ name: event.target.value })} />
          <FieldError field="name" message={errors.name} />
        </div>
        <div>
          <label htmlFor="booking-phone" className="text-base font-semibold text-ink">Mobile number</label>
          <input {...text('phone')} type="tel" inputMode="numeric" autoComplete="tel" maxLength={18} required placeholder="98765 43210" onChange={(event) => update({ phone: event.target.value })} />
          <FieldError field="phone" message={errors.phone} />
        </div>
        <div className="md:col-span-2">
          {noteOpen ? (
            <>
              <label htmlFor="booking-note" className="text-base font-semibold text-ink">
                Note <span className="text-sm font-normal text-muted">(optional)</span>
              </label>
              <textarea {...text('note')} ref={noteField} rows={2} maxLength={NOTE_LIMIT} onChange={(event) => update({ note: event.target.value })} />
              <FieldError field="note" message={errors.note} />
            </>
          ) : (
            <button
              type="button"
              onClick={() => {
                flushSync(() => setAddNote(true));
                noteField.current?.focus();
              }}
              className="-my-1 min-h-12 text-base font-medium text-berry underline underline-offset-4"
            >
              Add a note (optional)
            </button>
          )}
        </div>
      </div>
      {/* Left empty by people; a filled one is a bot. */}
      <input type="text" name="company_website" tabIndex={-1} autoComplete="off" hidden aria-hidden />

      <p role="alert" className="sr-only">{Object.keys(errors).length ? `Please check: ${ORDER.filter((field) => errors[field]).map((field) => errors[field]).join(' ')}` : ''}</p>
      {children}
      <div>
        <button
          type="submit"
          disabled={sending}
          className="min-h-[3.25rem] w-full rounded-full bg-berry px-6 text-base font-medium text-cream transition-colors hover:bg-berrydark disabled:cursor-wait disabled:opacity-70 md:w-auto md:min-w-72"
        >
          {sending ? 'Booking...' : 'Book Appointment'}
        </button>
        <p className="mt-2.5 text-center text-sm text-muted md:text-left">Your salon will confirm your slot. No payment now.</p>
      </div>
    </form>
  );
}
