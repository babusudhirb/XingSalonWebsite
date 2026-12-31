// Single source of truth for the service catalogue: every service page, the Services menu, /services, the
// category pages and the Service schema render from this file. Prices are intentionally not shown on the site.
// Keep it free of React/asset imports: vite.config.ts also reads it to build SEO tags.
import type { OfferId } from './offers';
import type { IconKey } from './pages/types';

export interface ServiceItem {
  name: string;
  /** One-line description shown under the name. */
  text?: string;
  /** Line icon for the card's visual panel. */
  icon?: IconKey;
  /** Two or three short tags shown as chips. */
  tags?: string[];
  /** Slug of this item's own service page: the card links there instead of booking, and the item is left out of this page's schema. */
  page?: string;
  /** Link text for a card with `page`, e.g. "Explore Hydra Facial". */
  cta?: string;
  /** Small pill on this card only. */
  badge?: string;
}

export interface ServiceList {
  title: string;
  items: ServiceItem[];
  /** Offered for every hair length: the page lists the lengths as plain information. */
  allLengths?: boolean;
  note?: string;
  /** Small pill on every card in the list, e.g. "Up to 10 years". */
  badge?: string;
  /** Link under the cards to a fuller service page; hidden until that page exists. */
  link?: { slug: string; label: string };
  /**
   * Each card offers these versions as a segmented control (e.g. Manicure | Pedicure | Both); the chosen
   * `name` is added after the card's name in the WhatsApp message, and the last one is used in the schema.
   */
  variants?: Array<{ label: string; name: string }>;
  /** Smaller cards, two per row from 390px wide. */
  compact?: boolean;
}

export type GroupId = 'hair' | 'skin-body' | 'nails';

/** How a service appears in menus, listings and search results. Filled in from `catalogue` below. */
interface ServiceCatalogue {
  /** Short name in the Services menu and on listing cards, e.g. "Men's Haircut & Beard". */
  menuLabel: string;
  /** One line under the name in menus and on listing cards; 70 characters or fewer. */
  blurb: string;
  /** Up to 60 characters; the page's own `seo.title` is used without it. */
  metaTitle?: string;
  /** Up to 155 characters; the page's own `seo.description` is used without it. */
  metaDesc?: string;
  /** The page's H1; the page's own `hero.h1` is used without it. */
  h1?: string;
  keywords?: string[];
  isNew?: boolean;
}

export interface Service extends ServiceCatalogue {
  slug: string;
  /** Full name, used in breadcrumbs, related links and booking messages. */
  label: string;
  group: GroupId;
  /** Small pill beside the name in the Services dropdown, e.g. "Bestseller". */
  badge?: string;
  /** Quiet note beside the name in the Services dropdown, e.g. "Women only". */
  tag?: string;
  /** Must match an entry in `booking.services` in content.ts. */
  bookAs: string;
  lists: ServiceList[];
  notes: string[];
  offers: OfferId[];
}

type ServiceEntry = Omit<Service, keyof ServiceCatalogue>;

