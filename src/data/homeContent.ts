// The home page's Services section.
// Keep this file free of React/asset imports: vite.config.ts also reads it.
import { serviceImage } from './serviceImages';

export const services = {
  eyebrow: 'Our Services',
  title: 'Find the Right Beauty Service for You',
  text: 'Personalised services to bring out your natural beauty.',
  cta: 'View All Services',
  menuEyebrow: 'Service Menu',
  menuTitle: 'Everything We Offer',
  menuNote: 'Pricing is confirmed at your salon after a consultation.',
  menuSearch: 'Search services…',
  menuEmpty: 'No results',
  // One card per category (services.ts `categories`), linking to its page.
  items: [
    {
      title: 'Hair Care',
      text: 'Cuts, colour, smoothing and treatments.',
      href: '/services/hair-care',
      image: serviceImage('hair-care'),
    },
    {
      title: 'Skin Care',
      text: 'Facials, clean-ups, polish and waxing.',
      href: '/services/skin-body',
      // Shown over the card photo.
      badge: 'Bestseller',
      image: serviceImage('skin-body'),
    },
    {
      title: 'Nail Care',
      text: 'Mani-pedi, extensions and nail art.',
      href: '/services/nail-care',
      image: serviceImage('nail-care'),
    },
  ],
};

// The full service catalog. Names only: prices are intentionally not shown on the site.
// `bookAs` must match an entry in `booking.services`. `page` is the slug of the category's service page, if it has one.
const serviceMenuSource = [
  {
    id: 'haircuts',
    label: 'Haircuts',
    bookAs: 'Haircut & Styling',
    note: 'Kids haircuts are for children up to 10 years.',
    sections: [
      { title: 'Women', items: ['Basic Haircut with Wash or Styling', 'Advance Haircut'] },
      { title: 'Kids', items: ['Kids Haircut (Boy)', 'Kids Haircut (Girl)'] },
    ],
  },
  {
    id: 'styling',
    label: 'Styling',
    bookAs: 'Haircut & Styling',
    page: 'womens-haircut-styling',
    note: 'Available for short, shoulder, below-shoulder and waist-length hair.',
    sections: [
      { title: '', items: ['Wash & Blast Dry', 'Wash & Blow Dry', 'Moroccan / Defabulous', 'Ironing', 'Tongs'] },
    ],
  },
  {
    id: 'hair-color',
    label: 'Hair Colour',
    bookAs: 'Hair Colour',
    page: 'global-hair-color',
    note: '',
    sections: [
      {
        title: '',
        items: [
          'Root Touch-up',
          'Root Touch-up (Ammonia Free)',
          'Global Colour',
          'Global Colour (Ammonia Free)',
          'Highlights',
          'Highlights (Per Foil)',
          'Crazy Fashion Colour (Per Foil)',
          'Balayage',
        ],
      },
    ],
  },
  {
    id: 'hair-treatments',
    label: 'Hair Treatments',
    bookAs: 'Hair Treatment',
    page: 'keratin-treatment',
    note: 'Available for short, shoulder, below-shoulder and waist-length hair.',
    sections: [
      { title: '', items: ['Smoothening', 'Straightening', 'Keratin', 'Cysteine', 'Nanoplastia'] },
    ],
  },
  {
    id: 'hair-spa',
    label: 'Hair Spa',
    bookAs: 'Hair Spa',
    page: 'hair-spa',
    note: 'Available for short, shoulder, below-shoulder and waist-length hair.',
    sections: [
      {
        title: '',
        items: [
          'Head Massage',
          'Nourishing',
          'Tribond',
          'Anti Dandruff',
          'Anti Hairfall',
          'Moroccan',
          'Olaplex (Add-on)',
          'Olaplex Spa',
        ],
      },
    ],
  },
  {
    id: 'skin-care',
    label: 'Skin Care',
    bookAs: 'Skin & Facial',
    page: 'facial-cleanup',
    note: '',
    sections: [
      { title: 'Clean-up', items: ['Masque', 'Premium'] },
      { title: 'Facial', items: ['Express', 'Premium', 'Ultra', 'Hydra Facial'] },
    ],
  },
  {
    id: 'body-polish',
    label: 'Body Polish',
    bookAs: 'Body Polish',
    page: 'body-polish',
    note: 'Available for female clients only.',
    sections: [{ title: '', items: ['Underarms', 'Full Arms', 'Back', 'Half Legs', 'Full Legs', 'Full Body'] }],
  },
  {
    id: 'waxing',
    label: 'Waxing',
    bookAs: 'Waxing',
    page: 'waxing',
    note: 'Flavored, cartridge and stripless wax options, depending on the area.',
    sections: [
      {
        title: '',
        items: [
          'Full Arms',
          'Full Legs',
          'Half Legs',
          'Front / Back',
          'Stomach',
          'Full Body',
          'Upper Lip / Lower Lip / Forehead / Chin',
          'Side Locks',
          'Underarms',
          'Full Face',
          'Bikini',
        ],
      },
    ],
  },
  {
    id: 'beauty-essentials',
    label: 'Threading & De‑tan',
    bookAs: 'Threading & De-tan',
    page: 'threading-detan',
    note: '',
    sections: [
      { title: 'Threading', items: ['Eyebrows / Forehead', 'Upper Lip / Lower Lip / Chin', 'Full Face', 'Side Locks'] },
      { title: 'De-tan', items: ['Underarms', 'Face & Neck', 'Foot', 'Arms (Half / Full)', 'Legs (Half / Full)'] },
    ],
  },
  {
    id: 'mani-pedi',
    label: 'Mani & Pedi',
    bookAs: 'Manicure & Pedicure',
    page: 'manicure',
    note: '',
    sections: [
      { title: 'Manicure & Pedicure', items: ['D-Lux', 'Crystal', 'Alga', 'Tango', 'Detox'] },
      { title: 'Foot Care', items: ['Foot Massage', 'Heel Peel Treatment'] },
    ],
  },
  {
    id: 'nails',
    label: 'Nails',
    bookAs: 'Nails',
    page: 'nail-extensions',
    note: '',
    sections: [
      { title: 'File & Polish', items: ['Cut & File', 'Normal Polish', 'Gel Polish', 'Cut, File & Polish'] },
      {
        title: 'Extensions',
        items: ['Acrylic with Gel Polish', 'Temporary', 'Poly Gel', 'UV Builder Hard Gel', 'Builder in a Bottle'],
      },
      { title: 'Overlays', items: ['UV Builder Hard Gel', 'Acrylic', 'Refilling', 'Builder in a Bottle', 'Poly Gel'] },
      { title: 'Removal', items: ['Acrylic', 'Hard Poly Gel', 'Gel Paint', 'Temporary Extensions'] },
      {
        title: 'Nail Art',
        items: [
          'Chrome',
          'Cat Eye',
          'Stone',
          'Glitters',
          'French',
          'Ombre',
          'Millers',
          'Marble Art',
          '3D Art',
          'Gel Polish',
          'Liner',
          'Sticker',
          'Dry Flower',
          'Galaxy',
        ],
      },
    ],
  },
  {
    id: 'men-grooming',
    label: 'Men Grooming',
    bookAs: 'Men Grooming',
    page: 'mens-haircut-beard-grooming',
    note: '',
    sections: [
      { title: 'Hair', items: ['Haircut (without Wash)', 'Haircut (with Wash & Styling)', 'Creative Haircut', 'Head Massage'] },
      { title: 'Beard', items: ['Beard Shave', 'Beard Trim', 'Beard Styling', 'Beard Colour'] },
      { title: 'Colour', items: ['Global Colour', 'Global Colour (Ammonia Free)', 'Crazy Fashion Colour', 'Highlights'] },
    ],
  },
];

