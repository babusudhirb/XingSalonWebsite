import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { contactLabel, getContact } from '../src/data/branches';
import { individualOffers, lowestPrice, offerPhrase, offerPrice } from '../src/data/individualOffers';
import { offerPagePaths } from '../src/data/staticOfferPages';
import { whyXing } from '../src/data/whyXing';
import { fillCampaignPage } from '../src/lib/campaignPage';

const campaignPage = (path: string) => fillCampaignPage(readFileSync(`content/offer-pages${path}.html`, 'utf8'), path, '');

describe('Why Xing', () => {
  it('has the six promises in order', () => {
    expect(whyXing.items.map((item) => item.title)).toEqual([
      'Personal Consultation',
      'International Procedures',
      'Expert-Led Services',
      'Premium Products',
      'Pre & Post Care',
      'Highest Hygiene Standards',
    ]);
  });
});

describe('getContact', () => {
  it.each([
    ['sarjapur-road', '+918970007440', '918970007440'],
    ['Sarjapur Road', '+918970007440', '918970007440'],
    ['hsr-layout', '+919380812348', '919380812348'],
    ['brookfield', '+917996666012', '918147111344'],
    [undefined, '+918970007440', '919380812348'],
  ])('routes %s', (salon, call, whatsapp) => {
    expect(getContact(salon).callHref).toBe(`tel:${call}`);
    expect(getContact(salon).whatsappHref).toBe(`https://wa.me/${whatsapp}`);
  });

  it('names the salon in a link’s label', () => {
    expect(contactLabel('https://wa.me/918147111344?text=Hi', 'WhatsApp')).toBe('WhatsApp, Xing Brookfield');
  });

  it('leaves no salon number typed outside the salon data', () => {
    const files = ['src', 'content', 'public/offer-pages'].flatMap((dir) => readdirSync(dir, { recursive: true, withFileTypes: true }))
      .filter((entry) => entry.isFile() && /\.(tsx?|html|js|md)$/.test(entry.name)).map((entry) => join(entry.parentPath, entry.name));
    const typed = files.filter((file) => /(8970007440|9380812348|7996666012|8147111344)/.test(readFileSync(file, 'utf8')));
    expect(typed.map((file) => file.replace(/\\/g, '/')).sort()).toEqual(['src/data/branches.ts', 'src/data/giftMembership.ts']);
  });
});

describe('offers', () => {
  it('never says "offer" twice', () => {
    for (const offer of individualOffers) for (const text of [offerPhrase(offer.title), ...offer.faqs.map((faq) => faq.q)]) expect(text).not.toMatch(/offer offer/i);
  });

  it('keeps every summary under 30 words, without promises', () => {
    for (const offer of individualOffers) {
      expect(offer.description.split(/\s+/).length, offer.id).toBeLessThan(30);
      expect(offer.description).not.toMatch(/permanent|guarantee|cure|clears? dandruff|repairs/i);
    }
  });

  it('shows the birthday and anniversary condition with the amount', () => {
    for (const id of ['birthday', 'anniversary']) expect(individualOffers.find((offer) => offer.id === id)!.condition).toBe('Monday to Thursday, within seven days of the date');
  });

  it('puts Hair Spa on the hair treatment page and works out "Offers from"', () => {
    expect(campaignPage(offerPagePaths['hair-treatment'])).toContain('id="hair-spa"');
    expect(campaignPage(offerPagePaths['skin-care'])).not.toMatch(/Hair Spa/);
    expect(offerPrice(lowestPrice('Hair Treatments'))).toBe('₹1,999');
    expect(offerPrice(lowestPrice('Skin & Body'))).toBe('₹2,499');
    expect(offerPrice(lowestPrice('Hair Colour'))).toBe('₹399 per streak');
  });
});
