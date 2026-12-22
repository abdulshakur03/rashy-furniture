import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, Plus, Minus, Trash2, MessageCircle, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { SafeImage } from './SafeImage';
import { formatNaira } from '../utils/format';
import { buildCartOrderMessage, buildWhatsAppUrl } from '../utils/whatsapp';

export function CartDrawer() {
  const {
    items,
    totalItems,
    totalPrice,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  const whatsappUrl = buildWhatsAppUrl(buildCartOrderMessage(items, totalPrice));

  return (
    <div
      className="fixed inset-0 z-[80]"
      role="dialog"
      aria-modal="true"
      aria-label="Order Bag"
    >
      <div
        className="fixed inset-0 bg-primary/50 backdrop-blur-xs animate-fade-in"
        onClick={closeDrawer}
      />

      <aside className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-surface shadow-2xl flex flex-col animate-drawer-in">
        {/* Header */}
        <div className="h-20 px-6 flex items-center justify-between border-b brass-hairline bg-surface-container-lowest">
          <div className="flex items-center gap-2.5">
            <Truck className="w-5 h-5 text-primary" />
            <h2 className="font-serif text-xl font-semibold text-primary">
              Your Order Truck
            </h2>
            <span className="text-sm text-on-surface-variant tabular-nums">
              ({totalItems})
            </span>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close order bag"
            className="min-w-[44px] min-h-[44px] rounded-lg flex items-center justify-center text-primary hover:bg-surface-container transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4">
              <div className="w-14 h-14 rounded-xl bg-surface-container flex items-center justify-center text-on-surface-variant mb-4">
                <Truck className="w-6 h-6" strokeWidth={1.6} />
              </div>
              <h3 className="font-serif text-xl font-semibold text-primary">
                Your order truck is empty
              </h3>
              <p className="text-sm text-on-surface-variant mt-2 max-w-xs">
                Explore our handcrafted furniture collection and add pieces to send a single formatted order via WhatsApp.
              </p>
              <Link
                to="/furniture"
                onClick={closeDrawer}
                className="mt-6 inline-flex items-center justify-center px-6 py-3 rounded-lg bg-primary-container text-on-primary text-sm font-semibold hover:bg-primary transition-colors"
              >
                Browse Catalogue
              </Link>
            </div>
          ) : (
            items.map((item, idx) => (
              <div
                key={item.key}
                className="flex gap-4 p-3.5 rounded-xl bg-surface-container-lowest border brass-hairline animate-toast-in"
                style={{ animationDelay: `${Math.min(idx, 5) * 60}ms` }}
              >
                <Link
                  to={`/furniture/${item.slug}`}
                  onClick={closeDrawer}
                  className="w-20 h-20 rounded-lg overflow-hidden bg-surface-container shrink-0"
                >
                  <SafeImage
                    src={item.image}
                    fallbackSrc={item.fallbackImage}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </Link>

                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <Link
                        to={`/furniture/${item.slug}`}
                        onClick={closeDrawer}
                        className="text-sm font-semibold text-primary hover:text-secondary transition-colors line-clamp-1"
                      >
                        {item.name}
                      </Link>
                      <p className="text-xs text-on-surface-variant mt-0.5 truncate">
                        {item.selectedFinish}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.key)}
                      aria-label={`Remove ${item.name}`}
                      className="min-w-[44px] min-h-[44px] -mr-2 -mt-2 flex items-center justify-center text-on-surface-variant hover:text-error transition-colors shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <div className="inline-flex items-center rounded-lg border border-outline-variant/60 bg-surface-container-low">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, -1)}
                        aria-label={`Decrease quantity of ${item.name}`}
                        className="min-w-[44px] min-h-[44px] flex items-center justify-center text-primary hover:bg-surface-container transition-colors rounded-l-lg"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center text-xs font-semibold text-primary tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, 1)}
                        aria-label={`Increase quantity of ${item.name}`}
                        className="min-w-[44px] min-h-[44px] flex items-center justify-center text-primary hover:bg-surface-container transition-colors rounded-r-lg"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <span className="text-sm font-bold text-secondary tabular-nums">
                      {formatNaira(item.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-6 border-t brass-hairline bg-surface-container-lowest space-y-4">
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-on-surface-variant">Estimated Total</span>
              <span className="font-serif text-2xl font-bold text-primary tabular-nums">
                {formatNaira(totalPrice)}
              </span>
            </div>
            <p className="text-xs text-on-surface-variant">
              Final delivery fee and custom timber options will be confirmed directly on WhatsApp.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-secondary text-on-secondary text-sm font-semibold hover:bg-on-secondary-fixed-variant transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Order via WhatsApp</span>
            </a>
            <div className="flex items-center justify-between pt-1">
              <button
                type="button"
                onClick={closeDrawer}
                className="min-h-[44px] px-2 text-xs font-medium text-on-surface-variant hover:text-primary transition-colors"
              >
                Continue Browsing
              </button>
              <button
                type="button"
                onClick={clearCart}
                className="min-h-[44px] px-2 text-xs font-medium text-on-surface-variant hover:text-error transition-colors"
              >
                Clear Bag
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
