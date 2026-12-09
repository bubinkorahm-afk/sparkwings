import type { Block, IconName, Localized, PageContent } from './types';
import { products, type ProductSlug } from './products';

/** /products overview page. Cards link to /products/[slug]; titles come from each product page's label. Arabic: TODO native review. */

type Card = { slug: ProductSlug; icon: IconName; body: string };
type Group = { eyebrow: string; title: string; titleGrad: string; intro: string; cards: Card[] };

const groups: Localized<Group[]> = {
  en: [
    {
      eyebrow: 'Odoo 20 vertical modules',
      title: 'Custom Odoo modules for',
      titleGrad: 'your industry',
      intro: 'Ready-to-deploy modules built on Odoo 20, with Odoo Accounting and Inventory underneath.',
      cards: [
        { slug: 'the-trustee', icon: 'users', body: 'Church and parish management: member directory, sacramental registers, subscription and offertory accounting, and committee workflows.' },
        { slug: 'vehicle-service-center', icon: 'truck', body: 'Workshop and garage ERP: digital job cards, technician tracking, spare-parts inventory and GST / ZATCA VAT invoicing.' },
      ],
    },
    {
      eyebrow: 'Node.js cloud apps',
      title: 'Cloud web apps for',
      titleGrad: 'education',
      intro: 'Browser-based apps for schools, training academies and certification prep.',
      cards: [
        { slug: 'studentmasterdb', icon: 'graduation', body: 'Student profiles, batch/class rosters, daily attendance and exam results, with Admin and Teacher portals.' },
        { slug: 'online-exam-portal', icon: 'clock', body: 'Timed mock exams, randomized question banks, instant scoring with answer review and a mobile-first interface.' },
      ],
    },
    {
      eyebrow: 'Saudi Arabia',
      title: 'ZATCA-ready apps for',
      titleGrad: 'sales & billing',
      intro: 'Field sales and counter billing with compliant Arabic and English invoices.',
      cards: [
        { slug: 'routewings', icon: 'route', body: 'Van sales and route sales: route planning, van stock, GPS check-in, offline invoicing and optional Odoo sync.' },
        { slug: 'sparkwings-billing', icon: 'receipt', body: 'ZATCA Phase 2 billing for small shops, with bilingual receipts on thermal or A4 printers.' },
      ],
    },
  ],
  ar: [
    {
      eyebrow: 'وحدات أودو 20 القطاعية',
      title: 'وحدات أودو مخصصة',
      titleGrad: 'لقطاعك',
      intro: 'وحدات جاهزة للتشغيل مبنية على أودو 20، مع محاسبة ومخزون أودو في الأساس.',
      cards: [
        { slug: 'the-trustee', icon: 'users', body: 'إدارة الكنائس والأبرشيات: دليل الأعضاء، سجلات الأسرار، محاسبة الاشتراكات والتقدمات، وسير عمل اللجان.' },
        { slug: 'vehicle-service-center', icon: 'truck', body: 'نظام الورش ومراكز الصيانة: بطاقات عمل رقمية، متابعة الفنيين، مخزون قطع الغيار، وفوترة متوافقة مع زاتكا.' },
      ],
    },
    {
      eyebrow: 'تطبيقات Node.js السحابية',
      title: 'تطبيقات ويب سحابية',
      titleGrad: 'للتعليم',
      intro: 'تطبيقات عبر المتصفح للمدارس وأكاديميات التدريب والتحضير للشهادات.',
      cards: [
        { slug: 'studentmasterdb', icon: 'graduation', body: 'ملفات الطلاب، قوائم الدفعات والفصول، الحضور اليومي ونتائج الاختبارات، مع بوابتين للإدارة والمعلمين.' },
        { slug: 'online-exam-portal', icon: 'clock', body: 'اختبارات تجريبية مؤقتة، بنوك أسئلة عشوائية، تصحيح فوري مع مراجعة الإجابات، وواجهة للجوال أولاً.' },
      ],
    },
    {
      eyebrow: 'المملكة العربية السعودية',
      title: 'تطبيقات متوافقة مع زاتكا',
      titleGrad: 'للمبيعات والفوترة',
      intro: 'مبيعات ميدانية وفوترة نقاط البيع بفواتير متوافقة بالعربية والإنجليزية.',
      cards: [
        { slug: 'routewings', icon: 'route', body: 'مبيعات السيارات والمسارات: تخطيط المسارات، مخزون السيارة، تسجيل الحضور عبر GPS، فوترة دون اتصال ومزامنة اختيارية مع أودو.' },
        { slug: 'sparkwings-billing', icon: 'receipt', body: 'فوترة المرحلة الثانية من زاتكا للمحلات الصغيرة، بإيصالات ثنائية اللغة على طابعات حرارية أو A4.' },
      ],
    },
  ],
};

