export const SITE = {
  brandName: 'Rashy Furnitures & Interior',
  shortName: 'Rashy Furnitures',
  handle: 'rashyfurnitureinteriordeco',
  tagline: 'Inspired by you, designed by Rashy.',
  email: 'atelier@rashyfurniture.ng',
  hours: 'Mon – Sat: 8:30 AM – 6:30 PM WAT',
  instagramUrl: 'https://instagram.com/rashyfurnitureinteriordeco',
  tiktokUrl: 'https://www.tiktok.com/@rashyfurnitureinteriordeco',
  facebookUrl: 'https://www.facebook.com/rashyfurnitureinteriordeco',
  copyrightYear: 2026,
};

export interface ShowroomLocation {
  id: string;
  tag: string;
  name: string;
  address: string;
  hours: string;
  description: string;
  ctaLabel: string;
  image: string;
  fallbackImage: string;
  coordinatesLabel: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_lagos_penthouse_1797952823818.jpg';

export const SHOWROOMS: ShowroomLocation[] = [
  {
    id: 'lagos',
    tag: 'Flagship Showroom',
    name: 'Victoria Island, Lagos',
    address: 'Plot 14, Adeola Odeku Street, Victoria Island, Lagos.',
    hours: 'Mon – Sat: 9am – 6pm',
    description:
      'Bespoke living, dining, and executive office gallery with private material consultation suites.',
    ctaLabel: 'Book Showroom Visit',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAMf1GPj6HjJKbwE8QCAQWYmyY8zdxHK_Qxr1ay2DISiOWW_gnsLNBoeId34igSVf6fwhcBY7LV8J0yxQw9Ih2bhiyCcSj8fNsCar5z4VVjaFvuEfTnPu-LnHyxJf4CMPPQtrmPH90vicKglitumiz-I8xGeUVMxPdxw5KCOHFtOgB7D3JUo3M-d4scNd3Wu12DHhtlQW0faaTD13LqdIHfvOCxNk6JMg0ORYaPlXA',
    fallbackImage: '/src/assets/images/hero_lagos_penthouse_1797952823818.jpg',
    coordinatesLabel: '6.4281° N, 3.4219° E',
  },
  {
    id: 'abuja',
    tag: 'Design Studio',
    name: 'Maitama, Abuja',
    address: '28 Gana Street, Maitama District, Abuja FCT.',
    hours: 'Mon – Sat: 9am – 6pm',
    description:
      'Serving diplomatic residences, luxury villas, and corporate headquarters across the FCT.',
    ctaLabel: 'Book Showroom Visit',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCh6jDWayI-7rQFQISuFGP_Ede-NHGS5HJS2p_tb74LuHT_UuOpqxfkL6QFOdAhNVkYwlx_IWco6IDlHkad4I_3Cn9CbhHLZ2xr02R4RyK6xcwMbSoWwUcdtkR9Z8hZPqbgI7GvawXcOzS0gr_gkKGoHVNbkan92tZJtkvUCdEUyZk-4O8W4syUssdor8p1sKMJ5Xa-DNB2ZbctGVYtMSYTHpKTi11fMOPuYdwi3aI',
    fallbackImage: '/src/assets/images/product_ikoyi_dining_1797952825791.jpg',
    coordinatesLabel: '9.0882° N, 7.4934° E',
  },
  {
    id: 'ilorin',
    tag: 'Master Joinery Workshop',
    name: 'Ilorin (GRA), Kwara',
    address: '9 Ahmadu Bello Way, GRA, Ilorin, Kwara State.',
    hours: 'Mon – Sat: 8am – 6pm',
    description:
      'Our foundational sawmilling, kiln-drying, and master joinery hub powering nationwide commissions.',
    ctaLabel: 'Schedule Workshop Tour',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB0dZ2naVNY2qsAPwGcDIyb1MdXEIg--bLbawq4YQLStJcMHXnH5tJhg-Kx91xU93HJWx-Wroqt-gCQns-h934kexe41D5dgpau8BUaPNfmyBFcgCpwROHmqcGC6htd1FEBtwjS3DQAZE1WIy27Ic3a08vorS3PNW_F7NSwENqU9R1Hq_kXLKHH59ffG1ZBUBPsh1GytSHVvFgNYTlXO7zLqMPxj7tdxctQ35dArqs',
    fallbackImage: '/src/assets/images/product_victoria_desk_1797952826337.jpg',
    coordinatesLabel: '8.4799° N, 4.5418° E',
  },
  {
    id: 'ph',
    tag: 'Rivers Atelier',
    name: 'Port Harcourt',
    address: '17 Tombia Extension, New GRA, Port Harcourt.',
    hours: 'Mon – Sat: 9am – 6pm',
    description:
      'Dedicated showroom and installation team for residential estates and executive spaces.',
    ctaLabel: 'Book Showroom Visit',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDjqk6KPxzt52q0_QADOhOp8YrCxJJOPcU2CRew9-CtyccmHH3q2M19ZJUMVSBrwIHoyf3r1Di0ATyf7NOgUYIQBk4AlqP0gddNiM7WqIzKtSMoUNXU8G0547yJANidyWw5smcMF7SMQZ68_orU3cOyIQe_Kxp3gDMOr_7zXB7CoX70XIp6Denx22rGdhdb5ZzAo1QMr9f4BFtFosooCVFFGl-P8ISZwiZMg-1rsa8',
    fallbackImage: '/src/assets/images/product_lekki_sectional_1797952825283.jpg',
    coordinatesLabel: '4.8156° N, 7.0498° E',
  },
];

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  location: string;
  initials: string;
  avatar: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'davies',
    quote:
      'Rashy Furnitures transformed our duplex completely. The craftsmanship on our dining table rivalled imports from Milan, at a third of the cost. The team delivered right on schedule.',
    author: 'Dr. Olawale Davies',
    location: 'Victoria Island, Lagos',
    initials: 'OD',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBE84u9tMdz_HGtelCp8toDQuS3IciFMpK632YYuhVLRF03TrNk-TKQ6oFCq5Jg7vz1W_oJPGb6iZbDCXtT1SumrZ1Y3CDiUNKW4blJAzFExfNQlWIvI-19x80a-DNJFozMe9-2MGoF8pdo0UkIjHu4zWZw6e2Geg_8J7dIIiJhRkHNK36gsO-DsuxbLqNvWTImD5i10nfhSExhJs-iydbIv-YaLpDeaL0dKoCPRVQ',
  },
  {
    id: 'bello',
    quote:
      'Ordering through WhatsApp was seamless. Weekly video updates of our sectional being framed and upholstered gave us complete peace of mind. Arrived in Abuja in immaculate condition.',
    author: 'Mrs. Amina Bello',
    location: 'Maitama, Abuja',
    initials: 'AB',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB8SECM6MJgjhKl5cQS1Ovo--9yH49bxUPr5Gj1sBG7m2_-b7Dn7EgcqpCVdmOfvkI9j9HPDLHgCTpaAq4XDK1XKCSV_7-Hh0qvqsZYkNPorLqximrEPy5i9YmAaqWtfYnVPHx4FKOKHY843XO3bLB_kk5mbTPVMmm1vk2Oesnbij16_FBvZX4sPPp6nh5uLQ5O44L3OxDr2GAosWEdsa22FFIIHgzy0yRIvOF2LJ0',
  },
  {
    id: 'adeleke',
    quote:
      'The custom walk-in wardrobe and master bed are showstoppers. Real solid wood, pristine finish, installed in a single afternoon without any mess. Rashy has our loyalty for life.',
    author: 'Tunde & Kemi Adeleke',
    location: 'Lekki Phase 1, Lagos',
    initials: 'TA',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAReyx3kr_iqLVU4XYmNiCF37-lU-Q7X1jKyTidQdrl4oxUd58ZiHxyvP5g8DvSBcAIeiv3GCxRgsdHYG03pC2PRkENISPHr7Z7o3P2b2ahnlM3W4XzgwhdNSYlDLPESTCdUjjdc_1BHzACt2kX26h5ljeqadkyrAviBRUidKFTS9IEVBWR5FEwGbhw-zrCLgxJfaMajrWohQLXhAPF7xZ511c5HMuqlozZ1podxxg',
  },
];

