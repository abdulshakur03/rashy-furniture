export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  tag: string;
  ctaLabel: string;
  icon: 'armchair' | 'compass' | 'building' | 'wrench';
  image: string;
  fallbackImage: string;
}

export const HOME_SERVICES: ServiceItem[] = [
  {
    id: 'custom-furniture',
    number: '01',
    title: 'Custom Furniture',
    description:
      'Bespoke sofas, dining suites, accent chairs, and bedroom sets built to exact millimeter specifications for your floor plan.',
    tag: 'Woodwork & Seating',
    ctaLabel: 'Explore Woodwork',
    icon: 'armchair',
    image: '/src/assets/images/product_lekki_sectional_1797952825283.jpg',
    fallbackImage: '/src/assets/images/product_lekki_sectional_1797952825283.jpg',
  },
  {
    id: 'interior-decoration',
    number: '02',
    title: 'Interior Decoration',
    description:
      'Comprehensive spatial planning, tailored color psychology, accent lighting schedules, custom drapery, and tactile art curation.',
    tag: 'Spatial Planning',
    ctaLabel: 'Spatial Planning',
    icon: 'compass',
    image: '/src/assets/images/hero_lagos_penthouse_1797952823818.jpg',
    fallbackImage: '/src/assets/images/hero_lagos_penthouse_1797952823818.jpg',
  },
  {
    id: 'fit-outs',
    number: '03',
    title: 'Home & Office Fit-Outs',
    description:
      'Ergonomic corporate workspaces, luxury executive suites, boutique hotel lobbies, and high-conversion retail environments.',
    tag: 'Turnkey Fit-Outs',
    ctaLabel: 'Corporate Fit-outs',
    icon: 'building',
    image: '/src/assets/images/product_victoria_desk_1797952826337.jpg',
    fallbackImage: '/src/assets/images/product_victoria_desk_1797952826337.jpg',
  },
  {
    id: 'renovation-upholstery',
    number: '04',
    title: 'Renovation & Upholstery',
    description:
      'Revitalizing cherished heirloom pieces with premium imported fabrics, durable Turkish velvets, and precision structural reinforcement.',
    tag: 'Reupholstery Atelier',
    ctaLabel: 'Reupholstery Atelier',
    icon: 'wrench',
    image: '/src/assets/images/product_eko_bedframe_1797952826115.jpg',
    fallbackImage: '/src/assets/images/product_eko_bedframe_1797952826115.jpg',
  },
];

export const INTERIOR_SPECIALIZATIONS: ServiceItem[] = [
  {
    id: 'residential-turnkey',
    number: '01',
    title: 'Residential Turnkey Interiors',
    description:
      'Full-home spatial curation, custom kitchens, walk-in wardrobes, and bespoke furniture suites built for generational living.',
    tag: 'Homes & Penthouses',
    ctaLabel: 'Homes & Penthouses',
    icon: 'armchair',
    image: '/src/assets/images/hero_lagos_penthouse_1797952823818.jpg',
    fallbackImage: '/src/assets/images/hero_lagos_penthouse_1797952823818.jpg',
  },
  {
    id: 'corporate-offices',
    number: '02',
    title: 'Corporate & Fintech Offices',
    description:
      'Acoustic boardrooms, executive suites, and collaborative workstations designed to elevate brand prestige and productivity.',
    tag: 'Workspaces & HQs',
    ctaLabel: 'Workspaces & HQs',
    icon: 'building',
    image: '/src/assets/images/product_victoria_desk_1797952826337.jpg',
    fallbackImage: '/src/assets/images/product_victoria_desk_1797952826337.jpg',
  },
  {
    id: 'hospitality-lounges',
    number: '03',
    title: 'Hospitality & Luxury Lounges',
    description:
      'Signature reception lobbies, private members’ clubs, and fine-dining interiors crafted with durable commercial-grade luxury.',
    tag: 'Hotels & Lounges',
    ctaLabel: 'Hotels & Lounges',
    icon: 'compass',
    image: '/src/assets/images/product_ikoyi_dining_1797952825791.jpg',
    fallbackImage: '/src/assets/images/product_ikoyi_dining_1797952825791.jpg',
  },
  {
    id: 'spatial-3d',
    number: '04',
    title: 'Spatial Planning & 3D Visualization',
    description:
      'Millimeter-accurate CAD layouts, photorealistic 3D renders, and lighting schedules before a single timber is cut.',
    tag: 'CAD & 3D Renders',
    ctaLabel: 'CAD & 3D Renders',
    icon: 'wrench',
    image: '/src/assets/images/product_walkin_wardrobe_1797952827185.jpg',
    fallbackImage: '/src/assets/images/product_walkin_wardrobe_1797952827185.jpg',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Share Your Idea',
    description:
      'Send a photo, Pinterest board, floor plan, or room dimensions via our direct WhatsApp consultation line.',
  },
  {
    number: '02',
    title: 'We Design It',
    description:
      'Receive photorealistic 3D room renders, physical fabric swatch options, hardwood choices, and transparent itemized pricing.',
  },
  {
    number: '03',
    title: 'We Build It',
    description:
      'Master joiners construct your piece with kiln-dried hardwoods, premium foam, and hand-finished joinery with weekly video updates.',
  },
  {
    number: '04',
    title: 'Deliver & Install',
    description:
      'White-glove nationwide delivery, meticulous assembly, room placement, and styling straight into your living space.',
  },
];

