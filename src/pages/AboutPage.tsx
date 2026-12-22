import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowUpRight,
  MapPin,
  Star,
  Trees,
  Ruler,
  Clock,
  Wallet,
  ShieldCheck,
  Palette,
  MessageCircle,
  Building2,
} from 'lucide-react';
import { SHOWROOMS, MATERIAL_SWATCHES } from '../data/siteConfig';
import { WHY_CHOOSE_PILLARS } from '../data/services';
import { SafeImage } from '../components/SafeImage';
import { PageMeta } from '../components/PageMeta';
import { ScrollReveal } from '../components/ScrollReveal';
import { HeroSlideshow } from '../components/HeroSlideshow';
import { ABOUT_HERO_SLIDES } from '../data/heroSlides';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const PILLAR_ICONS = {
  trees: Trees,
  ruler: Ruler,
  clock: Clock,
  wallet: Wallet,
  shield: ShieldCheck,
  palette: Palette,
};

export function AboutPage() {
  return (
    <div className="bg-surface">
      <PageMeta
        title="About Us"
        description="Discover the craft, heritage, Nigerian hardwood standards, and showrooms behind Rashy Furnitures & Interior."
      />

      {/* 1. Full-Width Hero Slideshow */}
      <HeroSlideshow
        variant="page"
        slides={ABOUT_HERO_SLIDES}
        headline="Meet Rashy."
        subtext="Generational Nigerian woodworking meets modern spatial design—handcrafting enduring furniture and interiors across Lagos, Abuja, Ilorin, and Port Harcourt."
        actions={
          <a
            href="#brand-story"
            className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#3DDC57] text-[#1F2D2A] text-sm sm:text-base font-bold hover:brightness-95 transition-all"
          >
            <span>Explore Our Story</span>
            <ArrowDown className="w-4 h-4 shrink-0" />
          </a>
        }
      />

      {/* 1b. Heritage Introduction */}
      <section className="bg-surface-bright pt-12 pb-16 lg:pt-16 lg:pb-24">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <ScrollReveal variant="fade-up" className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold text-on-tertiary-container tracking-wider">
              Nigerian Artisanal Woodworking &amp; Architecture
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary leading-[1.12] tracking-tight">
              Our Craft, Our Heritage:{' '}
              <span className="text-on-tertiary-fixed-variant italic font-medium">
                Inspired by You,
              </span>{' '}
              Designed by Rashy
            </h2>
            <p className="text-base sm:text-lg text-on-surface-variant max-w-xl leading-relaxed">
              Every mortise-and-tenon joint, hand-rubbed oil finish, and tailored upholstery seam tells a story of generational Nigerian mastery—crafted for discerning homeowners, developers, and luxury connoisseurs.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#brand-story"
                className="min-h-[48px] inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary-container text-on-primary text-sm font-semibold hover:bg-primary transition-colors"
              >
                <span>Explore Our Heritage</span>
                <ArrowDown className="w-4 h-4 text-secondary-fixed" />
              </a>
              <a
                href="#showrooms"
                className="min-h-[48px] inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-on-tertiary-fixed-variant/40 text-primary text-sm font-semibold hover:bg-tertiary-fixed/25 transition-colors"
              >
                <MapPin className="w-4 h-4 text-on-tertiary-fixed-variant" />
                <span>Visit Our Showrooms</span>
              </a>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="pop-up" delayIndex={1} className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden card-elevation border brass-hairline bg-surface-container-lowest p-2.5">
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-surface-container">
                <SafeImage
                  src="/src/assets/images/product_ikoyi_dining_1797952825791.jpg"
                  alt="Solid Nigerian teakwood dining suite handcrafted by Rashy Furnitures"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-2.5 px-4 py-3 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-primary">Generational Joinery</p>
                  <p className="text-xs text-on-surface-variant">100% Solid Kiln-Dried Timber</p>
                </div>
                <ShieldCheck className="w-6 h-6 text-secondary shrink-0" />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 2. Brand Story & Workshop Bento */}
      <section id="brand-story" className="py-16 lg:py-24 bg-surface-container-low border-y brass-hairline">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <ScrollReveal variant="fade-up">
            <div className="max-w-3xl space-y-3">
              <p className="text-xs font-semibold text-secondary tracking-wider">
                The Rashy Standard
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-primary">
                From Raw Nigerian Timber to Architectural Permanence
              </h2>
              <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed">
                Founded with a singular conviction that Nigerian craftsmanship belongs on the world stage, Rashy Furnitures &amp; Interior bridges traditional master woodworking with contemporary spatial architecture.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <ScrollReveal
              variant="pop-up"
              className="lg:col-span-7 bg-surface-container-lowest rounded-2xl p-3 border brass-hairline card-elevation flex flex-col"
            >
              <div className="aspect-[16/10] rounded-xl overflow-hidden bg-surface-container">
                <SafeImage
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuC9oYUOmpYsg5QqKw-pNEGHCoxWx-cZqUmHW049-HV4ZKKowsJ7TpSslSVds4UjGnVYy5e6QZu_hC0kmKKPs36-zxk1tILuyVsVxodQEmjOIJzjenmyz5wRV7FGVjAMhs6-o3GFfgS2lAAkg44wvXXMzeZTYcDR1XVVQ2L7KQHHbnCYOR1O_6kJAkyNt4vrXIUiYI5bT5G6BK4mu72JsYeNYCUZtxEDDrfEseSCr1M"
                  fallbackSrc="/src/assets/images/product_victoria_desk_1797952826337.jpg"
                  alt="Master woodworker inside Rashy Furnitures workshop"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="font-serif text-xl font-semibold text-primary">
                    Inside Our Ilorin &amp; Lagos Workshops
                  </h3>
                  <p className="text-sm text-on-surface-variant mt-1">
                    Every piece is seasoned, milled, and hand-finished in-house by our guild of master joiners.
                  </p>
                </div>
                <span className="text-xs font-semibold text-secondary whitespace-nowrap shrink-0">
                  Direct Workshop Craft
                </span>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="pop-up" delayIndex={1} className="lg:col-span-5 flex flex-col gap-6">
              <div className="bg-primary-container text-on-primary rounded-2xl p-7 flex items-start justify-between gap-4">
                <div>
                  <p className="font-serif text-4xl sm:text-5xl font-bold text-secondary-fixed tabular-nums">
                    1,200+
                  </p>
                  <p className="text-lg font-semibold text-white mt-2">
                    Homes &amp; Offices Transformed
                  </p>
                  <p className="text-sm text-primary-fixed-dim mt-2 leading-relaxed">
                    Bespoke residences, executive suites, and flagship commercial interiors delivered across Nigeria.
                  </p>
                </div>
                <Building2 className="w-7 h-7 text-secondary-fixed shrink-0" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 flex-1">
                <div className="bg-surface-container-lowest rounded-2xl p-6 border brass-hairline flex flex-col justify-between gap-4">
                  <div className="w-10 h-10 rounded-lg bg-tertiary-fixed/40 flex items-center justify-center text-on-tertiary-fixed-variant">
                    <Trees className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-serif text-3xl font-bold text-primary tabular-nums">100%</p>
                    <p className="text-sm font-semibold text-primary mt-1">
                      Solid Kiln-Dried Hardwood
                    </p>
                    <p className="text-xs text-on-surface-variant mt-1">
                      Zero particleboard. Pure Teak, Iroko &amp; Mahogany.
                    </p>
                  </div>
                </div>
                <div className="bg-surface-container-lowest rounded-2xl p-6 border brass-hairline flex flex-col justify-between gap-4">
                  <div className="w-10 h-10 rounded-lg bg-secondary-container/30 flex items-center justify-center text-secondary">
                    <Star className="w-5 h-5 fill-secondary" />
                  </div>
                  <div>
                    <p className="font-serif text-3xl font-bold text-primary tabular-nums">4.9 / 5</p>
                    <p className="text-sm font-semibold text-primary mt-1">Client Rating</p>
                    <p className="text-xs text-on-surface-variant mt-1">
                      Verified satisfaction across Lagos, Abuja &amp; Ilorin.
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Signature Timber Palette */}
          <ScrollReveal variant="pop-up" className="bg-surface-container-lowest rounded-2xl p-6 sm:p-8 border brass-hairline">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-semibold text-on-tertiary-fixed-variant tracking-wider">
                  Signature Timber Palette
                </p>
                <h3 className="font-serif text-2xl font-semibold text-primary mt-1">
                  Sustainably Sourced Nigerian Hardwoods
                </h3>
              </div>
              <p className="text-sm text-on-surface-variant max-w-md">
                Each timber species is kiln-dried to 8–10% moisture content to prevent warping in tropical humidity.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {MATERIAL_SWATCHES.map((swatch) => (
                <div
                  key={swatch.id}
                  className="p-4 rounded-xl bg-surface-container-low border brass-hairline flex items-center gap-3.5"
                >
                  <div
                    className="w-10 h-10 rounded-full shrink-0 border-2 border-on-tertiary-container/40"
                    style={{ backgroundColor: swatch.colorHex }}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-primary truncate">{swatch.name}</p>
                    <p className="text-xs text-on-surface-variant truncate">{swatch.grainNote}</p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 3. Six-Pillar Trust Grid */}
      <section className="py-16 lg:py-24 bg-surface">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal variant="fade-up">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <p className="text-xs font-semibold text-secondary tracking-wider">
                The Bespoke Guarantee
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-primary mt-1.5">
                Why Discerning Clients Trust Us
              </h2>
              <p className="text-sm sm:text-base text-on-surface-variant mt-3">
                Six foundational commitments that set Rashy Furnitures &amp; Interior apart in every residential and commercial commission.
              </p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_PILLARS.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[pillar.icon];
              return (
                <ScrollReveal key={pillar.id} variant="pop-up" delayIndex={idx % 3} className="h-full">
                  <div className="h-full bg-surface-container-lowest rounded-2xl p-7 border brass-hairline card-elevation">
                    <div className="w-12 h-12 rounded-xl bg-primary-container text-secondary-fixed flex items-center justify-center mb-5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-semibold text-primary">{pillar.title}</h3>
                    <p className="text-sm text-on-surface-variant mt-2.5 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Showrooms & Workshops */}
      <section id="showrooms" className="py-16 lg:py-24 bg-surface-container-low border-t brass-hairline">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal variant="fade-up">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <div>
                <p className="text-xs font-semibold text-secondary tracking-wider">
                  Experience Our Craft In Person
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-primary mt-1.5">
                  Our Showrooms &amp; Workshops
                </h2>
              </div>
              <p className="text-sm text-on-surface-variant max-w-md">
                Inspect timber grains, test upholstery comfort, and consult directly with our interior designers across four Nigerian hubs.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SHOWROOMS.map((room, idx) => (
              <ScrollReveal key={room.id} variant="pop-up" delayIndex={idx} className="h-full">
                <div className="h-full bg-surface-container-lowest rounded-xl overflow-hidden border brass-hairline card-elevation flex flex-col">
                  <div className="aspect-[16/10] overflow-hidden bg-surface-container">
                    <SafeImage
                      src={room.image}
                      fallbackSrc={room.fallbackImage}
                      alt={room.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                    <div>
                      <p className="text-xs font-semibold text-secondary">{room.tag}</p>
                      <h3 className="font-serif text-lg font-semibold text-primary mt-1">
                        {room.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-on-surface-variant mt-2 leading-relaxed">
                        {room.description}
                      </p>
                    </div>
                    <a
                      href={buildWhatsAppUrl(
                        `Hello Rashy Furnitures, I'd like to book a visit to your ${room.name} location.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pt-4 border-t brass-hairline flex items-center justify-between text-primary hover:text-secondary text-xs font-semibold transition-colors"
                    >
                      <span>{room.hours}</span>
                      <ArrowUpRight className="w-4 h-4 text-secondary shrink-0" />
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CTA Banner */}
      <section className="py-16 bg-surface">
        <ScrollReveal variant="pop-up" className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-primary-container rounded-2xl p-8 sm:p-12 text-on-primary flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-2.5">
              <p className="text-xs font-semibold text-secondary-fixed tracking-wider">
                Begin Your Commission
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                Ready to Transform Your Space with Bespoke Nigerian Craftsmanship?
              </h2>
              <p className="text-sm sm:text-base text-primary-fixed-dim">
                Book a private consultation with our senior interior architects or request a custom quote tailored to your floor plan.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={buildWhatsAppUrl(
                  "Hello Rashy Furnitures, I'd like to speak with a designer about my space."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-secondary-fixed-dim text-on-secondary-fixed text-sm font-semibold hover:bg-secondary-fixed transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
              <Link
                to="/contact"
                className="min-h-[48px] inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-on-primary/30 text-white text-sm font-semibold hover:bg-on-primary/10 transition-colors"
              >
                <span>Request a Free Quote</span>
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
