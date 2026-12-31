import { useState, type FormEvent } from 'react';
import { getContact, locations, primaryLocation } from '../../data/branches';
import { cn } from '../../lib/cn';
import { Button } from '../ui/Button';
import { SalonContactLinks } from '../ui/SalonContactLinks';

const NOT_SURE = 'Not sure';
const FIELD = 'mt-1.5 block min-h-12 w-full rounded-xl border border-ink/15 bg-white px-4 text-base text-ink focus:border-berry focus:outline-none focus:ring-2 focus:ring-berry/20';

/**
 * Short callback form: name, phone, service, preferred salon. Sends an "appointment" lead to /api/form-submit.php
 * (the same endpoint as the booking form). "Not sure" goes to HSR Layout, marked as not chosen, so every lead carries
 * a salon.
 */
export function QuickEnquiry({
  services,
  source,
  type = 'appointment',
  serviceLabel = 'Service',
  submitLabel = 'Request a callback',
}: {
  services: string[];
  source: string;
  /** `corporate` adds company and team size, and sends a corporate lead. */
  type?: 'appointment' | 'corporate';
  serviceLabel?: string;
  submitLabel?: string;
}) {
  const corporate = type === 'corporate';
  const [salon, setSalon] = useState('');
  const [service, setService] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle');

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const phone = String(data.get('phone') ?? '').replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '');
    const input = form.elements.namedItem('phone') as HTMLInputElement;
    input.setCustomValidity(/^[6-9]\d{9}$/.test(phone) ? '' : 'Please enter a valid 10-digit Indian mobile number.');
    if (!form.reportValidity()) return;
    const chosen = String(data.get('salon') ?? '');
    const leadSalon = chosen === NOT_SURE ? `${primaryLocation.name} (not sure)` : chosen;
    setState('sending');
    try {
      const response = await fetch('/api/form-submit.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type,
          name: String(data.get('name') ?? '').trim(),
          phone: `+91${phone}`,
          service: data.get('service'),
          offer: corporate ? `${source} · Team size: ${data.get('teamSize') || 'not given'}` : data.get('service'),
          salon: leadSalon,
          location: leadSalon,
          detail: source,
          ...(corporate && { corporate: { company: String(data.get('company') ?? '').trim() } }),
          company_website: data.get('company_website') ?? '',
        }),
      });
      const body = await response.json().catch(() => ({}));
      if (!response.ok || !body.ok) throw new Error(body.code ?? 'failed');
      form.reset();
      setSalon('');
      setService('');
      setState('sent');
    } catch {
      setState('failed');
    }
  };

  const chosenSalon = getContact(salon).salon;

  return (
    <form onSubmit={onSubmit} className={cn('grid gap-4 rounded-card border border-ink/10 bg-white p-5 shadow-soft sm:p-6', corporate && 'md:grid-cols-2 md:gap-5 md:p-8')}>
      <input type="text" name="company_website" tabIndex={-1} autoComplete="off" hidden aria-hidden />
      <label className="text-sm font-medium text-ink">
        Your name
        <input name="name" required maxLength={60} autoComplete="name" className={FIELD} />
      </label>
      <label className="text-sm font-medium text-ink">
        Mobile number
        <input name="phone" type="tel" inputMode="tel" required maxLength={20} autoComplete="tel" placeholder="98765 43210" onInput={(e) => e.currentTarget.setCustomValidity('')} className={FIELD} />
      </label>
      {corporate && (
        <>
          <label className="text-sm font-medium text-ink">
            Company
            <input name="company" required maxLength={80} autoComplete="organization" className={FIELD} />
          </label>
          <label className="text-sm font-medium text-ink">
            Team size <span className="font-normal text-muted">(optional)</span>
            <input name="teamSize" type="number" inputMode="numeric" min={1} max={100000} className={FIELD} />
          </label>
        </>
      )}
      <label className="text-sm font-medium text-ink">
        {serviceLabel}
        <select name="service" required value={service} onChange={(e) => setService(e.target.value)} className={FIELD}>
          <option value="" disabled>Choose one</option>
          {services.map((service) => <option key={service}>{service}</option>)}
        </select>
      </label>
      <label className="text-sm font-medium text-ink">
        Preferred salon
        <select name="salon" required value={salon} onChange={(e) => setSalon(e.target.value)} className={FIELD}>
          <option value="" disabled>Choose a salon</option>
          {locations.map((loc) => <option key={loc.id}>{loc.name}</option>)}
          <option>{NOT_SURE}</option>
        </select>
      </label>
      <Button type="submit" className={cn(corporate && 'md:col-span-2', state === 'sending' && 'pointer-events-none opacity-70')}>{state === 'sending' ? 'Sending…' : submitLabel}</Button>
      <p role="status" className={cn('text-sm text-ink empty:hidden', corporate && 'md:col-span-2')}>
        {state === 'sent' ? 'Thank you. We’ll call you back soon.' : state === 'failed' ? 'We couldn’t send that just now. Please call or WhatsApp us.' : ''}
      </p>
      {state === 'failed' && <SalonContactLinks salon={chosenSalon} text={`Hi Xing${chosenSalon ? ` ${chosenSalon.name}` : ''}! I’d like to ask about ${service}.`} />}
    </form>
  );
}
