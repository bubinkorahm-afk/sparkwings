import type { IconName, Localized, PageContent } from './types';

/**
 * /work (portfolio) and /work/[slug] (case studies). Arabic: TODO native review.
 * NO FAKE DATA: only state what we actually delivered — no invented dates, metrics or quotes.
 */

const samkume: Localized<PageContent> = {
  en: {
    label: 'Samku International',
    crumbs: [{ label: 'Our work', href: '/work' }],
    meta: {
      title: 'Samku International — Website, Domain & Google Workspace Email',
      description: 'Case study: Sparkwings designed and built samkume.com for Samku International Co., Dammam, Saudi Arabia, and set up the domain and Google Workspace business email.',
    },
    hero: {
      eyebrow: 'Case study · Dammam, Saudi Arabia',
      title: 'Samku International:',
      titleGrad: 'website, domain & business email.',
      intro: 'Samku International Co. provides integrated engineering, facility support and environmental solutions in Saudi Arabia. We designed and built their website, set up the samkume.com domain and moved their email to Google Workspace.',
      ctas: [
        { label: 'Visit samkume.com', href: 'https://samkume.com/', primary: true, external: true },
        { label: 'Website development', href: '/solutions/website-development' },
      ],
      visual: 'web',
    },
    blocks: [
      {
        type: 'features',
        eyebrow: 'What we delivered',
        title: 'One partner for',
        titleGrad: 'web & email',
        columns: 3,
        items: [
          { icon: 'layout', title: 'Website design & development', body: 'A professional company website presenting Samku’s engineering and facility support services, built mobile-first.' },
          { icon: 'globe', title: 'Domain & DNS', body: 'The samkume.com domain registered and configured, with DNS set up for the website and email.' },
          { icon: 'mail', title: 'Google Workspace email', body: 'Business email on Google Workspace at @samkume.com, with mail routing configured on the domain.' },
        ],
      },
      {
        type: 'checklist',
        title: 'Project at a',
        titleGrad: 'glance',
        items: [
          'Client: Samku International Co.',
          'Location: Dammam, Saudi Arabia',
          'Industry: engineering, facility support & environmental solutions',
          'Services: website, domain, Google Workspace email',
        ],
      },
      {
        type: 'callout',
        title: 'Need the same for your business?',
        body: 'We handle the website, the domain and the business email together, so everything works from day one.',
        ctas: [
          { label: 'Website development', href: '/solutions/website-development' },
          { label: 'Google Workspace', href: '/solutions/google-workspace' },
        ],
      },
    ],
    form: { title: 'Start your', titleGrad: 'website.', body: 'Tell us about your business and we’ll plan your website, domain and email.', service: 'website' },
  },
  ar: {
    label: 'سامكو إنترناشونال',
    crumbs: [{ label: 'أعمالنا', href: '/work' }],
    meta: {
      title: 'سامكو إنترناشونال — موقع إلكتروني ونطاق وبريد Google Workspace',
      description: 'دراسة حالة: صممت سباركوينجز موقع samkume.com لشركة سامكو إنترناشونال في الدمام، وأعدّت النطاق والبريد المهني على Google Workspace.',
    },
    hero: {
      eyebrow: 'دراسة حالة · الدمام، المملكة العربية السعودية',
      title: 'سامكو إنترناشونال:',
      titleGrad: 'موقع ونطاق وبريد مهني.',
      intro: 'تقدم شركة سامكو إنترناشونال حلولاً هندسية متكاملة ودعماً للمرافق وحلولاً بيئية في المملكة العربية السعودية. صممنا موقعها وبنيناه، وأعددنا نطاق samkume.com، ونقلنا بريدها إلى Google Workspace.',
      ctas: [
        { label: 'زيارة samkume.com', href: 'https://samkume.com/', primary: true, external: true },
        { label: 'تطوير المواقع', href: '/solutions/website-development' },
      ],
      visual: 'web',
    },
    blocks: [
      {
        type: 'features',
        eyebrow: 'ما قدمناه',
        title: 'شريك واحد',
        titleGrad: 'للموقع والبريد',
        columns: 3,
        items: [
          { icon: 'layout', title: 'تصميم الموقع وتطويره', body: 'موقع احترافي للشركة يعرض خدماتها الهندسية ودعم المرافق، مصمم للجوال أولاً.' },
          { icon: 'globe', title: 'النطاق و DNS', body: 'تسجيل نطاق samkume.com وإعداده، مع ضبط DNS للموقع والبريد.' },
          { icon: 'mail', title: 'بريد Google Workspace', body: 'بريد مهني على Google Workspace بعنوان ‎@samkume.com مع ضبط توجيه البريد على النطاق.' },
        ],
      },
      {
        type: 'checklist',
        title: 'المشروع',
        titleGrad: 'باختصار',
        items: [
          'العميل: شركة سامكو إنترناشونال',
          'الموقع: الدمام، المملكة العربية السعودية',
          'المجال: الهندسة ودعم المرافق والحلول البيئية',
          'الخدمات: موقع إلكتروني، نطاق، بريد Google Workspace',
        ],
      },
      {
        type: 'callout',
        title: 'تحتاج الشيء نفسه لشركتك؟',
        body: 'نتولى الموقع والنطاق والبريد المهني معاً ليعمل كل شيء من اليوم الأول.',
        ctas: [
          { label: 'تطوير المواقع', href: '/solutions/website-development' },
          { label: 'Google Workspace', href: '/solutions/google-workspace' },
        ],
      },
    ],
    form: { title: 'ابدأ', titleGrad: 'موقعك.', body: 'أخبرنا عن نشاطك وسنخطط لموقعك ونطاقك وبريدك.', service: 'website' },
  },
};

