export type ProductCategory =
  | 'living'
  | 'dining'
  | 'bedroom'
  | 'office'
  | 'wardrobes';

export type MaterialTag = 'iroko' | 'teak' | 'walnut' | 'velvet' | 'brass';

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  categoryLabel: string;
  price: number;
  isStartingPrice?: boolean;
  shortDescription: string;
  description: string;
  dimensions: string;
  specification: string;
  materials: string[];
  materialTags: MaterialTag[];
  finishOptions: string[];
  leadTime: string;
  warranty: string;
  featured: boolean;
  image: string;
  gallery: string[];
  fallbackImage: string;
  highlights: string[];
}

export const PRODUCT_CATEGORIES: Array<{ id: 'all' | ProductCategory; label: string }> = [
  { id: 'all', label: 'All Pieces' },
  { id: 'living', label: 'Living Room' },
  { id: 'dining', label: 'Dining' },
  { id: 'bedroom', label: 'Bedroom Suites' },
  { id: 'office', label: 'Executive Office' },
  { id: 'wardrobes', label: 'Kitchen & Wardrobes' },
];

export const MATERIAL_FILTERS: Array<{ id: 'all' | MaterialTag; label: string }> = [
  { id: 'all', label: 'All Materials' },
  { id: 'iroko', label: 'Seasoned Iroko' },
  { id: 'teak', label: 'Nigerian Teak' },
  { id: 'walnut', label: 'American Walnut' },
  { id: 'velvet', label: 'Turkish Velvet' },
  { id: 'brass', label: 'Brass & Marble' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'lekki-royal-velvet-sectional',
    slug: 'lekki-royal-velvet-sectional',
    name: 'The Lekki Royal Velvet Sectional',
    category: 'living',
    categoryLabel: 'Living Room',
    price: 1450000,
    shortDescription: 'Turkish emerald velvet · Kiln-dried Iroko core · Custom orientations',
    description:
      'Designed as the calm anchor of a contemporary Nigerian living room, The Lekki Royal Velvet Sectional pairs deep, modular seating with a recessed brushed-brass and seasoned Iroko plinth. High-density 45D foam wrapped in down-alternative batting retains its architectural silhouette across years of daily hosting.',
    dimensions: '320 × 210 × 82 cm',
    specification: 'Turkish Velvet & Iroko',
    materials: ['Kiln-Dried Seasoned Iroko Frame', '480gsm Stain-Resistant Turkish Velvet', 'Brushed Honey Brass Plinth', '45D High-Resilience Foam'],
    materialTags: ['velvet', 'iroko', 'brass'],
    finishOptions: ['Emerald Green Velvet', 'Warm Charcoal Velvet', 'Alabaster Bouclé', 'Saddle Cognac Leather'],
    leadTime: '14–21 Business Days',
    warranty: '5-Year Structural Warranty',
    featured: true,
    image: '/src/assets/images/product_lekki_sectional_1797952825283.jpg',
    gallery: [
      '/src/assets/images/product_lekki_sectional_1797952825283.jpg',
      '/src/assets/images/hero_lagos_penthouse_1797952823818.jpg',
      '/src/assets/images/product_ikoyi_dining_1797952825791.jpg',
    ],
    fallbackImage: '/src/assets/images/product_lekki_sectional_1797952825283.jpg',
    highlights: ['Left or right chaise orientation', 'Removable zippered cushion covers', 'Custom width available to fit your room'],
  },
  {
    id: 'ikoyi-fluted-dining-set',
    slug: 'ikoyi-fluted-dining-set',
    name: 'The Ikoyi Fluted Dining Set (8-Seater)',
    category: 'dining',
    categoryLabel: 'Dining',
    price: 2200000,
    shortDescription: 'Solid seasoned Teakwood · Fluted double pedestals · 8 bouclé chairs',
    description:
      'A sculptural centrepiece carved from responsibly seasoned Nigerian teakwood. The expansive oval tabletop rests on twin fluted cylindrical pedestals belted with brushed brass collars, finished in a silky matte polyurethane coat that shrugs off heat rings and everyday spills.',
    dimensions: '260 × 110 × 76 cm',
    specification: 'Nigerian Teak & Brass',
    materials: ['Solid Kiln-Dried Nigerian Teak', 'Anodized Brushed Brass Collars', 'Ivory Performance Bouclé Chairs', 'Matte Polyurethane Protective Coat'],
    materialTags: ['teak', 'brass'],
    finishOptions: ['Natural Satin Teak', 'Smoked Chestnut Teak', 'Deep Walnut Stain'],
    leadTime: '18–25 Business Days',
    warranty: '5-Year Structural Warranty',
    featured: true,
    image: '/src/assets/images/product_ikoyi_dining_1797952825791.jpg',
    gallery: [
      '/src/assets/images/product_ikoyi_dining_1797952825791.jpg',
      '/src/assets/images/hero_lagos_penthouse_1797952823818.jpg',
      '/src/assets/images/product_lekki_sectional_1797952825283.jpg',
    ],
    fallbackImage: '/src/assets/images/product_ikoyi_dining_1797952825791.jpg',
    highlights: ['Includes 8 upholstered curved dining chairs', 'Available in 6, 8, 10, or 12-seater lengths', 'Heat and spill resistant matte finish'],
  },
  {
    id: 'eko-grand-master-bedframe',
    slug: 'eko-grand-master-bedframe',
    name: 'The Eko Grand Master Bedframe',
    category: 'bedroom',
    categoryLabel: 'Bedroom Suites',
    price: 1150000,
    shortDescription: 'Extended fluted acoustic headboard · Floating walnut nightstands',
    description:
      'Turn your master bedroom into a quiet boutique sanctuary. The Eko Grand pairs towering vertical channel-tufted upholstery with rich American walnut flanking panels, cantilevered floating nightstands, and concealed channels ready for warm 2700K LED strip lighting.',
    dimensions: '215 × 200 × 145 cm (King 6×6ft)',
    specification: 'American Walnut & Velvet',
    materials: ['Solid Hardwood Inner Chassis', 'American Walnut Flanking Panels', 'Taupe Velvet Acoustic Headboard', 'Soft-Close Drawer Runners'],
    materialTags: ['walnut', 'velvet'],
    finishOptions: ['Warm Taupe Velvet', 'Forest Emerald Velvet', 'Ivory Belgian Linen'],
    leadTime: '14–21 Business Days',
    warranty: '5-Year Structural Warranty',
    featured: true,
    image: '/src/assets/images/product_eko_bedframe_1797952826115.jpg',
    gallery: [
      '/src/assets/images/product_eko_bedframe_1797952826115.jpg',
      '/src/assets/images/product_walkin_wardrobe_1797952827185.jpg',
      '/src/assets/images/product_victoria_desk_1797952826337.jpg',
    ],
    fallbackImage: '/src/assets/images/product_eko_bedframe_1797952826115.jpg',
    highlights: ['Optional hydraulic under-bed storage lift', 'Two floating walnut nightstands included', 'Custom headboard height & wall-span sizing'],
  },
  {
    id: 'victoria-executive-desk-credenza',
    slug: 'victoria-executive-desk-credenza',
    name: 'The Victoria Executive Desk & Credenza',
    category: 'office',
    categoryLabel: 'Executive Office',
    price: 980000,
    shortDescription: 'American Walnut veneer · Saddle leather inlay · Concealed cable ports',
    description:
      'Crafted for boardrooms, private studies, and founder suites across Victoria Island and Maitama. The sweeping American walnut desk features brushed brass structural inlays, a top-grain cognac leather writing pad, and a matching fluted rear credenza with lockable file drawers.',
    dimensions: '220 × 95 × 76 cm',
    specification: 'American Walnut & Brass',
    materials: ['American Walnut Veneer & Solid Core', 'Top-Grain Cognac Leather Mat', 'Brushed Brass Cable Grommets', 'Soft-Close German Drawer Slides'],
    materialTags: ['walnut', 'brass'],
    finishOptions: ['American Walnut / Brass', 'Seasoned Iroko / Matte Black', 'Smoked Oak / Bronze'],
    leadTime: '15–20 Business Days',
    warranty: '5-Year Structural Warranty',
    featured: true,
    image: '/src/assets/images/product_victoria_desk_1797952826337.jpg',
    gallery: [
      '/src/assets/images/product_victoria_desk_1797952826337.jpg',
      '/src/assets/images/product_walkin_wardrobe_1797952827185.jpg',
      '/src/assets/images/product_ikoyi_dining_1797952825791.jpg',
    ],
    fallbackImage: '/src/assets/images/product_victoria_desk_1797952826337.jpg',
    highlights: ['Integrated concealed power & data hub', 'Includes matching fluted rear credenza', 'Scratch-resistant satin office finish'],
  },
  {
    id: 'floor-to-ceiling-walk-in-wardrobes',
    slug: 'floor-to-ceiling-walk-in-wardrobes',
    name: 'Floor-to-Ceiling Walk-In Wardrobes',
    category: 'wardrobes',
    categoryLabel: 'Kitchen & Wardrobes',
    price: 1500000,
    isStartingPrice: true,
    shortDescription: 'Smoked glass fronts · Built-in warm LED lighting · Custom room fit',
    description:
      'Engineered to the exact millimeter of your dressing room or kitchen perimeter. Crafted from moisture-resistant seasoned Iroko and marine ply, topped with tinted bronze-framed smoked glass doors, velvet-lined watch and jewellery drawers, pull-out trouser racks, and motion-activated warm LED profiles.',
    dimensions: 'Custom Room Fit',
    specification: 'Seasoned Iroko & Smoked Glass',
    materials: ['Moisture-Resistant Marine Ply & Iroko', 'Tinted Tempered Smoked Glass', 'Hettich Soft-Close Concealed Hinges', '2700K Motion-Sensor LED Channels'],
    materialTags: ['iroko', 'brass'],
    finishOptions: ['Dark Smoked Oak / Bronze', 'Seasoned Iroko / Clear Bronze', 'Warm Ash / Matte Champagne'],
    leadTime: '21–30 Business Days',
    warranty: '5-Year Structural Warranty',
    featured: true,
    image: '/src/assets/images/product_walkin_wardrobe_1797952827185.jpg',
    gallery: [
      '/src/assets/images/product_walkin_wardrobe_1797952827185.jpg',
      '/src/assets/images/product_eko_bedframe_1797952826115.jpg',
      '/src/assets/images/product_victoria_desk_1797952826337.jpg',
    ],
    fallbackImage: '/src/assets/images/product_walkin_wardrobe_1797952827185.jpg',
    highlights: ['On-site laser measurement included', 'Velvet watch, tie, and jewellery trays', 'Optional custom kitchen island pairing'],
  },
  {
    id: 'marble-brass-nesting-tables',
    slug: 'marble-brass-nesting-tables',
    name: 'Marble & Brass Nesting Tables',
    category: 'living',
    categoryLabel: 'Living Room',
    price: 380000,
    shortDescription: 'Natural honed marble slab · Electroplated brass frame · 2-piece set',
    description:
      'A refined pair of interlocking coffee tables balancing organic veined marble against clean cylindrical brushed-brass bases and solid Nigerian teak accents. Sealed with an invisible stain-guard coat so they stay effortlessly luminous through daily entertaining.',
    dimensions: '90 × 90 × 45 cm (2-Piece Set)',
    specification: 'Marble, Brass & Teak',
    materials: ['Natural Honed Marble Slab', 'Anti-Rust Electroplated Brass Frame', 'Solid Nigerian Teak Lower Accent', 'Invisible Stain-Guard Sealer'],
    materialTags: ['brass', 'teak'],
    finishOptions: ['Calacatta White / Brushed Brass', 'Nero Marquina / Honey Brass', 'Travertine Beige / Bronze'],
    leadTime: '10–14 Business Days',
    warranty: '5-Year Structural Warranty',
    featured: true,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAPvAZvVW10NOz0nBqrOTURs2OMz6Z96z5-xhSoIwXE2turE6dlGIwdllzM3HdvsTWzIWf-sXogFXKtCSYkNld8ao8BKOqm1GHKP8qxdOggB1qi3hX5oJ_9vPTwbrfWXXHtWbQvKYHbLwrPXTQLmWar90sowILEJN-HxcBk6D53DeytZnTymx3m154eeeN3ZHSKhpnPfzHFfjTGIuDTKYW6E1qkdqAksi4omj_UHZo',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAPvAZvVW10NOz0nBqrOTURs2OMz6Z96z5-xhSoIwXE2turE6dlGIwdllzM3HdvsTWzIWf-sXogFXKtCSYkNld8ao8BKOqm1GHKP8qxdOggB1qi3hX5oJ_9vPTwbrfWXXHtWbQvKYHbLwrPXTQLmWar90sowILEJN-HxcBk6D53DeytZnTymx3m154eeeN3ZHSKhpnPfzHFfjTGIuDTKYW6E1qkdqAksi4omj_UHZo',
      '/src/assets/images/hero_lagos_penthouse_1797952823818.jpg',
      '/src/assets/images/product_lekki_sectional_1797952825283.jpg',
    ],
    fallbackImage: '/src/assets/images/hero_lagos_penthouse_1797952823818.jpg',
    highlights: ['Two overlapping cylindrical tables', 'Stain-guard sealed stone surface', 'Floor-protective felt base glides'],
  },
  {
    id: 'maitama-fluted-kitchen-cabinetry',
    slug: 'maitama-fluted-kitchen-cabinetry',
    name: 'The Maitama Fluted Kitchen Suite',
    category: 'wardrobes',
    categoryLabel: 'Kitchen & Wardrobes',
    price: 3400000,
    isStartingPrice: true,
    shortDescription: 'Moisture-proof marine ply · Quartz countertop prep · Brass hardware',
    description:
      'Built to handle the rhythm of Nigerian cooking without sacrificing architectural calm. Features fluted hardwood island cladding, soft-close concealed larder units, deep pot drawers, and precision cut-outs tailored for built-in ovens, hobs, and integrated extractors.',
    dimensions: 'Custom Kitchen Layout',
    specification: 'Marine Ply, Teak & Brass',
    materials: ['18mm Marine Grade Plywood Carcass', 'Solid Teak Fluted Island Cladding', 'Blum Soft-Close Drawer Systems', 'Brushed Brass Recessed Pulls'],
    materialTags: ['teak', 'brass'],
    finishOptions: ['Matte Forest Green & Teak', 'Warm Chalk & American Walnut', 'Natural Iroko & Brushed Brass'],
    leadTime: '28–35 Business Days',
    warranty: '5-Year Structural Warranty',
    featured: false,
    image: '/src/assets/images/product_walkin_wardrobe_1797952827185.jpg',
    gallery: [
      '/src/assets/images/product_walkin_wardrobe_1797952827185.jpg',
      '/src/assets/images/product_ikoyi_dining_1797952825791.jpg',
    ],
    fallbackImage: '/src/assets/images/product_walkin_wardrobe_1797952827185.jpg',
    highlights: ['Humidity and grease resistant finishes', 'Includes 3D kitchen elevation drawings', 'Full appliance cut-out coordination'],
  },
  {
    id: 'banana-island-lounge-armchair',
    slug: 'banana-island-lounge-armchair',
    name: 'Banana Island Curved Lounge Chair',
    category: 'living',
    categoryLabel: 'Living Room',
    price: 420000,
    shortDescription: 'Sculpted solid teak arms · Ivory bouclé cushion · Ergonomic rake',
    description:
      'An understated accent chair shaped for reading corners, bedroom retreats, and private reception suites. Hand-turned Nigerian teak armrests frame a generous ivory bouclé cushion calibrated for deep, unhurried comfort.',
    dimensions: '78 × 82 × 74 cm',
    specification: 'Nigerian Teak & Bouclé',
    materials: ['Solid Hand-Shaped Nigerian Teak', 'Heavyweight Stain-Guard Bouclé', 'Webbed Hardwood Seat Deck', 'Hand-Rubbed Satin Oil Finish'],
    materialTags: ['teak', 'velvet'],
    finishOptions: ['Ivory Bouclé / Natural Teak', 'Emerald Velvet / Dark Walnut', 'Warm Sand Linen / Iroko'],
    leadTime: '10–14 Business Days',
    warranty: '5-Year Structural Warranty',
    featured: false,
    image: '/src/assets/images/hero_lagos_penthouse_1797952823818.jpg',
    gallery: [
      '/src/assets/images/hero_lagos_penthouse_1797952823818.jpg',
      '/src/assets/images/product_lekki_sectional_1797952825283.jpg',
    ],
    fallbackImage: '/src/assets/images/hero_lagos_penthouse_1797952823818.jpg',
    highlights: ['Mortise-and-tenon joinery throughout', 'Pairs seamlessly with our nesting tables', 'Ideal as a single accent or matched pair'],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getRelatedProducts(current: Product, count = 3): Product[] {
  const sameCategory = PRODUCTS.filter((p) => p.id !== current.id && p.category === current.category);
  const others = PRODUCTS.filter((p) => p.id !== current.id && p.category !== current.category);
  return [...sameCategory, ...others].slice(0, count);
}
