import type { Metadata } from 'next';
import type { PageContent } from '@/content/pages/types';

/** Metadata (title, description, canonical, hreflang) for a locale-less path like "/solutions/odoo-erp". */
export function pageMetadata(content: PageContent, path: string, locale: string): Metadata {
  return {
    title: content.meta.title,
    description: content.meta.description,
    alternates: {
      canonical: `/${locale}${path}`,
      languages: { 'en-IN': `/en${path}`, 'en-SA': `/en${path}`, 'ar-SA': `/ar${path}`, 'x-default': `/en${path}` },
    },
    openGraph: { title: content.meta.title, description: content.meta.description, url: `/${locale}${path}` },
  };
}

export const asLocale = (l: string | undefined) => (l === 'ar' ? 'ar' : 'en') as 'en' | 'ar';
