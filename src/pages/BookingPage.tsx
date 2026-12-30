import { Sparkles } from 'lucide-react';
import { BookingFlow } from '../components/BookingModal';
import { bookingPath } from '../data/bookingLinks';

/** A standalone, shareable home for the existing booking flow. */
export default function BookingPage() {
  const query = new URLSearchParams(window.location.search);
  const service = query.get('service') ?? '';
  const location = query.get('salon') ?? '';
  const detail = query.get('detail') ?? '';
  const offer = query.get('offer') ?? '';

  return (
    <>
      <section className="bg-berrydark pb-8 pt-[calc(theme(spacing.header-sm)+2rem)] text-cream lg:pb-10 lg:pt-[calc(theme(spacing.header)+2.5rem)]">
        <div className="container-site">
          <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-gold"><Sparkles aria-hidden className="size-4" /> Xing Premium Salons</p>
          <h1 className="mt-3 text-balance font-display text-hero leading-none">Book your appointment</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-cream/85">Choose your service, salon (Sarjapur Road, HSR Layout or Brookfield) and preferred time. Your salon confirms on WhatsApp.</p>
        </div>
      </section>

      <section className="bg-cream py-section">
        <div className="container-site max-w-6xl">
          <div className="overflow-hidden rounded-card border border-ink/10 bg-white shadow-soft">
            <BookingFlow service={service} location={location} detail={detail} offer={offer} />
          </div>
          <p className="mt-5 text-center text-xs text-muted">You can share this link directly: <a href={bookingPath} className="font-medium text-berry underline underline-offset-2">xingsalons.com{bookingPath}</a></p>
        </div>
      </section>
    </>
  );
}
