import { Link } from 'react-router-dom';
import { MapPin, Phone, MessageCircle, Mail, Instagram, Globe, Video } from 'lucide-react';
import { SITE } from '../data/siteConfig';
import { ScrollReveal } from './ScrollReveal';
import {
  buildWhatsAppUrl,
  DEFAULT_ENQUIRY_MESSAGE,
  DISPLAY_PHONE_INTL,
  TEL_HREF,
} from '../utils/whatsapp';

export function Footer() {
  return (
    <footer className="w-full bg-primary-container text-on-primary">
      <ScrollReveal
        variant="fade-up"
        threshold={0.08}
        className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-on-primary/15">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-start gap-3">
              <img
                src="/logo.png"
                alt="Rashy Furnitures logo"
                className="w-11 h-11 rounded-lg object-contain bg-[#f7f5f0] p-1 shrink-0 mt-0.5"
              />
              <div>
                <Link
                  to="/"
                  className="font-serif text-2xl font-bold text-tertiary-fixed tracking-tight inline-block leading-tight"
                >
                  {SITE.brandName}
                </Link>
                <p className="text-xs text-on-primary-container mt-1">
                  {SITE.tagline}
                </p>
              </div>
            </div>
            <p className="text-sm text-primary-fixed-dim max-w-sm leading-relaxed">
              Heirloom-grade Nigerian furniture making, bespoke joinery, and tailored interior architecture. Handcrafted across Lagos, Abuja, Ilorin, and Port Harcourt.
            </p>
            <div className="flex flex-wrap items-center gap-2 text-xs text-tertiary-fixed/90 pt-1">
              <span>Lagos</span>
              <span aria-hidden="true">·</span>
              <span>Abuja</span>
              <span aria-hidden="true">·</span>
              <span>Ilorin</span>
              <span aria-hidden="true">·</span>
              <span>Port Harcourt</span>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold tracking-wider text-on-tertiary-container">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-primary-fixed-dim hover:text-on-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/furniture" className="text-primary-fixed-dim hover:text-on-primary transition-colors">
                  Furniture Catalogue
                </Link>
              </li>
              <li>
                <Link to="/interior-design" className="text-primary-fixed-dim hover:text-on-primary transition-colors">
                  Interior Design
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="text-primary-fixed-dim hover:text-on-primary transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-primary-fixed-dim hover:text-on-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-primary-fixed-dim hover:text-on-primary transition-colors">
                  Contact &amp; Quote
                </Link>
              </li>
            </ul>
          </div>

          {/* Showrooms & Direct Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold tracking-wider text-on-tertiary-container">
              Showroom &amp; Contact
            </h3>
            <div className="space-y-3 text-sm text-primary-fixed-dim">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-tertiary-fixed shrink-0 mt-0.5" />
                <span>Plot 14, Adeola Odeku St, Victoria Island, Lagos</span>
              </div>
              <a
                href={TEL_HREF}
                className="flex items-center gap-2.5 hover:text-on-primary transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-tertiary-fixed shrink-0" />
                <span>{DISPLAY_PHONE_INTL}</span>
              </a>
              <a
                href={buildWhatsAppUrl(DEFAULT_ENQUIRY_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-secondary-fixed transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-secondary-fixed shrink-0" />
                <span>Chat on WhatsApp</span>
              </a>
              <a
                href={`mailto:${SITE.email}`}
                className="flex items-center gap-2.5 hover:text-on-primary transition-colors"
              >
                <Mail className="w-4 h-4 text-tertiary-fixed shrink-0" />
                <span>{SITE.email}</span>
              </a>
            </div>
          </div>

          {/* Social & Hours */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold tracking-wider text-on-tertiary-container">
              Connect &amp; Follow
            </h3>
            <p className="text-sm text-primary-fixed-dim leading-relaxed">
              Follow our craft from raw kiln-dried timber to finished residences across Nigeria.
            </p>
            <div className="flex items-center gap-2.5">
              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram @rashyfurnitureinteriordeco"
                className="w-11 h-11 rounded-lg bg-on-primary/10 flex items-center justify-center text-primary-fixed-dim hover:text-secondary-fixed hover:bg-on-primary/15 transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={SITE.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok showcases"
                className="w-11 h-11 rounded-lg bg-on-primary/10 flex items-center justify-center text-primary-fixed-dim hover:text-secondary-fixed hover:bg-on-primary/15 transition-colors"
              >
                <Video className="w-4 h-4" />
              </a>
              <a
                href={SITE.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook gallery"
                className="w-11 h-11 rounded-lg bg-on-primary/10 flex items-center justify-center text-primary-fixed-dim hover:text-secondary-fixed hover:bg-on-primary/15 transition-colors"
              >
                <Globe className="w-4 h-4" />
              </a>
            </div>
            <div className="pt-2 border-t border-on-primary/10">
              <p className="text-xs text-on-primary-container">Design Consultation Hours</p>
              <p className="text-sm text-tertiary-fixed mt-0.5">{SITE.hours}</p>
            </div>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-on-primary-container">
          <p>
            © {SITE.copyrightYear} {SITE.brandName}. {SITE.tagline}
          </p>
          <p>5-Year Structural Warranty · 100% Solid Kiln-Dried Hardwood</p>
        </div>
      </ScrollReveal>
    </footer>
  );
}
