import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Box,
  ArrowDown,
  MessageCircle,
  Calendar,
  Package,
  ShieldCheck,
} from 'lucide-react';
import {
  INTERIOR_SPECIALIZATIONS,
  CURATION_STAGES,
  SPEC_LEDGER,
  PROCESS_STEPS,
} from '../data/services';
import { MATERIAL_SWATCHES } from '../data/siteConfig';
import { SafeImage } from '../components/SafeImage';
import { PageMeta } from '../components/PageMeta';
import { ScrollReveal } from '../components/ScrollReveal';
import { HeroSlideshow } from '../components/HeroSlideshow';
import { INTERIOR_HERO_SLIDES } from '../data/heroSlides';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function InteriorDesignPage() {
  const [activeStageId, setActiveStageId] = useState(CURATION_STAGES[0].id);
  const [selectedTimber, setSelectedTimber] = useState(MATERIAL_SWATCHES[0].shortLabel);

  const activeStage =
    CURATION_STAGES.find((s) => s.id === activeStageId) || CURATION_STAGES[0];

  const consultationUrl = buildWhatsAppUrl(
    "Hello Rashy Furnitures, I'd like to book a 3D interior design consultation."
  );

  return (
    <div className="bg-surface">
      <PageMeta
        title="Interior Design & Turnkey Fit-Outs"
        description="Complete interior decoration, 3D spatial visualization, and turnkey fit-outs for luxury homes, corporate offices, and hospitality spaces across Nigeria."
      />

      {/* 1. Full-Width Hero Slideshow */}
      <HeroSlideshow
        variant="page"
        slides={INTERIOR_HERO_SLIDES}
        headline="Interiors That Feel Like You."
        subtext="Tailored spatial architecture, custom hardwood joinery, and turnkey interior decoration for homes, offices, and landmark spaces."
        actions={
          <a
            href={consultationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#3DDC57] text-[#1F2D2A] text-sm sm:text-base font-bold hover:brightness-95 transition-all"
          >
            <Box className="w-4 h-4 shrink-0" />
            <span>Book a Consultation</span>
          </a>
        }
      />

      {/* 1b. Turnkey Studio Overview */}
      <section className="bg-surface-container-low border-b brass-hairline">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <ScrollReveal variant="fade-up" className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold text-on-tertiary-container tracking-wider">
              Bespoke Nigerian Architectural Curation
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary leading-[1.12] tracking-tight">
              Complete Interior Decoration &amp; Turnkey Fit-Outs
            </h2>
            <p className="text-base sm:text-lg text-on-surface-variant max-w-xl leading-relaxed">
              Tailored spatial architecture, custom hardwood joinery, and end-to-end project execution for discerning homes, corporate offices, and landmark spaces across Lagos, Abuja, Ilorin, and Port Harcourt.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={consultationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[50px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary-container text-on-primary text-sm font-semibold hover:bg-primary transition-colors"
              >
                <Box className="w-4 h-4 text-secondary-fixed" />
                <span>Book a 3D Consultation</span>
              </a>
              <a
                href="#atelier-process"
                className="min-h-[50px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-on-tertiary-fixed-variant/40 text-primary text-sm font-semibold hover:bg-tertiary-fixed/25 transition-colors"
              >
                <span>Explore Atelier Process</span>
                <ArrowDown className="w-4 h-4" />
              </a>
            </div>

            <div className="pt-6 border-t brass-hairline flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-primary font-medium">
              <span className="text-on-surface-variant font-normal">Active Turnkey Studios:</span>
              <span>Lagos</span>
              <span aria-hidden="true" className="text-outline-variant">·</span>
              <span>Abuja</span>
              <span aria-hidden="true" className="text-outline-variant">·</span>
              <span>Ilorin</span>
              <span aria-hidden="true" className="text-outline-variant">·</span>
              <span>Port Harcourt</span>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="pop-up" delayIndex={1} className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden border brass-hairline card-elevation aspect-[4/3] lg:aspect-[4/5] max-h-[580px] w-full bg-surface-container">
              <SafeImage
                src="/src/assets/images/hero_lagos_penthouse_1797952823818.jpg"
                alt="Turnkey Nigerian living room interior with fluted Iroko paneling and custom sofa"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/65 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 bg-surface-container-lowest/95 backdrop-blur-md rounded-xl p-4 border brass-hairline flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] text-on-surface-variant">Turnkey Delivery Standard</p>
                  <p className="text-sm sm:text-base font-semibold text-primary">
                    100% In-House Joinery &amp; Fit-Out
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary-container text-secondary-fixed text-xs font-semibold shrink-0">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>5-Yr Warranty</span>
                </span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 2. Service Specializations Grid */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <ScrollReveal variant="fade-up">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold text-secondary tracking-wider">
                Service Specializations
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-primary">
                Architectural Precision Across Every Typology
              </h2>
            </div>
            <p className="text-sm sm:text-base text-on-surface-variant max-w-md leading-relaxed">
              From private residences in Ikoyi and Maitama to high-performance fintech headquarters, every square meter is engineered for permanence.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {INTERIOR_SPECIALIZATIONS.map((service, idx) => (
            <ScrollReveal key={service.id} variant="pop-up" delayIndex={idx} className="h-full">
              <article className="h-full group bg-surface-container-lowest rounded-xl overflow-hidden border brass-hairline card-elevation flex flex-col">
                <div className="aspect-[4/5] overflow-hidden relative bg-surface-container">
                  <SafeImage
                    src={service.image}
                    fallbackSrc={service.fallbackImage}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-surface-container-lowest/90 backdrop-blur-xs text-xs font-semibold text-primary tabular-nums">
                    {service.number}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-primary mb-2 leading-snug">
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello Rashy Furnitures, I'd like to discuss ${service.title}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pt-3 border-t brass-hairline flex items-center justify-between text-primary hover:text-secondary text-xs font-semibold transition-colors"
                  >
                    <span>{service.ctaLabel}</span>
                    <ArrowUpRight className="w-4 h-4 text-secondary" />
                  </a>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 3. Interactive 3D Visualization & Material Curation Showcase */}
      <section className="bg-surface-container-low py-16 lg:py-24 border-y brass-hairline">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal variant="fade-up">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl space-y-2">
                <p className="text-xs font-semibold text-secondary tracking-wider">
                  3D Visualization &amp; Material Curation
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-primary">
                  From Concept Moodboard to Final Installation
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="Curation Stage"
                className="inline-flex flex-wrap p-1.5 rounded-xl bg-surface-container-lowest border brass-hairline gap-1"
              >
                {CURATION_STAGES.map((stage) => {
                  const active = activeStageId === stage.id;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveStageId(stage.id)}
                      className={`min-h-[44px] px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-primary-container text-on-primary'
                          : 'text-on-surface-variant hover:text-primary'
                      }`}
                    >
                      {stage.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Visual Frame + Timber Selector */}
            <ScrollReveal
              variant="pop-up"
              className="lg:col-span-7 bg-surface-container-lowest rounded-2xl p-5 border brass-hairline card-elevation flex flex-col justify-between gap-5"
            >
              <div>
                <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-surface-container">
                  <SafeImage
                    src={activeStage.image}
                    alt={activeStage.caption}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-primary-container/90 backdrop-blur-md text-on-primary px-4 py-2 rounded-lg border border-on-tertiary-container/30">
                    <p className="text-xs font-semibold">{activeStage.caption}</p>
                  </div>
                </div>
                <p className="text-sm text-on-surface-variant mt-4 leading-relaxed">
                  {activeStage.description}
                </p>
              </div>

              <div className="pt-4 border-t brass-hairline">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs">
                  <span className="text-on-surface-variant font-medium">
                    Curated Timber &amp; Finish Swatches
                  </span>
                  <span className="font-semibold text-primary">
                    Selected: {selectedTimber}
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {MATERIAL_SWATCHES.map((swatch) => {
                    const active = selectedTimber === swatch.shortLabel;
                    return (
                      <button
                        key={swatch.id}
                        type="button"
                        onClick={() => setSelectedTimber(swatch.shortLabel)}
                        className={`min-h-[46px] flex items-center gap-2.5 p-2.5 rounded-lg text-left transition-all ${
                          active
                            ? 'border-2 border-primary-container bg-surface-container-low'
                            : 'border border-outline-variant/60 bg-surface-container-lowest hover:border-on-tertiary-container'
                        }`}
                      >
                        <span
                          className="w-6 h-6 rounded-full border border-on-tertiary-container/40 shrink-0"
                          style={{ backgroundColor: swatch.colorHex }}
                          aria-hidden="true"
                        />
                        <span className="text-xs font-semibold text-primary truncate">
                          {swatch.name.split(' ')[1] || swatch.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </ScrollReveal>

            {/* Specification Ledger */}
            <ScrollReveal
              variant="pop-up"
              delayIndex={1}
              className="lg:col-span-5 bg-surface-container-lowest rounded-2xl p-6 sm:p-8 border brass-hairline card-elevation flex flex-col justify-between gap-6"
            >
              <div className="space-y-2">
                <p className="text-xs font-semibold text-secondary tracking-wider">
                  Bespoke Specification Ledger
                </p>
                <h3 className="font-serif text-2xl font-semibold text-primary leading-snug">
                  Every Detail Documented Before Fabrication
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Our studio eliminates guesswork by pairing photorealistic 3D renders with an exact bill of materials and luminaire schedule.
                </p>
              </div>

              <div className="divide-y divide-outline-variant/40 border-y divide-outline-variant/40">
                {SPEC_LEDGER.map((item) => (
                  <div
                    key={item.title}
                    className="py-4 flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="text-sm font-semibold text-primary">{item.title}</p>
                      <p className="text-xs text-on-surface-variant mt-0.5">
                        {item.detail}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-on-tertiary-container whitespace-nowrap shrink-0 tabular-nums">
                      {item.badge}
                    </span>
                  </div>
                ))}
              </div>

              <a
                href={buildWhatsAppUrl(
                  `Hello Rashy Furnitures, I'd like to request a sample box and 3D design brief. Preferred finish: ${selectedTimber}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-primary-container text-on-primary text-sm font-semibold hover:bg-primary transition-colors"
              >
                <Package className="w-4 h-4 text-secondary-fixed" />
                <span>Request Sample Box &amp; 3D Brief</span>
              </a>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 4. Four-Step Process */}
      <section
        id="atelier-process"
        className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24"
      >
        <ScrollReveal variant="fade-up">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
            <p className="text-xs font-semibold text-secondary tracking-wider">
              The Atelier Process
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-primary">
              Four Disciplined Stages from Vision to Reality
            </h2>
            <p className="text-sm sm:text-base text-on-surface-variant">
              Whether you are furnishing a single executive floor or a multi-bedroom residence, our turnkey workflow keeps timelines transparent.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_STEPS.map((step, idx) => (
            <ScrollReveal key={step.number} variant="pop-up" delayIndex={idx} className="h-full">
              <div className="h-full bg-surface-container-lowest rounded-xl p-6 border brass-hairline card-elevation">
                <div className="flex items-center justify-between mb-6">
                  <span className="font-serif text-4xl font-semibold text-on-tertiary-container/60 tabular-nums">
                    {step.number}
                  </span>
                  <span
                    className={`w-10 h-10 rounded-lg flex items-center justify-center text-xs font-semibold ${
                      idx === PROCESS_STEPS.length - 1
                        ? 'bg-primary-container text-secondary-fixed'
                        : 'bg-surface-container-low text-primary'
                    }`}
                  >
                    Step {idx + 1}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-primary mb-2">{step.title}</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {step.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 5. Consultation CTA Banner */}
      <ScrollReveal variant="pop-up" className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="bg-primary-container rounded-2xl p-8 sm:p-12 lg:p-14 border border-on-tertiary-container/30 text-on-primary">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold text-secondary-fixed tracking-wider">
                Turnkey Interior Consultations
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight">
                Ready to Transform Your Space with Bespoke Craftsmanship?
              </h2>
              <p className="text-base text-primary-fixed-dim max-w-2xl leading-relaxed">
                Schedule a 3D spatial consultation with our lead interior architects or message our studio directly on WhatsApp for rapid project scoping.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center lg:justify-end gap-3">
              <a
                href={consultationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[52px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-secondary-fixed-dim text-on-secondary-fixed text-sm font-semibold hover:bg-secondary-fixed transition-colors whitespace-nowrap"
              >
                <Calendar className="w-4 h-4" />
                <span>Book a Consultation</span>
              </a>
              <Link
                to="/contact"
                className="min-h-[52px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-on-primary/30 text-white text-sm font-semibold hover:bg-on-primary/10 transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-secondary-fixed" />
                <span>Request Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
}
