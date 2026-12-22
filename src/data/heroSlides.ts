export interface HeroSlide {
  photoId: string;
  fallbackSrc: string;
  alt: string;
}

export function buildUnsplashUrl(photoId: string, width: 800 | 1200 | 1920): string {
  return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${width}&q=70`;
}

export function buildUnsplashSrcSet(photoId: string): string {
  return `${buildUnsplashUrl(photoId, 800)} 800w, ${buildUnsplashUrl(photoId, 1200)} 1200w, ${buildUnsplashUrl(photoId, 1920)} 1920w`;
}

export const HOME_HERO_SLIDES: HeroSlide[] = [
  {
    photoId: 'photo-1600210492486-724fe5c67fb0',
    fallbackSrc: '/src/assets/images/hero_modern_wood_living_1797953178801.jpg',
    alt: 'Modern living room with plush sofa, warm wood accents, and natural daylight',
  },
  {
    photoId: 'photo-1616594039964-ae9021a400a0',
    fallbackSrc: '/src/assets/images/product_eko_bedframe_1797952826115.jpg',
    alt: 'Cosy contemporary bedroom with upholstered bed and warm ambient lighting',
  },
  {
    photoId: 'photo-1617806118233-18e1de247200',
    fallbackSrc: '/src/assets/images/product_ikoyi_dining_1797952825791.jpg',
    alt: 'Elegant dining room set with crafted wooden table and pendant lighting',
  },
  {
    photoId: 'photo-1556911220-bff31c812dba',
    fallbackSrc: '/src/assets/images/product_walkin_wardrobe_1797952827185.jpg',
    alt: 'Custom built-in kitchen cabinetry with clean modern lines and warm wood finishes',
  },
  {
    photoId: 'photo-1518455027359-f3f8164ba6bd',
    fallbackSrc: '/src/assets/images/product_victoria_desk_1797952826337.jpg',
    alt: 'Stylish home office featuring a handcrafted wooden desk and sunlit workspace',
  },
];

export const FURNITURE_HERO_SLIDES: HeroSlide[] = [
  {
    photoId: 'photo-1540574163026-643ea20ade25',
    fallbackSrc: '/src/assets/images/product_lekki_sectional_1797952825283.jpg',
    alt: 'Handcrafted contemporary sofa showcasing tailored upholstery and hardwood framing',
  },
  {
    photoId: 'photo-1586023492125-27b2c045efd7',
    fallbackSrc: '/src/assets/images/hero_modern_wood_living_1797953178801.jpg',
    alt: 'Sculpted accent armchair paired with warm minimalist wood furniture',
  },
  {
    photoId: 'photo-1540518614846-7eded433c457',
    fallbackSrc: '/src/assets/images/product_eko_bedframe_1797952826115.jpg',
    alt: 'Custom-made bedroom suite featuring solid timber bedframe and plush textiles',
  },
  {
    photoId: 'photo-1598928387577-d49b6d399110',
    fallbackSrc: '/src/assets/images/product_ikoyi_dining_1797952825791.jpg',
    alt: 'Bright living room furnished with custom sofa and crafted wooden tables',
  },
  {
    photoId: 'photo-1524758631624-e2822e304c36',
    fallbackSrc: '/src/assets/images/product_victoria_desk_1797952826337.jpg',
    alt: 'Minimalist wooden desk and bespoke lounge seating in warm daylight',
  },
];

export const INTERIOR_HERO_SLIDES: HeroSlide[] = [
  {
    photoId: 'photo-1618221195710-dd6b41faaea6',
    fallbackSrc: '/src/assets/images/hero_lagos_penthouse_1797952823818.jpg',
    alt: 'Finished modern living room interior with curated lighting and bespoke seating',
  },
  {
    photoId: 'photo-1615873968403-89e068629265',
    fallbackSrc: '/src/assets/images/hero_modern_wood_living_1797953178801.jpg',
    alt: 'Curated residential interior combining warm tones, wood, and soft textiles',
  },
  {
    photoId: 'photo-1616486338812-3dadae4b4ace',
    fallbackSrc: '/src/assets/images/product_lekki_sectional_1797952825283.jpg',
    alt: 'Minimalist open living space styled with tailored furnishings',
  },
  {
    photoId: 'photo-1505691938895-1758d7feb511',
    fallbackSrc: '/src/assets/images/product_eko_bedframe_1797952826115.jpg',
    alt: 'Sunlit apartment suite featuring bespoke interior decoration',
  },
  {
    photoId: 'photo-1560448204-e02f11c3d0e2',
    fallbackSrc: '/src/assets/images/product_walkin_wardrobe_1797952827185.jpg',
    alt: 'Turnkey contemporary interior designed for comfort and permanence',
  },
];

export const PORTFOLIO_HERO_SLIDES: HeroSlide[] = [
  {
    photoId: 'photo-1600585154340-be6161a56a0c',
    fallbackSrc: '/src/assets/images/hero_lagos_penthouse_1797952823818.jpg',
    alt: 'Completed contemporary residence featuring architectural glass and bespoke woodwork',
  },
  {
    photoId: 'photo-1600607687939-ce8a6c25118c',
    fallbackSrc: '/src/assets/images/hero_modern_wood_living_1797953178801.jpg',
    alt: 'Luxury finished living space from the Rashy interior portfolio',
  },
  {
    photoId: 'photo-1600566752355-35792bedcfea',
    fallbackSrc: '/src/assets/images/product_ikoyi_dining_1797952825791.jpg',
    alt: 'Completed modern home interior showcasing tailored joinery',
  },
  {
    photoId: 'photo-1598928506311-c55ded91a20c',
    fallbackSrc: '/src/assets/images/product_lekki_sectional_1797952825283.jpg',
    alt: 'Styled residential living suite completed by Rashy Furnitures',
  },
  {
    photoId: 'photo-1617806118233-18e1de247200',
    fallbackSrc: '/src/assets/images/product_ikoyi_dining_1797952825791.jpg',
    alt: 'Finished luxury dining room with solid timber table and warm pendants',
  },
];

export const ABOUT_HERO_SLIDES: HeroSlide[] = [
  {
    photoId: 'photo-1616486338812-3dadae4b4ace',
    fallbackSrc: '/src/assets/images/product_ikoyi_dining_1797952825791.jpg',
    alt: 'Warm crafted interior embodying Rashy Furnitures design heritage',
  },
  {
    photoId: 'photo-1497366216548-37526070297c',
    fallbackSrc: '/src/assets/images/product_victoria_desk_1797952826337.jpg',
    alt: 'Bright contemporary design studio and client consultation space',
  },
  {
    photoId: 'photo-1600210492486-724fe5c67fb0',
    fallbackSrc: '/src/assets/images/hero_modern_wood_living_1797953178801.jpg',
    alt: 'Signature living space furnished with custom Nigerian hardwoods',
  },
  {
    photoId: 'photo-1556911220-bff31c812dba',
    fallbackSrc: '/src/assets/images/product_walkin_wardrobe_1797952827185.jpg',
    alt: 'Precision-fitted modern kitchen cabinetry built by Rashy joiners',
  },
  {
    photoId: 'photo-1586023492125-27b2c045efd7',
    fallbackSrc: '/src/assets/images/product_lekki_sectional_1797952825283.jpg',
    alt: 'Handcrafted accent furniture piece in natural studio daylight',
  },
];

export const CONTACT_HERO_SLIDES: HeroSlide[] = [
  {
    photoId: 'photo-1497366216548-37526070297c',
    fallbackSrc: '/src/assets/images/product_victoria_desk_1797952826337.jpg',
    alt: 'Welcoming interior design studio prepared for client consultations',
  },
  {
    photoId: 'photo-1524758631624-e2822e304c36',
    fallbackSrc: '/src/assets/images/hero_modern_wood_living_1797953178801.jpg',
    alt: 'Modern consultation lounge featuring warm timber finishes',
  },
  {
    photoId: 'photo-1518455027359-f3f8164ba6bd',
    fallbackSrc: '/src/assets/images/product_victoria_desk_1797952826337.jpg',
    alt: 'Architectural workspace where custom furniture briefs come to life',
  },
  {
    photoId: 'photo-1618221195710-dd6b41faaea6',
    fallbackSrc: '/src/assets/images/hero_lagos_penthouse_1797952823818.jpg',
    alt: 'Curated showroom living space illustrating Rashy craftsmanship',
  },
  {
    photoId: 'photo-1505691938895-1758d7feb511',
    fallbackSrc: '/src/assets/images/product_eko_bedframe_1797952826115.jpg',
    alt: 'Warm sunlit residential suite styled by our interior architects',
  },
];
