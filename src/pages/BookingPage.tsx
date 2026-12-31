import { BookingFlow } from '../components/booking/BookingFlow';

/** /book-appointment: the booking cart. A link can name a service, salon, offer and detail to start with. */
export default function BookingPage() {
  const query = new URLSearchParams(window.location.search);
  const asked = (name: string) => query.get(name) ?? '';

  return (
    <>
      <section className="bg-berrydark pb-3.5 pt-[calc(theme(spacing.header-sm)+0.875rem)] text-cream lg:pb-6 lg:pt-[calc(theme(spacing.header)+3.25rem)]">
        <div className="container-site">
          <h1 className="text-balance font-display text-[1.75rem] font-medium leading-none min-[360px]:text-[2rem] sm:text-4xl lg:text-5xl">Book your appointment</h1>
          <p className="mt-1.5 text-sm text-cream/90 min-[360px]:text-base">Pick your services. Choose a time. Done.</p>
        </div>
      </section>
      <section className="bg-cream">
        <div className="container-site">
          <BookingFlow service={asked('service')} location={asked('salon')} detail={asked('detail')} offer={asked('offer')} />
        </div>
      </section>
    </>
  );
}
