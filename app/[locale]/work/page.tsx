import type { Metadata } from 'next';
import { locale as rootLocale } from 'next/root-params';
import { PageView } from '@/components/page/PageView';
import { workIndex } from '@/content/pages/work';
import { asLocale, pageMetadata } from '@/lib/page-meta';

export async function generateMetadata(): Promise<Metadata> {
  const locale = asLocale(await rootLocale());
  return pageMetadata(workIndex[locale], '/work', locale);
}

export default async function WorkPage() {
  const locale = asLocale(await rootLocale());
  return <PageView content={workIndex[locale]} path="/work" locale={locale} />;
}
