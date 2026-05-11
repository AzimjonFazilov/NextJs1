import { products } from '@/data/products';
import ProductDetailClient from './ProductDetailClient';
import { notFound } from 'next/navigation';

// ─── generateStaticParams ─────────────────────────────────────────────────────

export function generateStaticParams() {
  const locales = ['en', 'ru', 'tg'];
  return locales.flatMap((locale) =>
    products.map((product) => ({ locale, id: product.id }))
  );
}

// ─── Page (Server Component) ──────────────────────────────────────────────────

interface PageProps {
  params: Promise<{ locale: string; id: string }>;
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { locale, id } = await params;

  const product = products.find((p) => p.id === id);
  if (!product) {
    notFound();
  }

  const related = products
    .filter((p) => p.id !== id && p.category === product.category)
    .slice(0, 3);

  return <ProductDetailClient locale={locale} product={product} related={related} />;
}
