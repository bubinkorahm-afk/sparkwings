import type { Metadata } from 'next';
import { locale as rootLocale } from 'next/root-params';
import { PageView } from '@/components/page/PageView';
import { productsOverview } from '@/content/pages/products-overview';
import { asLocale, pageMetadata } from '@/lib/page-meta';

export async function generateMetadata(): Promise<Metadata> {
  const locale = asLocale(await rootLocale());
  return pageMetadata(productsOverview[locale], '/products', locale);
}

export default async function ProductsPage() {
  const locale = asLocale(await rootLocale());
  return <PageView content={productsOverview[locale]} path="/products" locale={locale} />;
}
