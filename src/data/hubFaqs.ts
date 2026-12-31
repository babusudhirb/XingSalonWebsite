// Questions for /services and the category pages: the same words on the page and in the schema.
// Only facts already on these pages. Keep this file free of React/asset imports: vite.config.ts reads it.
export const hubFaqs = [
  { q: 'What services does Xing offer in Bangalore?', a: 'Xing offers hair care, skin and body care, nail care and men’s grooming at Sarjapur Road, HSR Layout and Brookfield.' },
  { q: 'Is the consultation at Xing free?', a: 'Yes. Your stylist talks through your hair or skin and what you want, and confirms the price before any service begins.' },
  { q: 'How do I book a service at Xing?', a: 'On WhatsApp, by calling your nearest salon, or through the booking form on this site. Walk-ins are welcome, though booking ahead helps for longer services such as colour or keratin.' },
  { q: 'Is Xing a unisex salon?', a: 'Yes. Xing offers haircuts, colour, treatments and grooming for women and men, as well as kids’ haircuts, at all three Bangalore salons.' },
];

export const categoryFaqs: Record<string, Array<{ q: string; a: string }>> = {
  'hair-care': [
    { q: 'What hair services does Xing offer in Bangalore?', a: 'Haircuts and styling, hair colour, smoothing and straightening, treatments and hair spas. These include global colour, highlights, balayage, keratin, nanoplastia, Olaplex bond repair and scalp-focused spas at Sarjapur Road, HSR Layout and Brookfield.' },
    { q: 'Which hair treatment is right for me?', a: 'It depends on your hair’s condition and the result you want. Smoothing services tackle frizz, while a hair spa suits hair that needs care and softness. Your stylist recommends one at a free consultation.' },
    { q: 'Will my stylist confirm the price first?', a: 'Yes. The price depends on your hair and the service, so your stylist checks your hair and confirms it before we start.' },
    { q: 'Do you offer hair services for men and kids?', a: 'Yes. We offer men’s haircuts, beard grooming and kids’ haircuts alongside women’s hair services at all three Bangalore salons.' },
  ],
  'skin-body': [
    { q: 'What skin and body services does Xing offer?', a: 'Hydra facials, facials and clean-ups, body polish, waxing, threading and de-tan at Sarjapur Road, HSR Layout and Brookfield. Your therapist checks your skin first.' },
    { q: 'Which facial should I choose?', a: 'It depends on your skin and goal. A clean-up is a quicker treatment focused on cleansing, while a facial adds massage and nourishment. Your therapist recommends one before starting.' },
    { q: 'Is the price confirmed before I start?', a: 'Yes. We confirm the price of every skin and body service before we start. Nothing is charged online, and you pay at the salon after your treatment.' },
    { q: 'Can I walk in for waxing or threading?', a: 'Yes, at all three Xing salons in Bangalore. Quick services are usually easy to fit in, but message your salon on WhatsApp first if you want a particular time.' },
  ],
  'nail-care': [
    { q: 'What nail services does Xing offer in Bangalore?', a: 'Manicures, pedicures, nail extensions, nail art, cutting and filing, and nail polish at Sarjapur Road, HSR Layout and Brookfield. HSR Layout has a dedicated Nail Bar and pedicure lounge.' },
    { q: 'Which is the quickest nail service?', a: 'Quick Nail Care: a cut, file and polish for tidy nails before a meeting, dinner or family event. Walk in, or message your salon on WhatsApp first.' },
    { q: 'Do you do nail extensions and nail art?', a: 'Yes. Your nail technician talks through the length, shape and design you want, and confirms the price before starting.' },
    { q: 'How do I book a nail appointment?', a: 'On WhatsApp, by calling your nearest salon, or through the booking form on this site. Walk-ins are welcome, though booking ahead helps you get your preferred time.' },
  ],
};
