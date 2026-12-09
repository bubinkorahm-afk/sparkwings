import type { Metadata } from 'next';
import { locale as rootLocale } from 'next/root-params';
import { PageView } from '@/components/page/PageView';
import { training } from '@/content/pages/training';
import { asLocale, pageMetadata } from '@/lib/page-meta';

export async function generateMetadata(): Promise<Metadata> {
  const locale = asLocale(await rootLocale());
  return pageMetadata(training[locale], '/training', locale);
}

export default async function TrainingPage() {
  const locale = asLocale(await rootLocale());
  return <PageView content={training[locale]} path="/training" locale={locale} />;
}
