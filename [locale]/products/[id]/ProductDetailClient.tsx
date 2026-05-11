'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import LanguageSwitcher from '@/components/LanguageSwitcher';

// ─── Types ─────────────────────────────────────────────────────────────────────

type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice: number;
  discount: number;
  category: string;
  rating: number;
  reviewCount: number;
  stock: boolean;
  brand: string;
  weight: string;
  dimensions: string;
  material: string;
  warranty: string;
  sku: string;
  imageGradient: [string, string];
};

// ─── Star Rating ──────────────────────────────────────────────────────────────

function StarRating({ rating, size = 'md' }: { rating: number; size?: 'sm' | 'md' | 'lg' }) {
  const sizeMap = { sm: 'w-4 h-4', md: 'w-5 h-5', lg: 'w-6 h-6' };
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`${sizeMap[size]} ${star <= Math.round(rating) ? 'text-amber-400' : 'text-gray-600'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

// ─── Category Emoji ───────────────────────────────────────────────────────────

function categoryEmoji(cat: string) {
  switch (cat) {
    case 'electronics': return '⚡';
    case 'clothing': return '👔';
    case 'books': return '📚';
    case 'sports': return '🏆';
    default: return '🛍️';
  }
}

// ─── Related Card ─────────────────────────────────────────────────────────────

function RelatedCard({ product, locale }: { product: Product; locale: string }) {
  const t = useTranslations();
  return (
    <Link
      href={`/${locale}/products/${product.id}`}
      id={`related-card-${product.id}`}
      className="group bg-gray-900 border border-gray-800 hover:border-violet-500/50 rounded-2xl overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-violet-500/20 flex flex-col"
    >
      <div
        className="h-40 flex items-center justify-center text-5xl opacity-30 group-hover:opacity-50 transition-opacity"
        style={{ background: `linear-gradient(135deg, ${product.imageGradient[0]}, ${product.imageGradient[1]})` }}
      >
        {categoryEmoji(product.category)}
      </div>
      <div className="p-4 flex flex-col flex-1">
        <span className="text-xs text-violet-400 font-semibold uppercase tracking-widest mb-1">
          {t(`products.${product.category}` as any)}
        </span>
        <h3 className="text-white font-bold text-sm mb-2 group-hover:text-violet-300 transition-colors line-clamp-2">
          {product.name}
        </h3>
        <div className="flex items-baseline gap-2 mt-auto">
          <span className="text-lg font-black text-white">${product.price}</span>
          <span className="text-gray-500 line-through text-xs">${product.originalPrice}</span>
        </div>
      </div>
    </Link>
  );
}

// ─── Main Client Component ────────────────────────────────────────────────────

export default function ProductDetailClient({
  locale,
  product,
  related,
}: {
  locale: string;
  product: Product;
  related: Product[];
}) {
  const t = useTranslations();
  const [cartAdded, setCartAdded] = useState(false);

  const handleAddToCart = () => {
    if (!product.stock) return;
    setCartAdded(true);
    setTimeout(() => setCartAdded(false), 2500);
  };

  const specs = [
    { label: t('products.brand'), value: product.brand },
    { label: t('products.weight'), value: product.weight },
    { label: t('products.dimensions'), value: product.dimensions },
    { label: t('products.material'), value: product.material },
    { label: t('products.warranty'), value: product.warranty },
    { label: t('products.sku'), value: product.sku },
  ];

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* ─── Sticky Header ─────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 bg-gray-950/80 backdrop-blur-xl border-b border-gray-800/60 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <Link href={`/${locale}`} id="detail-header-logo" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center font-black text-sm">
              S
            </div>
            <span className="text-xl font-black bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
              {t('navigation.logo')}
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <Link
              href={`/${locale}/products`}
              id="detail-back-products"
              className="hidden md:flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-xl text-sm font-medium text-gray-300 transition-colors"
            >
              ← {t('navigation.products')}
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10">
        {/* ─── Breadcrumb ─────────────────────────────────────────────────── */}
        <nav
          className="flex items-center gap-2 text-sm text-gray-500 mb-8"
          aria-label="Breadcrumb"
        >
          <Link href={`/${locale}`} id="breadcrumb-home" className="hover:text-violet-400 transition-colors">
            {t('products.breadcrumbHome')}
          </Link>
          <span className="text-gray-700">/</span>
          <Link href={`/${locale}/products`} id="breadcrumb-products" className="hover:text-violet-400 transition-colors">
            {t('products.breadcrumbProducts')}
          </Link>
          <span className="text-gray-700">/</span>
          <span className="text-gray-300 font-medium truncate max-w-[200px]">{product.name}</span>
        </nav>

        {/* ─── Main Product Layout ─────────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Large Image Area */}
          <div>
            <div
              className="relative w-full aspect-square rounded-3xl flex items-center justify-center overflow-hidden shadow-2xl"
              style={{ background: `linear-gradient(135deg, ${product.imageGradient[0]}, ${product.imageGradient[1]})` }}
            >
              <span className="text-[120px] opacity-25 select-none">
                {categoryEmoji(product.category)}
              </span>
              {/* Gloss overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10 pointer-events-none rounded-3xl" />
              {/* Discount badge */}
              {product.discount > 0 && (
                <div className="absolute top-5 right-5 bg-red-500 text-white text-sm font-black px-3 py-1.5 rounded-full shadow-xl">
                  -{product.discount}% {t('products.off')}
                </div>
              )}
            </div>
          </div>

          {/* Details Panel */}
          <div className="flex flex-col">
            {/* Category + Stock */}
            <div className="flex items-center gap-3 mb-4 flex-wrap">
              <span className="px-3 py-1 bg-violet-600/20 border border-violet-500/30 rounded-full text-violet-300 text-xs font-bold uppercase tracking-widest">
                {t(`products.${product.category}` as any)}
              </span>
              <div className="flex items-center gap-1.5">
                <span
                  className={`w-2.5 h-2.5 rounded-full ${
                    product.stock
                      ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]'
                      : 'bg-red-400 shadow-[0_0_8px_#f87171]'
                  }`}
                />
                <span
                  className={`text-sm font-semibold ${product.stock ? 'text-emerald-400' : 'text-red-400'}`}
                >
                  {product.stock ? t('products.inStock') : t('products.outOfStock')}
                </span>
              </div>
            </div>

            {/* Title */}
            <h1 className="text-4xl font-black leading-tight mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              {product.name}
            </h1>

            {/* Rating Row */}
            <div className="flex items-center gap-3 mb-6">
              <StarRating rating={product.rating} size="lg" />
              <span className="text-amber-400 font-bold text-lg">{product.rating}</span>
              <span className="text-gray-500 text-sm">
                ({product.reviewCount.toLocaleString()} {t('products.reviews')})
              </span>
            </div>

            {/* Price Section */}
            <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6 mb-6">
              <p className="text-gray-400 text-sm mb-1">{t('products.originalPrice')}</p>
              <p className="text-gray-500 line-through text-xl mb-3">${product.originalPrice}</p>
              <p className="text-gray-400 text-sm mb-1">{t('products.salePrice')}</p>
              <p className="text-5xl font-black text-white mb-3">${product.price}</p>
              <div className="inline-flex items-center gap-1 bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-sm font-bold px-3 py-1 rounded-full">
                ✓ You save ${product.originalPrice - product.price} ({product.discount}% off)
              </div>
            </div>

            {/* Description */}
            <div className="mb-6">
              <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-2">
                {t('products.description')}
              </h2>
              <p className="text-gray-300 leading-relaxed">{product.description}</p>
            </div>

            {/* Add to Cart Button */}
            <button
              id="detail-add-to-cart"
              onClick={handleAddToCart}
              disabled={!product.stock}
              className={`w-full py-5 rounded-2xl font-black text-lg tracking-wide transition-all duration-500 ${
                !product.stock
                  ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
                  : cartAdded
                  ? 'bg-gradient-to-r from-emerald-600 to-green-600 text-white shadow-xl shadow-emerald-500/40 scale-[0.98]'
                  : 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white hover:from-violet-500 hover:to-indigo-500 hover:shadow-xl hover:shadow-violet-500/40 hover:scale-[1.02] active:scale-[0.98]'
              }`}
            >
              {cartAdded
                ? '✓ Added to Cart!'
                : product.stock
                ? t('products.addToCart')
                : t('products.outOfStock')}
            </button>
          </div>
        </div>

        {/* ─── Specifications Table ──────────────────────────────────────────── */}
        <section className="mb-16" aria-label={t('products.specifications')}>
          <h2 className="text-2xl font-black mb-6 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            {t('products.specifications')}
          </h2>
          <div className="bg-gray-900/60 border border-gray-800 rounded-2xl overflow-hidden">
            <table className="w-full text-sm">
              <tbody>
                {specs.map((spec, i) => (
                  <tr
                    key={spec.label}
                    className={`border-b border-gray-800/60 last:border-0 ${
                      i % 2 === 0 ? 'bg-gray-900/30' : ''
                    }`}
                  >
                    <td className="px-6 py-4 font-semibold text-gray-400 w-1/3">{spec.label}</td>
                    <td className="px-6 py-4 text-white font-medium">{spec.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ─── Related Products ──────────────────────────────────────────────── */}
        {related.length > 0 && (
          <section aria-label={t('products.relatedProducts')}>
            <h2 className="text-2xl font-black mb-6 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              {t('products.relatedProducts')}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((p) => (
                <RelatedCard key={p.id} product={p} locale={locale} />
              ))}
            </div>
          </section>
        )}
      </main>

      {/* ─── Footer ────────────────────────────────────────────────────────── */}
      <footer className="border-t border-gray-800 mt-16 px-6 py-12 text-center text-gray-500 text-sm">
        <span>© 2025 {t('navigation.logo')}. {t('footer.rights')}</span>
      </footer>
    </div>
  );
}
