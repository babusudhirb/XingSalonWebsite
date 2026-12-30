import type { ReactNode } from 'react';
import { Clock, Navigation, Phone } from 'lucide-react';
import { contactLabel, type Salon } from '../data/branches';
import { cn } from '../lib/cn';
import { whatsappLink } from '../lib/whatsapp';
import { StatusPill } from './branch/StatusChip';
import { WhatsAppIcon } from './ui/WhatsAppIcon';

interface SalonNapProps {
  salon: Salon;
  /** `full` on a salon's own page: open now, plus code and buttons. */
  variant?: 'compact' | 'full';
  tone?: 'light' | 'dark';
  /** Links the name to the salon's page. */
  linked?: boolean;
  className?: string;
  children?: ReactNode;
}

const ACTION = 'inline-flex min-h-12 flex-auto items-center justify-center gap-2 whitespace-nowrap rounded-full px-4 text-[0.9375rem] font-medium md:text-sm';

/**
 * A salon's name, address, phone and hours: the one place they are printed, so every page says exactly what the
 * Google Business Profile says. Plain text, so it is in the prerendered HTML.
 */
export function SalonNap({ salon, variant = 'compact', tone = 'light', linked = false, className, children }: SalonNapProps) {
  const dark = tone === 'dark';
  const full = variant === 'full';
  const name = dark ? 'text-cream' : 'text-ink';
  const soft = dark ? 'text-cream/70' : 'text-muted';
  return (
    <div className={cn('text-sm leading-normal sm:leading-relaxed', className)}>
      {linked ? (
        <a href={salon.path} className={cn('inline-flex min-h-11 items-center font-semibold transition-colors hover:text-gold lg:min-h-8', name)}>
          {salon.fullName}
        </a>
      ) : (
        <p className={cn('font-semibold', name)}>{salon.fullName}</p>
      )}
      <address className={cn('not-italic', soft)}>{salon.address}</address>
      <p className={cn('mt-1 flex items-center gap-2', soft)}>
        <Clock aria-hidden className={cn('size-3.5 shrink-0', dark ? 'text-gold' : 'text-berry')} />
        Open daily {salon.hours.label}
        {full && <StatusPill salon={salon} />}
      </p>
      <a href={salon.phoneHref} aria-label={contactLabel(salon.phoneHref, `Call ${salon.phone}`)} className={cn('inline-flex min-h-11 items-center gap-2 transition-colors', soft, dark ? 'hover:text-gold' : 'hover:text-berry')}>
        <Phone aria-hidden className={cn('size-3.5 shrink-0', dark ? 'text-gold' : 'text-berry')} />
        {salon.phone}
      </a>

      {full && (
        <>
          <div className="mt-2 flex flex-wrap gap-2">
            <a href={salon.phoneHref} aria-label={`Call Xing ${salon.name}`} className={cn(ACTION, 'border border-berry text-berry hover:bg-berry hover:text-cream')}>
              <Phone aria-hidden className="size-4" />
              Call
            </a>
            <a
              href={whatsappLink(`Hi Xing ${salon.name}! I’d like to book an appointment. Preferred day/time: `, salon.whatsappHref)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`WhatsApp Xing ${salon.name}`}
              className={cn(ACTION, 'bg-whatsapp text-white hover:brightness-105')}
            >
              <WhatsAppIcon className="size-4" />
              WhatsApp
            </a>
            <a href={salon.directionsUrl} target="_blank" rel="noopener noreferrer" aria-label={`Directions to Xing ${salon.name}`} className={cn(ACTION, 'border border-berry text-berry hover:bg-berry hover:text-cream')}>
              <Navigation aria-hidden className="size-4" />
              Directions
            </a>
          </div>
          <p className="mt-3 text-xs text-muted">Plus code: {salon.plusCode}, Bangalore</p>
        </>
      )}
      {children}
    </div>
  );
}
