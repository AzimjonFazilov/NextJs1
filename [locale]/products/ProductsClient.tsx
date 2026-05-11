'use client';

import { useState, useMemo } from 'react';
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

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-4 h-4 ${star <= Math.round(rating) ? 'text-amber-400' : 'text-gray-600'}`}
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

// ─── Product Card ─────────────────────────────────────────────────────────────

function ProductCard({
  product,
  locale,
}: {
  product: Product;
  locale: string;
}) {
  const t = useTranslations();
  const [addedToCart, setAddedToCart] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!product.stock) return;
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <Link
      href={`/${locale}/products/${product.id}`}
      id={`product-card-${product.id}`}
      className="group relative bg-gray-900 rounded-2xl overflow-hidden border border-gray-800 hover:border-violet-500/50 transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-violet-500/20 flex flex-col cursor-pointer"
    >
      {/* Image placeholder */}
      <div
        className="relative h-52 flex items-center justify-center overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${product.imageGradient[0]}, ${product.imageGradient[1]})` }}
      >
        <span className="text-6xl opacity-30 group-hover:opacity-50 group-hover:scale-110 transition-all duration-500 select-none">
          {categoryEmoji(product.category)}
        </span>
        {/* Discount badge */}
        {product.discount > 0 && (
          <div className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-lg">
            -{product.discount}% {t('products.off')}
          </div>
        )}
        {/* Out-of-stock overlay */}
        {!product.stock && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <span className="text-white font-bold text-lg tracking-wide">{t('products.outOfStock')}</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        <span className="text-xs font-semibold uppercase tracking-widest text-violet-400 mb-2">
          {t(`products.${product.category}` as any)}
        </span>

        <h3 className="text-white font-bold text-lg leading-snug mb-2 group-hover:text-violet-300 transition-colors">
          {product.name}
        </h3>

        <p className="text-gray-400 text-sm leading-relaxed mb-3 line-clamp-2 flex-1">
          {product.description}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-4">
          <StarRating rating={product.rating} />
          <span className="text-amber-400 font-semibold text-sm">{product.rating}</span>
          <span className="text-gray-500 text-xs">
            ({product.reviewCount.toLocaleString()} {t('products.reviews')})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-3 mb-4">
          <span className="text-2xl font-black text-white">${product.price}</span>
          <span className="text-gray-500 line-through text-sm">${product.originalPrice}</span>
        </div>

        {/* Add to cart */}
        <button
          id={`add-to-cart-${product.id}`}
          onClick={handleAddToCart}
          className={`w-full py-3 rounded-xl font-bold text-sm tracking-wide transition-all duration-300 ${
            !product.stock
              ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
              : addedToCart
              ? 'bg-gradient-to-r from-emerald-600 to-green-600 text-white scale-[0.98] shadow-lg shadow-emerald-500/30'
              : 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white hover:from-violet-500 hover:to-indigo-500 hover:shadow-lg hover:shadow-violet-500/40 active:scale-95'
          }`}
          disabled={!product.stock}
        >
          {addedToCart ? '✓ Added!' : product.stock ? t('products.addToCart') : t('products.outOfStock')}
        </button>
      </div>
    </Link>
  );
}

// ─── Main Client Component ─────────────────────────────────────────────────────