const list: ServiceEntry[] = [
  {
    slug: 'mens-haircut-beard-grooming',
    label: 'Men’s Haircut & Beard Grooming',
    group: 'hair',
    bookAs: 'Men Grooming',
    lists: [
      {
        title: 'Haircuts',
        items: [
          {
            name: 'Haircut (without wash)', icon: 'scissors', tags: ['Fades', 'Crops', 'Classic'],
            text: 'A precise cut to your preferred length and style — fades, crops, side parts and classic cuts.',
          },
          {
            name: 'Haircut (with wash & styling)', icon: 'droplets', tags: ['Wash', 'Cut', 'Finish'],
            text: 'The same precise cut, with a wash and finish styling so you walk out ready.',
          },
          {
            name: 'Creative Haircut', icon: 'sparkles', tags: ['Textured', 'Trend-led', 'Reference look'],
            text: 'For textured, trend-led or detailed styles that need extra time and technique. Bring a reference photo and we’ll adapt it to your hair.',
          },
        ],
      },
      {
        title: 'Beard',
        items: [
          {
            name: 'Beard Trim', icon: 'scissors', tags: ['Clean lines', 'Even length'],
            text: 'Clean lines on the cheeks and neck, even length and a shape that balances your face.',
          },
          { name: 'Beard Shave', icon: 'zap', tags: ['Close', 'Clean-shaven'], text: 'A smooth, close shave for a fresh, clean-shaven look.' },
          {
            name: 'Beard Styling', icon: 'brush', tags: ['Sculpted', 'Defined shape'],
            text: 'Defined sculpting for a specific beard style — from a short boxed beard to a fuller shape.',
          },
        ],
      },
      {
        title: 'Colour',
        link: { slug: 'global-hair-color', label: 'See all hair colour services' },
        items: [
          { name: 'Global Colour', icon: 'palette', tags: ['Grey coverage', 'Refresh'], text: 'All-over colour to cover greys or refresh your shade.' },
          { name: 'Global Colour (Ammonia-Free)', icon: 'shield', tags: ['Gentler formula'], text: 'The same all-over colour, in an ammonia-free option.' },
          { name: 'Crazy Fashion Colour', icon: 'flame', tags: ['Bold', 'Statement'], text: 'A bolder shade for when you want something different.' },
          { name: 'Highlights', icon: 'sun', tags: ['Dimension', 'Texture'], text: 'Lighter strands that add contrast and dimension.' },
        ],
      },
      {
        title: 'Add-ons',
        items: [
          { name: 'Head Massage', icon: 'smile', tags: ['Relax', 'Unwind'], text: 'A relaxing scalp massage to unwind after a long week.' },
          { name: 'Beard Colour', icon: 'brush', tags: ['Even tone', 'Fuller look'], text: 'Even out greys or patchy tones for a fuller-looking beard.' },
        ],
      },
    ],
    notes: [],
    offers: ['tuesday', 'birthday', 'membership', 'kidsFree'],
  },
  {
    slug: 'womens-haircut-styling',
    label: 'Women’s Haircut & Styling',
    group: 'hair',
    bookAs: 'Haircut & Styling',
    lists: [
      {
        title: 'Haircuts',
        items: [
          {
            name: 'Basic Haircut', icon: 'scissors', tags: ['Trim', 'Shape refresh'],
            text: 'A clean, precise cut to refresh your shape or maintain your length. Finished with a wash or styling.',
          },
          {
            name: 'Get Styled Package', icon: 'crown', tags: ['Wash', 'Cut', 'Condition', 'Style'],
            text: 'Our complete salon experience: wash, haircut, conditioning and professional styling in one appointment.',
          },
          {
            name: 'Advanced Haircut', icon: 'sparkles', tags: ['Layers', 'Bobs', 'Bangs'],
            text: 'Layers, face-framing, bobs, lobs, bangs and statement transformations. Bring a reference photo and your stylist will adapt it to your hair type and face shape.',
          },
        ],
      },
      {
        title: 'Styling',
        allLengths: true,
        items: [
          {
            name: 'Wash & Blast Dry', icon: 'wind', tags: ['Natural', 'Quick'],
            text: 'A quick wash and rough dry for clean, fresh hair with natural movement.',
          },
          {
            name: 'Wash & Blow Dry', icon: 'sun', tags: ['Smooth', 'Volume'],
            text: 'A smooth, bouncy, round-brush blow dry with salon volume that lasts.',
          },
          {
            name: 'Moroccan/Defabulous Blow Dry', icon: 'droplets', tags: ['Shine', 'Frizz control'],
            text: 'A nourishing blow dry that adds shine and softness while taming frizz.',
          },
          { name: 'Ironing', icon: 'zap', tags: ['Sleek', 'Straight'], text: 'Sleek, straight, glossy hair for work, events or everyday polish.' },
          {
            name: 'Tongs (Curls & Waves)', icon: 'waves', tags: ['Waves', 'Curls'],
            text: 'Soft waves or defined curls for weddings, receptions, parties and photoshoots.',
          },
        ],
      },
    ],
    notes: [],
    offers: ['tuesday', 'birthday', 'membership', 'kidsFree'],
  },
  {
    slug: 'kids-haircut',
    label: 'Kids Haircut',
    group: 'hair',
    bookAs: 'Haircut & Styling',
    lists: [
      {
        title: 'Kids Haircut',
        badge: 'Up to 10 years',
        items: [
          {
            name: 'Boys Haircut',
            icon: 'smile',
            tags: ['School-ready', 'Crops', 'Gentle fades'],
            text: 'A neat, comfortable cut for school and play, from classic crops to gentle fades.',
          },
          {
            name: 'Girls Haircut',
            icon: 'star',
            tags: ['Trims', 'Bobs', 'Fringes'],
            text: 'Trims, bobs and fringes that look lovely and are easy to manage every day.',
          },
        ],
      },
    ],
    notes: [],
    offers: ['kidsFree'],
  },
  {
    slug: 'blow-drying-styling', label: 'Blow Drying & Styling', group: 'hair', bookAs: 'Haircut & Styling',
    lists: [{
      title: 'Blow Drying & Styling', allLengths: true,
      items: [
        { name: 'Wash & Blast Dry', icon: 'wind', tags: ['Natural', 'Quick'], text: 'A fresh wash and quick dry with natural movement.' },
        { name: 'Wash & Blow Dry', icon: 'sun', tags: ['Smooth', 'Volume'], text: 'A smooth, bouncy round-brush finish with salon volume.' },
        { name: 'Moroccan / Defabulous Blow Dry', icon: 'droplets', tags: ['Shine', 'Frizz control'], text: 'A nourishing blow dry for soft, glossy, more manageable hair.' },
        { name: 'Ironing, Curls & Waves', icon: 'waves', tags: ['Sleek', 'Event-ready'], text: 'Sleek straightening, soft waves or defined curls for any occasion.' },
      ],
    }],
    notes: [], offers: ['tuesday', 'birthday', 'membership'],
  },
  {
    slug: 'olaplex-bond-repair', label: 'Olaplex Bond Repair', group: 'hair', bookAs: 'Hair Treatment',
    lists: [{ title: 'Olaplex Bond Repair', allLengths: true, items: [{ name: 'Olaplex Bond Repair Treatment', icon: 'layers', tags: ['Colour-treated', 'Heat damage'], text: 'Bond-building care for hair stressed by colouring, bleaching or heat styling.' }] }],
    notes: [], offers: ['tuesday', 'birthday', 'membership'],
  },
  {
    slug: 'anti-dandruff-hair-spa', label: 'Anti-Dandruff Hair Spa', group: 'hair', bookAs: 'Hair Spa',
    lists: [{ title: 'Anti-Dandruff Hair Spa', allLengths: true, items: [{ name: 'Anti-Dandruff Hair Spa', icon: 'wind', tags: ['Flaky scalp', 'Fresh feel'], text: 'A clarifying scalp-focused spa for flakes, itchiness and a refreshed scalp feel.' }] }],
    notes: [], offers: ['spa3plus1', 'tuesday', 'birthday'],
  },
  {
    slug: 'anti-hairfall-hair-spa', label: 'Anti-Hairfall Hair Spa', group: 'hair', bookAs: 'Hair Spa',
    lists: [{ title: 'Anti-Hairfall Hair Spa', allLengths: true, items: [{ name: 'Anti-Hairfall Hair Spa', icon: 'heart', tags: ['Root care', 'Breakage'], text: 'A nourishing scalp spa for hair that feels weak or is prone to breakage.' }] }],
    notes: [], offers: ['spa3plus1', 'tuesday', 'birthday'],
  },
  {
    slug: 'moroccan-hair-spa', label: 'Moroccan Hair Spa', group: 'hair', bookAs: 'Hair Spa',
    lists: [{ title: 'Moroccan Hair Spa', allLengths: true, items: [{ name: 'Moroccan Hair Spa', icon: 'sparkles', tags: ['Frizz control', 'Glossy finish'], text: 'An indulgent spa to soften dry lengths, tame frizz and add silky shine.' }] }],
    notes: [], offers: ['spa3plus1', 'tuesday', 'birthday'],
  },
  {
    slug: 'tribond-hair-spa', label: 'Tribond Hair Spa', group: 'hair', bookAs: 'Hair Spa',
    lists: [{ title: 'Tribond Hair Spa', allLengths: true, items: [{ name: 'Tribond Hair Spa', icon: 'shield', tags: ['Strength', 'Weak hair'], text: 'A strengthening spa for weak, brittle or over-styled hair that needs extra care.' }] }],
    notes: [], offers: ['spa3plus1', 'tuesday', 'birthday'],
  },
  // ---------- Hair colour: one page per technique (these were one "Hair Colour, Highlights & Balayage" page).
  {
    slug: 'global-hair-color',
    label: 'Global Hair Colour',
    group: 'hair',
    bookAs: 'Global Hair Colour',
    lists: [
      {
        title: 'All-Over Colour',
        items: [
          {
            name: 'Global Hair Colour',
            icon: 'palette',
            tags: ['Full coverage', 'Rich tone', 'Grey coverage'],
            text: 'One even shade from roots to ends. Perfect for covering greys, refreshing faded colour or going a new shade.',
          },
          {
            name: 'Ammonia-Free Global Colour',
            icon: 'shield',
            tags: ['Gentler formula', 'Even tone'],
            text: 'Full, even colour with an ammonia-free formula, a popular choice if you prefer a gentler option.',
          },
        ],
      },
    ],
    notes: [],
    offers: ['colourOffer', 'tuesday', 'birthday', 'membership'],
  },
  {
    slug: 'highlights',
    label: 'Hair Highlights',
    group: 'hair',
    bookAs: 'Hair Colour',
    lists: [
      {
        title: 'Highlights',
        items: [
          {
            name: 'Full Highlights',
            icon: 'sparkles',
            tags: ['Dimension', 'Brightness', 'Texture'],
            text: 'Lighter strands woven through your hair for brightness, dimension and movement.',
          },
          {
            name: 'Highlights (Per Foil)',
            icon: 'star',
            tags: ['Face-framing', 'Subtle', 'Custom'],
            text: 'A few targeted highlights, such as face-framing pieces or subtle pops of colour, exactly where you want them.',
          },
        ],
      },
    ],
    notes: [],
    offers: ['colourOffer', 'tuesday', 'birthday', 'membership'],
  },
  {
    slug: 'balayage',
    label: 'Balayage',
    group: 'hair',
    bookAs: 'Balayage',
    lists: [
      {
        title: 'Balayage',
        items: [
          {
            name: 'Balayage',
            icon: 'sun',
            tags: ['Soft', 'Sun-kissed', 'Low-maintenance'],
            text: 'Hand-painted colour that blends naturally from root to tip for a soft, lived-in look that grows out beautifully. Designed for you after consultation.',
          },
        ],
      },
    ],
    notes: [],
    offers: ['colourOffer', 'tuesday', 'birthday', 'membership'],
  },
  {
    slug: 'fashion-color',
    label: 'Crazy Fashion Colour',
    group: 'hair',
    bookAs: 'Crazy Fashion Colour',
    lists: [
      {
        title: 'Crazy Fashion Colour',
        items: [
          {
            name: 'Crazy Fashion Colour (Per Foil)',
            icon: 'flame',
            tags: ['Bold', 'Pastel', 'Vivid'],
            text: 'Statement streaks in shades like blue, pink, purple, red or pastels, from a peek-a-boo strand to a bold look.',
          },
        ],
      },
    ],
    notes: [],
    offers: ['colourOffer', 'tuesday', 'birthday', 'membership'],
  },
  // ---------- Smoothing & straightening: one combined service page.
  {
    slug: 'keratin-treatment',
    label: 'Keratin Treatment',
    group: 'hair',
    bookAs: 'Keratin Treatment',
    lists: [
      {
        title: 'Keratin',
        items: [
          {
            name: 'Keratin Treatment',
            icon: 'sparkles',
            tags: ['Frizz control', 'Natural volume', 'Shine'],
            text: 'Smooths frizz and adds glossy shine while keeping your hair’s natural body and movement. Ideal if you want manageable hair without a flat, poker-straight look.',
          },
        ],
      },
    ],
    notes: [],
    offers: ['keratinFlat', 'acaiOil', 'tuesday', 'birthday', 'membership'],
  },
  {
    slug: 'hair-smoothening',
    label: 'Hair Straightening & Smoothening',
    group: 'hair',
    bookAs: 'Hair Treatment',
    lists: [
      {
        title: 'Straightening & Smoothening',
        items: [
          {
            name: 'Hair Straightening & Smoothening',
            icon: 'waves',
            tags: ['Soft straight', 'Frizz-free', 'Easy styling'],
            text: 'Choose a soft, natural smoothening finish or a sleeker straightening result after a consultation tailored to your texture and hair history.',
          },
        ],
      },
    ],
    notes: [],
    offers: ['acaiOil', 'tuesday', 'birthday', 'membership'],
  },
  // ---------- Hair treatments.
  {
    slug: 'nanoplastia',
    label: 'Nanoplastia Treatment',
    group: 'hair',
    bookAs: 'Hair Treatment',
    lists: [
      {
        title: 'Nanoplastia',
        items: [
          {
            name: 'Nanoplastia',
            icon: 'waves',
            tags: ['Smooth', 'Straighter', 'Silky'],
            text: 'An advanced smoothing and straightening treatment for frizzy, wavy or curly hair. Gives a silky, straighter, natural-looking finish that’s easy to style.',
          },
        ],
      },
    ],
    notes: [],
    offers: ['acaiOil', 'tuesday', 'birthday', 'membership'],
  },
  {
    slug: 'hydra-facial',
    label: '7-Step Hydra Facial',
    badge: 'Bestseller',
    group: 'skin-body',
    bookAs: 'Skin & Facial',
    lists: [
      {
        title: 'Signature Facial',
        badge: 'Bestseller',
        items: [
          {
            name: '7-Step Hydra Facial', icon: 'droplets', tags: ['Deep cleanse', 'Hydration', 'Instant glow'],
            text: 'Seven steps of deep cleansing, gentle exfoliation and hydration in one sitting.',
          },
        ],
      },
    ],
    notes: ['Best results: a minimum of 3 sessions, every 3–4 weeks.'],
    offers: ['hydraFlat', 'hydra3plus1', 'tuesday', 'birthday', 'membership'],
  },
  {
    slug: 'facial-cleanup',
    label: 'Clean-up',
    group: 'skin-body',
    bookAs: 'Skin & Facial',
    // OWNER: confirm with the owner what each tier includes; the descriptions present them as increasing levels of care.
    lists: [
      {
        title: 'Clean-ups',
        items: [
          {
            name: 'Masque Clean-up',
            icon: 'droplets',
            tags: ['Quick refresh', 'Cleanse', 'Mask'],
            text: 'A quick cleanse-and-mask clean-up that removes grime and leaves your skin fresh and clear. Ideal between facials.',
          },
          {
            name: 'Premium Clean-up',
            icon: 'layers',
            tags: ['Deeper cleanse', 'Fresh skin'],
            text: 'A more thorough clean-up for congested or tired-looking skin, leaving it cleaner, smoother and refreshed.',
          },
        ],
      },
      {
        title: 'Facials',
        items: [
          {
            name: 'Anti-Aging Facial',
            icon: 'clock',
            tags: ['Fast glow', 'Busy days'],
            text: 'A time-saving facial that cleanses, nourishes and brightens. Perfect when you want a glow without a long session.',
          },
          {
            name: 'Skin Brightening / Vit E Facial',
            icon: 'heart',
            tags: ['Nourish', 'Relax', 'Radiance'],
            text: 'A complete facial with deeper nourishment and a relaxing massage for soft, radiant-looking skin.',
          },
          {
            name: 'Ultra Facial',
            icon: 'crown',
            tags: ['Most indulgent', 'Intensive care'],
            text: 'Our most indulgent classic facial for intensive pampering and a visibly refreshed, glowing complexion.',
          },
          {
            name: '7-Step Hydra Facial',
            icon: 'sparkles',
            tags: ['Bestseller', 'Deep hydration'],
            text: 'Seven steps of deep cleansing, gentle exfoliation and hydration in one sitting.',
            page: 'hydra-facial',
            cta: 'Explore Hydra Facial',
            badge: 'Bestseller',
          },
        ],
      },
    ],
    notes: [],
    offers: ['hydra3plus1', 'tuesday', 'birthday', 'membership'],
  },
  {
    slug: 'body-polish',
    label: 'Full Body Polish',
    group: 'skin-body',
    tag: 'Women only',
    bookAs: 'Body Polish',
    lists: [
      {
        title: 'Body Polish',
        items: [
          {
            name: 'Full Body Polish', icon: 'crown', tags: ['Head-to-toe', 'Shower included', 'Free head massage'],
            text: 'The complete body polish experience for soft, glowing skin all over.',
          },
          {
            name: 'Full Arms', icon: 'sparkles', tags: ['Smooth', 'Even-looking'],
            text: 'Polish from shoulders to fingertips for smooth, soft arms. Perfect for sleeveless outfits.',
          },
          {
            name: 'Underarms', icon: 'droplets', tags: ['Smooth', 'Refreshed'],
            text: 'Gentle exfoliation and polish for smoother-feeling, refreshed underarms.',
          },
          {
            name: 'Back', icon: 'layers', tags: ['Hard-to-reach', 'Glow'],
            text: 'Care for the area you can’t reach yourself, ideal before backless outfits and events.',
          },
          { name: 'Half Legs', icon: 'heart', tags: ['Smooth', 'Soft'], text: 'Polish for the lower legs for soft, smooth skin.' },
          {
            name: 'Full Legs', icon: 'star', tags: ['Head-turning', 'Glow'],
            text: 'Full-length leg polish for smooth, glowing legs, ready for dresses and holidays.',
          },
        ],
      },
    ],
    notes: ['Body polish is available for female clients only.'],
    offers: ['polishMassage', 'tuesday', 'birthday', 'membership'],
  },
  {
    slug: 'waxing',
    label: 'Waxing',
    group: 'skin-body',
    bookAs: 'Waxing',
    lists: [
      {
        title: 'Arms & Legs',
        note: 'Flavored or roll-on cartridge wax.',
        items: [
          { name: 'Full Arms', icon: 'sparkles', tags: ['Shoulder to fingertips'], text: 'Smooth arms, perfect for sleeveless outfits.' },
          { name: 'Half Legs', icon: 'heart', tags: ['Knee down'], text: 'Quick, smooth lower legs for everyday confidence.' },
          { name: 'Full Legs', icon: 'star', tags: ['Thigh to toe'], text: 'Complete leg waxing for dresses, shorts and holidays.' },
        ],
      },
      {
        title: 'Body',
        items: [
          {
            name: 'Underarms', icon: 'droplets', tags: ['Flavored or stripless'],
            text: 'Clean, smooth underarms. Choose stripless for a gentler option.',
          },
          { name: 'Front / Back', icon: 'layers', tags: ['Chest', 'Back'], text: 'Smooth skin on the front or back for a clean, confident look.' },
          { name: 'Stomach', icon: 'smile', tags: ['Smooth midriff'], text: 'Waxing for a smooth stomach, ideal with crop tops and sarees.' },
          {
            name: 'Full Body', icon: 'crown', tags: ['Head-to-toe smooth'],
            text: 'Complete body waxing in one session, choice of flavored or cartridge wax.',
          },
        ],
      },
      {
        title: 'Face',
        items: [
          {
            name: 'Upper Lip / Lower Lip / Chin / Forehead', icon: 'brush', tags: ['Stripless', 'Quick'],
            text: 'Quick, gentle stripless waxing for precise facial areas.',
          },
          { name: 'Side Locks', icon: 'scissors', tags: ['Stripless', 'Clean edges'], text: 'Neat, defined side locks.' },
          {
            name: 'Full Face', icon: 'sun', tags: ['Stripless', 'Smooth finish'],
            text: 'Smooth, hair-free skin across the whole face. Great before makeup or a facial.',
          },
        ],
      },
      {
        title: 'Bikini',
        items: [
          {
            name: 'Bikini Wax', icon: 'shield', tags: ['Stripless', 'Delicate area'],
            text: 'Gentle stripless waxing for the bikini line, done with care and privacy.',
          },
        ],
      },
    ],
    notes: [],
    offers: ['waxingCombo', 'tuesday', 'birthday', 'membership'],
  },
  {
    slug: 'threading-detan',
    label: 'Threading',
    group: 'skin-body',
    bookAs: 'Threading & De-tan',
    lists: [
      {
        title: 'Threading',
        items: [
          {
            name: 'Eyebrow Threading', icon: 'brush', tags: ['Shape', 'Define', 'Clean lines'],
            text: 'Precise brow shaping that suits your face, from natural and soft to sharp and defined.',
          },
          { name: 'Forehead', icon: 'sun', tags: ['Smooth', 'Clean'], text: 'Removes fine hair for a smooth forehead and a clean hairline.' },
          {
            name: 'Upper Lip / Lower Lip / Chin', icon: 'smile', tags: ['Quick', 'Precise'],
            text: 'Fast, precise threading for small facial areas.',
          },
          { name: 'Side Locks', icon: 'scissors', tags: ['Neat edges'], text: 'Tidy, defined side locks for a cleaner face frame.' },
          {
            name: 'Full Face', icon: 'sparkles', tags: ['Smooth all over', 'Makeup-ready'],
            text: 'Complete facial threading for smooth skin that’s ready for makeup or a facial.',
          },
        ],
      },
      {
        title: 'De-tan',
        items: [
          {
            name: 'Face & Neck De-tan', icon: 'sparkles', tags: ['Brighter-looking', 'Even tone'],
            text: 'Helps reduce the look of tan on your face and neck for a fresher, more even-looking complexion.',
          },
          { name: 'Underarm De-tan', icon: 'droplets', tags: ['Even-looking', 'Fresh'], text: 'Helps underarms look brighter and more even.' },
          {
            name: 'Arms De-tan (Half / Full)', icon: 'sun', tags: ['Sleeveless-ready'],
            text: 'Helps reduce the look of tan on your arms from daily sun exposure.',
          },
          {
            name: 'Legs De-tan (Half / Full)', icon: 'star', tags: ['Even-looking legs'],
            text: 'Helps reduce the look of tan on your legs, perfect after holidays.',
          },
          {
            name: 'Foot De-tan', icon: 'heart', tags: ['Sandal-ready', 'Fresh'],
            text: 'Helps reduce the look of tan lines on your feet from sandals and sun.',
          },
        ],
      },
    ],
    notes: [],
    offers: ['threadingCombos', 'tuesday', 'birthday', 'membership'],
  },
  {
    slug: 'de-tan', label: 'De-tan', group: 'skin-body', bookAs: 'Threading & De-tan',
    lists: [{ title: 'De-tan', items: [{ name: 'Face & Neck De-tan', icon: 'sparkles', tags: ['Even tone', 'Fresh look'], text: 'A targeted refresh for the appearance of tan on the face and neck.' }, { name: 'Arms & Legs De-tan', icon: 'sun', tags: ['Sun-exposed skin'], text: 'Care for the look of tan on arms and legs after regular sun exposure.' }] }],
    notes: [], offers: ['threadingCombos', 'tuesday', 'birthday', 'membership'],
  },
  {
    slug: 'ultra-premium-facial', label: 'Ultra Premium Facial', group: 'skin-body', bookAs: 'Skin & Facial',
    lists: [{ title: 'Ultra Premium Facial', items: [{ name: 'Ultra Premium Facial', icon: 'crown', tags: ['Intensive care', 'Radiance'], text: 'An indulgent facial ritual for deep care, relaxation and a refreshed-looking complexion.' }] }],
    notes: [], offers: ['tuesday', 'birthday', 'membership'],
  },
  {
    slug: 'premium-facial', label: 'Skin Brightening / Vit E Facial', group: 'skin-body', bookAs: 'Skin & Facial',
    lists: [{ title: 'Skin Brightening / Vit E Facial', items: [{ name: 'Skin Brightening / Vit E Facial', icon: 'heart', tags: ['Nourish', 'Radiance'], text: 'A complete facial with deeper nourishment and a relaxing massage.' }] }],
    notes: [], offers: ['tuesday', 'birthday', 'membership'],
  },
  {
    slug: 'express-facial', label: 'Anti-Aging Facial', group: 'skin-body', bookAs: 'Skin & Facial',
    lists: [{ title: 'Anti-Aging Facial', items: [{ name: 'Anti-Aging Facial', icon: 'clock', tags: ['Targeted care', 'Radiance'], text: 'A targeted facial to nourish, smooth and refresh mature-looking skin.' }] }],
    notes: [], offers: ['tuesday', 'birthday', 'membership'],
  },
  {
    slug: 'arms-legs-body-polish', label: 'Arms & Legs Body Polish', group: 'skin-body', bookAs: 'Body Polish',
    lists: [{ title: 'Arms & Legs Body Polish', items: [{ name: 'Arms & Legs Body Polish', icon: 'sparkles', tags: ['Smooth skin', 'Even glow'], text: 'Focused exfoliation and polish for soft, smooth arms and legs.' }] }],
    notes: ['Body polish is available for female clients only.'], offers: ['polishMassage', 'tuesday', 'birthday', 'membership'],
  },
  {
    slug: 'alga-mani-pedi', label: 'Alga Mani & Pedi', group: 'skin-body', bookAs: 'Manicure & Pedicure',
    lists: [{ title: 'Alga Mani & Pedi', items: [{ name: 'Alga Manicure & Pedicure', icon: 'waves', tags: ['Deep nourishment', 'Hands & feet'], text: 'A rejuvenating hand-and-foot ritual with deeper nourishment and a longer massage.' }] }],
    notes: [], offers: ['manipediCombos', 'tuesday', 'birthday', 'membership'],
  },
  {
    slug: 'crystal-mani-pedi', label: 'Crystal Mani & Pedi', group: 'skin-body', bookAs: 'Manicure & Pedicure',
    lists: [{ title: 'Crystal Mani & Pedi', items: [{ name: 'Crystal Manicure & Pedicure', icon: 'droplets', tags: ['Extra softness', 'Hands & feet'], text: 'An elevated manicure and pedicure with extra exfoliation and nourishment.' }] }],
    notes: [], offers: ['manipediCombos', 'tuesday', 'birthday', 'membership'],
  },
  // ---------- Nail care (manicure, pedicure and the quick services were one "Manicure & Pedicure" page).
  // OWNER: confirm with the owner what each ritual includes; the descriptions present them as increasing levels of care.
  {
    slug: 'manicure',
    label: 'Deluxe Mani & Pedi',
    group: 'skin-body',
    bookAs: 'Manicure & Pedicure',
    lists: [{ title: 'Deluxe Mani & Pedi', items: [{ name: 'Deluxe Manicure & Pedicure', icon: 'sparkles', tags: ['Classic care', 'Hands & feet'], text: 'A complete manicure and pedicure ritual with shaping, cuticle care, exfoliation, massage and polish.' }] }],
    notes: [],
    offers: ['manipediCombos', 'tuesday', 'birthday', 'membership'],
  },
  {
    slug: 'pedicure',
    label: 'Heel Peel Treatment',
    group: 'skin-body',
    bookAs: 'Manicure & Pedicure',
    lists: [
      { title: 'Heel Peel Treatment', items: [{ name: 'Heel Peel Treatment', icon: 'layers', tags: ['Rough heels', 'Smoother feet'], text: 'A targeted treatment that helps soften and smooth rough, dry or cracked-looking heels.' }] },
    ],
    notes: [],
    offers: ['manipediCombos', 'tuesday', 'birthday', 'membership'],
  },
  {
    slug: 'nail-extensions',
    label: 'Acrylic with Gel Polish',
    group: 'nails',
    bookAs: 'Nails',
    lists: [
      {
        title: 'Extensions',
        items: [
          {
            name: 'Acrylic Extensions with Gel Polish', icon: 'shield', tags: ['Strong', 'Durable', 'Long-lasting'],
            text: 'Classic, sturdy extensions finished with glossy gel polish. Ideal for length and dramatic shapes.',
          },
          {
            name: 'Poly Gel Extensions', icon: 'wind', tags: ['Lightweight', 'Natural feel'],
            text: 'A hybrid of acrylic and gel that’s strong yet lightweight, with a comfortable, natural feel.',
          },
          {
            name: 'UV Builder Hard Gel Extensions', icon: 'sun', tags: ['Glossy', 'Flexible strength'],
            text: 'Gel extensions cured under a lamp for a glossy, natural-looking finish.',
          },
          {
            name: 'Builder in a Bottle Extensions', icon: 'brush', tags: ['Smooth', 'Strong'],
            text: 'Brush-on builder gel extensions with a smooth, refined finish.',
          },
          {
            // OWNER: confirm with the owner what kind of temporary extensions these are (e.g. press-on or glue-on tips).
            name: 'Temporary Extensions', icon: 'calendar', tags: ['Event-ready', 'Easy start'],
            text: 'An affordable, short-term option. Perfect for a party, wedding or trying extensions for the first time.',
          },
        ],
      },
      {
        title: 'Overlays',
        items: [
          {
            name: 'UV Builder Hard Gel Overlay', icon: 'sparkles', tags: ['Strength', 'Gloss'],
            text: 'A protective gel layer over your natural nails for strength and shine, with no added length.',
          },
          { name: 'Acrylic Overlay', icon: 'shield', tags: ['Extra strength'], text: 'Durable acrylic over natural nails for tough, chip-resistant strength.' },
          { name: 'Poly Gel Overlay', icon: 'wind', tags: ['Lightweight strength'], text: 'Lightweight reinforcement for natural nails.' },
          {
            name: 'Builder in a Bottle Overlay', icon: 'heart', tags: ['Grow-out support', 'Natural look'],
            text: 'A builder gel layer that strengthens natural nails and helps you grow them out.',
          },
          {
            name: 'Refilling', icon: 'layers', tags: ['Fresh set', 'Fill regrowth'],
            text: 'Fills the gap as your natural nails grow, keeping extensions and overlays looking fresh.',
          },
        ],
      },
      {
        title: 'Removal',
        items: [
          {
            name: 'Acrylic, Hard Poly Gel, Gel Paint & Temporary Extensions Removal', icon: 'heart', tags: ['Gentle', 'Protects natural nails'],
            text: 'Professional, careful removal that protects your natural nails. Don’t pick or peel them off at home.',
          },
        ],
      },
    ],
    notes: [],
    offers: ['tempExtensions', 'tuesday', 'birthday', 'membership'],
  },
  {
    slug: 'nail-art',
    label: 'Chrome Nail Art',
    group: 'nails',
    bookAs: 'Nails',
    lists: [
      {
        title: 'Finishes',
        compact: true,
        items: [
          {
            name: 'Gel Polish', icon: 'droplets', tags: ['Glossy', 'Long-wearing'],
            text: 'Rich, glossy colour cured under a lamp for a long-wearing finish.',
            page: 'gel-polish', cta: 'Explore Gel Polish',
          },
          {
            name: 'Chrome', icon: 'sparkles', tags: ['Mirror shine', 'Metallic'],
            text: 'A high-shine, mirror-like metallic finish, from silver and gold to pearl and rose.',
          },
          {
            name: 'Cat Eye', icon: 'star', tags: ['Magnetic shimmer', 'Depth'],
            text: 'A magnetic shimmer that moves with the light, creating a glowing cat-eye effect.',
          },
          { name: 'Galaxy', icon: 'sun', tags: ['Cosmic', 'Sparkle'], text: 'Deep, starry, multi-tone galaxy designs with sparkle.' },
          { name: 'Glitter', icon: 'zap', tags: ['Sparkle', 'Party-ready'], text: 'From subtle shimmer to full sparkle, perfect for celebrations.' },
        ],
      },
      {
        title: 'Classics',
        compact: true,
        items: [
          { name: 'French Tips', icon: 'crown', tags: ['Timeless', 'Elegant'], text: 'Clean, elegant tips, classic white or in any colour you choose.' },
          { name: 'Ombre', icon: 'palette', tags: ['Soft gradient', 'Blended'], text: 'A seamless colour fade, from subtle nude-to-white to bold gradients.' },
          { name: 'Liner Art', icon: 'brush', tags: ['Minimal', 'Detailed'], text: 'Fine lines, outlines and minimal patterns for a chic, modern look.' },
        ],
      },
      {
        title: 'Designer Art',
        compact: true,
        // OWNER: add "Millers" once the owner confirms what it is (it is on the menu); hidden until then.
        items: [
          { name: 'Marble Art', icon: 'waves', tags: ['Luxe', 'Stone effect'], text: 'Elegant marble swirls for a sophisticated, luxe look.' },
          { name: '3D Art', icon: 'layers', tags: ['Textured', 'Statement'], text: 'Raised, sculpted designs that make your nails a statement.' },
          { name: 'Dry Flower', icon: 'heart', tags: ['Botanical', 'Delicate'], text: 'Real dried flowers set into your design for a soft, botanical touch.' },
          { name: 'Stone', icon: 'award', tags: ['Sparkle', 'Embellished'], text: 'Rhinestones and embellishments for added glamour.' },
          { name: 'Sticker Art', icon: 'smile', tags: ['Quick', 'Playful'], text: 'Fun, detailed designs applied quickly with nail stickers.' },
        ],
      },
    ],
    notes: [],
    offers: ['tuesday', 'birthday', 'membership'],
  },
  {
    slug: 'nail-cutting-filing',
    label: 'Cut & File',
    group: 'nails',
    bookAs: 'Nails',
    lists: [
      {
        title: 'Cut & File',
        compact: true,
        items: [{ name: 'Cut & File', icon: 'scissors', tags: ['Neat shape'], text: 'Clean, shaped nails in minutes.' }],
      },
    ],
    notes: [],
    offers: ['tuesday', 'birthday', 'membership'],
  },
  {
    slug: 'nail-polish',
    label: 'Normal Polish',
    group: 'nails',
    bookAs: 'Nails',
    lists: [
      {
        title: 'Polish',
        compact: true,
        items: [{ name: 'Normal Polish', icon: 'brush', tags: ['Fresh colour'], text: 'A fresh coat of colour for hands or feet.' }],
      },
    ],
    notes: [],
    offers: ['tuesday', 'birthday', 'membership'],
  },
  {
    slug: 'gel-polish',
    label: 'Gel Polish',
    group: 'nails',
    bookAs: 'Nails',
    lists: [
      {
        title: 'Gel Polish',
        compact: true,
        items: [{ name: 'Gel Polish', icon: 'droplets', tags: ['Glossy', 'Long-wearing'], text: 'Glossy, chip-resistant colour, cured for a longer-lasting finish.' }],
      },
    ],
    notes: [],
    offers: ['tuesday', 'birthday', 'membership'],
  },
  {
    slug: 'quick-nail-care',
    label: 'Cut, File & Polish',
    group: 'nails',
    // No duration is on record for this combo, so the badge says "Combo" rather than a time.
    badge: 'Combo',
    bookAs: 'Nails',
    lists: [
      {
        title: 'Quick Nail Care',
        compact: true,
        items: [{ name: 'Cut, File & Polish', icon: 'star', tags: ['Quick & neat'], text: 'Shape and polish in one quick visit.' }],
      },
    ],
    notes: [],
    offers: ['tuesday', 'birthday', 'membership'],
  },
  {
    slug: 'temporary-nail-extensions', label: 'Temporary Nail Extensions', group: 'nails', bookAs: 'Nails',
    lists: [{ title: 'Temporary Nail Extensions', items: [{ name: 'Temporary Nail Extensions', icon: 'calendar', tags: ['Event-ready', 'Short term'], text: 'A short-term extension option for a party, wedding or first extension experience.' }] }], notes: [], offers: ['tempExtensions', 'tuesday', 'birthday', 'membership'],
  },
  {
    slug: 'hard-gel-extensions', label: 'Hard Gel Extensions', group: 'nails', bookAs: 'Nails',
    lists: [{ title: 'Hard Gel Extensions', items: [{ name: 'Hard Gel Extensions', icon: 'shield', tags: ['Strong', 'Durable'], text: 'Structured hard-gel extensions for strength, length and a refined finish.' }] }], notes: [], offers: ['tuesday', 'birthday', 'membership'],
  },
  {
    slug: 'extension-removal', label: 'Extension Removal', group: 'nails', bookAs: 'Nails',
    lists: [{ title: 'Extension Removal', items: [{ name: 'Extension Removal', icon: 'heart', tags: ['Gentle', 'Nail care'], text: 'Professional removal of extensions or overlays to help protect natural nails.' }] }], notes: [], offers: ['tuesday', 'birthday', 'membership'],
  },
  {
    slug: 'uv-builder-overlay', label: 'UV Builder Overlay', group: 'nails', bookAs: 'Nails',
    lists: [{ title: 'UV Builder Overlay', items: [{ name: 'UV Builder Overlay', icon: 'sparkles', tags: ['Strength', 'Natural nails'], text: 'A protective builder-gel layer over natural nails for strength and shine.' }] }], notes: [], offers: ['tuesday', 'birthday', 'membership'],
  },
  {
    slug: 'hard-gel-overlay', label: 'Hard Gel Overlay', group: 'nails', bookAs: 'Nails',
    lists: [{ title: 'Hard Gel Overlay', items: [{ name: 'Hard Gel Overlay', icon: 'shield', tags: ['Strong', 'Natural nails'], text: 'A structured hard-gel overlay for durable support without extra length.' }] }], notes: [], offers: ['tuesday', 'birthday', 'membership'],
  },
  {
    slug: 'nail-refilling', label: 'Nail Refilling', group: 'nails', bookAs: 'Nails',
    lists: [{ title: 'Nail Refilling', items: [{ name: 'Nail Refilling', icon: 'layers', tags: ['Fresh set', 'Regrowth'], text: 'A refill to refresh grown-out extensions or overlays and keep the set looking neat.' }] }], notes: [], offers: ['tuesday', 'birthday', 'membership'],
  },
  {
    slug: 'poly-gel-overlay', label: 'Poly Gel Overlay', group: 'nails', bookAs: 'Nails',
    lists: [{ title: 'Poly Gel Overlay', items: [{ name: 'Poly Gel Overlay', icon: 'wind', tags: ['Lightweight', 'Strength'], text: 'A lightweight reinforcement layer for natural nails that need extra support.' }] }], notes: [], offers: ['tuesday', 'birthday', 'membership'],
  },
  {
    slug: 'cat-eye-nail-art', label: 'Cat Eye Nail Art', group: 'nails', bookAs: 'Nails',
    lists: [{ title: 'Cat Eye Nail Art', items: [{ name: 'Cat Eye Nail Art', icon: 'star', tags: ['Magnetic shimmer', 'Depth'], text: 'A magnetic shimmer effect that moves with the light for a glowing finish.' }] }], notes: [], offers: ['tuesday', 'birthday', 'membership'],
  },
  {
    slug: 'marble-nail-art', label: 'Marble Nail Art', group: 'nails', bookAs: 'Nails',
    lists: [{ title: 'Marble Nail Art', items: [{ name: 'Marble Nail Art', icon: 'waves', tags: ['Luxe', 'Stone effect'], text: 'Elegant marble swirls for a sophisticated, stone-inspired nail design.' }] }], notes: [], offers: ['tuesday', 'birthday', 'membership'],
  },
  {
    slug: 'french-nail-art', label: 'French Nail Art', group: 'nails', bookAs: 'Nails',
    lists: [{ title: 'French Nail Art', items: [{ name: 'French Nail Art', icon: 'crown', tags: ['Timeless', 'Elegant'], text: 'Clean French tips in classic white or colours selected for your look.' }] }], notes: [], offers: ['tuesday', 'birthday', 'membership'],
  },
];