const blocksFor = (locale: 'en' | 'ar'): Block[] =>
  groups[locale].map(g => ({
    type: 'features',
    eyebrow: g.eyebrow,
    title: g.title,
    titleGrad: g.titleGrad,
    intro: g.intro,
    columns: 2,
    items: g.cards.map(c => ({ icon: c.icon, title: products[c.slug][locale].label, body: c.body, href: `/products/${c.slug}` })),
  }));

const itemsFor = (locale: 'en' | 'ar') =>
  groups[locale].flatMap(g => g.cards.map(c => ({ name: products[c.slug][locale].label, path: `/products/${c.slug}` })));

export const productsOverview: Localized<PageContent> = {
  en: {
    label: 'Products',
    meta: {
      // The layout appends " | Sparkwings"
      title: 'Odoo 20 Custom Modules & Node.js Web Apps',
      description: 'Explore custom Odoo 20 software (SliceFlow POS, The Trustee, Vehicle Service Center) and Node.js cloud apps (The StudentMasterDB, Online Exam App) built by Sparkwings for India & Saudi Arabia.',
    },
    hero: {
      eyebrow: 'Our products',
      title: 'Odoo 20 custom modules',
      titleGrad: '& Node.js web apps.',
      intro: 'Beyond standard ERP implementation, we build ready-to-deploy industry solutions for businesses, institutions and community organizations across India and Saudi Arabia.',
      ctas: [
        { label: 'Book a demo', href: '#consultation', primary: true },
        { label: 'Odoo ERP implementation', href: '/solutions/odoo-erp' },
      ],
    },
    blocks: [
      ...blocksFor('en'),
      {
        type: 'callout',
        title: 'Need something these don’t cover?',
        body: 'We build custom Odoo modules and web apps around how your team already works.',
        ctas: [{ label: 'Custom software', href: '/solutions/custom-software' }],
      },
    ],
    form: { title: 'Not sure which', titleGrad: 'fits?', body: 'Tell us what you run today and we’ll suggest the right product and show you a demo.', service: 'odoo' },
    schema: {
      type: 'CollectionPage',
      name: 'Sparkwings products: Odoo 20 custom modules & Node.js web apps',
      description: 'Custom Odoo 20 modules and Node.js cloud apps built by Sparkwings for India and Saudi Arabia.',
      items: itemsFor('en'),
    },
  },
  ar: {
    label: 'المنتجات',
    meta: {
      title: 'وحدات أودو 20 المخصصة وتطبيقات الويب Node.js',
      description: 'اكتشف برمجيات أودو 20 المخصصة (SliceFlow POS، ذا ترستي، إدارة مراكز صيانة السيارات) وتطبيقات Node.js السحابية (ذا ستيودنت ماستر دي بي، تطبيق الاختبارات) من سباركوينجز للهند والمملكة العربية السعودية.',
    },
    hero: {
      eyebrow: 'منتجاتنا',
      title: 'وحدات أودو 20 المخصصة',
      titleGrad: 'وتطبيقات ويب Node.js.',
      intro: 'إلى جانب تطبيق أنظمة ERP القياسية، نبني حلولاً قطاعية جاهزة للتشغيل للشركات والمؤسسات والمنظمات المجتمعية في الهند والمملكة العربية السعودية.',
      ctas: [
        { label: 'احجز عرضاً', href: '#consultation', primary: true },
        { label: 'تطبيق نظام أودو', href: '/solutions/odoo-erp' },
      ],
    },
    blocks: [
      ...blocksFor('ar'),
      {
        type: 'callout',
        title: 'تحتاج شيئاً غير موجود هنا؟',
        body: 'نبني وحدات أودو وتطبيقات ويب مخصصة حول طريقة عمل فريقك.',
        ctas: [{ label: 'البرمجيات المخصصة', href: '/solutions/custom-software' }],
      },
    ],
    form: { title: 'لست متأكداً', titleGrad: 'أيها يناسبك؟', body: 'أخبرنا بما تستخدمه اليوم وسنقترح المنتج المناسب ونعرضه لك.', service: 'odoo' },
    schema: {
      type: 'CollectionPage',
      name: 'منتجات سباركوينجز: وحدات أودو 20 وتطبيقات ويب Node.js',
      description: 'وحدات أودو 20 مخصصة وتطبيقات Node.js سحابية من سباركوينجز للهند والمملكة العربية السعودية.',
      items: itemsFor('ar'),
    },
  },
};
