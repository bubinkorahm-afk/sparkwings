/**
 * Content model for inner pages. Each page file exports `{ en: PageContent, ar: PageContent }`
 * and is rendered by components/page/PageView.tsx — edit text here, not in components.
 *
 * NO FAKE DATA: prices, regulatory dates/thresholds, course details and results stay as visible
 * placeholders like "[PRICE]" or "[CONFIRM WITH ZATCA]" and are listed in CONTENT-TODO.md.
 * Arabic strings: TODO native review.
 */
import type { LeadService } from '@/content/home';

export type Locale = 'en' | 'ar';
export type Localized<T> = Record<Locale, T>;

export type IconName =
  | 'cart' | 'users' | 'store' | 'boxes' | 'truck' | 'calculator' | 'userCog' | 'globe' | 'receipt' | 'qr'
  | 'printer' | 'languages' | 'pin' | 'route' | 'offline' | 'calendarCheck' | 'navigation' | 'sync' | 'shield'
  | 'phone' | 'code' | 'layout' | 'mail' | 'server' | 'graduation' | 'sheet' | 'database' | 'search' | 'rocket'
  | 'support' | 'settings' | 'pen' | 'gauge' | 'workflow' | 'cloud' | 'lock' | 'clock' | 'package' | 'chart'
  | 'wallet' | 'plug' | 'layers' | 'devices' | 'fileCheck' | 'handshake' | 'book' | 'video' | 'award' | 'image';

export type VisualKey = 'odoo' | 'zatca' | 'routewings' | 'billing' | 'web';

/** `href` is a locale-less internal path, an #anchor, or a full URL with `external` (opens in a new tab) */
export type Cta = { label: string; href: string; primary?: boolean; external?: boolean };

export type Hero = {
  eyebrow: string;
  title: string;
  titleGrad?: string;
  intro: string;
  ctas: Cta[];
  visual?: VisualKey;
  /** Show the Odoo Learning Partner badge under the intro */
  odooBadge?: boolean;
};

export type Block =
  | { type: 'features'; anchor?: string; eyebrow?: string; title: string; titleGrad?: string; intro?: string; columns?: 2 | 3 | 4; items: { icon: IconName; title: string; body: string; href?: string }[] }
  | { type: 'split'; eyebrow?: string; title: string; titleGrad?: string; body: string; points?: string[]; visual: VisualKey; reverse?: boolean; cta?: Cta }
  | { type: 'steps'; eyebrow?: string; title: string; titleGrad?: string; items: { title: string; body: string }[] }
  | { type: 'packages'; title: string; titleGrad?: string; intro?: string; note?: string; items: { name: string; price: string; for: string; features: string[]; featured?: boolean; cta: Cta }[] }
  | { type: 'compare'; title: string; titleGrad?: string; intro?: string; note?: string; columns: { label: string; title: string; points: string[] }[] }
  | { type: 'checklist'; eyebrow?: string; title: string; titleGrad?: string; intro?: string; items: string[] }
  | { type: 'placeholders'; title: string; intro?: string; items: string[] }
  | { type: 'callout'; title: string; body: string; ctas: Cta[] }
  | { type: 'faq'; title: string; items: { q: string; a: string }[] };

export type PageContent = {
  /** Short page name for breadcrumbs */
  label: string;
  meta: { title: string; description: string };
  /** Breadcrumb trail between Home and this page: plain labels, or links to parent pages */
  crumbs?: (string | { label: string; href: string })[];
  hero: Hero;
  blocks: Block[];
  /** Lead form at the bottom; omit to hide */
  form?: { title: string; titleGrad?: string; body: string; service: LeadService; variant?: 'quick' | 'full' };
  /** Structured data type for this page */
  schema?:
    | { type: 'Product'; name: string; description: string }
    | { type: 'Service'; name: string; description: string }
    /** Listing page: emitted as a CollectionPage with an ItemList of the linked pages */
    | { type: 'CollectionPage'; name: string; description: string; items: { name: string; path: string }[] };
};
