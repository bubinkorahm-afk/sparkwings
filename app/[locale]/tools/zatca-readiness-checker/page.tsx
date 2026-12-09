import type { Metadata } from 'next';
import { locale as rootLocale } from 'next/root-params';
import { ToolPage } from '@/components/tools/ToolPage';
import { ZatcaChecker } from '@/components/tools/ZatcaChecker';
import { zatcaCopy } from '@/content/tools';
import { asLocale } from '@/lib/page-meta';

const meta = {
  en: { title: 'ZATCA Readiness Checker — Phase 1 & Phase 2 E-invoicing', description: 'Four questions to see which ZATCA e-invoicing phase likely applies to your business in Saudi Arabia and what to do next.', crumb: 'ZATCA Readiness Checker', eyebrow: 'Free tool' },
  ar: { title: 'أداة جاهزية زاتكا — الفوترة الإلكترونية للمرحلتين', description: 'أربعة أسئلة لمعرفة مرحلة فوترة زاتكا المرجّح انطباقها على منشأتك والخطوة التالية.', crumb: 'أداة جاهزية زاتكا', eyebrow: 'أداة مجانية' },
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = asLocale(await rootLocale());
  const m = meta[locale];
  return {
    title: m.title,
    description: m.description,
    alternates: { canonical: `/${locale}/tools/zatca-readiness-checker`, languages: { 'en-IN': '/en/tools/zatca-readiness-checker', 'en-SA': '/en/tools/zatca-readiness-checker', 'ar-SA': '/ar/tools/zatca-readiness-checker', 'x-default': '/en/tools/zatca-readiness-checker' } },
  };
}

export default async function ZatcaCheckerPage() {
  const locale = asLocale(await rootLocale());
  const copy = zatcaCopy[locale];
  return (
    <ToolPage eyebrow={meta[locale].eyebrow} title={copy.title} titleGrad={copy.titleGrad} intro={copy.intro} crumb={meta[locale].crumb} footnote={copy.disclaimer}>
      <ZatcaChecker copy={copy} />
    </ToolPage>
  );
}
