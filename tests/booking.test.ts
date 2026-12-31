import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { bookingSlots, locations } from '../src/data/branches';
import { addToCart, bookingCatalogue, bookingItem, bookingItems, bookingMenu, coveredBy, fromLink, searchMenu } from '../src/data/bookingMenu';
import { booking } from '../src/data/content';
import { individualOffers } from '../src/data/individualOffers';
import { check, normalPhone, salonToday } from '../src/lib/booking';
import { whatsappLink } from '../src/lib/whatsapp';

const found = (query: string) => searchMenu(query).flatMap((group) => group.items.map((item) => item.id));

describe('booking: the salons', () => {
  const summary = "Hi Xing, I'd like to book Hydra Facial at HSR Layout on 2026-11-20 at 11:00 AM. Name: Asha, Phone: 9876543210";

  it("opens each salon's own WhatsApp number, with the summary encoded", () => {
    const numbers = { 'sarjapur-road': '918970007440', 'hsr-layout': '919380812348', brookfield: '918147111344' };
    for (const salon of locations) {
      const href = whatsappLink(summary, salon.whatsappHref);
      expect(href).toBe(`https://wa.me/${numbers[salon.id as keyof typeof numbers]}?text=${encodeURIComponent(summary)}`);
    }
  });

  it("never sends Brookfield's WhatsApp to its landline", () => {
    const brookfield = locations.find((salon) => salon.id === 'brookfield')!;
    expect(brookfield.whatsappHref).toContain('918147111344');
    expect(brookfield.whatsappHref).not.toContain(brookfield.phoneHref.replace(/\D/g, ''));
  });

  it("keeps the salons' email addresses on the server", () => {
    const config = readFileSync('public/api/_booking/config.php', 'utf8');
    for (const [id, email] of [['sarjapur-road', 'xing.sarjapura@gmail.com'], ['hsr-layout', 'hsrxing@gmail.com'], ['brookfield', 'xing.aecs@gmail.com']]) expect(config).toContain(`'${id}' => '${email}'`);
    expect(readFileSync('src/lib/booking.ts', 'utf8')).not.toMatch(/@gmail|recipient/);
  });
});

describe('booking: the menu', () => {
  it('starts with the eight popular services', () => {
    expect(bookingMenu.popular[0].items.map((item) => item.name)).toEqual(['Women’s Haircut', 'Men’s Haircut & Beard', 'Global Hair Colour', 'Keratin', 'Hydra Facial', 'Waxing', 'Mani-Pedi', 'Gel Polish']);
  });

  it('finds a service however it is spelled', () => {
    expect(found('detan')).toEqual(found('de-tan'));
    expect(found('detan')).toContain('de-tan');
    expect(found('hair color')).toEqual(found('hair colour'));
    expect(found('hair color')).toContain('global-hair-color');
    for (const word of ['mani', 'pedi', 'mani pedi']) expect(found(word)).toContain('mani-pedi');
    expect(found('zzz')).toEqual([]);
  });

  it('shows no price on a normal service', () => {
    for (const item of Object.values(bookingMenu).flat().flatMap((group) => group.items)) if (item.kind === 'service') expect(item.name + item.line).not.toMatch(/₹|\bRs\b/);
  });

  it('takes no single service that a combo already includes', () => {
    expect(addToCart(['corporate-combo-women'], 'waxing.full-arms')).toMatchObject({ cart: ['corporate-combo-women'], blockedBy: { id: 'corporate-combo-women' } });
    const swapped = addToCart(['waxing.full-arms', 'gel-polish'], 'corporate-combo-women');
    expect(swapped.cart).toEqual(['gel-polish', 'corporate-combo-women']);
    expect(swapped.removed.map((item) => item.id)).toEqual(['waxing.full-arms']);
    expect(coveredBy('gel-polish', swapped.cart)).toBeUndefined();
  });

  it('includes in each deal only services that exist', () => {
    for (const item of bookingMenu.offers.flatMap((group) => group.items)) for (const id of item.covers ?? []) expect(bookingItem(id), `${item.id} covers ${id}`).toBeDefined();
  });
});

describe('booking: links', () => {
  it('opens every name the site links with as something in the cart', () => {
    for (const name of [...booking.services, '7-Step Hydra Facial', 'Hair Highlights', 'Nanoplastia Treatment', 'Olaplex Bond Repair', 'Full Body Polish', 'Moroccan Hair Spa', 'Office Ready for Men', 'Corporate Combo for Women']) {
      expect(fromLink({ service: name }), name).toMatchObject({ cart: [expect.any(String)], note: '' });
    }
  });

  it('opens every offer as one item, without its service beside it', () => {
    for (const offer of individualOffers) expect(fromLink({ service: 'Hair Spa', offer: offer.title }).cart, offer.title).toEqual([`offer-${offer.id}`]);
  });

  it('keeps anything it does not know as a plain note', () => {
    expect(fromLink({ service: '<b>Mystery</b>', detail: 'Patch test' })).toEqual({ cart: [], note: 'b Mystery /b. Patch test' });
  });
});

describe('booking: your visit', () => {
  const good = { cart: ['waxing'], step: 2 as const, salon: 'hsr-layout', date: '2999-01-01', time: '11 AM', name: 'Asha', phone: '9876543210', note: '' };

  it('reads Indian mobile numbers as people type them', () => {
    for (const phone of ['9876543210', '+91 98765 43210', '098765-43210', '91 9876543210']) expect(normalPhone(phone), phone).toBe('9876543210');
    for (const phone of ['12345', '5876543210', '98765432101', '+1 9876543210', '']) expect(normalPhone(phone), phone).toBe('');
  });

  it('asks for a salon, a day, a time, a name and a number', () => {
    expect(Object.keys(check({ ...good, salon: '', date: '', time: '', name: '', phone: '' }))).toEqual(['salon', 'date', 'time', 'name', 'phone']);
    expect(check({ ...good, date: '2020-01-01' }).date).toBeDefined();
    expect(check({ ...good, date: salonToday() })).not.toHaveProperty('date');
  });

  it('gives the server the same services, salons and times', () => {
    const catalogue = bookingCatalogue();
    for (const item of bookingItems(Object.keys(catalogue.items))) expect(catalogue.items[item.id].name).toBe(item.fullName);
    for (const salon of locations) expect(catalogue.salons[salon.id].slots).toEqual(bookingSlots(salon));
  });
});
