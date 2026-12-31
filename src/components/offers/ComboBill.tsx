import { rupees, type CorporateCombo } from '../../data/officeReady';
import { cn } from '../../lib/cn';

const ROW = 'flex items-baseline justify-between gap-2';

/** A combo's bill: total value, the corporate discount, then what you pay. On the combo card and in the booking summary. */
export function ComboBill({ combo, small = false }: { combo: CorporateCombo; small?: boolean }) {
  return (
    <dl data-combo-bill className={cn('rounded-xl text-ink', small ? 'bg-white p-3 text-[0.8125rem]' : 'bg-blush px-3 py-4 text-base min-[360px]:px-4 lg:px-5')}>
      <div className={ROW}>
        <dt>Total value</dt>
        <dd className="tabular-nums text-muted">
          <s>{rupees(combo.total)}</s>
        </dd>
      </div>
      <div className={cn(ROW, 'mt-1.5')}>
        <dt className={small ? undefined : 'text-[clamp(0.75rem,3.9vw,1rem)] md:max-lg:text-sm'}>Corporate discount {combo.percent}%</dt>
        <dd className="whitespace-nowrap font-semibold tabular-nums text-success">- {rupees(combo.saving)}</dd>
      </div>
      <div className={cn(ROW, 'mt-3 border-t border-berry/20 pt-3')}>
        <dt className="font-semibold">You pay</dt>
        <dd className={cn('font-bold leading-none text-berrydark', small ? 'text-2xl' : 'text-[2.5rem] sm:text-5xl md:text-[2.5rem] lg:text-5xl')}>{rupees(combo.price)}</dd>
      </div>
    </dl>
  );
}
