import { useState, useMemo } from 'react';
import { Search, MessageCircle, SlidersHorizontal, X } from 'lucide-react';
import {
  PRODUCTS,
  PRODUCT_CATEGORIES,
  MATERIAL_FILTERS,
  type ProductCategory,
  type MaterialTag,
} from '../data/products';
import { MATERIAL_SWATCHES } from '../data/siteConfig';
import { ProductCard } from '../components/ProductCard';
import { SafeImage } from '../components/SafeImage';
import { PageMeta } from '../components/PageMeta';
import { ScrollReveal } from '../components/ScrollReveal';
import { HeroSlideshow } from '../components/HeroSlideshow';
import { FURNITURE_HERO_SLIDES } from '../data/heroSlides';
import { buildWhatsAppUrl } from '../utils/whatsapp';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name';

export function FurniturePage() {
  const [activeCategory, setActiveCategory] = useState<'all' | ProductCategory>('all');
  const [activeMaterial, setActiveMaterial] = useState<'all' | MaterialTag>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [selectedSwatch, setSelectedSwatch] = useState(MATERIAL_SWATCHES[0].id);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const matchCat = activeCategory === 'all' || p.category === activeCategory;
      const matchMat =
        activeMaterial === 'all' || p.materialTags.includes(activeMaterial);
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.specification.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q);
      return matchCat && matchMat && matchQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (sortBy === 'name') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [activeCategory, activeMaterial, searchQuery, sortBy]);

  const resetFilters = () => {
    setActiveCategory('all');
    setActiveMaterial('all');
    setSearchQuery('');
    setSortBy('featured');
  };

  return (
    <div className="flex flex-col w-full bg-surface">
      <PageMeta
        title="Furniture Catalogue"
        description="Browse custom-made sofas, solid teak dining suites, walnut executive desks, master bedframes, and walk-in wardrobes handcrafted in Nigeria."
      />

      {/* 1. Full-Width Hero Slideshow */}
      <HeroSlideshow
        variant="page"
        slides={FURNITURE_HERO_SLIDES}
        headline="Furniture Built to Last."
        subtext="Custom-made sofas, dining suites, beds, and wardrobes handcrafted from kiln-dried hardwood to fit your exact dimensions."
        actions={
          <a
            href="#catalogue-filters"
            className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-7 py-3 rounded-full bg-[#3DDC57] text-[#1F2D2A] text-sm sm:text-base font-bold hover:brightness-95 transition-all"
          >
            Browse Collection
          </a>
        }
      />

      {/* 1b. Craftsmanship Introduction */}
      <section className="relative bg-surface pt-12 pb-14 lg:pt-16 lg:pb-16 border-b brass-hairline">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <ScrollReveal variant="fade-up" className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold text-on-tertiary-container tracking-wider">
                Bespoke Nigerian Joinery &amp; Upholstery
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary leading-[1.12] tracking-tight">
                Bespoke Furniture, Handcrafted to Your Dimensions
              </h2>
              <p className="text-base sm:text-lg text-on-surface-variant max-w-2xl leading-relaxed">
                Inspired by you, designed by Rashy. Every silhouette is tailored in our Lagos and Ilorin workshops using kiln-dried hardwood, architectural brass, and imported upholstery.
              </p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs sm:text-sm font-medium text-primary">
                <span>Kiln-Dried Iroko &amp; Teak</span>
                <span className="text-on-tertiary-container" aria-hidden="true">·</span>
                <span>Turkish Velvet &amp; Full-Grain Leather</span>
                <span className="text-on-tertiary-container" aria-hidden="true">·</span>
                <span>Custom Room Sizing</span>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="pop-up" delayIndex={1} className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden bg-surface-container-lowest p-2.5 border brass-hairline card-elevation">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-surface-container">
                  <SafeImage
                    src="/src/assets/images/product_lekki_sectional_1797952825283.jpg"
                    alt="Signature emerald velvet sectional sofa by Rashy Furnitures"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="mt-2.5 px-3 py-2 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-on-surface-variant">Signature Collection</p>
                    <p className="text-sm font-semibold text-primary">
                      Architectural Series
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-secondary">
                    Made to Order
                  </span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 2. Interactive Filter Bar: Categories, Materials, Search & Sort */}
      <section id="catalogue-filters" className="bg-surface-container-low py-6 border-b brass-hairline">
        <ScrollReveal variant="fade-up" className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          {/* Category Tabs & Search/Sort Row */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div
              className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
              role="tablist"
              aria-label="Furniture Categories"
            >
              {PRODUCT_CATEGORIES.map((cat) => {
                const active = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`min-h-[44px] px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'bg-primary-container text-on-primary'
                        : 'bg-surface-container-lowest text-on-surface-variant border border-outline-variant/60 hover:text-primary'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <div className="relative flex-1 sm:w-64">
                <Search className="w-4 h-4 text-outline absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search furniture..."
                  aria-label="Search furniture catalogue"
                  className="w-full min-h-[44px] pl-10 pr-8 py-2 rounded-lg bg-surface-container-lowest border border-outline-variant/60 text-sm text-primary focus:border-secondary transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-outline hover:text-primary"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <SlidersHorizontal className="w-4 h-4 text-on-surface-variant shrink-0 hidden sm:block" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  aria-label="Sort furniture"
                  className="min-h-[44px] w-full sm:w-auto px-3 py-2 rounded-lg bg-surface-container-lowest border border-outline-variant/60 text-sm text-primary focus:border-secondary transition-colors"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="name">Name: A–Z</option>
                </select>
              </div>
            </div>
          </div>

          {/* Material Filter Row + Result Count */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              <span className="text-xs font-medium text-on-surface-variant whitespace-nowrap mr-1">
                Timber &amp; Finish:
              </span>
              {MATERIAL_FILTERS.map((mat) => {
                const active = activeMaterial === mat.id;
                return (
                  <button
                    key={mat.id}
                    type="button"
                    onClick={() => setActiveMaterial(mat.id)}
                    className={`min-h-[44px] md:min-h-[36px] px-3.5 py-1 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'bg-primary-container text-on-primary'
                        : 'bg-surface-container-lowest text-on-surface-variant border border-outline-variant/60 hover:border-on-tertiary-container hover:text-primary'
                    }`}
                  >
                    {mat.label}
                  </button>
                );
              })}
            </div>
            <p className="text-xs sm:text-sm text-on-surface-variant whitespace-nowrap tabular-nums">
              Showing <span className="font-semibold text-primary">{filteredProducts.length}</span>{' '}
              bespoke {filteredProducts.length === 1 ? 'piece' : 'pieces'}
            </p>
          </div>
        </ScrollReveal>
      </section>

      {/* 3. Product Grid */}
      <section className="py-14 lg:py-16 bg-surface">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          {filteredProducts.length === 0 ? (
            <div className="py-20 text-center max-w-md mx-auto">
              <h2 className="font-serif text-2xl font-semibold text-primary">
                No matching pieces found
              </h2>
              <p className="text-sm text-on-surface-variant mt-2">
                Try adjusting your search or clearing the active filters. Looking for something custom? We can build any design from a reference photo.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 px-6 py-2.5 rounded-lg bg-primary-container text-on-primary text-sm font-semibold hover:bg-primary transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {filteredProducts.map((product, idx) => (
                <ScrollReveal key={product.id} variant="pop-up" delayIndex={idx % 3} className="h-full">
                  <ProductCard product={product} variant="portrait" />
                </ScrollReveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. Material & Swatch Library */}
      <section className="py-16 bg-surface-container-low border-t brass-hairline">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <ScrollReveal variant="fade-up">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-on-tertiary-container tracking-wider">
                  Material Library
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-primary">
                  Custom Timber &amp; Fabric Swatches
                </h2>
                <p className="text-sm sm:text-base text-on-surface-variant max-w-2xl">
                  Select your preferred hardwood species and upholstery finish. Physical sample boxes are available for Lagos, Abuja, and Ilorin consultations.
                </p>
              </div>
              <span className="text-xs font-semibold text-primary">
                4 Signature Finishes
              </span>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {MATERIAL_SWATCHES.map((swatch, idx) => {
              const active = selectedSwatch === swatch.id;
              return (
                <ScrollReveal key={swatch.id} variant="pop-up" delayIndex={idx} className="h-full">
                  <button
                    type="button"
                    onClick={() => setSelectedSwatch(swatch.id)}
                    className={`w-full h-full text-left bg-surface-container-lowest rounded-xl p-4 transition-all card-elevation ${
                      active
                        ? 'border-2 border-on-tertiary-container'
                        : 'border brass-hairline hover:border-on-tertiary-container/60'
                    }`}
                  >
                    <div className="aspect-[4/3] w-full rounded-lg overflow-hidden mb-4 bg-surface-container">
                      <SafeImage
                        src={swatch.image}
                        alt={swatch.name}
                        accentColor={swatch.colorHex}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-semibold text-primary">{swatch.name}</h3>
                      <span
                        className="w-4 h-4 rounded-full border border-outline-variant/60 shrink-0"
                        style={{ backgroundColor: swatch.colorHex }}
                        aria-hidden="true"
                      />
                    </div>
                    <p className="text-xs text-on-surface-variant mt-1.5 leading-relaxed">
                      {swatch.description}
                    </p>
                    <p className="text-[11px] font-medium text-on-tertiary-container mt-2">
                      {swatch.grainNote}
                    </p>
                  </button>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Custom Order CTA Banner */}
      <section className="py-16 bg-primary-container text-on-primary">
        <ScrollReveal variant="pop-up" className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-on-tertiary-container/30 p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 bg-primary/40">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-semibold text-secondary-fixed tracking-wider">
                Bespoke Commissioning
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight">
                Need Custom Dimensions for Your Space?
              </h2>
              <p className="text-base text-primary-fixed-dim leading-relaxed">
                Send your room measurements or architectural floor plan on WhatsApp. Our master joiners will prepare a tailored timber, fabric, and pricing schedule within 24 hours.
              </p>
            </div>
            <a
              href={buildWhatsAppUrl(
                "Hello Rashy Furnitures, I'd like to commission a custom-sized furniture piece."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[52px] inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-lg bg-secondary-fixed text-on-secondary-fixed text-sm font-semibold hover:bg-secondary-fixed-dim transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Start Custom Order on WhatsApp</span>
            </a>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
