import { comboBookingHref, comboWhatsappText, rupees, type CorporateCombo } from '../../data/officeReady';
import { track } from '../../lib/analytics';
import { cn } from '../../lib/cn';
import { whatsappLink } from '../../lib/whatsapp';
import { ICONS } from '../service/icons';
import { Button } from '../ui/Button';
import { WhatsAppIcon } from '../ui/Decor';
import { Picture } from '../ui/Primitives';
import { ComboBill } from './ComboBill';

const CTA = 'min-h-[3.25rem] w-full !px-3 text-base md:text-base';

/**
 * A corporate combo. The offer comes first, in one view: photo, discount, the bill and the two ways to claim it. Every
 * service with its price follows, and the foot adds them up.
 */
export function ComboCard({ combo, salonId }: { combo: CorporateCombo; salonId: string }) {
  return (
    <article
      id={combo.id}
      aria-labelledby={`${combo.id}-title`}
      className="flex h-full scroll-mt-20 flex-col overflow-hidden rounded-card border border-t-4 border-gold/50 border-t-gold bg-cream text-ink shadow-lift lg:scroll-mt-28"
    >
      <div className="grid grid-cols-[38%_minmax(0,1fr)] border-b border-gold/40 sm:grid-cols-[40%_minmax(0,1fr)]">
        <Picture image={combo.image} sizes="(min-width:1024px) 13rem, (min-width:768px) 19vw, 38vw" className={cn('aspect-portrait h-full w-full object-cover', combo.focus)} />
        <div className="flex flex-col items-start justify-center gap-2 p-4 sm:p-6 md:p-4 lg:gap-3 lg:p-6">
          <p className="whitespace-nowrap rounded-full bg-gold px-3 py-2 text-xl font-bold leading-none sm:text-3xl sm:px-4 md:text-xl lg:text-3xl">{combo.percent}% OFF</p>
          <h3 id={`${combo.id}-title`} className="whitespace-pre-line font-display text-[clamp(1.1875rem,6vw,1.5rem)] font-medium leading-[1.1] sm:text-3xl md:text-[1.375rem] lg:text-[2rem]">{combo.title.replace(' for ', '\nfor ')}</h3>
          <p className="text-[clamp(0.8125rem,3.9vw,1rem)] font-semibold leading-snug md:text-sm lg:text-base">{combo.items.length} services in one visit</p>
          <p className="hidden text-base leading-snug text-muted sm:block md:hidden lg:block">{combo.benefit}</p>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-6">
        <p className="mb-4 text-base text-muted sm:hidden md:block lg:hidden">{combo.benefit}</p>
        <ComboBill combo={combo} />
        <div className="mt-4 grid gap-3">
          <Button
            href={comboBookingHref(combo, salonId)}
            onClick={() => track('office_ready_package_click', { package: combo.id, category: combo.category, placement: 'corporate_combo' })}
            arrow={false}
            className={CTA}
          >
            Claim {combo.percent}% Off – Book Now
          </Button>
          <Button href={whatsappLink(comboWhatsappText(combo))} variant="outline" external arrow={false} className={CTA}>
            <WhatsAppIcon className="size-5" />
            Claim on WhatsApp
          </Button>
        </div>
        <p className="mt-3 text-balance text-center text-sm text-muted">Book to claim. Your salon confirms your slot.</p>

        <h4 className="mt-5 border-t border-ink/10 pt-5 font-sans text-lg font-semibold">What you get</h4>
        <ul className="mb-4 mt-1">
          {combo.items.map((item, i) => {
            const Icon = ICONS[item.icon];
            const startsGroup = item.group && combo.items[i - 1]?.group !== item.group;
            return (
              <li key={item.name} className="border-b border-ink/10">
                {startsGroup && <span className="block pt-3 text-xs font-semibold uppercase tracking-[0.1em] text-berry">{item.group}</span>}
                <span className={cn('flex items-center gap-3 whitespace-nowrap text-base', startsGroup ? 'pb-2 pt-1.5' : 'py-2')}>
                  <Icon aria-hidden className="size-[1.125rem] shrink-0 text-berry" strokeWidth={1.5} />
                  <span className="flex-1">{item.name}</span>
                  <span className="tabular-nums text-muted">{rupees(item.price)}</span>
                </span>
              </li>
            );
          })}
        </ul>
        {/* At the foot of the card, so both cards' totals line up. */}
        <p data-combo-sum className="mt-auto flex items-baseline justify-between gap-3 text-base font-semibold">
          <span>If booked separately</span>
          <span className="tabular-nums">{rupees(combo.total)}</span>
        </p>
      </div>
    </article>
  );
}
