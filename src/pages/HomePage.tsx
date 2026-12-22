import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Armchair,
  Compass,
  Building2,
  Wrench,
  Star,
  Trees,
  Ruler,
  Clock,
  Wallet,
  ShieldCheck,
  Palette,
  Phone,
  Hammer,
  MessageCircle,
} from 'lucide-react';
import { TESTIMONIALS } from '../data/siteConfig';
import { PRODUCTS, PRODUCT_CATEGORIES, type ProductCategory } from '../data/products';
import { HOME_SERVICES, PROCESS_STEPS, WHY_CHOOSE_PILLARS } from '../data/services';
import { FEATURED_CASE_STUDY, PROJECTS } from '../data/projects';
import { ProductCard } from '../components/ProductCard';
import { QuoteForm } from '../components/QuoteForm';
import { SafeImage } from '../components/SafeImage';
import { PageMeta } from '../components/PageMeta';
import { HeroSlideshow } from '../components/HeroSlideshow';
import { ScrollReveal } from '../components/ScrollReveal';
import { HOME_HERO_SLIDES } from '../data/heroSlides';
import { buildWhatsAppUrl, DISPLAY_PHONE_INTL } from '../utils/whatsapp';

const SERVICE_ICONS = {
  armchair: Armchair,
  compass: Compass,
  building: Building2,
  wrench: Wrench,
};

const PILLAR_ICONS = {
  trees: Trees,
  ruler: Ruler,
  clock: Clock,
  wallet: Wallet,
  shield: ShieldCheck,
  palette: Palette,
};