export const WHY_CHOOSE_PILLARS = [
  {
    id: 'hardwood',
    title: 'Seasoned Kiln-Dried Hardwood',
    description:
      'Responsibly seasoned Nigerian Iroko, Teak, and Mahogany dried to 8–10% moisture content—guaranteeing zero warping, cracking, or termite decay.',
    icon: 'trees' as const,
  },
  {
    id: 'sizing',
    title: 'Millimeter-Exact Sizing',
    description:
      'No awkward clearances or oversized pieces. Our site engineers verify every corridor, elevator threshold, and room dimension before fabrication starts.',
    icon: 'ruler' as const,
  },
  {
    id: 'delivery',
    title: 'Guaranteed Timely Delivery',
    description:
      'We respect your schedule with strict production milestones and weekly photo and video progress clips sent directly to your phone.',
    icon: 'clock' as const,
  },
  {
    id: 'pricing',
    title: 'Direct Workshop Pricing',
    description:
      'By manufacturing directly in our own specialized workshops, you get heirloom-level build quality without importer markups or shipping delays.',
    icon: 'wallet' as const,
  },
  {
    id: 'warranty',
    title: '5-Year Structural Warranty',
    description:
      'Every solid frame, joint, and tension spring is backed by our direct 5-year guarantee, with attentive after-sales care across Nigeria.',
    icon: 'shield' as const,
  },
  {
    id: 'tailoring',
    title: 'Unlimited Material Tailoring',
    description:
      'Choose from over 200 upholstery fabrics: stain-resistant velvets, Italian bonded leathers, textured bouclés, and hand-rubbed oil timber finishes.',
    icon: 'palette' as const,
  },
];

export const SPEC_LEDGER = [
  {
    title: 'Ambient & Cove Lighting',
    detail: '2700K Warm Architectural LED, CRI 95+',
    badge: 'Dimmable',
  },
  {
    title: 'Primary Joinery Core',
    detail: 'Kiln-Dried Hardwood & Marine Ply',
    badge: '18mm–25mm',
  },
  {
    title: 'Upholstery & Textiles',
    detail: 'Stain-Resistant Belgian Linen & Bouclé',
    badge: '50,000 Rubs',
  },
  {
    title: 'Hardware & Hinges',
    detail: 'Soft-Close Concealed Brass & Steel',
    badge: 'Blum / Hettich',
  },
];

export const CURATION_STAGES = [
  {
    id: 'moodboard',
    label: 'Concept Moodboard',
    caption: 'Phase 01: Concept Moodboard & 3D Spatial Render',
    image: '/src/assets/images/product_eko_bedframe_1797952826115.jpg',
    description:
      'Photorealistic perspective renders paired with timber, stone, and textile samples so you approve the mood before fabrication.',
  },
  {
    id: 'lighting',
    label: 'Lighting Schedule',
    caption: 'Phase 02: Architectural Lighting & Electrical Schedule',
    image: '/src/assets/images/product_walkin_wardrobe_1797952827185.jpg',
    description:
      'Layered cove, pendant, and cabinet LED schematics calibrated at 2700K for calm evening warmth and crisp daytime clarity.',
  },
  {
    id: 'installation',
    label: 'Final Installation',
    caption: 'Phase 03: Final Turnkey Joinery & Styling Installation',
    image: '/src/assets/images/hero_lagos_penthouse_1797952823818.jpg',
    description:
      'White-glove assembly, precision alignment, and final room styling completed by our in-house Lagos, Abuja, and Ilorin teams.',
  },
];
