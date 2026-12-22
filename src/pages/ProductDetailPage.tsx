import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  Minus,
  Plus,
  Truck,
  MessageCircle,
  ShieldCheck,
  Clock,
  Ruler,
} from 'lucide-react';
import { getProductBySlug, getRelatedProducts } from '../data/products';
import { useCart } from '../context/CartContext';
import { SafeImage } from '../components/SafeImage';
import { ProductCard } from '../components/ProductCard';
import { PageMeta } from '../components/PageMeta';
import { ScrollReveal } from '../components/ScrollReveal';
import { formatNaira } from '../utils/format';
import { buildProductOrderMessage, buildWhatsAppUrl } from '../utils/whatsapp';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProductBySlug(slug) : undefined;
  const { addItem } = useCart();

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedFinish, setSelectedFinish] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setSelectedImage(0);
    setQuantity(1);
    setSelectedFinish(product?.finishOptions[0] || '');
  }, [product?.id, product?.finishOptions]);

  if (!product) {
    return (
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <PageMeta
          title="Piece Not Found"
          description="The requested furniture piece could not be found."
        />
        <h1 className="font-serif text-3xl font-bold text-primary">
          Furniture piece not found
        </h1>
        <p className="text-sm text-on-surface-variant mt-3">
          This piece may have moved or is currently bespoke-only.
        </p>
        <Link
          to="/furniture"
          className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary-container text-on-primary text-sm font-semibold hover:bg-primary transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Catalogue</span>
        </Link>
      </div>
    );
  }

  const related = getRelatedProducts(product, 3);
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const whatsappUrl = buildWhatsAppUrl(
    buildProductOrderMessage({
      name: product.name,
      quantity,
      unitPrice: product.price,
      finish: selectedFinish,
      pageUrl: currentUrl,
    })
  );

  return (
    <div className="bg-surface pb-24 lg:pb-16">
      <PageMeta title={product.name} description={product.shortDescription} />

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs text-on-surface-variant mb-8"
        >
          <Link to="/" className="hover:text-primary transition-colors">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link to="/furniture" className="hover:text-primary transition-colors">
            Furniture
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-primary font-medium truncate">{product.name}</span>
        </nav>

        {/* Main Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden bg-surface-container border brass-hairline card-elevation">
              <SafeImage
                src={product.gallery[selectedImage] || product.image}
                fallbackSrc={product.fallbackImage}
                alt={`${product.name} view ${selectedImage + 1}`}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>

            {product.gallery.length > 1 && (
              <div className="grid grid-cols-3 gap-3 sm:gap-4">
                {product.gallery.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedImage(idx)}
                    aria-label={`View image ${idx + 1}`}
                    className={`aspect-[4/3] rounded-xl overflow-hidden bg-surface-container border-2 transition-all ${
                      selectedImage === idx
                        ? 'border-secondary'
                        : 'border-transparent opacity-75 hover:opacity-100'
                    }`}
                  >
                    <SafeImage
                      src={img}
                      fallbackSrc={product.fallbackImage}
                      alt={`${product.name} thumbnail ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Contiguous Purchase Module */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="space-y-3 border-b brass-hairline pb-6">
              <p className="text-xs font-semibold text-on-tertiary-container tracking-wider">
                {product.categoryLabel} · Handcrafted to Order
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-primary leading-tight">
                {product.name}
              </h1>
              <p className="text-2xl sm:text-3xl font-bold text-secondary tabular-nums pt-1">
                {formatNaira(product.price, product.isStartingPrice)}
              </p>
              <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed pt-1">
                {product.description}
              </p>
            </div>

            {/* Finish Selector */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-primary">Select Timber / Upholstery Finish</span>
                <span className="text-on-surface-variant">{selectedFinish}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.finishOptions.map((option) => {
                  const active = selectedFinish === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setSelectedFinish(option)}
                      className={`min-h-[44px] px-3.5 py-2 rounded-lg text-xs font-medium transition-colors border ${
                        active
                          ? 'bg-primary-container text-on-primary border-primary-container'
                          : 'bg-surface-container-lowest text-primary border-outline-variant/70 hover:border-on-tertiary-container'
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity & Primary Actions */}
            <div className="space-y-3 pt-1">
              <div className="flex items-center gap-4">
                <span className="text-xs font-semibold text-primary">Quantity</span>
                <div className="inline-flex items-center rounded-lg border border-outline-variant/70 bg-surface-container-lowest">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-11 h-11 flex items-center justify-center text-primary hover:bg-surface-container transition-colors rounded-l-lg"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-12 text-center text-sm font-semibold text-primary tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="w-11 h-11 flex items-center justify-center text-primary hover:bg-surface-container transition-colors rounded-r-lg"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <span className="text-xs text-on-surface-variant tabular-nums ml-auto">
                  Subtotal: <strong className="text-primary">{formatNaira(product.price * quantity)}</strong>
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => addItem(product, quantity, selectedFinish)}
                  className="min-h-[52px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-primary-container text-on-primary text-sm font-semibold hover:bg-primary transition-colors"
                >
                  <Truck className="w-4 h-4" />
                  <span>Add to Cart</span>
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[52px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-secondary text-on-secondary text-sm font-semibold hover:bg-on-secondary-fixed-variant transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Order on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Key Specifications Ledger */}
            <ScrollReveal variant="pop-up" className="rounded-xl bg-surface-container-low border brass-hairline p-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs pb-4 border-b brass-hairline">
                <div className="flex items-start gap-2">
                  <Ruler className="w-4 h-4 text-on-tertiary-container shrink-0 mt-0.5" />
                  <div>
                    <span className="text-on-surface-variant block">Dimensions</span>
                    <span className="font-semibold text-primary mt-0.5 block">
                      {product.dimensions}
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Clock className="w-4 h-4 text-on-tertiary-container shrink-0 mt-0.5" />
                  <div>
                    <span className="text-on-surface-variant block">Lead Time</span>
                    <span className="font-semibold text-primary mt-0.5 block">
                      {product.leadTime}
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-on-tertiary-container shrink-0 mt-0.5" />
                  <div>
                    <span className="text-on-surface-variant block">Guarantee</span>
                    <span className="font-semibold text-primary mt-0.5 block">
                      {product.warranty}
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-xs font-semibold text-primary mb-2.5">
                  Materials &amp; Construction
                </h2>
                <ul className="space-y-1.5 text-sm text-on-surface-variant">
                  {product.materials.map((m) => (
                    <li key={m} className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-secondary shrink-0" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t brass-hairline">
                <h2 className="text-xs font-semibold text-primary mb-2">
                  Highlights
                </h2>
                <ul className="space-y-1 text-xs text-on-surface-variant">
                  {product.highlights.map((h) => (
                    <li key={h}>· {h}</li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* Related Products */}
        <section className="mt-20 pt-14 border-t brass-hairline">
          <ScrollReveal variant="fade-up" className="flex items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold text-secondary tracking-wider">
                Complete Your Space
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-primary mt-1">
                Related Pieces
              </h2>
            </div>
            <Link
              to="/furniture"
              className="min-h-[44px] inline-flex items-center text-sm font-semibold text-primary hover:text-secondary transition-colors whitespace-nowrap"
            >
              View All
            </Link>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((item, idx) => (
              <ScrollReveal key={item.id} variant="pop-up" delayIndex={idx % 3} className="h-full">
                <ProductCard product={item} />
              </ScrollReveal>
            ))}
          </div>
        </section>
      </div>

      {/* Sticky Mobile Bottom Action Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-surface-container-lowest/95 backdrop-blur-md border-t brass-hairline px-4 py-3 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] text-on-surface-variant truncate">{product.name}</p>
          <p className="text-base font-bold text-secondary tabular-nums">
            {formatNaira(product.price * quantity)}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => addItem(product, quantity, selectedFinish)}
            className="min-h-[44px] px-4 py-2 rounded-lg bg-primary-container text-on-primary text-xs font-semibold whitespace-nowrap"
          >
            Add
          </button>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-secondary text-on-secondary text-xs font-semibold whitespace-nowrap"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Order</span>
          </a>
        </div>
      </div>
    </div>
  );
}
