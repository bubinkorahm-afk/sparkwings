import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { locale as rootLocale } from 'next/root-params';
import { PageView } from '@/components/page/PageView';
import { workCases, type WorkSlug } from '@/content/pages/work';
import { asLocale, pageMetadata } from '@/lib/page-meta';

export function generateStaticParams() {
  return Object.keys(workCases).map(slug => ({ slug }));
}

const find = (slug: string) => (slug in workCases ? workCases[slug as WorkSlug] : null);

export async function generateMetadata({ params }: PageProps<'/[locale]/work/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const page = find(slug);
  if (!page) return {};
  const locale = asLocale(await rootLocale());
  return pageMetadata(page[locale], `/work/${slug}`, locale);
}

export default async function WorkCasePage({ params }: PageProps<'/[locale]/work/[slug]'>) {
  const { slug } = await params;
  const page = find(slug);
  if (!page) notFound();
  const locale = asLocale(await rootLocale());
  return <PageView content={page[locale]} path={`/work/${slug}`} locale={locale} />;
}
