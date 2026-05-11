import { products } from '@/data/products';
import ProductsClient from './ProductsClient';


// ─── Server Page (passes data to client) ─────────────────────────────────────

interface PageProps {
  params: Promise<{ locale: string }>;
  searchParams?: Promise<{ category?: string; search?: string }>;
}

export default async function ProductsPage({ params, searchParams }: PageProps) {
  const { locale } = await params;
  const sp = await searchParams;
  const activeCategory = sp?.category ?? 'all';
  const search = sp?.search ?? '';

  return (
    <ProductsClient
      locale={locale}
      initialCategory={activeCategory}
      initialSearch={search}
      products={products}
    />
  );
}
