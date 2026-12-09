import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { locale as rootLocale } from 'next/root-params';
import { PageView } from '@/components/page/PageView';
import { products, type ProductSlug } from '@/content/pages/products';
import { asLocale, pageMetadata } from '@/lib/page-meta';

export function generateStaticParams() {
  return Object.keys(products).map(slug => ({ slug }));
}

const find = (slug: string) => (slug in products ? products[slug as ProductSlug] : null);

export async function generateMetadata({ params }: PageProps<'/[locale]/products/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const page = find(slug);
  if (!page) return {};
  const locale = asLocale(await rootLocale());
  return pageMetadata(page[locale], `/products/${slug}`, locale);
}

export default async function ProductPage({ params }: PageProps<'/[locale]/products/[slug]'>) {
  const { slug } = await params;
  const page = find(slug);
  if (!page) notFound();
  const locale = asLocale(await rootLocale());
  return <PageView content={page[locale]} path={`/products/${slug}`} locale={locale} />;
}