export const workCases = {
  samkume,
} satisfies Record<string, Localized<PageContent>>;

export type WorkSlug = keyof typeof workCases;

/** Index cards: one per case study */
const cards: { slug: WorkSlug; icon: IconName; body: Localized<string> }[] = [
  {
    slug: 'samkume',
    icon: 'globe',
    body: {
      en: 'Website, domain and Google Workspace email for an engineering and facility support company in Dammam, Saudi Arabia.',
      ar: 'موقع ونطاق وبريد Google Workspace لشركة هندسة ودعم مرافق في الدمام، المملكة العربية السعودية.',
    },
  },
];

const cardsFor = (locale: 'en' | 'ar') =>
  cards.map(c => ({ icon: c.icon, title: workCases[c.slug][locale].label, body: c.body[locale], href: `/work/${c.slug}` }));

export const workIndex: Localized<PageContent> = {
  en: {
    label: 'Our work',
    meta: {
      title: 'Our Work — Websites, Odoo & Business Software Projects',
      description: 'Websites, domains, Google Workspace email, Odoo ERP and custom software Sparkwings has delivered for businesses in Kerala, India and Saudi Arabia.',
    },
    hero: {
      eyebrow: 'Our work',
      title: 'Projects we’ve',
      titleGrad: 'delivered.',
      intro: 'Websites, business email, Odoo systems and custom software for businesses in India and Saudi Arabia.',
      ctas: [{ label: 'Start a project', href: '#consultation', primary: true }],
    },
    blocks: [
      { type: 'features', eyebrow: 'Case studies', title: 'Client', titleGrad: 'projects', columns: 2, items: cardsFor('en') },
    ],
    form: { title: 'Start your', titleGrad: 'project.', body: 'Tell us what you need and we’ll get back to you on WhatsApp.', service: 'website' },
  },
  ar: {
    label: 'أعمالنا',
    meta: {
      title: 'أعمالنا — مشاريع مواقع وأودو وبرمجيات أعمال',
      description: 'مواقع ونطاقات وبريد Google Workspace وأنظمة أودو وبرمجيات مخصصة نفذتها سباركوينجز للشركات في الهند والمملكة العربية السعودية.',
    },
    hero: {
      eyebrow: 'أعمالنا',
      title: 'مشاريع',
      titleGrad: 'نفذناها.',
      intro: 'مواقع وبريد مهني وأنظمة أودو وبرمجيات مخصصة للشركات في الهند والمملكة العربية السعودية.',
      ctas: [{ label: 'ابدأ مشروعاً', href: '#consultation', primary: true }],
    },
    blocks: [
      { type: 'features', eyebrow: 'دراسات حالة', title: 'مشاريع', titleGrad: 'العملاء', columns: 2, items: cardsFor('ar') },
    ],
    form: { title: 'ابدأ', titleGrad: 'مشروعك.', body: 'أخبرنا بما تحتاجه وسنتواصل معك عبر واتساب.', service: 'website' },
  },
};