const menuItems = (id: string, title?: string) =>
  serviceMenuSource.find((category) => category.id === id)?.sections
    .filter((section) => title === undefined || section.title === title)
    .flatMap((section) => section.items) ?? [];

/**
 * The all-services catalogue follows the same top-level structure as the Services navigation.
 * `serviceMenuSource` above retains every individual offering from the original salon menu.
 */
export const serviceMenu = [
  {
    id: 'hair-care',
    label: 'Hair Care',
    bookAs: 'Haircut & Styling',
    note: 'Kids haircuts are for children up to 10 years. Hair services are available for short, shoulder, below-shoulder and waist-length hair.',
    sections: [
      { title: 'Haircuts & Styling', items: [...menuItems('haircuts'), ...menuItems('styling')] },
      { title: 'Hair Colour', items: menuItems('hair-color') },
      { title: 'Hair Treatments', items: menuItems('hair-treatments') },
      { title: 'Hair Spa', items: menuItems('hair-spa') },
    ],
  },
  {
    id: 'skin-care',
    label: 'Skin Care',
    bookAs: 'Skin & Facial',
    note: 'Body polish is available for female clients only.',
    sections: [
      { title: 'Monthly Essentials', items: menuItems('skin-care', 'Clean-up') },
      { title: 'Facials', items: ['Anti-Aging Facial', 'Skin Brightening / Vit E Facial', 'Ultra Premium Facial', 'Hydra Facial'] },
      { title: 'Body Polish', items: menuItems('body-polish') },
      { title: 'Waxing', items: menuItems('waxing') },
      { title: 'Threading & De-tan', items: menuItems('beauty-essentials') },
      { title: 'Manicure & Pedicure', items: menuItems('mani-pedi') },
    ],
  },
  {
    id: 'nail-care',
    label: 'Nail Care',
    bookAs: 'Nails',
    note: '',
    sections: [
      { title: 'File & Polish', items: menuItems('nails', 'File & Polish') },
      { title: 'Extensions', items: [...menuItems('nails', 'Extensions'), ...menuItems('nails', 'Removal').map((item) => `Removal: ${item}`)] },
      { title: 'Overlays', items: menuItems('nails', 'Overlays') },
      { title: 'Nail Art', items: menuItems('nails', 'Nail Art') },
    ],
  },
  {
    id: 'others',
    label: 'Others',
    bookAs: 'Men Grooming',
    note: '',
    sections: [
      { title: 'Men Grooming · Hair', items: menuItems('men-grooming', 'Hair') },
      { title: 'Men Grooming · Beard', items: menuItems('men-grooming', 'Beard') },
      { title: 'Men Grooming · Colour', items: menuItems('men-grooming', 'Colour') },
    ],
  },
];
