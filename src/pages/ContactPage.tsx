import { useState } from 'react';
import {
  Phone,
  Mail,
  Clock,
  MapPin,
  ArrowRight,
  MessageCircle,
  Instagram,
  Globe,
  Video,
} from 'lucide-react';
import { SITE, SHOWROOMS } from '../data/siteConfig';
import { QuoteForm } from '../components/QuoteForm';
import { SafeImage } from '../components/SafeImage';
import { PageMeta } from '../components/PageMeta';
import { ScrollReveal } from '../components/ScrollReveal';
import { HeroSlideshow } from '../components/HeroSlideshow';
import { CONTACT_HERO_SLIDES } from '../data/heroSlides';
import {
  buildWhatsAppUrl,
  DEFAULT_ENQUIRY_MESSAGE,
  DISPLAY_PHONE_INTL,
  TEL_HREF,
} from '../utils/whatsapp';

export function ContactPage() {
  const [selectedHubId, setSelectedHubId] = useState(SHOWROOMS[0].id);
  const activeHub = SHOWROOMS.find((s) => s.id === selectedHubId) || SHOWROOMS[0];

  return (
    <div className="bg-surface">
      <PageMeta
        title="Contact & Free Quote"
        description="Request a free quote and 3D consultation from Rashy Furnitures & Interior. Visit our Lagos, Abuja, Ilorin, and Port Harcourt showrooms."
      />

      {/* 1. Full-Width Hero Slideshow */}
      <HeroSlideshow
        variant="page"
        slides={CONTACT_HERO_SLIDES}
        headline="Let's Build Something Together."
        subtext="Share your dimensions, inspiration photos, or floor plan to receive a custom quote and 3D visual preview within 24 hours."
        actions={
          <a
            href={buildWhatsAppUrl(DEFAULT_ENQUIRY_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#3DDC57] text-[#1F2D2A] text-sm sm:text-base font-bold hover:brightness-95 transition-all"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>Chat on WhatsApp</span>
          </a>
        }
      />

      {/* 1b. Split Concierge & Quote Form */}
      <section className="py-12 lg:py-20">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Concierge Info */}
          <ScrollReveal variant="fade-up" className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <p className="text-xs font-semibold text-on-tertiary-container tracking-wider">
                Bespoke Atelier &amp; 3D Studio
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary leading-[1.12] tracking-tight">
                Ready to Transform Your Space?
              </h2>
              <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed">
                From heirloom Nigerian hardwood joinery to full-scale architectural interiors, our master craftsmen and 3D spatial designers bring your vision to life.
              </p>
            </div>

            {/* Direct WhatsApp Concierge Card */}
            <div className="bg-surface-container-lowest rounded-2xl p-6 border brass-hairline card-elevation space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-on-surface-variant">
                    Direct WhatsApp Concierge
                  </p>
                  <a
                    href={TEL_HREF}
                    className="text-xl font-bold text-primary hover:text-secondary transition-colors tabular-nums block mt-0.5"
                  >
                    {DISPLAY_PHONE_INTL}
                  </a>
                </div>
                <a
                  href={buildWhatsAppUrl(DEFAULT_ENQUIRY_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-secondary text-on-secondary text-xs font-semibold hover:bg-on-secondary-fixed-variant transition-colors shrink-0"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Open Chat</span>
                </a>
              </div>

              <div className="h-px bg-outline-variant/40" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-on-tertiary-container shrink-0 mt-1" />
                  <div>
                    <p className="text-xs text-on-surface-variant">Studio Email</p>
                    <a
                      href={`mailto:${SITE.email}`}
                      className="font-medium text-primary hover:text-secondary transition-colors break-all"
                    >
                      {SITE.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-on-tertiary-container shrink-0 mt-1" />
                  <div>
                    <p className="text-xs text-on-surface-variant">Operating Hours</p>
                    <p className="font-medium text-primary">{SITE.hours}</p>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t brass-hairline flex items-center justify-between gap-4">
                <a
                  href={TEL_HREF}
                  className="min-h-[44px] inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-secondary transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Studio</span>
                </a>
                <div className="flex items-center gap-2">
                  <a
                    href={SITE.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="w-11 h-11 rounded-lg bg-surface-container flex items-center justify-center text-primary hover:bg-primary-container hover:text-secondary-fixed transition-colors"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a
                    href={SITE.tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="TikTok"
                    className="w-11 h-11 rounded-lg bg-surface-container flex items-center justify-center text-primary hover:bg-primary-container hover:text-secondary-fixed transition-colors"
                  >
                    <Video className="w-4 h-4" />
                  </a>
                  <a
                    href={SITE.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="w-11 h-11 rounded-lg bg-surface-container flex items-center justify-center text-primary hover:bg-primary-container hover:text-secondary-fixed transition-colors"
                  >
                    <Globe className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Craftsmanship Summary */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4">
              <div className="p-4 rounded-xl bg-surface-container-low border brass-hairline">
                <p className="font-serif text-xl sm:text-2xl font-bold text-primary tabular-nums">
                  100%
                </p>
                <p className="text-xs text-on-surface-variant mt-1">Kiln-Dried Timber</p>
              </div>
              <div className="p-4 rounded-xl bg-surface-container-low border brass-hairline">
                <p className="font-serif text-xl sm:text-2xl font-bold text-primary">3D</p>
                <p className="text-xs text-on-surface-variant mt-1">Spatial Renders</p>
              </div>
              <div className="p-4 rounded-xl bg-surface-container-low border brass-hairline">
                <p className="font-serif text-xl sm:text-2xl font-bold text-primary tabular-nums">
                  4
                </p>
                <p className="text-xs text-on-surface-variant mt-1">Nigerian Hubs</p>
              </div>
            </div>
          </ScrollReveal>

          {/* Right: Quote Request Form */}
          <ScrollReveal
            variant="pop-up"
            delayIndex={1}
            threshold={0.08}
            className="lg:col-span-7 bg-surface-container-lowest rounded-2xl p-6 sm:p-8 lg:p-10 border brass-hairline card-elevation"
          >
            <div id="quote-form" className="mb-7 space-y-1.5">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-primary">
                Request a Free Quote &amp; 3D Consultation
              </h2>
              <p className="text-sm text-on-surface-variant">
                Share your project details below. Submitting opens WhatsApp with your brief formatted and ready to send.
              </p>
            </div>
            <QuoteForm />
          </ScrollReveal>
        </div>
      </section>

      {/* 2. Showrooms & Interactive Hub Locator */}
      <section className="py-16 lg:py-20 bg-surface-container-low border-t brass-hairline">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <ScrollReveal variant="fade-up">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-on-tertiary-container tracking-wider">
                  Visit Our Spaces
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-primary mt-1">
                  Showrooms &amp; Master Workshops
                </h2>
              </div>
              <p className="text-sm text-on-surface-variant max-w-md">
                Experience our timber finishes, upholstery swatches, and bespoke joinery in person across four Nigerian cities.
              </p>
            </div>
          </ScrollReveal>

          {/* 4-Column Showroom Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SHOWROOMS.map((room, idx) => {
              const selected = selectedHubId === room.id;
              return (
                <ScrollReveal key={room.id} variant="pop-up" delayIndex={idx} className="h-full">
                  <article
                    className={`h-full bg-surface-container-lowest rounded-xl overflow-hidden card-elevation flex flex-col transition-all ${
                      selected ? 'border-2 border-secondary' : 'border brass-hairline'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedHubId(room.id)}
                      className="aspect-[4/3] w-full overflow-hidden bg-surface-container block text-left"
                    >
                      <SafeImage
                        src={room.image}
                        fallbackSrc={room.fallbackImage}
                        alt={room.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                    </button>
                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        <p className="text-xs font-semibold text-secondary">{room.tag}</p>
                        <h3 className="font-serif text-lg font-semibold text-primary mt-1">
                          {room.name}
                        </h3>
                        <p className="text-xs sm:text-sm text-on-surface-variant mt-2 leading-relaxed">
                          {room.address}
                        </p>
                      </div>
                      <a
                        href={buildWhatsAppUrl(
                          `Hello Rashy Furnitures, I'd like to ${room.ctaLabel.toLowerCase()} in ${room.name}.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-secondary transition-colors"
                      >
                        <span>{room.ctaLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>

          {/* Styled Architectural Map Placeholder for Selected Showroom */}
          <ScrollReveal
            variant="pop-up"
            className="rounded-2xl bg-primary-container text-on-primary p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
          >
            <div className="lg:col-span-5 space-y-3">
              <p className="text-xs font-semibold text-secondary-fixed tracking-wider">
                Selected Hub Directions
              </p>
              <h3 className="font-serif text-2xl font-bold text-white">
                {activeHub.name}
              </h3>
              <p className="text-sm text-primary-fixed-dim flex items-start gap-2">
                <MapPin className="w-4 h-4 text-tertiary-fixed shrink-0 mt-0.5" />
                <span>{activeHub.address}</span>
              </p>
              <p className="text-xs text-on-primary-container tabular-nums">
                Coordinates: {activeHub.coordinatesLabel} · {activeHub.hours}
              </p>
              <a
                href={buildWhatsAppUrl(
                  `Hello Rashy Furnitures, please share the exact Google Maps pin for your ${activeHub.name} showroom.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-secondary-fixed text-on-secondary-fixed text-xs font-semibold hover:bg-secondary-fixed-dim transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Request Directions Pin on WhatsApp</span>
              </a>
            </div>

            <div className="lg:col-span-7 relative rounded-xl overflow-hidden aspect-[16/7] bg-primary border border-on-primary/15 flex items-center justify-center">
              <svg
                viewBox="0 0 600 260"
                className="w-full h-full opacity-40"
                aria-hidden="true"
              >
                <defs>
                  <pattern
                    id="grid"
                    width="32"
                    height="32"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 32 0 L 0 0 0 32"
                      fill="none"
                      stroke="#bacac5"
                      strokeWidth="0.6"
                      strokeOpacity="0.4"
                    />
                  </pattern>
                </defs>
                <rect width="600" height="260" fill="url(#grid)" />
                <path
                  d="M0,180 Q150,120 300,150 T600,90"
                  fill="none"
                  stroke="#b28a5d"
                  strokeWidth="2.5"
                />
                <path
                  d="M120,0 Q180,130 240,260"
                  fill="none"
                  stroke="#bacac5"
                  strokeWidth="1.5"
                  strokeOpacity="0.6"
                />
                <path
                  d="M380,0 Q420,140 500,260"
                  fill="none"
                  stroke="#bacac5"
                  strokeWidth="1.5"
                  strokeOpacity="0.6"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
                <div className="w-12 h-12 rounded-full bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center shadow-lg mb-2">
                  <MapPin className="w-5 h-5" />
                </div>
                <p className="font-serif text-lg font-semibold text-white">
                  {activeHub.name}
                </p>
                <p className="text-xs text-primary-fixed-dim mt-0.5 tabular-nums">
                  {activeHub.coordinatesLabel}
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
