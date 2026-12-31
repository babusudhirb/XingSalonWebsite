import { X } from 'lucide-react';
import { useBooking } from '../context/booking';
import { BookingFlow } from './booking/BookingFlow';
import { Modal } from './ui/Modal';

/** The booking cart in a dialog: the same component as /book-appointment, which the site's own buttons open. */
export function BookingModal() {
  const { isOpen, service, location, detail, offer, close } = useBooking();
  return (
    <Modal open={isOpen} onClose={close} labelledBy="booking-title" layout="full">
      <div className="px-5 pt-4">
        <div className="flex items-center justify-between gap-4">
          <h1 id="booking-title" className="font-display text-3xl font-medium text-ink">Book your appointment</h1>
          <button type="button" aria-label="Close booking" onClick={close} className="-mr-2 grid size-12 shrink-0 place-items-center rounded-full text-ink hover:bg-blush hover:text-berry">
            <X aria-hidden className="size-5" />
          </button>
        </div>
        <BookingFlow service={service} location={location} detail={detail} offer={offer} active={isOpen} onDone={close} />
      </div>
    </Modal>
  );
}
