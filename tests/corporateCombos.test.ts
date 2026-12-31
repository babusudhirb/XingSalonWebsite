import { describe, expect, it } from 'vitest';
import { brandStrip } from '../src/data/brands';
import { comboItemName, comboWhatsappText, corporateCombos, officeReady, rupees } from '../src/data/officeReady';
import { officeReadyMeta } from '../src/data/seo';

const [men, women] = corporateCombos;

it('shows no price on the two Office Ready packages', () => {
  expect(officeReady.packages.map((pkg) => pkg.label)).toEqual(['For Men', 'For Women']);
  expect(JSON.stringify(officeReady.packages)).not.toMatch(/₹|From /);
  expect(JSON.stringify(officeReadyMeta.jsonLd)).not.toMatch(/1,?999|3,?499/);
});

describe('corporate combos', () => {
  it('keeps the salon’s exact amounts, and they add up', () => {
    expect(men.items.map((item) => item.price)).toEqual([399, 249, 1099, 599, 599, 799]);
    expect(women.items.map((item) => item.price)).toEqual([1699, 2499, 72, 599, 1199, 699, 999, 299]);
    expect([men.total, men.percent, men.saving, men.price]).toEqual([3744, 20, 749, 2995]);
    expect([women.total, women.percent, women.saving, women.price]).toEqual([8065, 25, 2017, 6048]);
    for (const combo of corporateCombos) {
      expect(combo.items.reduce((sum, item) => sum + item.price, 0)).toBe(combo.total);
      expect(combo.total - combo.saving).toBe(combo.price);
      expect(Math.round((combo.total * combo.percent) / 100) - combo.saving).toBeLessThanOrEqual(1);
    }
  });

  it('shows the same offer in the schema, the FAQs and on WhatsApp', () => {
    const schema = JSON.stringify(officeReadyMeta.jsonLd);
    corporateCombos.forEach((combo, i) => {
      expect(schema).toContain(`"name":"${combo.title}","price":${combo.price},"priceCurrency":"INR"`);
      for (const item of combo.items) expect(officeReady.faqs[i].a).toContain(comboItemName(item));
      expect(officeReady.faqs[i].a).toContain(rupees(combo.price));
    });
    expect(comboWhatsappText(men)).toBe("Hi Xing! I'd like to claim the Corporate Combo for Men – 20% off, ₹2,995. Preferred salon: ");
    expect(comboWhatsappText(women)).toBe("Hi Xing! I'd like to claim the Corporate Combo for Women – 25% off, ₹6,048. Preferred salon: ");
  });
});

it('lists the 11 brands in order', () => {
  expect(brandStrip.brands.map((brand) => brand.name)).toEqual(['Schwarzkopf Professional', 'Olaplex', 'Moroccanoil', 'De Fabulous', 'Copacabana', 'L’Oréal Professionnel', 'Jeannot Ceuticals', 'O3+', 'FYC Professional', 'Rica', 'Xara']);
});