export interface MaterialSwatch {
  id: string;
  name: string;
  shortLabel: string;
  description: string;
  colorHex: string;
  grainNote: string;
  image: string;
}

export const MATERIAL_SWATCHES: MaterialSwatch[] = [
  {
    id: 'iroko',
    name: 'Seasoned Iroko',
    shortLabel: 'Nigerian Iroko (Matte Oil)',
    description: 'Kiln-dried West African hardwood with a golden-brown interlocking patina.',
    colorHex: '#6b4423',
    grainNote: '8–10% moisture · Termite-resistant',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAafda8cjU5EJ2-X8DWwlMqsSGMZuVOFnchwLp3EI-faACjVOyp4BuH9C3WcQ069GqiL9ItjQpNChewMbaKZCAOTUft6WR1CUYmiymoZm-4uSdbeiPRiE_cQ8SDHyT3ObvYaZxu7IUnwMtm6-ABW0lZNoVuW3f8CL3cqQO6Bmrt1hnlxvOaZ7ySmU087MQX4NLuEitPU5hI-JrwSRmwQEv9gfORXBXN4a8P4l1jltg',
  },
  {
    id: 'teak',
    name: 'Nigerian Teak',
    shortLabel: 'West African Teak (Satin)',
    description: 'High-oil structural timber, ideal for dining suites and sculptural framing.',
    colorHex: '#8a5a32',
    grainNote: 'Straight tight grain · Natural luster',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBWsIbE8NrJpo0-2PTPUiH2uOPE-CEndBhvogoegmHAihNoySwZwDxUPNowYXKvpr7aUiW7hIWdK7zdxf7uS_SSJSZoFMSr_704eboyjm3G7OsWunkWpkw5sHB9Ee4hyS9EpMV8qjqgfXwpDkEEfELHDDauyJqCSMxyEUCfB7EhvozbdeyIqip-DxZoIS2KYMiRWAYhfAyDJNsGF92Zcypp2_Br-TECZB-3EjQ_9Xw',
  },
  {
    id: 'walnut',
    name: 'American Walnut',
    shortLabel: 'American Walnut (Hand-Rubbed)',
    description: 'Deep espresso-toned veneer tailored for executive suites and wall joinery.',
    colorHex: '#3e2718',
    grainNote: 'Rich chocolate swirl · Satin lacquer',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAaF9NQYV1E9NG8RvNtVtaHqme5FPEetakUaC9ICzdwYGMfajX40yRfXDRKw0Cw7hklMj42rRyhFtGRNFvXR4Wj_oHaxgYUSianDb5kyP8HVYivxQxFpELI46-8WMBEdvR3H8YYBCrcW0OqxhaIH9HI_p5E1GAAzPuqn9Hw6rjBIECupo2rf7st_bNViie6rpqrbib8zTKX36KUnTDv2RJSXllFPXDg_7et_SMW9Mo',
  },
  {
    id: 'velvet',
    name: 'Turkish Velvet',
    shortLabel: 'Emerald Turkish Velvet (480gsm)',
    description: 'Stain-resistant 480gsm heavy-duty upholstery with soft architectural sheen.',
    colorHex: '#184231',
    grainNote: '50,000+ rub rating · Water-repellent',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCqzGIks2WZ4ZXC4G7MdqtqPdsXpPswDTdlfprb70rCH0dCuThPOhnZC2hGwXJEZBM6njN7iWj0Ky6oSIhANWl6zTTMYuQec32Tfl3eGBS60KReSsZ5Kzm1W9GwHTF8CDyMeGKr2vKHj_tNSyc3sFuP4KD7_FxuT0r-vgT0s5k2wBDS9xfasZsV7QMLkxGxHkUB0SAkRvfw4rxR3bSo4RVMPVZpLXsM-WLwgbDtnkA',
  },
];
