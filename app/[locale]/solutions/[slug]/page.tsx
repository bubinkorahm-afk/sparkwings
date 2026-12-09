import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { locale as rootLocale } from 'next/root-params';
import { PageView } from '@/components/page/PageView';
import { solutions, type SolutionSlug } from '@/content/pages/solutions';
import { asLocale, pageMetadata } from '@/lib/page-meta';

export function generateStaticParams() {
  return Object.keys(solutions).map(slug => ({ slug }));
}

const find = (slug: string) => (slug in solutions ? solutions[slug as SolutionSlug] : null);

export async function generateMetadata({ params }: PageProps<'/[locale]/solutions/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const page = find(slug);
  if (!page) return {};
  const locale = asLocale(await rootLocale());
  return pageMetadata(page[locale], `/solutions/${slug}`, locale);
}

export default async function SolutionPage({ params }: PageProps<'/[locale]/solutions/[slug]'>) {
  const { slug } = await params;
  const page = find(slug);
  if (!page) notFound();
  const locale = asLocale(await rootLocale());
  return <PageView content={page[locale]} path={`/solutions/${slug}`} locale={locale} />;
}
