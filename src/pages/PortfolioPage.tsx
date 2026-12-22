import { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Star,
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  CheckCircle2,
} from 'lucide-react';
import {
  PORTFOLIO_FILTERS,
  FEATURED_CASE_STUDY,
  PROJECTS,
  type PortfolioFilter,
} from '../data/projects';
import { SafeImage } from '../components/SafeImage';
import { PageMeta } from '../components/PageMeta';
import { ScrollReveal } from '../components/ScrollReveal';
import { HeroSlideshow } from '../components/HeroSlideshow';
import { PORTFOLIO_HERO_SLIDES } from '../data/heroSlides';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState<PortfolioFilter>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.filterLocation === activeFilter);
  }, [activeFilter]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleProjects.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleProjects.length) % visibleProjects.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, visibleProjects.length]);

  const activeLightboxProject =
    lightboxIndex !== null ? visibleProjects[lightboxIndex] : null;

  return (
    <div className="bg-surface">
      <PageMeta
        title="Portfolio"
        description="Explore completed residences, penthouses, boardrooms, and custom joinery across Banana Island, Maitama Abuja, Ilorin GRA, and Lekki Phase 1."
      />

      {/* 1. Full-Width Hero Slideshow */}
      <HeroSlideshow
        variant="page"
        slides={PORTFOLIO_HERO_SLIDES}
        headline="Our Work, Your Inspiration."
        subtext="Generational woodwork, tailored joinery, and complete architectural transformations delivered across Lagos, Abuja, and Ilorin."
        actions={
          <a
            href="#portfolio-gallery"
            className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#3DDC57] text-[#1F2D2A] text-sm sm:text-base font-bold hover:brightness-95 transition-all"
          >
            <span>View Our Work</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </a>
        }
      />

      <div id="portfolio-gallery" className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-16">
        {/* 1b. Location Filter Bar */}
        <ScrollReveal variant="fade-up">
          <section className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
              <div className="lg:col-span-8 space-y-3">
                <p className="text-xs font-semibold text-on-tertiary-container tracking-wider">
                  Bespoke Nigerian Craftsmanship
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary leading-[1.12] tracking-tight">
                  Curated Portfolio &amp; Real-Life Transformations
                </h2>
              </div>
              <div className="lg:col-span-4 lg:pb-1">
                <p className="text-base text-on-surface-variant leading-relaxed">
                  Explore residential sanctuaries, executive suites, and custom joinery across Nigeria.
                </p>
              </div>
            </div>

            <div
              className="flex flex-wrap items-center gap-2.5 pt-2"
              role="group"
              aria-label="Filter portfolio by location"
            >
              {PORTFOLIO_FILTERS.map((loc) => {
                const active = activeFilter === loc;
                return (
                  <button
                    key={loc}
                    type="button"
                    onClick={() => {
                      setActiveFilter(loc);
                      setLightboxIndex(null);
                    }}
                    className={`min-h-[44px] px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-primary-container text-on-primary'
                        : 'bg-surface-container-low border border-outline-variant/70 text-on-surface-variant hover:border-primary hover:text-primary'
                    }`}
                  >
                    {loc}
                  </button>
                );
              })}
            </div>
          </section>
        </ScrollReveal>

        {/* 2. Featured Before & After Case Study */}
        <ScrollReveal variant="pop-up" threshold={0.08}>
        <section aria-labelledby="featured-case-study">
          <div className="bg-surface-container-lowest rounded-2xl border brass-hairline card-elevation overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-1.5 bg-surface-container-high p-1.5">
                <ScrollReveal variant="zoom" delayIndex={1}>
                  <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-surface-container">
                    <SafeImage
                      src={FEATURED_CASE_STUDY.beforeImage}
                      fallbackSrc={FEATURED_CASE_STUDY.beforeFallback}
                      alt="Unfinished penthouse bare concrete shell before transformation"
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-md bg-primary/90 text-white text-xs font-medium backdrop-blur-xs">
                      Before · Bare Shell
                    </span>
                  </div>
                </ScrollReveal>
                <ScrollReveal variant="zoom" delayIndex={2}>
                  <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-surface-container">
                    <SafeImage
                      src={FEATURED_CASE_STUDY.afterImage}
                      fallbackSrc={FEATURED_CASE_STUDY.afterImage}
                      alt="Completed Banana Island penthouse living room"
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-md bg-secondary text-white text-xs font-semibold">
                      After · Bespoke Serenity
                    </span>
                  </div>
                </ScrollReveal>
              </div>

              <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between gap-8">
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-on-tertiary-container tracking-wider">
                      Featured Case Study
                    </span>
                    <span className="inline-flex items-center gap-1 text-secondary">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Completed</span>
                    </span>
                  </div>
                  <h2
                    id="featured-case-study"
                    className="font-serif text-2xl sm:text-3xl font-bold text-primary leading-snug"
                  >
                    {FEATURED_CASE_STUDY.title}
                  </h2>
                  <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                    {FEATURED_CASE_STUDY.description}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-5 py-6 border-y brass-hairline text-sm">
                  <div>
                    <span className="block text-xs text-on-surface-variant">Scope</span>
                    <span className="mt-1 block font-semibold text-primary">
                      {FEATURED_CASE_STUDY.scope}
                    </span>
                  </div>
                  <div>
                    <span className="block text-xs text-on-surface-variant">Timeline</span>
                    <span className="mt-1 block font-semibold text-primary">
                      {FEATURED_CASE_STUDY.timeline}
                    </span>
                  </div>
                  <div>
                    <span className="block text-xs text-on-surface-variant">Timber</span>
                    <span className="mt-1 block text-on-surface">
                      {FEATURED_CASE_STUDY.timber}
                    </span>
                  </div>
                  <div>
                    <span className="block text-xs text-on-surface-variant">Finishes</span>
                    <span className="mt-1 block text-on-surface">
                      {FEATURED_CASE_STUDY.finishes}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={buildWhatsAppUrl(
                      "Hello Rashy Furnitures, I'd like to request a scope similar to the Banana Island Penthouse."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[48px] inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary-container text-on-primary text-sm font-semibold hover:bg-primary transition-colors"
                  >
                    <span>Request Similar Scope</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <span className="text-xs text-on-surface-variant">
                    Includes 3D walkthrough
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
        </ScrollReveal>

        {/* 3. Filterable Project Gallery with Lightbox */}
        <section className="space-y-8">
          <ScrollReveal variant="fade-up">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-on-tertiary-container tracking-wider">
                  Selected Works
                </p>
                <h2 className="font-serif text-3xl font-semibold text-primary mt-1">
                  Signature Spaces &amp; Custom Joinery
                </h2>
              </div>
              <p className="text-sm text-on-surface-variant tabular-nums">
                Showing {visibleProjects.length} curated{' '}
                {visibleProjects.length === 1 ? 'project' : 'projects'}
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleProjects.map((project, idx) => (
              <ScrollReveal key={project.id} variant="zoom" delayIndex={idx % 3} className="h-full">
                <article
                  onClick={() => setLightboxIndex(idx)}
                  className="h-full group cursor-pointer bg-surface-container-lowest rounded-xl border brass-hairline card-elevation overflow-hidden flex flex-col"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-surface-container">
                    <SafeImage
                      src={project.image}
                      fallbackSrc={project.fallbackImage}
                      alt={`${project.title} in ${project.location}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="sr-only">Open full view</span>
                    <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/25 transition-colors flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity w-11 h-11 rounded-full bg-surface-container-lowest/95 text-primary flex items-center justify-center shadow-lg">
                        <Maximize2 className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                  <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-semibold text-secondary">
                        {project.location}
                      </p>
                      <h3 className="font-serif text-xl font-semibold text-primary mt-1 group-hover:text-secondary transition-colors">
                        {project.title}
                      </h3>
                    </div>
                    <div className="grid grid-cols-2 gap-4 pt-3 border-t brass-hairline text-xs">
                      <div>
                        <span className="block text-on-surface-variant">Materials</span>
                        <span className="text-primary font-medium mt-0.5 block">
                          {project.materials}
                        </span>
                      </div>
                      <div>
                        <span className="block text-on-surface-variant">
                          {project.scopeLabel}
                        </span>
                        <span className="text-primary font-medium mt-0.5 block">
                          {project.scopeOrTurnaround}
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* 4. Testimonial Strip & CTA */}
        <ScrollReveal variant="pop-up">
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 bg-surface-container-low rounded-2xl p-8 sm:p-10 border brass-hairline flex flex-col justify-between gap-6">
              <div className="flex items-center gap-0.5 text-secondary" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-secondary" />
                ))}
              </div>
              <blockquote className="font-serif text-xl sm:text-2xl text-primary italic leading-relaxed">
                “Rashy Furnitures delivered our Banana Island penthouse ahead of schedule. The precision of the Iroko joinery and the warmth of the living space exceeded every expectation.”
              </blockquote>
              <div className="flex items-center justify-between pt-4 border-t brass-hairline">
                <div>
                  <p className="text-sm font-semibold text-primary">
                    Engr. Babatunde Adebayo
                  </p>
                  <p className="text-xs text-on-surface-variant">
                    Penthouse Owner · Banana Island, Lagos
                  </p>
                </div>
                <span className="text-xs font-semibold text-on-tertiary-container">
                  Verified Client
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 bg-primary-container text-on-primary rounded-2xl p-8 sm:p-10 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <p className="text-xs font-semibold text-secondary-fixed tracking-wider">
                  Bespoke Consultation
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                  Start Your Transformation
                </h2>
                <p className="text-sm sm:text-base text-primary-fixed-dim leading-relaxed">
                  Book a private site measurement or showroom visit in Lagos, Abuja, or Ilorin. Receive a tailored 3D concept and material board.
                </p>
              </div>
              <Link
                to="/contact"
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-secondary-fixed text-on-secondary-fixed text-sm font-semibold hover:bg-secondary-fixed-dim transition-colors w-full sm:w-fit"
              >
                <span>Book Free Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </section>
        </ScrollReveal>
      </div>

      {/* Lightbox Modal */}
      {activeLightboxProject && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[90] bg-primary/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8 animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxProject.title}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-surface-container-lowest rounded-2xl overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close gallery viewer"
              className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-primary/80 text-white flex items-center justify-center hover:bg-primary transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="lg:col-span-8 relative bg-primary aspect-[4/3] lg:aspect-auto lg:min-h-[460px]">
              <SafeImage
                src={activeLightboxProject.image}
                fallbackSrc={activeLightboxProject.fallbackImage}
                alt={activeLightboxProject.title}
                className="w-full h-full object-cover"
              />
              {visibleProjects.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + visibleProjects.length) %
                          visibleProjects.length
                      )
                    }
                    aria-label="Previous project"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-surface-container-lowest/90 text-primary flex items-center justify-center hover:bg-white transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % visibleProjects.length)
                    }
                    aria-label="Next project"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-surface-container-lowest/90 text-primary flex items-center justify-center hover:bg-white transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <p className="text-xs font-semibold text-secondary">
                  {activeLightboxProject.location}
                </p>
                <h3 className="font-serif text-2xl font-bold text-primary leading-snug">
                  {activeLightboxProject.title}
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {activeLightboxProject.description}
                </p>
              </div>
              <div className="space-y-4">
                <div className="pt-4 border-t brass-hairline grid grid-cols-1 gap-3 text-xs">
                  <div>
                    <span className="text-on-surface-variant block">Materials</span>
                    <span className="font-semibold text-primary">
                      {activeLightboxProject.materials}
                    </span>
                  </div>
                  <div>
                    <span className="text-on-surface-variant block">
                      {activeLightboxProject.scopeLabel}
                    </span>
                    <span className="font-semibold text-primary">
                      {activeLightboxProject.scopeOrTurnaround}
                    </span>
                  </div>
                </div>
                <a
                  href={buildWhatsAppUrl(
                    `Hello Rashy Furnitures, I love the "${activeLightboxProject.title}" project and would like a similar quote.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-secondary text-on-secondary text-xs font-semibold hover:bg-on-secondary-fixed-variant transition-colors"
                >
                  <span>Enquire About This Project</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
