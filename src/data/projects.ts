export interface Project {
  id: string;
  title: string;
  location: string;
  filterLocation: 'Banana Island' | 'Maitama Abuja' | 'Ilorin (GRA)' | 'Lekki Phase 1' | 'Victoria Island';
  materials: string;
  scopeOrTurnaround: string;
  scopeLabel: string;
  description: string;
  image: string;
  fallbackImage: string;
  aspect: 'portrait' | 'landscape';
}

export const PORTFOLIO_FILTERS = [
  'All',
  'Banana Island',
  'Maitama Abuja',
  'Ilorin (GRA)',
  'Lekki Phase 1',
  'Victoria Island',
] as const;

export type PortfolioFilter = (typeof PORTFOLIO_FILTERS)[number];

export const FEATURED_CASE_STUDY = {
  title: 'Banana Island Penthouse: From Bare Shell to Bespoke Serenity',
  description:
    'Transforming a raw 420sqm waterfront concrete shell into a warm, acoustically balanced sanctuary. Every fluted Iroko wall panel, recessed brass inlay, and custom-upholstered lounge piece was fabricated in our Ilorin & Lagos workshops.',
  scope: 'Full Living & Dining',
  timeline: '28 Business Days',
  timber: 'Kiln-Dried Iroko & Teak',
  finishes: 'Matte Oil & Brushed Brass',
  beforeImage:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuClGI_GS4e7rkWVCQ8AwdDAVhqgU9sRsB7rdp_0Gxh1qwgrdfpW0FfCHk79BddHpk2uFugDvwZc1EyVW7H1a0m_808CqnBvc3PTxqdi2ek3JLQwT-WBW_meR4wqJYWhpTHEwA4l-4_5I2a9dUMEWXcTA0w-GWgR6wey1yYdtqJjxaQwYNqJSzzFXGgjRucCqFE20tOAyFUsu-T2JvKJnvkUk367Zq4fhmfaIoPasRE',
  afterImage: '/src/assets/images/hero_lagos_penthouse_1797952823818.jpg',
  beforeFallback: '/src/assets/images/product_victoria_desk_1797952826337.jpg',
};