export function HomePage() {
  const [activeCategory, setActiveCategory] = useState<'all' | ProductCategory>('all');

  const filteredProducts = useMemo(() => {
    const base = PRODUCTS.filter((p) => p.featured || activeCategory !== 'all');
    if (activeCategory === 'all') return PRODUCTS.filter((p) => p.featured).slice(0, 6);
    return base.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="flex flex-col w-full">
      <PageMeta
        title="Bespoke Furniture & Interior Design"
        description="Inspired by you, designed by Rashy. Custom-made furniture and turnkey interior decoration across Lagos, Abuja, Ilorin, and Port Harcourt."
      />

      {/* 1. HERO SECTION */}
      <HeroSlideshow
        variant="home"
        slides={HOME_HERO_SLIDES}
        badge={
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[rgba(10,24,22,0.65)] backdrop-blur-md border border-white/15 text-white text-xs sm:text-sm font-medium">
            <Hammer className="w-3.5 h-3.5 text-[#3DDC57] shrink-0" />
            <span>Custom-Made Furniture</span>
          </div>
        }
        headline="Furniture and Interiors, Designed Around You."
        subtext="Custom-made furniture and complete interior decoration for homes, offices and events."
        actions={
          <>
            <a
              href={buildWhatsAppUrl(
                "Hello Rashy Furnitures, I'd like to get a free quote for custom furniture or interior design."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto min-h-[54px] inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#3DDC57] text-[#1F2D2A] text-base font-bold hover:brightness-95 transition-all shadow-[0_12px_28px_-6px_rgba(61,220,87,0.4)] hover:-translate-y-0.5"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>Get a Free Quote</span>
            </a>
            <Link
              to="/portfolio"
              className="w-full sm:w-auto min-h-[54px] inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full border-2 border-white text-white text-base font-semibold hover:bg-white hover:text-[#1F2D2A] transition-all"
            >
              <span>View Our Work</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </Link>
          </>
        }
      />

      {/* 2. BESPOKE SERVICES */}
      <section className="w-full py-16 lg:py-24 bg-surface">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal variant="fade-up">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <div>
                <p className="text-xs font-semibold text-secondary tracking-wider">
                  Artisanal Specializations
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-primary mt-1.5 tracking-tight">
                  Our Bespoke Services
                </h2>
              </div>
              <p className="text-sm sm:text-base text-on-surface-variant max-w-md leading-relaxed">
                End-to-end craftsmanship tailored to your space, aesthetic nuances, and distinct lifestyle rituals.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOME_SERVICES.map((service, idx) => {
              const Icon = SERVICE_ICONS[service.icon];
              return (
                <ScrollReveal key={service.id} variant="pop-up" delayIndex={idx} className="h-full">
                  <Link
                    to={service.id === 'custom-furniture' ? '/furniture' : '/interior-design'}
                    className="h-full bg-surface-container-lowest p-7 rounded-2xl border brass-hairline card-elevation flex flex-col justify-between group"
                  >
                    <div>
                      <div className="w-12 h-12 rounded-xl bg-surface-container flex items-center justify-center text-primary group-hover:bg-primary-container group-hover:text-secondary-fixed transition-colors mb-6">
                        <Icon className="w-5 h-5" strokeWidth={1.7} />
                      </div>
                      <h3 className="text-lg font-semibold text-primary mb-2.5">
                        {service.title}
                      </h3>
                      <p className="text-sm text-on-surface-variant leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                    <div className="pt-6 mt-6 border-t brass-hairline flex items-center gap-1.5 text-secondary text-sm font-semibold">
                      <span>{service.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. SIGNATURE COLLECTIONS */}
      <section className="w-full py-16 lg:py-24 bg-surface-container-low border-y brass-hairline">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal variant="fade-up">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-semibold text-secondary tracking-wider">
                  Curated Catalogue
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-primary mt-1.5 tracking-tight">
                  Signature Collections
                </h2>
              </div>
              <p className="text-sm sm:text-base text-on-surface-variant max-w-sm">
                Every piece is built to order. Custom timber, fabric textures, and exact room dimensions are supported.
              </p>
            </div>
          </ScrollReveal>

          {/* Interactive Category Filter Tabs */}
          <ScrollReveal variant="fade-up" delayIndex={1}>
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-8">
              {PRODUCT_CATEGORIES.map((cat) => {
                const active = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`min-h-[44px] px-5 py-2 rounded-full text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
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
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredProducts.map((product, idx) => (
              <ScrollReveal key={product.id} variant="pop-up" delayIndex={idx % 3} className="h-full">
                <ProductCard product={product} />
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal variant="fade-up" className="mt-10 text-center">
            <Link
              to="/furniture"
              className="min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3 rounded-lg bg-primary-container text-on-primary text-sm font-semibold hover:bg-primary transition-colors"
            >
              <span>Explore Full Catalogue ({PRODUCTS.length} Pieces)</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* 4. HOW IT WORKS */}
      <section className="w-full py-16 lg:py-24 bg-surface">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal variant="fade-up">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <p className="text-xs font-semibold text-secondary tracking-wider">
                The Atelier Process
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-primary mt-1.5 tracking-tight">
                Inspired by You, Designed by Rashy
              </h2>
              <p className="text-sm sm:text-base text-on-surface-variant mt-3">
                From an initial reference photo or rough sketch to a handcrafted masterpiece installed in your home.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PROCESS_STEPS.map((step, index) => (
              <ScrollReveal key={step.number} variant="pop-up" delayIndex={index}>
                <div className="flex flex-col items-start">
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center font-serif text-xl font-bold mb-5 ${
                      index === PROCESS_STEPS.length - 1
                        ? 'bg-secondary text-on-secondary'
                        : 'bg-primary-container text-secondary-fixed'
                    }`}
                  >
                    {step.number}
                  </div>
                  <h3 className="text-lg font-semibold text-primary mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PORTFOLIO & BEFORE-AND-AFTER SHOWCASE */}
      <section
        id="portfolio-section"
        className="w-full py-16 lg:py-24 bg-surface-container border-y brass-hairline"
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal variant="fade-up">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-semibold text-secondary tracking-wider">
                  Completed Commissions
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-primary mt-1.5 tracking-tight">
                  Curated Portfolio
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-on-surface-variant">
                <span>Banana Island</span>
                <span aria-hidden="true">·</span>
                <span>Maitama Abuja</span>
                <span aria-hidden="true">·</span>
                <span>Lekki Phase 1</span>
                <span aria-hidden="true">·</span>
                <span>Ilorin GRA</span>
              </div>
            </div>
          </ScrollReveal>

          {/* Before & After Feature Card */}
          <ScrollReveal variant="pop-up" threshold={0.08} className="mb-10">
            <div className="bg-surface-container-lowest rounded-2xl p-6 sm:p-8 lg:p-10 border brass-hairline card-elevation">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 space-y-5">
                  <p className="text-xs font-semibold text-on-tertiary-container tracking-wider">
                    Featured Transformation
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-primary leading-snug">
                    {FEATURED_CASE_STUDY.title}
                  </h3>
                  <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                    {FEATURED_CASE_STUDY.description}
                  </p>
                  <div className="grid grid-cols-2 gap-4 pt-2 border-t brass-hairline">
                    <div>
                      <span className="text-xs text-on-surface-variant block">Scope</span>
                      <span className="text-sm font-semibold text-primary mt-0.5 block">
                        {FEATURED_CASE_STUDY.scope}
                      </span>
                    </div>
                    <div>
                      <span className="text-xs text-on-surface-variant block">Timeline</span>
                      <span className="text-sm font-semibold text-primary mt-0.5 block">
                        {FEATURED_CASE_STUDY.timeline}
                      </span>
                    </div>
                  </div>
                  <Link
                    to="/portfolio"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-secondary hover:text-on-secondary-fixed-variant transition-colors"
                  >
                    <span>View full portfolio</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <ScrollReveal variant="zoom" delayIndex={1}>
                    <div className="relative rounded-xl overflow-hidden aspect-[4/5] bg-surface-container">
                      <SafeImage
                        src={FEATURED_CASE_STUDY.beforeImage}
                        fallbackSrc={FEATURED_CASE_STUDY.beforeFallback}
                        alt="Bare concrete penthouse shell before renovation"
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute bottom-3 left-3 px-3 py-1 rounded-md bg-primary/85 text-white text-xs font-medium backdrop-blur-xs">
                        Before · Bare Shell
                      </span>
                    </div>
                  </ScrollReveal>
                  <ScrollReveal variant="zoom" delayIndex={2}>
                    <div className="relative rounded-xl overflow-hidden aspect-[4/5] bg-surface-container">
                      <SafeImage
                        src={FEATURED_CASE_STUDY.afterImage}
                        fallbackSrc={FEATURED_CASE_STUDY.afterImage}
                        alt="Completed Banana Island penthouse furnished by Rashy"
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute bottom-3 left-3 px-3 py-1 rounded-md bg-secondary text-white text-xs font-semibold">
                        After · Rashy Handcrafted
                      </span>
                    </div>
                  </ScrollReveal>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Recent Projects 3-Column Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROJECTS.slice(0, 3).map((project, idx) => (
              <ScrollReveal key={project.id} variant="zoom" delayIndex={idx} className="h-full">
                <Link
                  to="/portfolio"
                  className="h-full bg-surface-container-lowest rounded-xl overflow-hidden border brass-hairline card-elevation group block"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-surface-container">
                    <SafeImage
                      src={project.image}
                      fallbackSrc={project.fallbackImage}
                      alt={`${project.title} in ${project.location}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-semibold text-secondary">{project.location}</p>
                    <h4 className="font-serif text-lg font-semibold text-primary mt-1 group-hover:text-secondary transition-colors">
                      {project.title}
                    </h4>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE RASHY */}
      <section className="w-full py-16 lg:py-24 bg-surface">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal variant="fade-up">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <p className="text-xs font-semibold text-secondary tracking-wider">
                The Rashy Standard
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-primary mt-1.5 tracking-tight">
                Why Discerning Clients Trust Us
              </h2>
              <p className="text-sm sm:text-base text-on-surface-variant mt-3">
                Generational woodcraft combined with disciplined digital engineering to build pieces that outlast ordinary fast furniture.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_PILLARS.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[pillar.icon];
              return (
                <ScrollReveal key={pillar.id} variant="pop-up" delayIndex={idx % 3} className="h-full">
                  <div className="h-full p-7 rounded-2xl bg-surface-container-low border brass-hairline">
                    <div className="w-11 h-11 rounded-xl bg-primary-container text-secondary-fixed flex items-center justify-center mb-5">
                      <Icon className="w-5 h-5" strokeWidth={1.7} />
                    </div>
                    <h3 className="text-lg font-semibold text-primary mb-2">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-on-surface-variant leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS */}
      <section className="w-full py-16 lg:py-24 bg-surface-container-high border-t brass-hairline">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal variant="fade-up">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <div>
                <p className="text-xs font-semibold text-secondary tracking-wider">
                  Client Endorsements
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-primary mt-1.5 tracking-tight">
                  What Our Clients Say
                </h2>
              </div>
              <p className="text-sm text-on-surface-variant max-w-sm">
                From private residences in Ikoyi to commercial landmarks in Maitama.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, idx) => (
              <ScrollReveal key={t.id} variant="pop-up" delayIndex={idx} className="h-full">
                <figure className="h-full bg-surface-container-lowest p-7 rounded-2xl border brass-hairline flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex items-center gap-0.5 text-secondary mb-4" aria-label="5 out of 5 stars">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-secondary" />
                      ))}
                    </div>
                    <blockquote className="font-serif italic text-base sm:text-lg text-primary leading-relaxed">
                      “{t.quote}”
                    </blockquote>
                  </div>

                  <figcaption className="flex items-center gap-3 pt-4 border-t brass-hairline">
                    <div className="w-11 h-11 rounded-full bg-primary-container text-secondary-fixed font-semibold text-xs flex items-center justify-center overflow-hidden shrink-0">
                      {t.initials}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-primary">{t.author}</p>
                      <p className="text-xs text-on-surface-variant">{t.location}</p>
                    </div>
                  </figcaption>
                </figure>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. INTERACTIVE QUOTE REQUEST SECTION */}
      <section
        id="quote-section"
        className="w-full py-16 lg:py-24 bg-primary-container text-on-primary"
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <ScrollReveal variant="fade-up" className="lg:col-span-5 space-y-6">
              <p className="text-xs font-semibold text-secondary-fixed tracking-wider">
                Start Your Commission
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
                Ready to Transform Your Space?
              </h2>
              <p className="text-base text-primary-fixed-dim leading-relaxed">
                Share your brief below to receive an itemized estimate and complimentary 3D visual preview within 24 hours.
              </p>

              <div className="p-6 rounded-2xl bg-on-primary/5 border border-on-primary/10 space-y-2.5">
                <p className="text-xs font-semibold text-tertiary-fixed">
                  Prefer to chat right now?
                </p>
                <p className="text-sm text-primary-fixed-dim">
                  Send your room dimensions or inspiration photos directly via WhatsApp for an immediate reply.
                </p>
                <a
                  href={buildWhatsAppUrl(
                    "Hello Rashy Furnitures, I'd like a free quote and 3D consultation."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-base font-semibold text-secondary-fixed hover:text-white transition-colors pt-1 tabular-nums"
                >
                  <Phone className="w-4 h-4" />
                  <span>{DISPLAY_PHONE_INTL} (WhatsApp Direct)</span>
                </a>
              </div>
            </ScrollReveal>

            <ScrollReveal
              variant="pop-up"
              delayIndex={1}
              threshold={0.08}
              className="lg:col-span-7 bg-surface-container-lowest text-on-surface p-6 sm:p-8 lg:p-10 rounded-2xl shadow-2xl"
            >
              <QuoteForm />
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
