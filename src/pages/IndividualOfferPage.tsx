import { Check, Phone } from 'lucide-react';
import type { IndividualOffer } from '../data/individualOffers';
import { individualOfferById, individualOfferPath, OFFER_IMAGE_FRAME, offerHeadline, offerMessage } from '../data/individualOffers';
import { offerBookingHref } from '../data/bookingLinks';
import { offerCategories } from '../data/offerCategories';
import { otherOffers } from '../data/offerCards';
import { OfferValue } from '../components/offers/OfferPageCards';
import { Button } from '../components/ui/Button';
import { Eyebrow, Picture } from '../components/ui/Primitives';
import { serviceHref } from '../lib/route';
import { PICK_CALL, whatsappLink } from '../lib/whatsapp';
import { WhyXing } from '../components/WhyXing';
import { WhatsAppIcon } from '../components/ui/Decor';

export default function IndividualOfferPage({ offer }: { offer: IndividualOffer }) {
  const related = offerCategories
    .find(({ name }) => name === offer.category)!
    .offers.filter(({ id }) => id !== offer.id)
    .slice(0, 3)
    .map(({ id }) => {
      const item = individualOfferById(id);
      return item ? { id, href: individualOfferPath(id), kicker: item.kicker, title: item.title, value: offerHeadline(item) } : { id, kicker: undefined, ...otherOffers[id] };
    });
  const book = offerBookingHref(offer);
  return (
    <>
      <section className="bg-blush pb-10 pt-header-sm lg:pb-section lg:pt-header">
        <div className="container-site grid gap-6 pt-6 lg:gap-8 lg:pt-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7"><Eyebrow>{offer.category} offer</Eyebrow><h1 className="mt-3 max-w-3xl text-balance font-display text-hero font-medium leading-[1.05] text-ink">{offer.title}</h1><OfferValue offer={offer} className="mt-4 text-xl font-medium text-berry" />{offer.condition && <p className="mt-1 text-base font-medium text-ink">{offer.condition}</p>}<p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">{offer.description}</p><div className="mt-7 grid grid-cols-2 gap-3 sm:max-w-md"><Button href={PICK_CALL} arrow={false} className="w-full"><Phone aria-hidden className="size-5" />Call now</Button><Button variant="outline" href={whatsappLink(offerMessage(offer))} external arrow={false} className="w-full"><WhatsAppIcon className="size-5 text-whatsapp" />WhatsApp</Button></div><a href={book} className="mt-3 inline-flex min-h-11 items-center text-sm font-medium text-berry underline underline-offset-4">Book online</a></div>
          <div className="lg:col-span-5"><Picture image={offer.image} eager priority sizes="(min-width:1024px) 30rem, 90vw" className={`${OFFER_IMAGE_FRAME} rounded-card shadow-soft`} /></div>
        </div>
      </section>
      <section className="bg-cream py-section"><div className="container-site grid gap-8 lg:grid-cols-2 lg:gap-10"><div><Eyebrow>Your visit</Eyebrow><h2 className="heading mt-3">What Is Included</h2><ul className="mt-7 space-y-3">{offer.includes.map((item) => <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink"><Check className="mt-0.5 size-4 shrink-0 text-berry" />{item}</li>)}</ul></div><div className="rounded-card border border-ink/10 bg-white p-6 shadow-soft"><p className="text-sm font-semibold text-berry">Good to know</p><dl className="mt-5 divide-y divide-ink/10"><div className="py-3"><dt className="text-xs font-semibold uppercase tracking-wide text-muted">Estimated time</dt><dd className="mt-1 font-display text-2xl text-ink">{offer.duration}</dd></div><div className="py-3"><dt className="text-xs font-semibold uppercase tracking-wide text-muted">Ideal for</dt><dd className="mt-2 flex flex-wrap gap-2">{offer.bestFor.map((item) => <span key={item} className="rounded-full bg-blush px-3 py-1 text-xs text-berrydark">{item}</span>)}</dd></div></dl></div></div></section>
      <section className="bg-blush py-10 lg:py-14"><div className="container-site"><div className="rounded-card border border-berry/15 bg-white p-6 sm:p-8"><h2 className="font-display text-3xl text-ink">Offer Terms</h2><ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">{offer.terms.map((term) => <li key={term}>• {term}</li>)}</ul></div></div></section>
      <WhyXing tone="cream" />
      <section className="bg-cream py-section"><div className="container-site grid gap-10 lg:grid-cols-[1.2fr_.8fr]"><div><Eyebrow>Quick answers</Eyebrow><h2 className="heading mt-3">Before you book</h2><div className="mt-7 divide-y divide-ink/10 border-y border-ink/10">{offer.faqs.map((faq) => <div key={faq.q} className="py-5"><h3 className="font-semibold text-ink">{faq.q}</h3><p className="mt-2 text-sm leading-relaxed text-muted">{faq.a}</p></div>)}</div></div><aside className="rounded-card bg-berry p-7 text-cream"><h2 className="font-display text-3xl leading-tight">Choose your salon and request this offer.</h2><Button href={book} variant="light" className="mt-6">Book this offer</Button>{offer.service && <a href={serviceHref(offer.service)} className="mt-5 block text-sm font-medium underline underline-offset-4">Explore the service</a>}</aside></div></section>
      {related.length > 0 && <section className="bg-blush py-section"><div className="container-site"><Eyebrow>More to explore</Eyebrow><h2 className="heading mt-3">Other {offer.category} offers</h2><div className="mt-8 grid gap-5 md:grid-cols-3">{related.map((item) => <a key={item.id} href={item.href} className="rounded-card border border-ink/10 bg-white p-6 shadow-soft transition-transform hover:-translate-y-1">{item.kicker && <p className="mb-2 text-sm font-semibold text-berry">{item.kicker}</p>}<h3 className="font-display text-2xl text-ink">{item.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted">{item.value}</p><span className="mt-5 inline-block text-sm font-semibold text-berry">View offer →</span></a>)}</div></div></section>}
    </>
  );
}
