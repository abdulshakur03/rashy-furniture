import { Link } from 'react-router-dom';
import { MessageCircle, Truck } from 'lucide-react';
import type { Product } from '../data/products';
import { useCart } from '../context/CartContext';
import { SafeImage } from './SafeImage';
import { formatNaira } from '../utils/format';
import { buildProductOrderMessage, buildWhatsAppUrl } from '../utils/whatsapp';

interface ProductCardProps {
  product: Product;
  variant?: 'landscape' | 'portrait';
}

export function ProductCard({ product, variant = 'landscape' }: ProductCardProps) {
  const { addItem } = useCart();
  const detailUrl = `/furniture/${product.slug}`;
  const fullUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}#${detailUrl}`
      : detailUrl;

  const whatsappUrl = buildWhatsAppUrl(
    buildProductOrderMessage({
      name: product.name,
      quantity: 1,
      unitPrice: product.price,
      pageUrl: fullUrl,
    })
  );

  return (
    <article className="bg-surface-container-lowest rounded-xl overflow-hidden border brass-hairline card-elevation flex flex-col group h-full">
      <Link
        to={detailUrl}
        className={`relative w-full ${
          variant === 'portrait' ? 'aspect-[4/5]' : 'aspect-[4/3]'
        } overflow-hidden bg-surface-container block`}
      >
        <SafeImage
          src={product.image}
          fallbackSrc={product.fallbackImage}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
        />
      </Link>

      <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-5">
        <div className="space-y-2.5">
          <p className="text-xs font-medium text-on-tertiary-container tracking-wide">
            {product.categoryLabel}
          </p>
          <Link to={detailUrl} className="block">
            <h3 className="font-serif text-xl font-semibold text-primary group-hover:text-secondary transition-colors leading-snug">
              {product.name}
            </h3>
          </Link>
          <p className="text-lg font-bold text-secondary tabular-nums">
            {formatNaira(product.price, product.isStartingPrice)}
          </p>
          <div className="grid grid-cols-2 gap-3 pt-3 border-t brass-hairline text-xs">
            <div>
              <span className="text-on-surface-variant block">Dimensions</span>
              <span className="font-medium text-primary mt-0.5 block">
                {product.dimensions}
              </span>
            </div>
            <div>
              <span className="text-on-surface-variant block">Materials</span>
              <span className="font-medium text-primary mt-0.5 block truncate">
                {product.specification}
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-2.5 pt-1">
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => addItem(product, 1)}
              className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-outline-variant/80 text-primary text-xs font-semibold hover:bg-surface-container transition-colors whitespace-nowrap"
            >
              <Truck className="w-3.5 h-3.5" />
              <span>Add to Bag</span>
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-secondary text-on-secondary text-xs font-semibold hover:bg-on-secondary-fixed-variant transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>
          <Link
            to={detailUrl}
            className="block text-center text-xs font-medium text-on-surface-variant hover:text-primary transition-colors pt-0.5 underline underline-offset-4 decoration-outline-variant"
          >
            View full specifications
          </Link>
        </div>
      </div>
    </article>
  );
}
