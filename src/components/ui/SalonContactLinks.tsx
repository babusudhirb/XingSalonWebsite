import { Phone } from 'lucide-react';
import { getContact, type Salon } from '../../data/branches';
import { cn } from '../../lib/cn';
import { whatsappLink } from '../../lib/whatsapp';
import { Button } from './Button';
import { WhatsAppIcon } from './WhatsAppIcon';

/** Call and WhatsApp for the salon chosen in a form, or the general contact when none is chosen. */
export function SalonContactLinks({ salon, text, className }: { salon?: Salon; text: string; className?: string }) {
  const contact = getContact(salon);
  return (
    <div className={cn('flex flex-wrap gap-2', className)}>
      <Button variant="outline" href={contact.callHref} arrow={false}>
        <Phone aria-hidden className="size-4" />
        Call{salon && ` ${salon.name}`}
      </Button>
      <Button variant="outline" href={whatsappLink(text, salon && contact.whatsappHref)} external arrow={false}>
        <WhatsAppIcon className="size-4" />
        WhatsApp{salon && ` ${salon.name}`}
      </Button>
    </div>
  );
}