const LOCALITIES = 'Xing Sarjapur Road, HSR Layout & Brookfield';

/**
 * Menu labels, one-line blurbs and search-result copy, by slug. Every service needs an entry. Where `metaTitle`,
 * `metaDesc` or `h1` are left out, the service page's own copy in data/pages is used.
 */
const catalogue: Record<string, ServiceCatalogue> = {
  // Hair care: haircuts & styling
  'mens-haircut-beard-grooming': {
    menuLabel: 'Men’s Haircut & Beard',
    blurb: 'Precision cuts, fades and beard shaping by expert barbers.',
    metaTitle: 'Men’s Haircut & Beard Grooming in Bangalore – Xing Salon',
    metaDesc: `Sharp fades, classic cuts and beard shaping at ${LOCALITIES}. Free consultation. Walk-ins welcome.`,
    keywords: ['men’s haircut Bangalore', 'beard trim HSR Layout'],
  },
  'womens-haircut-styling': {
    menuLabel: 'Women’s Haircut & Styling',
    blurb: 'Cuts, layers and blow-dries designed for your face shape.',
    metaTitle: 'Women’s Haircut & Styling in Bangalore – Xing Salon',
    metaDesc: 'Layered cuts, bobs, fringes and blow-dry styling at Xing salons in Sarjapur Road, HSR Layout & Brookfield. Book a free consultation.',
    keywords: ['women’s haircut Sarjapur Road', 'women’s haircut Bangalore'],
  },
  'kids-haircut': {
    menuLabel: 'Kids Haircut',
    blurb: 'Gentle, patient haircuts for children up to 10 years.',
  },
  // Hair colour
  'global-hair-color': {
    menuLabel: 'Global Hair Colour',
    blurb: 'Rich, even all-over colour with ammonia-free options.',
    metaTitle: 'Global Hair Colour in Bangalore – Xing Salon',
    metaDesc: `Even, long-lasting global hair colour with shade consultation at ${LOCALITIES}. Price confirmed before we start.`,
    keywords: ['global hair colour Bangalore', 'grey coverage Bangalore'],
  },
  highlights: {
    menuLabel: 'Highlights',
    blurb: 'Dimension and brightness with foil or freehand highlights.',
    metaTitle: 'Hair Highlights in Bangalore – Xing Salon',
    metaDesc: 'Natural or bold hair highlights by expert colourists at Xing salons in Sarjapur Road, HSR Layout & Brookfield. Free shade consultation.',
    keywords: ['hair highlights Bangalore'],
    isNew: true,
  },
  balayage: {
    menuLabel: 'Balayage',
    blurb: 'Soft, hand-painted, sun-kissed colour that grows out beautifully.',
    metaTitle: 'Balayage Hair Colour in Bangalore – Xing Salon',
    metaDesc: `Hand-painted balayage with seamless, low-maintenance grow-out at ${LOCALITIES}. Book your consultation.`,
    keywords: ['balayage Bangalore'],
    isNew: true,
  },
  'fashion-color': {
    menuLabel: 'Crazy Fashion Colour',
    blurb: 'Vivid pinks, blues, purples and pastels, done safely.',
    metaTitle: 'Fashion & Crazy Hair Colour in Bangalore – Xing Salon',
    metaDesc: 'Bold pastel, vivid and crazy hair colours with bond protection at Xing salons in Sarjapur Road, HSR Layout & Brookfield. Free consultation.',
    keywords: ['fashion hair colour Bangalore', 'crazy hair colour Bangalore'],
    isNew: true,
  },
  'blow-drying-styling': {
    menuLabel: 'Blow Drying & Styling', blurb: 'Smooth blow dries, sleek ironing, soft curls and event-ready styling.',
    metaTitle: 'Blow Dry & Hair Styling in Bangalore – Xing Salon',
    metaDesc: `Professional blow dries, curls, ironing and event hair styling at ${LOCALITIES}. Walk-ins welcome.`,
    keywords: ['blow dry Bangalore', 'hair styling Bangalore'], isNew: true,
  },
  // Smoothing & straightening
  'keratin-treatment': {
    menuLabel: 'Keratin Treatment',
    blurb: 'Frizz-free, glossy, manageable hair for months.',
    metaTitle: 'Keratin Treatment in Bangalore – Xing Salon',
    metaDesc: `Smooth, frizz-free hair with professional keratin treatment at ${LOCALITIES}. Hair analysis before we start.`,
    keywords: ['keratin treatment HSR Layout', 'keratin treatment Bangalore'],
  },
  'hair-smoothening': {
    menuLabel: 'Straightening / Smoothening',
    blurb: 'Smoothening and straightening options tailored to your hair.',
    metaTitle: 'Straightening / Smoothening in Bangalore – Xing Salon',
    metaDesc: 'Hair straightening and smoothening for sleek, frizz-free hair at Xing salons in Sarjapur Road, HSR Layout & Brookfield. Free consultation.',
    keywords: ['hair smoothening Bangalore', 'hair straightening Bangalore'],
    isNew: true,
  },
  // Legacy metadata only: this retired URL redirects to the combined treatment page.
  'hair-straightening': {
    menuLabel: 'Hair Straightening',
    blurb: 'Redirects to our combined straightening and smoothening page.',
    metaTitle: 'Hair Straightening & Smoothening in Bangalore – Xing Salon',
    metaDesc: `Hair straightening and smoothening options at ${LOCALITIES}. Consultation and price confirmation first.`,
  },
  'olaplex-bond-repair': {
    menuLabel: 'Olaplex Bond Repair', blurb: 'Bond repair for colour-treated, bleached or heat-stressed hair.',
    metaTitle: 'Olaplex Bond Repair in Bangalore – Xing Salon',
    metaDesc: `Olaplex bond repair for colour-treated and damaged hair at ${LOCALITIES}. Free hair consultation.`,
    keywords: ['Olaplex bond repair Bangalore', 'Olaplex treatment Bangalore'], isNew: true,
  },
  'anti-dandruff-hair-spa': {
    menuLabel: 'Anti-Dandruff Hair Spa', blurb: 'A clarifying scalp spa for flakes, itchiness and a fresher feel.',
    metaTitle: 'Anti-Dandruff Hair Spa in Bangalore – Xing Salon',
    metaDesc: `Anti-dandruff hair spa for a fresh, cared-for scalp at ${LOCALITIES}. Consultation before every visit.`,
    keywords: ['anti dandruff hair spa Bangalore'], isNew: true,
  },
  'anti-hairfall-hair-spa': {
    menuLabel: 'Anti-Hairfall Hair Spa', blurb: 'A root-care spa for weak hair and breakage-related hair fall.',
    metaTitle: 'Anti-Hairfall Hair Spa in Bangalore – Xing Salon',
    metaDesc: `Anti-hairfall hair spa for weak, breakage-prone hair at ${LOCALITIES}. Free scalp consultation.`,
    keywords: ['anti hairfall hair spa Bangalore'], isNew: true,
  },
  'moroccan-hair-spa': {
    menuLabel: 'Moroccan Hair Spa', blurb: 'A nourishing spa for softer, smoother, glossier hair.',
    metaTitle: 'Moroccan Hair Spa in Bangalore – Xing Salon',
    metaDesc: `Moroccan hair spa for dry, frizzy hair at ${LOCALITIES}. Consultation and price confirmation first.`,
    keywords: ['Moroccan hair spa Bangalore'], isNew: true,
  },
  'tribond-hair-spa': {
    menuLabel: 'Tribond Hair Spa', blurb: 'A strengthening spa for weak, brittle or over-styled hair.',
    metaTitle: 'Tribond Hair Spa in Bangalore – Xing Salon',
    metaDesc: `Tribond hair spa for weak, brittle and stressed hair at ${LOCALITIES}. Free consultation at Xing.`,
    keywords: ['Tribond hair spa Bangalore'], isNew: true,
  },
  nanoplastia: {
    menuLabel: 'Nanoplastia',
    blurb: 'Silky, smoother hair with a natural, easy-to-style finish.',
    metaTitle: 'Nanoplastia Treatment in Bangalore – Xing Salon',
    metaDesc: `Nanoplastia smoothing for frizzy, wavy or curly hair at ${LOCALITIES}. Hair analysis and free consultation.`,
    keywords: ['nanoplastia Bangalore'],
  },
  // Skin & body
  'hydra-facial': { menuLabel: 'Hydra Facial', blurb: 'A 7-step deep-cleansing, hydrating facial for instant glow.' },
  'facial-cleanup': { menuLabel: 'Clean-up', blurb: 'A thorough cleanse for fresh, clear, refreshed-looking skin.' },
  'body-polish': { menuLabel: 'Full Body Polish', blurb: 'Head-to-toe exfoliation and polish for soft, glowing skin.' },
  waxing: { menuLabel: 'Waxing', blurb: 'Flavoured, roll-on and stripless wax for face, body and bikini.' },
  'threading-detan': { menuLabel: 'Threading', blurb: 'Precise brow shaping and facial threading for clean definition.' },
  'de-tan': { menuLabel: 'De-tan', blurb: 'Targeted care for a fresher, more even-looking complexion.', metaTitle: 'De-tan in Bangalore – Xing Salon', metaDesc: `Face, neck, arms and legs de-tan at ${LOCALITIES}. Consultation included before we start.` },
  'ultra-premium-facial': { menuLabel: 'Ultra Premium Facial', blurb: 'Our most indulgent facial for intensive care and radiant skin.', metaTitle: 'Ultra Premium Facial in Bangalore – Xing Salon', metaDesc: `An indulgent facial for deep care and a refreshed glow at ${LOCALITIES}.` },
  'premium-facial': { menuLabel: 'Skin Brightening / Vit E Facial', blurb: 'Nourishing Vitamin E care for soft, radiant-looking skin.', metaTitle: 'Skin Brightening Vitamin E Facial in Bangalore – Xing Salon', metaDesc: `A nourishing Vitamin E facial for brighter-looking skin at ${LOCALITIES}.` },
  'express-facial': { menuLabel: 'Anti-Aging Facial', blurb: 'Targeted facial care for refreshed, radiant-looking skin.', metaTitle: 'Anti-Aging Facial in Bangalore – Xing Salon', metaDesc: `A targeted anti-aging facial for refreshed-looking skin at ${LOCALITIES}.` },
  'arms-legs-body-polish': { menuLabel: 'Arms & Legs Body Polish', blurb: 'Focused exfoliation and polish for smooth, glowing arms and legs.', metaTitle: 'Arms & Legs Body Polish in Bangalore – Xing Salon', metaDesc: `Targeted body polish for soft, smooth arms and legs at ${LOCALITIES}.` },
  'alga-mani-pedi': { menuLabel: 'Alga Mani & Pedi', blurb: 'Deep nourishment and a longer massage for hands and feet.', metaTitle: 'Alga Mani & Pedi in Bangalore – Xing Salon', metaDesc: `A rejuvenating Alga manicure and pedicure at ${LOCALITIES}.` },
  'crystal-mani-pedi': { menuLabel: 'Crystal Mani & Pedi', blurb: 'Extra exfoliation and nourishment for soft hands and feet.', metaTitle: 'Crystal Mani & Pedi in Bangalore – Xing Salon', metaDesc: `A Crystal manicure and pedicure at ${LOCALITIES}.` },
  // Nail care
  manicure: {
    menuLabel: 'Deluxe Mani & Pedi',
    blurb: 'A complete classic care ritual for neat, refreshed hands and feet.',
    metaTitle: 'Deluxe Mani & Pedi in Bangalore – Xing Salon',
    metaDesc: `A complete deluxe manicure and pedicure at ${LOCALITIES}.`,
  },
  pedicure: {
    menuLabel: 'Heel Peel Treatment',
    blurb: 'Targeted care to soften and smooth rough, dry-looking heels.',
    metaTitle: 'Heel Peel Treatment in Bangalore – Xing Salon',
    metaDesc: `A heel peel treatment for smoother-feeling feet at ${LOCALITIES}.`,
    isNew: true,
  },
  'nail-extensions': {
    menuLabel: 'Acrylic with Gel Polish',
    blurb: 'Gel and acrylic extensions in the length and shape you love.',
    metaTitle: 'Nail Extensions in Bangalore – Xing Salon',
    metaDesc: `Gel, acrylic and polygel nail extensions by trained nail artists at ${LOCALITIES}. Book now.`,
    keywords: ['nail extensions Bangalore'],
  },
  'nail-art': {
    menuLabel: 'Chrome Nail Art',
    blurb: 'Custom designs, chrome, French tips and 3D art.',
    metaTitle: 'Nail Art in Bangalore – Xing Salon',
    metaDesc: 'Custom nail art, French tips, chrome and bridal nail designs at Xing salons in Sarjapur Road, HSR Layout & Brookfield.',
    keywords: ['nail art HSR Layout', 'nail art Bangalore'],
  },
  'nail-cutting-filing': {
    menuLabel: 'Cut & File',
    blurb: 'Neat trimming and shaping in minutes.',
    metaTitle: 'Nail Cutting & Filing in Bangalore – Xing Salon',
    metaDesc: `Quick, hygienic nail cutting and shaping at ${LOCALITIES}. Walk-ins welcome.`,
    keywords: ['nail cutting Bangalore'],
    isNew: true,
  },
  'nail-polish': {
    menuLabel: 'Normal Polish',
    blurb: 'A fresh coat of colour, neatly applied.',
    metaTitle: 'Nail Polish Application in Bangalore – Xing Salon',
    metaDesc: 'Neat regular nail polish application in your favourite shade at Xing salons in Sarjapur Road, HSR Layout & Brookfield.',
    keywords: ['nail polish Bangalore'],
    isNew: true,
  },
  'gel-polish': {
    menuLabel: 'Gel Polish',
    blurb: 'Glossy, chip-resistant colour, cured for a longer-lasting finish.',
    metaTitle: 'Gel Polish in Bangalore – Xing Salon',
    metaDesc: 'Glossy, long-lasting gel polish at Xing Salon in Sarjapur Road, HSR Layout and Brookfield. Choose your shade and book on WhatsApp.',
    keywords: ['gel polish Bangalore'],
    isNew: true,
  },
  'quick-nail-care': {
    menuLabel: 'Cut, File & Polish',
    blurb: 'Cut, file and polish in one quick session.',
    metaTitle: 'Quick Nail Care in Bangalore | Cut & Polish – Xing Salon',
    metaDesc: `Cut, file and polish in one quick session — perfect between appointments. ${LOCALITIES}. Walk-ins welcome.`,
    keywords: ['quick nail care Bangalore'],
    isNew: true,
  },
  'temporary-nail-extensions': { menuLabel: 'Temporary Nail Extensions', blurb: 'Short-term extensions for events, celebrations or trying a new look.', metaTitle: 'Temporary Nail Extensions in Bangalore – Xing Salon', metaDesc: `Temporary nail extensions for events at ${LOCALITIES}.` },
  'hard-gel-extensions': { menuLabel: 'Hard Gel Extensions', blurb: 'Structured hard-gel extensions for durable length and strength.', metaTitle: 'Hard Gel Extensions in Bangalore – Xing Salon', metaDesc: `Hard-gel nail extensions at ${LOCALITIES}.` },
  'extension-removal': { menuLabel: 'Extension Removal', blurb: 'Professional, gentle removal to help protect natural nails.', metaTitle: 'Nail Extension Removal in Bangalore – Xing Salon', metaDesc: `Professional nail extension removal at ${LOCALITIES}.` },
  'uv-builder-overlay': { menuLabel: 'UV Builder Overlay', blurb: 'A protective builder-gel layer for strength and shine.', metaTitle: 'UV Builder Overlay in Bangalore – Xing Salon', metaDesc: `UV builder-gel overlays at ${LOCALITIES}.` },
  'hard-gel-overlay': { menuLabel: 'Hard Gel Overlay', blurb: 'Durable hard-gel support over your natural nails.', metaTitle: 'Hard Gel Overlay in Bangalore – Xing Salon', metaDesc: `Hard-gel nail overlays at ${LOCALITIES}.` },
  'nail-refilling': { menuLabel: 'Nail Refilling', blurb: 'Refresh grown-out extensions or overlays for a neat-looking set.', metaTitle: 'Nail Refilling in Bangalore – Xing Salon', metaDesc: `Nail refilling for extensions and overlays at ${LOCALITIES}.` },
  'poly-gel-overlay': { menuLabel: 'Poly Gel Overlay', blurb: 'Lightweight reinforcement for natural nails that need support.', metaTitle: 'Poly Gel Overlay in Bangalore – Xing Salon', metaDesc: `Poly-gel overlays at ${LOCALITIES}.` },
  'cat-eye-nail-art': { menuLabel: 'Cat Eye Nail Art', blurb: 'Magnetic shimmer and depth that moves with the light.', metaTitle: 'Cat Eye Nail Art in Bangalore – Xing Salon', metaDesc: `Cat-eye magnetic nail art at ${LOCALITIES}.` },
  'marble-nail-art': { menuLabel: 'Marble Nail Art', blurb: 'Elegant stone-inspired swirls for a luxe nail design.', metaTitle: 'Marble Nail Art in Bangalore – Xing Salon', metaDesc: `Marble nail art at ${LOCALITIES}.` },
  'french-nail-art': { menuLabel: 'French Nail Art', blurb: 'Timeless French tips in classic or custom colours.', metaTitle: 'French Nail Art in Bangalore – Xing Salon', metaDesc: `French-tip nail art at ${LOCALITIES}.` },
};

