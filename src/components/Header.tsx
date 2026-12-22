import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Truck, MessageCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { buildWhatsAppUrl, DEFAULT_ENQUIRY_MESSAGE } from '../utils/whatsapp';
import { SITE } from '../data/siteConfig';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/furniture', label: 'Furniture' },
  { to: '/interior-design', label: 'Interior Design' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { totalItems, openDrawer } = useCart();
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <header className="sticky top-0 left-0 right-0 z-50 h-20 bg-surface/95 backdrop-blur-md border-b brass-hairline">
        <div className="max-w-[1360px] mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6">
          {/* Zone 1: Brand wordmark */}
          <Link
            to="/"
            aria-label="Rashy Furnitures and Interior — Home"
            className="flex items-center whitespace-nowrap shrink-0 group focus:outline-none"
          >
            <span className="relative block h-[60px] w-[90px] sm:h-[72px] sm:w-[108px] overflow-hidden shrink-0">
              <img
                src="/assets/aistudio/Rashylogo_bd5c671e.png"
                alt="Rashy Furnitures and Interior"
                className="w-[120%] max-w-none h-auto absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[57%] mix-blend-multiply select-none"
              />
            </span>
          </Link>

          {/* Zone 2: Single-line navigation links */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 py-1 ${
                    isActive
                      ? 'text-primary font-semibold after:content-[""] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[2px] after:bg-secondary'
                      : 'text-on-surface-variant hover:text-primary'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Cart trigger + primary CTA */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Open order bag (${totalItems} items)`}
              className="relative inline-flex items-center justify-center w-11 h-11 rounded-lg border border-outline-variant/60 bg-surface-container-lowest text-primary hover:bg-surface-container transition-colors whitespace-nowrap shrink-0"
            >
              <Truck className="w-[18px] h-[18px]" strokeWidth={1.8} />
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-secondary text-on-secondary text-[11px] font-semibold flex items-center justify-center tabular-nums">
                  {totalItems}
                </span>
              )}
            </button>

            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-primary-container text-on-primary text-sm font-semibold hover:bg-primary transition-colors whitespace-nowrap shrink-0"
            >
              Get a Free Quote
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-outline-variant/60 bg-surface-container-lowest text-primary hover:bg-surface-container transition-colors shrink-0"
            >
              <Menu className="w-5 h-5" strokeWidth={1.8} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-In Navigation Drawer */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-[70] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div
            className="fixed inset-0 bg-primary/50 backdrop-blur-xs animate-fade-in"
            onClick={() => setMenuOpen(false)}
          />
          <aside className="fixed top-0 right-0 bottom-0 w-full max-w-[320px] bg-surface shadow-2xl flex flex-col animate-drawer-in">
            <div className="h-20 px-5 flex items-center justify-between border-b brass-hairline">
              <div className="flex items-center gap-2.5">
                <img
                  src="/logo.png"
                  alt="Rashy Furnitures logo"
                  className="w-9 h-9 rounded-lg object-contain shrink-0"
                />
                <div className="flex flex-col">
                  <span className="font-serif font-bold text-lg text-primary leading-none">
                    {SITE.shortName}
                  </span>
                  <span className="text-[11px] text-on-surface-variant mt-1">
                    {SITE.tagline}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="w-11 h-11 rounded-lg flex items-center justify-center text-primary hover:bg-surface-container transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-5 py-6 flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `px-4 py-3.5 rounded-lg text-base font-medium transition-colors min-h-[44px] flex items-center ${
                      isActive
                        ? 'bg-primary-container text-on-primary font-semibold'
                        : 'text-primary hover:bg-surface-container'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="p-5 border-t brass-hairline space-y-3">
              <a
                href={buildWhatsAppUrl(DEFAULT_ENQUIRY_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-secondary text-on-secondary text-sm font-semibold hover:bg-on-secondary-fixed-variant transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Direct</span>
              </a>
              <Link
                to="/contact"
                className="w-full min-h-[48px] inline-flex items-center justify-center px-4 py-3 rounded-lg bg-primary-container text-on-primary text-sm font-semibold hover:bg-primary transition-colors"
              >
                Get a Free Quote
              </Link>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
