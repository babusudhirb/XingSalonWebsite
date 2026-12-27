import { describe, expect, it } from 'vitest';
import { DEFAULT_CALL_HREF, DEFAULT_WHATSAPP_HREF } from '../src/data/branches';
import { generalMessage, PICK_CALL, PICK_WHATSAPP, whatsappLink } from '../src/lib/whatsapp';

const text = (href: string) => new URL(href).searchParams.get('text') ?? '';

describe('one-tap contact', () => {
  it('sends general calls to Sarjapur Road and general WhatsApp to HSR Layout', () => {
    expect(DEFAULT_CALL_HREF).toBe('tel:+918970007440');
    expect(DEFAULT_WHATSAPP_HREF).toBe('https://wa.me/919380812348');
    expect(PICK_CALL).toBe(DEFAULT_CALL_HREF);
    expect(PICK_WHATSAPP).toBe(DEFAULT_WHATSAPP_HREF);
    expect(whatsappLink('Hi, I’d like to book Hair Spa at Xing ___ (location).').startsWith('https://wa.me/919380812348?text=')).toBe(true);
  });

  it('keeps a named salon’s own number and text', () => {
    expect(whatsappLink('Hi Xing Brookfield!', 'https://wa.me/918147111344')).toBe(`https://wa.me/918147111344?text=${encodeURIComponent('Hi Xing Brookfield!')}`);
  });

  it.each([
    ['Hi Xing, I’d like to book an appointment at Xing ___ (location).', 'Hi Xing! I’d like to book an appointment. Preferred salon: '],
    ['Hi, I’d like to book Hair Spa at Xing ___ (location). My hair concern is ___', 'Hi Xing! I’d like to book Hair Spa. My hair concern is ___. Preferred salon: '],
    ['Hi, I’d like to book this offer at Xing: Glow Combo. Location: ___', 'Hi Xing! I’d like to book this offer: Glow Combo. Preferred salon: '],
    ['Hi Xing ___ (location)! I’d like to know more about gift cards.', 'Hi Xing! I’d like to know more about gift cards. Preferred salon: '],
  ])('writes "%s" in the house form', (input, output) => {
    expect(generalMessage(input)).toBe(output);
    expect(text(whatsappLink(input))).toBe(output);
  });

  it('never names a salon or leaves a location blank', () => {
    for (const input of ['Hi, I have a question about Xing at Xing ___ (location).', 'Hi, I’m planning my wedding prep at Xing ___ (location). Wedding date: ___']) {
      const out = generalMessage(input);
      expect(out).not.toMatch(/\(location\)|HSR|Location: ___/);
      expect(out.endsWith('Preferred salon: ')).toBe(true);
    }
  });
});