/** "Balayage Hair Colour in Bangalore" from "Balayage Hair Colour in Bangalore – Xing Salon". */
const h1From = (metaTitle?: string) => metaTitle?.split(/ \| | – /)[0];

export const services: Record<string, Service> = Object.fromEntries(
  list.map((entry) => {
    const copy = catalogue[entry.slug];
    if (!copy) throw new Error(`services.ts: no catalogue entry for "${entry.slug}"`);
    return [entry.slug, { ...entry, ...copy, h1: copy.h1 ?? h1From(copy.metaTitle) }];
  }),
);

// ---------- Categories: the Services menu, /services and the category pages all render from this.

export interface ServiceGroup {
  key: string;
  /** Null for a category shown as one plain list. */
  title: string | null;
  /** Shorter name on the category page's chip bar; defaults to `title`. */
  chip?: string;
  /** Short name in the Services menus. */
  menuTitle: string;
  /** Beside the short name in the Services menus. */
  icon: IconKey;
  services: Service[];
}

export interface ServiceCategory {
  key: GroupId;
  title: string;
  /** /services/<slug>. */
  slug: string;
  /** Where the category's "View all" links go. */
  path: string;
  /** Up to 40 words, on the category page and in its card on /services. */
  intro: string;
  /** Search-result description (155 characters or fewer). */
  metaDesc: string;
  icon: IconKey;
  groups: ServiceGroup[];
  /** Whether this category has its own listing page. */
  hasPage: boolean;
  /** Quick links by concern ("Dandruff"), at the top of the category in the Services menus. */
  needs: { label: string; href: string; icon: IconKey }[];
}