export default function ProductsClient({
  locale,
  initialCategory,
  initialSearch,
  products,
}: {
  locale: string;
  initialCategory: string;
  initialSearch: string;
  products: Product[];
}) {
  const t = useTranslations();
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [search, setSearch] = useState(initialSearch);

  const categories = [
    { key: 'all', label: t('products.all') },
    { key: 'electronics', label: t('products.electronics') },
    { key: 'clothing', label: t('products.clothing') },
    { key: 'books', label: t('products.books') },
    { key: 'sports', label: t('products.sports') },
  ];

  const filtered = useMemo(
    () =>
      products.filter((p) => {
        const matchCat = activeCategory === 'all' || p.category === activeCategory;
        const matchSearch =
          search === '' ||
          p.name.toLowerCase().includes(search.toLowerCase()) ||
          p.description.toLowerCase().includes(search.toLowerCase());
        return matchCat && matchSearch;
      }),
    [products, activeCategory, search]
  );

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* ─── Sticky Header ─────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 bg-gray-950/80 backdrop-blur-xl border-b border-gray-800/60 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href={`/${locale}`} id="header-logo" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center font-black text-sm">
              S
            </div>
            <span className="text-xl font-black bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
              {t('navigation.logo')}
            </span>
          </Link>

          {/* Nav */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-400">
            <Link href={`/${locale}`} id="nav-home" className="hover:text-white transition-colors">
              {t('navigation.home')}
            </Link>
            <Link href={`/${locale}/products`} id="nav-products" className="text-violet-400">
              {t('navigation.products')}
            </Link>
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <button
              id="cart-icon-btn"
              className="relative p-2.5 rounded-xl bg-gray-800 hover:bg-gray-700 transition-colors"
              aria-label={t('navigation.cart')}
            >
              <svg className="w-5 h-5 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* ─── Hero Section ──────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-950 via-violet-950/40 to-gray-950 px-6 py-24">
        {/* BG Orbs */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-violet-600/20 border border-violet-500/30 rounded-full px-4 py-2 mb-6 text-sm font-semibold text-violet-300">
            <span className="w-2 h-2 bg-violet-400 rounded-full animate-pulse" />
            {t('hero.badge')}
          </div>

          {/* Heading */}
          <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6 leading-none">
            <span className="bg-gradient-to-r from-white via-violet-200 to-indigo-300 bg-clip-text text-transparent">
              {t('hero.title')}
            </span>
          </h1>

          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            {t('hero.subtitle')}
          </p>

          {/* Animated Search Bar */}
          <div className="relative max-w-xl mx-auto mb-8">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              id="product-search-input"
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t('hero.searchPlaceholder')}
              className="w-full pl-12 pr-6 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:border-violet-500 focus:bg-white/15 transition-all duration-300 text-lg"
            />
          </div>

          {/* CTAs */}
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <button
              id="hero-cta-btn"
              onClick={() => document.getElementById('products-grid')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 bg-gradient-to-r from-violet-600 to-indigo-600 rounded-2xl font-bold text-lg hover:from-violet-500 hover:to-indigo-500 transition-all duration-300 hover:shadow-xl hover:shadow-violet-500/40 hover:scale-105 active:scale-95"
            >
              {t('hero.cta')}
            </button>
            <button
              id="hero-secondary-btn"
              className="px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl font-bold text-lg hover:bg-white/20 transition-all duration-300"
            >
              {t('hero.ctaSecondary')}
            </button>
          </div>
        </div>
      </section>

      {/* ─── Filter Tabs ───────────────────────────────────────────────────── */}
      <div className="sticky top-[73px] z-40 bg-gray-950/90 backdrop-blur-xl border-b border-gray-800/60 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center gap-2 overflow-x-auto">
          {categories.map(({ key, label }) => (
            <button
              key={key}
              id={`filter-tab-${key}`}
              onClick={() => setActiveCategory(key)}
              className={`flex-shrink-0 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 ${
                activeCategory === key
                  ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/30'
                  : 'bg-gray-800/60 text-gray-400 hover:bg-gray-700 hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
          <div className="ml-auto flex-shrink-0 text-sm text-gray-500 font-medium">
            {filtered.length} {filtered.length === 1 ? 'item' : 'items'}
          </div>
        </div>
      </div>

      {/* ─── Product Grid ──────────────────────────────────────────────────── */}
      <main id="products-grid" className="max-w-7xl mx-auto px-6 py-12">
        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <div className="text-6xl mb-4">🔍</div>
            <p className="text-xl text-gray-400">{t('common.notFound')}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} locale={locale} />
            ))}
          </div>
        )}
      </main>

      {/* ─── Footer ────────────────────────────────────────────────────────── */}
      <footer className="border-t border-gray-800 bg-gray-950 px-6 py-16 mt-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Company */}
          <div>
            <h4 className="text-white font-bold mb-4">{t('footer.company')}</h4>
            <ul className="space-y-2">
              {(['aboutUs', 'careers', 'press', 'blog'] as const).map((key) => (
                <li key={key}>
                  <a href="#" className="text-gray-400 hover:text-violet-400 text-sm transition-colors">
                    {t(`footer.${key}`)}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {/* Support */}
          <div>
            <h4 className="text-white font-bold mb-4">{t('footer.support')}</h4>
            <ul className="space-y-2">
              {(['helpCenter', 'returns', 'shipping', 'tracking'] as const).map((key) => (
                <li key={key}>
                  <a href="#" className="text-gray-400 hover:text-violet-400 text-sm transition-colors">
                    {t(`footer.${key}`)}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {/* Newsletter */}
          <div>
            <h4 className="text-white font-bold mb-4">{t('footer.newsletter')}</h4>
            <p className="text-gray-400 text-sm mb-4">{t('footer.newsletterText')}</p>
            <div className="flex gap-2">
              <input
                id="footer-newsletter-input"
                type="email"
                placeholder="email@example.com"
                className="flex-1 px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-white text-sm placeholder-gray-500 focus:outline-none focus:border-violet-500"
              />
              <button
                id="footer-subscribe-btn"
                className="px-4 py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 rounded-xl font-bold text-sm hover:from-violet-500 hover:to-indigo-500 transition-all"
              >
                {t('footer.subscribe')}
              </button>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <span>
            © 2025 {t('navigation.logo')}. {t('footer.rights')}
          </span>
          <div className="flex gap-4">
            <a href="#" className="hover:text-violet-400 transition-colors">{t('footer.privacy')}</a>
            <a href="#" className="hover:text-violet-400 transition-colors">{t('footer.terms')}</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
