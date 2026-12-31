import { X } from 'lucide-react';
import { comboItemName } from '../../data/officeReady';
import type { BookingItem } from '../../data/bookingMenu';
import { ComboBill } from '../offers/ComboBill';

export const countLabel = (count: number) => `${count} ${count === 1 ? 'service' : 'services'} selected`;

/** What is in the cart. With `onRemove`, each item has a remove button. */
export function CartItems({ items, onRemove }: { items: BookingItem[]; onRemove?: (id: string) => void }) {
  return (
    <ul className="divide-y divide-ink/10">
      {items.map((item) => (
        <li key={item.id} className="py-1">
          <div className="flex items-center justify-between gap-2">
            <span className="min-w-0 py-2 text-base font-medium leading-snug text-ink">{item.fullName}</span>
            {onRemove && (
              <button type="button" aria-label={`Remove ${item.fullName}`} onClick={() => onRemove(item.id)} className="-mr-2 grid size-12 shrink-0 place-items-center rounded-full text-muted hover:bg-blush hover:text-berry">
                <X aria-hidden className="size-5" />
              </button>
            )}
          </div>
          {item.kind !== 'service' && !item.combo && <p className="-mt-1 pb-2 text-sm leading-snug text-muted">{item.line}</p>}
          {item.combo && (
            <div className="pb-3">
              <p className="mb-2 text-sm leading-snug text-muted">{item.combo.items.map(comboItemName).join(', ')}</p>
              <ComboBill combo={item.combo} small />
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}