/** /services, the list of all categories. */
export const servicesHubPath = '/services';

const pick = (...slugs: string[]) => slugs.map((slug) => services[slug]);

export const categories: ServiceCategory[] = [
  {
    key: 'hair',
    title: 'Hair Care',
    slug: 'hair-care',
    path: '/services/hair-care',
    intro: 'Cuts, colour, smoothing and treatments by expert stylists at Xing Sarjapur Road, HSR Layout and Brookfield — with a free consultation and price confirmed before we start.',
    metaDesc: 'Haircuts, hair colour, keratin, smoothening and hair treatments at Xing Sarjapur Road, HSR Layout & Brookfield. Free consultation, price confirmed first.',
    icon: 'hair',
    hasPage: true,
    needs: [
      { label: 'Frizzy hair', icon: 'waves', href: '/services/keratin-treatment' },
      { label: 'Hair fall', icon: 'hair', href: '/services/anti-hairfall-hair-spa' },
      { label: 'Dandruff', icon: 'droplets', href: '/services/anti-dandruff-hair-spa' },
      { label: 'Damaged hair', icon: 'scissors', href: '/services/olaplex-bond-repair' },
    ],
    groups: [
      { key: 'haircuts', title: 'Haircuts & Styling', chip: 'Haircuts', menuTitle: 'Haircuts', icon: 'scissors', services: pick('womens-haircut-styling', 'blow-drying-styling', 'mens-haircut-beard-grooming', 'kids-haircut') },
      { key: 'hair-color', title: 'Hair Colour', menuTitle: 'Colour', icon: 'palette', services: pick('balayage', 'highlights', 'global-hair-color', 'fashion-color') },
      { key: 'treatments', title: 'Hair Treatments', chip: 'Treatments', menuTitle: 'Treatments', icon: 'droplets', services: pick('keratin-treatment', 'hair-smoothening', 'nanoplastia', 'olaplex-bond-repair') },
      { key: 'hair-spa', title: 'Hair Spa', menuTitle: 'Hair Spa', icon: 'spa', services: pick('moroccan-hair-spa', 'tribond-hair-spa', 'anti-dandruff-hair-spa', 'anti-hairfall-hair-spa') },
    ],
  },
  {
    key: 'skin-body',
    title: 'Skin Care',
    slug: 'skin-body',
    path: '/services/skin-body',
    intro: 'Essential skin care, facials, body polish and manicure-pedicure rituals by expert therapists at Xing Sarjapur Road, HSR Layout and Brookfield.',
    metaDesc: 'Skin care, facials, body polish, waxing, threading and mani-pedi rituals at Xing Sarjapur Road, HSR Layout & Brookfield. Free consultation.',
    icon: 'face',
    hasPage: true,
    needs: [
      { label: 'Remove tan', icon: 'sun', href: '/services/de-tan' },
      { label: 'Instant glow', icon: 'sparkles', href: '/services/hydra-facial' },
      { label: 'Unwanted hair', icon: 'zap', href: '/services/waxing' },
      { label: 'Rough heels', icon: 'foot', href: '/services/pedicure' },
    ],
    groups: [
      { key: 'monthly-essentials', title: 'Monthly Essentials', menuTitle: 'Essentials', icon: 'calendar', services: pick('de-tan', 'waxing', 'facial-cleanup', 'threading-detan') },
      { key: 'facials', title: 'Facials', menuTitle: 'Facials', icon: 'face', services: pick('ultra-premium-facial', 'hydra-facial', 'premium-facial', 'express-facial') },
      { key: 'body-polish', title: 'Body Polish', menuTitle: 'Body Polish', icon: 'sparkles', services: pick('body-polish', 'arms-legs-body-polish') },
      { key: 'manicure-pedicure', title: 'Manicure & Pedicure', menuTitle: 'Mani & Pedi', icon: 'hand', services: pick('pedicure', 'alga-mani-pedi', 'manicure', 'crystal-mani-pedi') },
    ],
  },
  {
    key: 'nails',
    title: 'Nail Care',
    slug: 'nail-care',
    path: '/services/nail-care',
    intro: 'File and polish, extensions, overlays and nail art by Xing nail artists at Sarjapur Road, HSR Layout and Brookfield.',
    metaDesc: 'Nail file and polish, extensions, overlays and nail art at Xing Sarjapur Road, HSR Layout & Brookfield.',
    icon: 'polish',
    hasPage: true,
    needs: [
      { label: 'Longer nails', icon: 'nail-stiletto', href: '/services/nail-extensions' },
      { label: 'Stronger nails', icon: 'shield', href: '/services/uv-builder-overlay' },
      { label: 'Grown-out nails', icon: 'nail-almond', href: '/services/nail-refilling' },
      { label: 'Mani & pedi', icon: 'hand', href: '/services/skin-body#manicure-pedicure' },
    ],
    groups: [
      { key: 'file-polish', title: 'File & Polish', menuTitle: 'File & Polish', icon: 'nail-squoval', services: pick('nail-cutting-filing', 'nail-polish', 'gel-polish', 'quick-nail-care') },
      { key: 'extensions', title: 'Extensions', menuTitle: 'Extensions', icon: 'nail-coffin', services: pick('nail-extensions', 'temporary-nail-extensions', 'hard-gel-extensions', 'extension-removal') },
      { key: 'overlays', title: 'Overlays', menuTitle: 'Overlays', icon: 'layers', services: pick('uv-builder-overlay', 'hard-gel-overlay', 'nail-refilling', 'poly-gel-overlay') },
      { key: 'nail-art', title: 'Nail Art', menuTitle: 'Nail Art', icon: 'brush', services: pick('nail-art', 'cat-eye-nail-art', 'marble-nail-art', 'french-nail-art') },
    ],
  },
];

