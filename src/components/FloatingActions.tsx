import { useEffect, useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { from } from '../lib/motionReady';
import { pageContact } from '../lib/contact';
import { WhatsAppIcon } from './ui/Decor';

const SHOW_TOP_AFTER_PX = 600;

/** Back to top and the WhatsApp bubble, from tablet up. Phones have the quick-actions bar (MobileStickyBar) instead. */
export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > SHOW_TOP_AFTER_PX);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const contact = pageContact();

  return (
    <div data-floating-actions className="fixed bottom-5 right-5 z-30 hidden flex-col items-center gap-3 md:flex">
      <AnimatePresence>
        {showTop && (
          <m.a
            href="#page-top"
            aria-label="Back to top"
            initial={from({ opacity: 0, scale: 0.6 })}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            whileTap={{ scale: 0.9 }}
            className="grid size-11 place-items-center rounded-full bg-cream text-berry shadow-lift ring-1 ring-berry/20 transition-colors hover:bg-berry hover:text-cream"
          >
            <ArrowUp aria-hidden className="size-5" />
          </m.a>
        )}
      </AnimatePresence>
      <m.a
        href={contact.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with ${contact.whatsappName} on WhatsApp`}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        className="grid size-14 place-items-center rounded-full bg-whatsapp text-white shadow-lift"
      >
        <WhatsAppIcon className="size-7" />
      </m.a>
    </div>
  );
}
