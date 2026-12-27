// Contact links. General buttons go straight to one number, with no salon question: "Call" rings Sarjapur Road and
// WhatsApp opens HSR Layout (data/branches.ts). Links for one named salon keep that salon's own number.
// Only "Directions" still asks which salon (components/BranchPicker.tsx).
import { DEFAULT_CALL_HREF, DEFAULT_WHATSAPP_HREF } from '../data/branches';

/** General WhatsApp link (HSR Layout). */
export const PICK_WHATSAPP = DEFAULT_WHATSAPP_HREF;
/** General "Call" link (Sarjapur Road). */
export const PICK_CALL = DEFAULT_CALL_HREF;
/** Marker for "Directions" buttons that ask which salon first. */
export const PICK_DIRECTIONS = '#directions-to-a-salon';

const ASK_SALON = 'Preferred salon: ';

/**
 * A general message in the house form, "Hi Xing! I’d like to book [service]. Preferred salon: ". The visitor names
 * the salon; the message never chooses one for them. Old "___ (location)" blanks are taken out.
 */
export function generalMessage(text: string) {
  let t = text
    .replace(/Xing ___ \(location\)/g, 'Xing')
    .replace(/ ?___ \(location\)/g, '')
    .replace(/\.? ?Location: ___\.?/g, '.')
    .replace(/ at Xing(?=[.!,:]|$)/g, '')
    .replace(/^Hi Xing,? /, 'Hi Xing! ')
    .replace(/^Hi,? (?=I)/, 'Hi Xing! ')
    .replace(/: \./g, '.')
    .trim();
  if (t.includes(ASK_SALON.trim())) return t;
  if (!/[.!?]$/.test(t)) t += '.';
  return `${t} ${ASK_SALON}`;
}

/**
 * WhatsApp link with a prefilled message. With `base` (a salon's or the tattoo studio's wa.me link) it goes
 * straight there with the text as written; without, it opens the general WhatsApp (HSR Layout) in the house form.
 */
export const whatsappLink = (text: string, base?: string) =>
  base ? `${base}?text=${encodeURIComponent(text)}` : `${PICK_WHATSAPP}?text=${encodeURIComponent(generalMessage(text))}`;

/** General booking message for pages that are not about one service. */
export const bookingWhatsappHref = whatsappLink('Hi Xing! I’d like to book an appointment.');

/** Puts a salon's name into a message written with a "___ (location)" blank, for links to that one salon. */
export const fillBranch = (text: string, branch: string) =>
  text.replace(/___ \(location\)/g, branch).replace(/Location: ___/g, `Location: ${branch}`);