export const PROJECTS: Project[] = [
  {
    id: 'diplomatic-residence-lounge',
    title: 'Diplomatic Residence Lounge',
    location: 'Maitama, Abuja',
    filterLocation: 'Maitama Abuja',
    materials: 'African Walnut · Bouclé',
    scopeLabel: 'Turnaround',
    scopeOrTurnaround: '21 Business Days',
    description:
      'Custom Nigerian walnut wall panelling, sculpted ivory bouclé lounge chairs, and a travertine coffee table crafted for a diplomatic reception villa in Maitama.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuArcRnxEvapICYlU95XnivqOcdx5wt1yvpOa5-R34g_VweZi4vBvG4vrHAJmlGD5eyyxwLBtOX2nBHIRy91oI0cQfrU5vNQISIfGMd04AavrUaauXqzThvATF78hBGsk-Uuc585enk9lCtI5ECotlXNwrl-XTuIACR0oEtQdqMZC0xpSi62DamnCfPBq0CCGd2GwTQRKCkQ_2EHlsOhqby_2ar_Ym3Ve8_HR-XYSNc',
    fallbackImage: '/src/assets/images/product_lekki_sectional_1797952825283.jpg',
    aspect: 'portrait',
  },
  {
    id: 'fintech-hq-boardroom',
    title: 'Fintech Headquarters Boardroom',
    location: 'Victoria Island, Lagos',
    filterLocation: 'Victoria Island',
    materials: 'Smoked Oak · Anodized Brass',
    scopeLabel: 'Capacity',
    scopeOrTurnaround: '14-Seater Custom Table',
    description:
      'Executive conference suite featuring a continuous solid timber table with recessed power hubs, acoustic wall fluting, and tailored ergonomic leather seating.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAtZNuCdm8EAIbMxImTIWlLeaHA0_9yEapSYzj_axkkJpjIfG0O6Q0B2qlvmWeh7LMJ049Ccn8SmhgP4TW6CMwnHziKP82SdJJIa-XqOOmY2UCnBw1sh_uLcXbdB4hVxQzjqkCgYj4KOkV430hZYzlk93YFonk6UtV1h7FIFXq4yit0s3LulDk4pCZCs9ta5DH28nzzvRfceqMTgnxcvqZqeeWT9rNRSHHXDaKiQbY',
    fallbackImage: '/src/assets/images/product_victoria_desk_1797952826337.jpg',
    aspect: 'landscape',
  },
  {
    id: 'palm-haven-master-suite',
    title: 'The Palm Haven Master Suite',
    location: 'Lekki Phase 1, Lagos',
    filterLocation: 'Lekki Phase 1',
    materials: 'Honey Cedar · Belgian Linen',
    scopeLabel: 'Scope',
    scopeOrTurnaround: 'Suite & Walk-in Closet',
    description:
      'Serene master bedroom with an acoustic fluted headboard wall, floating cedar nightstands, warm cove lighting, and a bespoke floor-to-ceiling dressing room.',
    image: '/src/assets/images/product_eko_bedframe_1797952826115.jpg',
    fallbackImage: '/src/assets/images/product_eko_bedframe_1797952826115.jpg',
    aspect: 'portrait',
  },
  {
    id: 'gra-heritage-villa-dining',
    title: 'GRA Heritage Villa Dining',
    location: 'Ilorin, Kwara',
    filterLocation: 'Ilorin (GRA)',
    materials: 'Solid Teak · Velvet',
    scopeLabel: 'Turnaround',
    scopeOrTurnaround: '18 Business Days',
    description:
      'Handcrafted solid teak 10-seater family dining table paired with upholstered olive-velvet seating and a custom glass-front crockery cabinet.',
    image: '/src/assets/images/product_ikoyi_dining_1797952825791.jpg',
    fallbackImage: '/src/assets/images/product_ikoyi_dining_1797952825791.jpg',
    aspect: 'landscape',
  },
  {
    id: 'ikoyi-waterfront-duplex',
    title: 'Ikoyi Waterfront Duplex',
    location: 'Banana Island, Lagos',
    filterLocation: 'Banana Island',
    materials: 'Iroko · Brushed Brass',
    scopeLabel: 'Turnaround',
    scopeOrTurnaround: '32 Business Days',
    description:
      'Double-height waterfront living space with floor-to-ceiling Iroko joinery, custom curved modular seating, and brushed brass architectural detailing.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuASSkl4pnXHOriYEA9XbjzzAAFAROIAaAZuTXZ800Smh34UraAtzSBdvhT6o2iAYtacbgxxVycmDHLIWEsp_KyPalxJnNJBXdagOKlbdQsgHhWs1-oUcIBfX2Qat0Om04bzMye7b5ULSQH_Ea7qAK2-vYKWqOhuxo9K4L7bYjqIO3QcZniANX2k6jaloLR7ReE3_oUr_KhQ22_5iQk5ChqKdONcntXBOkllU8QDZpg',
    fallbackImage: '/src/assets/images/hero_lagos_penthouse_1797952823818.jpg',
    aspect: 'portrait',
  },
  {
    id: 'maitama-dressing-gallery',
    title: 'Private Villa Walk-In Gallery',
    location: 'Maitama, Abuja',
    filterLocation: 'Maitama Abuja',
    materials: 'Smoked Oak · Bronze Glass',
    scopeLabel: 'Scope',
    scopeOrTurnaround: 'Dressing Room Fit-Out',
    description:
      'Full dressing room joinery with motion-sensor vertical lighting, velvet watch drawer inserts, and bronze-framed smoked glass cabinetry.',
    image: '/src/assets/images/product_walkin_wardrobe_1797952827185.jpg',
    fallbackImage: '/src/assets/images/product_walkin_wardrobe_1797952827185.jpg',
    aspect: 'landscape',
  },
];
