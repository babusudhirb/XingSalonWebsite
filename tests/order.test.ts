import { describe, expect, it } from 'vitest';
import { bySalonOrder, locations, SALON_ORDER } from '../src/data/branches';
import { salons, SALON_KEYS } from '../src/data/giftMembership';
import { allFaqs, faqGroups, faqPage } from '../src/data/faqPage';
import { categoryHref, salonsMenu } from '../src/data/navMenus';
import { individualOffers } from '../src/data/individualOffers';
import { otherOffers } from '../src/data/offerCards';
import { categoryFromHash, offerCategories, offerCount } from '../src/data/offerCategories';
import { ALL_BRANCHES } from '../src/data/offers';
import { bookingMenu } from '../src/data/bookingMenu';
import { faqPageMeta } from '../src/data/seo';

const ist = (time: string) => new Date(`${time}:00+05:30`);

describe('salon order', () => {
  it('has one order everywhere', () => {
    expect(locations.map((salon) => salon.id)).toEqual([...SALON_ORDER]);
    expect(ALL_BRANCHES).toEqual([...SALON_ORDER]);
    expect(salons.map((salon) => salon.locationId)).toEqual([...SALON_ORDER]);
    expect(SALON_KEYS).toEqual(salons.map((salon) => salon.key));
    expect(salonsMenu.items.map((item) => item.href.split('/').pop())).toEqual([...SALON_ORDER]);
  });

  it('sorts salons from any other source', () => {
    expect([{ id: 'brookfield' }, { id: 'sarjapur-road' }, { id: 'hsr-layout' }].sort(bySalonOrder).map((salon) => salon.id)).toEqual([...SALON_ORDER]);
  });
});

describe('offer categories', () => {
  const names = ['Hair Colour', 'Hair Treatments', 'Skin & Body', 'Corporate', 'Celebrations', 'Membership & Gifts'];

  it('holds all 19 offers once, in six categories', () => {
    expect(offerCategories.map((category) => category.name)).toEqual(names);
    expect(offerCategories.map((category) => category.offers.length)).toEqual([4, 5, 3, 2, 2, 3]);
    const ids = offerCategories.flatMap((category) => category.offers.map((offer) => offer.id));
    expect(offerCount).toBe(19);
    expect(new Set(ids).size).toBe(19);
    expect([...ids].sort()).toEqual([...individualOffers.map((offer) => offer.id), ...Object.keys(otherOffers)].sort());
  });

  it('links each category to its section, and keeps the old links working', () => {
    expect(offerCategories.map(categoryHref)).toEqual(['hair-colour', 'hair-treatment', 'skin-body', 'corporate', 'celebration', 'membership-gift'].map((id) => `/offers#${id}-offers`));
    expect(['#hair-offers', '#skin-offers', '#special-offers', '#faq', ''].map((hash) => categoryFromHash(hash)?.name)).toEqual(['Hair Colour', 'Skin & Body', 'Celebrations', undefined, undefined]);
  });

  it('gives the booking page the same names and order', () => {
    expect(bookingMenu.offers.map((group) => group.title)).toEqual(names);
  });
});

describe('/faq', () => {
  const items = allFaqs(faqGroups());
  const schema = faqPageMeta.jsonLd.find((node) => (node as { '@type'?: string })['@type'] === 'FAQPage') as { mainEntity: Array<{ name: string }> };

  it('sends one FAQPage holding every question', () => {
    expect(faqPageMeta.jsonLd.filter((node) => (node as { '@type'?: string })['@type'] === 'FAQPage')).toHaveLength(1);
    expect(schema.mainEntity).toHaveLength(items.length);
    expect(items.length).toBeGreaterThan(40);
  });

  it('asks each question once', () => {
    expect(new Set(items.map((item) => item.q)).size).toBe(items.length);
  });

  it('keeps salons in order and drops November questions after the campaign', () => {
    const salonsGroup = faqGroups().find((group) => group.id === 'salons')!;
    expect(salonsGroup.blocks.map((block) => block.title)).toEqual(locations.map((salon) => `Xing ${salon.name}`));
    const offers = (now: Date) => faqGroups(now).find((group) => group.id === 'offers')!.blocks[0].items;
    expect(offers(ist('2026-11-15T10:00')).some((item) => item.a.includes('₹3,999'))).toBe(true);
    expect(offers(ist('2026-12-01T00:00')).some((item) => item.a.includes('₹3,999'))).toBe(false);
  });

  it('keeps its title and description to length', () => {
    expect(faqPage.seo.title.length).toBeLessThanOrEqual(60);
    expect(faqPage.seo.description.length).toBeLessThanOrEqual(155);
  });
});
