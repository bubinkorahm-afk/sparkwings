import type { Metadata } from 'next';
import { locale as rootLocale } from 'next/root-params';
import { ToolPage } from '@/components/tools/ToolPage';
import { FitFinderQuiz } from '@/components/tools/FitFinderQuiz';
import { fitCopy } from '@/content/tools';
import { asLocale } from '@/lib/page-meta';

const meta = {
  en: { title: 'ERP Fit Finder — Which Odoo Apps Do You Need?', description: 'Answer five quick questions to see which Odoo apps and implementation package fit your business in India or Saudi Arabia.', crumb: 'ERP Fit Finder', eyebrow: 'Free tool' },
  ar: { title: 'أداة اختيار نظام ERP — ما تطبيقات أودو التي تحتاجها؟', description: 'أجب عن خمسة أسئلة سريعة لمعرفة تطبيقات أودو والباقة المناسبة لأعمالك.', crumb: 'أداة اختيار ERP', eyebrow: 'أداة مجانية' },
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = asLocale(await rootLocale());
  const m = meta[locale];
  return {
    title: m.title,
    description: m.description,
    alternates: { canonical: `/${locale}/tools/erp-fit-finder`, languages: { 'en-IN': '/en/tools/erp-fit-finder', 'en-SA': '/en/tools/erp-fit-finder', 'ar-SA': '/ar/tools/erp-fit-finder', 'x-default': '/en/tools/erp-fit-finder' } },
  };
}

export default async function FitFinderPage() {
  const locale = asLocale(await rootLocale());
  const copy = fitCopy[locale];
  return (
    <ToolPage eyebrow={meta[locale].eyebrow} title={copy.title} titleGrad={copy.titleGrad} intro={copy.intro} crumb={meta[locale].crumb}>
      <FitFinderQuiz copy={copy} />
    </ToolPage>
  );
}