/** Categories exposed through the salon Services navigation. */
export const visibleCategories = categories;

export const categoryBySlug = (slug: string) => categories.find((category) => category.slug === slug && category.hasPage);
export const categoryOf = (service: Pick<Service, 'group'>) => categories.find((category) => category.key === service.group)!;
/** Every service in a category, in menu order. */
export const servicesIn = (category: ServiceCategory) => category.groups.flatMap((group) => group.services);

/** Marked "Popular" in the two Services menus only (`badge` also shows on service cards). */
export const popularServices = new Set([
  'womens-haircut-styling',
  'mens-haircut-beard-grooming',
  'global-hair-color',
  'keratin-treatment',
  'moroccan-hair-spa',
  'hydra-facial',
  'manicure',
]);
/** For the Services menus: popular services first, otherwise the same order. */
export const menuOrder = (list: Service[]) => [
  ...list.filter((service) => popularServices.has(service.slug)),
  ...list.filter((service) => !popularServices.has(service.slug)),
];
const menuNames: Record<string, string> = {
  'womens-haircut-styling': 'Women’s Haircut',
  'blow-drying-styling': 'Blow Dry',
  'fashion-color': 'Fashion Colour',
  'keratin-treatment': 'Keratin',
  'hair-smoothening': 'Straightening',
  'olaplex-bond-repair': 'Olaplex',
  'moroccan-hair-spa': 'Moroccan',
  'tribond-hair-spa': 'Tribond',
  'anti-dandruff-hair-spa': 'Anti-Dandruff',
  'anti-hairfall-hair-spa': 'Anti-Hairfall',
  'ultra-premium-facial': 'Ultra Premium',
  'hydra-facial': 'Hydra',
  'premium-facial': 'Skin Brightening',
  'express-facial': 'Anti-Aging',
  'body-polish': 'Full Body',
  'arms-legs-body-polish': 'Arms & Legs',
  'pedicure': 'Heel Peel',
  'manicure': 'Deluxe',
  'alga-mani-pedi': 'Alga',
  'crystal-mani-pedi': 'Crystal',
  'nail-polish': 'Polish',
  'nail-extensions': 'Acrylic',
  'temporary-nail-extensions': 'Temporary',
  'hard-gel-extensions': 'Hard Gel',
  'extension-removal': 'Removal',
  'uv-builder-overlay': 'UV Builder',
  'hard-gel-overlay': 'Hard Gel',
  'nail-refilling': 'Refilling',
  'poly-gel-overlay': 'Poly Gel',
  'nail-art': 'Chrome',
  'cat-eye-nail-art': 'Cat Eye',
  'marble-nail-art': 'Marble',
  'french-nail-art': 'French',
};
/** Short name in the Services menus, read under its group's heading ("Hair Spa" > "Moroccan"). */
export const menuName = (service: Service) => menuNames[service.slug] ?? service.menuLabel;

