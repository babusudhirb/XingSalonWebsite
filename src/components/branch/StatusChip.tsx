import { Clock, Star } from 'lucide-react';
import { ratingLabel, type Salon } from '../../data/branches';
import { useSalonStatus } from '../../hooks/useSalonStatus';
import { cn } from '../../lib/cn';
import { useSnapshotRender } from '../../lib/snapshotScope';

const CHIP = 'inline-flex min-h-8 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[0.8125rem] font-semibold sm:px-3 md:text-xs';

/**
 * "Open now · Closes 9:30 PM" in green, or "Closed · Opens 10:00 AM" in muted red, in salon time (Asia/Kolkata).
 * Each salon has its own hours. Says its state in words, not just colour.
 */
export function StatusChip({ salon, className }: { salon: Salon; className?: string }) {
  const { state } = useSalonStatus(salon);
  const snapshot = useSnapshotRender();
  // The snapshot must not freeze whatever the time was at build; hydration shows it as written, then the live state.
  if (snapshot) return <span className={cn(CHIP, 'bg-mint text-success', className)}>Open daily {salon.hours.shortLabel}</span>;
  const open = state === 'open' || state === 'closing';
  return (
    <span className={cn(CHIP, open ? 'bg-mint text-success' : 'bg-berry/10 text-berrydark', className)}>
      <span aria-hidden className="relative flex size-2">
        {open && <span className="absolute inline-flex size-full rounded-full bg-current opacity-75 motion-safe:animate-ping" />}
        <span className="relative inline-flex size-2 rounded-full bg-current" />
      </span>
      {open ? `Open now · Closes ${salon.hours.closesLabel}` : `Closed · Opens ${salon.hours.opensLabel}`}
    </span>
  );
}

/** The header's and drawer's salon rows: a small "Open" or "Closed" pill, with the time in its spoken name. */
export function StatusPill({ salon }: { salon: Salon }) {
  const { state } = useSalonStatus(salon);
  const snapshot = useSnapshotRender();
  if (snapshot) return null;
  const open = state === 'open' || state === 'closing';
  return (
    <span
      role="img"
      aria-label={open ? `Open now, closes ${salon.hours.closesLabel}` : `Closed now, opens ${salon.hours.opensLabel}`}
      className={cn('inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-2 py-1 text-[0.75rem] font-medium leading-none', open ? 'bg-mint text-success' : 'bg-ink/5 text-muted')}
    >
      <Clock aria-hidden className="size-3 shrink-0" />
      {open ? 'Open' : 'Closed'}
    </span>
  );
}

/** "4.9 ★ · 490+ Google reviews" for a salon. */
export function RatingChip({ salon, className }: { salon: Salon; className?: string }) {
  return (
    <span className={cn(CHIP, 'bg-gold/15 font-medium text-ink', className)}>
      <Star aria-hidden className="size-3.5 fill-gold text-gold" />
      {ratingLabel(salon.rating).replace(' ★', '')}
    </span>
  );
}
