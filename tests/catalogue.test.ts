import { readdirSync } from 'node:fs';
import { staticPages } from '../src/data/staticOfferPages';
import { describe, expect, it } from 'vitest';
import { servicePages } from '../src/data/pages';
import { categories, redirects, services, servicesIn } from '../src/data/services';

const PRICE = /₹|\bINR\b|\bRs\.?\s?\d/;

describe('service catalogue', () => {
  it('has the three categories in order, with Hair Care in four groups', () => {
    expect(categories.map((category) => category.title)).toEqual(['Hair Care', 'Skin Care', 'Nail Care']);
    const hair = categories[0];
    expect(hair.groups.map((group) => group.title)).toEqual(['Haircuts & Styling', 'Hair Colour', 'Hair Treatments', 'Hair Spa']);
    expect(hair.groups[0].services.map((service) => service.slug)).toEqual(['womens-haircut-styling', 'blow-drying-styling', 'mens-haircut-beard-grooming', 'kids-haircut']);
    expect(hair.groups[1].services.map((service) => service.slug)).toEqual(['balayage', 'highlights', 'global-hair-color', 'fashion-color']);
    expect(hair.groups[2].services.map((service) => service.slug)).toEqual(['keratin-treatment', 'hair-smoothening', 'nanoplastia', 'olaplex-bond-repair']);
    expect(hair.groups[3].services.map((service) => service.slug)).toEqual(['moroccan-hair-spa', 'tribond-hair-spa', 'anti-dandruff-hair-spa', 'anti-hairfall-hair-spa']);
    const skin = categories[1];
    expect(skin.groups.map((group) => group.title)).toEqual(['Monthly Essentials', 'Facials', 'Body Polish', 'Manicure & Pedicure']);
    expect(skin.groups[0].services.map((service) => service.slug)).toEqual(['de-tan', 'waxing', 'facial-cleanup', 'threading-detan']);
    expect(skin.groups[1].services.map((service) => service.slug)).toEqual(['ultra-premium-facial', 'hydra-facial', 'premium-facial', 'express-facial']);
    expect(skin.groups[2].services.map((service) => service.slug)).toEqual(['body-polish', 'arms-legs-body-polish']);
    expect(skin.groups[3].services.map((service) => service.slug)).toEqual(['pedicure', 'alga-mani-pedi', 'manicure', 'crystal-mani-pedi']);
    const nails = categories[2];
    expect(nails.groups.map((group) => group.title)).toEqual(['File & Polish', 'Extensions', 'Overlays', 'Nail Art']);
    expect(nails.groups[0].services.map((service) => service.slug)).toEqual(['nail-cutting-filing', 'nail-polish', 'gel-polish', 'quick-nail-care']);
    expect(nails.groups[1].services.map((service) => service.slug)).toEqual(['nail-extensions', 'temporary-nail-extensions', 'hard-gel-extensions', 'extension-removal']);
    expect(nails.groups[2].services.map((service) => service.slug)).toEqual(['uv-builder-overlay', 'hard-gel-overlay', 'nail-refilling', 'poly-gel-overlay']);
    expect(nails.groups[3].services.map((service) => service.slug)).toEqual(['nail-art', 'cat-eye-nail-art', 'marble-nail-art', 'french-nail-art']);
  });

  it('lists every service exactly once, each with a published page', () => {
    const listed = categories.flatMap(servicesIn).map((service) => service.slug);
    expect(new Set(listed).size).toBe(listed.length);
    expect([...listed].sort()).toEqual(Object.keys(services).sort());
    for (const slug of listed) expect(servicePages[slug], slug).toBeDefined();
  });

  it('keeps search copy within limits and free of prices', () => {
    for (const service of Object.values(services)) {
      expect(service.blurb.length, service.slug).toBeLessThanOrEqual(70);
      if (service.metaTitle) expect(service.metaTitle.length, service.slug).toBeLessThanOrEqual(60);
      if (service.metaDesc) expect(service.metaDesc.length, service.slug).toBeLessThanOrEqual(155);
      expect(`${service.blurb} ${service.metaTitle ?? ''} ${service.metaDesc ?? ''}`, service.slug).not.toMatch(PRICE);
    }
    for (const category of categories) {
      expect(category.metaDesc.length, category.key).toBeLessThanOrEqual(155);
      expect(category.intro.split(/\s+/).length, category.key).toBeLessThanOrEqual(40);
    }
  });

  it('derives each H1 from the meta title', () => {
    expect(services.balayage.h1).toBe('Balayage Hair Colour in Bangalore');
    expect(services['quick-nail-care'].h1).toBe('Quick Nail Care in Bangalore');
  });

  it('links only to live pages from related services, and redirects only to live addresses', () => {
    for (const page of Object.values(servicePages)) for (const item of page.related.items) expect(servicePages[item.slug], `${page.slug} → ${item.slug}`).toBeDefined();
    // Blog posts are live too: one Markdown file each in content/blog.
    const posts = readdirSync('content/blog').filter((file) => file.endsWith('.md')).map((file) => `/blog/${file.slice(0, -3)}`);
    const blogCategories = ['bangalore-concerns', 'skin-and-beauty', 'salon-guides'].map((slug) => `/blog/category/${slug}`);
    // The salon offer pages (public/) and the home page's offers are live too.
    const live = new Set(['/services/hair-care', '/services/nail-care', '/services/skin-body', ...Object.keys(servicePages).map((slug) => `/services/${slug}`), ...posts, ...staticPages, '/#offers', '/office-ready-packages', '/blog', ...blogCategories]);
    for (const [from, to] of Object.entries(redirects)) {
      if (to.startsWith('http')) continue;
      expect(live.has(to), `${from} → ${to}`).toBe(true);
      expect(live.has(from), `${from} is still live`).toBe(false);
    }
  });

  it('gives each new page 4 concise FAQs (15–50 words) and an intro of 60–110 words', () => {
    const fresh = ['global-hair-color', 'highlights', 'balayage', 'fashion-color', 'keratin-treatment', 'hair-smoothening', 'nanoplastia', 'nail-cutting-filing', 'nail-polish', 'quick-nail-care'];
    const words = (text: string) => text.split(/\s+/).filter(Boolean).length;
    for (const slug of fresh) {
      const page = servicePages[slug];
      expect(page.faqs, slug).toHaveLength(4);
      for (const faq of page.faqs) expect(words(faq.a), `${slug}: ${faq.q}`).toBeGreaterThanOrEqual(15);
      for (const faq of page.faqs) expect(words(faq.a), `${slug}: ${faq.q}`).toBeLessThanOrEqual(50);
      const intro = words(page.intro.paragraphs.join(' '));
      expect(intro, slug).toBeGreaterThanOrEqual(60);
      expect(intro, slug).toBeLessThanOrEqual(110);
      expect(page.audience?.items, slug).toHaveLength(3);
      expect(page.process?.steps.length, slug).toBeGreaterThanOrEqual(3);
      expect(page.process?.steps.length, slug).toBeLessThanOrEqual(4);
      expect(JSON.stringify(page), slug).not.toMatch(PRICE);
    }
  });
});