/** Retired URLs and the page that replaced them. The server answers each with a 301; the site also redirects. */
export const redirects: Record<string, string> = {
  // Tattoo offers now live on the tattoo studio's own site.
  '/services/tattoo': 'https://www.xingtattoo.in/offer',
  '/services/uv-builder-extensions': '/services/nail-care',
  // Blow dry, ironing and curls live on the women's haircut page, so only one page targets those searches.
  '/services/hair-styling': '/services/womens-haircut-styling',
  // Category addresses people may guess.
  '/services/hair': '/services/hair-care',
  '/services/nails': '/services/nail-care',
  // Pages renamed or split when the menu was restructured (Oct 2026).
  '/services/mens-haircut-grooming': '/services/mens-haircut-beard-grooming',
  '/services/hair-color': '/services/global-hair-color',
  '/services/keratin-hair-treatment': '/services/keratin-treatment',
  // Old and retired offer addresses, each one step to its offer page (src/data/staticOfferPages.ts). reports/launch/old-urls.md lists them. The six per-salon pages (Nov 2026) became one page per
  // offer for all three salons.
  '/offers/hair-colour': '/hair-colour-offers',
  '/offers/hair-treatment': '/hair-treatment-offers',
  '/offers/skin-care': '/skin-care-offers',
  '/offers/november': '/hair-colour-offers',
  '/sarjapaurahaircoloroffers': '/hair-colour-offers',
  '/sarjapurahaircoloroffers': '/hair-colour-offers',
  '/hsrhaircoloroffers': '/hair-colour-offers',
  '/hair-color-offer': '/hair-colour-offers',
  '/sarjapurahairtreatmentoffers': '/hair-treatment-offers',
  '/hsrhairtreatmentoffers': '/hair-treatment-offers',
  '/hsrhirtreatmentoffers': '/hair-treatment-offers',
  '/sarjapurahirtreatmentoffers': '/hair-treatment-offers',
  '/hair-treatment-offer': '/hair-treatment-offers',
  '/sarjapuraskincareoffers': '/skin-care-offers',
  '/hsrskincareoffers': '/skin-care-offers',
  // The old aftercare guides: the blog's own aftercare posts cover them.
  '/haircolorcare': '/blog/make-hair-colour-last',
  '/hairtreatmentacare': '/blog/keratin-aftercare-tips',
  // Retired hair treatment pages (Nov 2026): the combined page was split into nanoplastia and cysteine.
  '/services/hair-botox-nanoplastia': '/services/nanoplastia',
  '/services/hair-botox': '/services/nanoplastia',
  '/services/nanoplastia-cysteine': '/services/nanoplastia',
  '/services/cysteine': '/services/hair-smoothening',
  '/services/hair-straightening': '/services/hair-smoothening',
  '/services/hair-spa': '/services/hair-care',
  '/services/root-touch-up': '/services/global-hair-color',
  '/blog/hair-botox-vs-keratin': '/blog/what-is-nanoplastia',
  // Its main search term was "manicure"; the manicure page links straight to pedicure.
  '/services/manicure-pedicure': '/services/manicure',
};
