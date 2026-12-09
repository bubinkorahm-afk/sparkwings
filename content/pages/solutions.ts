import type { Localized, PageContent } from './types';

/** /solutions/[slug] pages. Arabic: TODO native review. */

const odooErp: Localized<PageContent> = {
  en: {
    label: 'Odoo ERP',
    crumbs: ['Solutions'],
    meta: {
      title: 'Odoo ERP Implementation in Kerala & Saudi Arabia',
      description:
        'Odoo ERP implementation by an official Odoo Learning Partner in Kottayam, Kerala: Sales, CRM, POS, Inventory, Purchase, Accounting, HR & Payroll — configured, migrated from Tally or Excel, and supported.',
    },
    hero: {
      eyebrow: 'Odoo ERP implementation',
      title: 'One system for your',
      titleGrad: 'whole business.',
      intro:
        'We set up Odoo around how your business already works, move your data in from Tally or Excel, train your team and stay on for support. Sales, stock, accounts and people — finally in one place.',
      ctas: [
        { label: 'Book a free consultation', href: '#consultation', primary: true },
        { label: 'Find your ERP fit', href: '/tools/erp-fit-finder' },
      ],
      visual: 'odoo',
      odooBadge: true,
    },
    blocks: [
      {
        type: 'features',
        eyebrow: 'Modules',
        title: 'The Odoo apps',
        titleGrad: 'we implement',
        intro: 'Start with the apps you need today and add more as you grow — everything shares one database.',
        columns: 4,
        items: [
          { icon: 'chart', title: 'Sales', body: 'Quotations, orders and invoices with your price lists and taxes.' },
          { icon: 'users', title: 'CRM', body: 'Track every lead and follow-up from first call to closed deal.' },
          { icon: 'store', title: 'Point of Sale', body: 'Fast counter billing for shops and showrooms, online or offline.' },
          { icon: 'boxes', title: 'Inventory', body: 'Multi-warehouse stock, batches, transfers and reorder rules.' },
          { icon: 'truck', title: 'Purchase', body: 'RFQs, vendor bills and purchase approvals linked to stock.' },
          { icon: 'calculator', title: 'Accounting', body: 'Ledgers, GST/VAT, bank reconciliation and financial reports.' },
          { icon: 'userCog', title: 'HR & Payroll', body: 'Employees, attendance, leave and payroll in one record.' },
          { icon: 'globe', title: 'Website & eCommerce', body: 'A website and online store that share stock and prices with Odoo.' },
        ],
      },
      {
        type: 'packages',
        title: 'Implementation',
        titleGrad: 'packages',
        intro: 'Every business is different, so these are starting points. We confirm scope and price after a free discovery call.',
        note: 'Prices exclude Odoo licence fees, which are paid to Odoo directly.',
        items: [
          {
            name: 'Starter',
            price: '[PRICE]',
            for: 'Small teams moving off Excel or Tally.',
            features: ['Up to [X] core apps', 'Data import from Excel / Tally', '[X] hours of team training', '[X] days of post-go-live support'],
            cta: { label: 'Talk to us', href: '#consultation' },
          },
          {
            name: 'Growth',
            price: '[PRICE]',
            for: 'Growing businesses with several departments.',
            features: ['Up to [X] apps incl. Inventory & Accounting', 'Custom reports and workflows', '[X] hours of training', '[X] months of support'],
            featured: true,
            cta: { label: 'Talk to us', href: '#consultation', primary: true },
          },
          {
            name: 'Enterprise',
            price: '[PRICE]',
            for: 'Multi-branch or multi-company operations.',
            features: ['Full app suite and integrations', 'Custom modules', 'Phased roll-out per branch', 'Dedicated support plan'],
            cta: { label: 'Talk to us', href: '#consultation' },
          },
        ],
      },
      {
        type: 'split',
        eyebrow: 'Migration',
        title: 'Moving from',
        titleGrad: 'Tally or Excel?',
        body: 'Most of our clients start on Tally, spreadsheets or paper. We map your existing masters and balances, clean them up, import them into Odoo and run both systems side by side until the numbers match.',
        points: ['Customers, vendors and products imported', 'Opening balances and stock reconciled', 'Parallel run before you switch off the old system'],
        visual: 'odoo',
        reverse: true,
      },
      {
        type: 'steps',
        eyebrow: 'How we work',
        title: 'From first call',
        titleGrad: 'to go-live',
        items: [
          { title: 'Discover', body: 'We study how you sell, buy, stock and account today, and agree the scope.' },
          { title: 'Configure', body: 'We set up Odoo apps, workflows, taxes and reports to match your process.' },
          { title: 'Migrate & train', body: 'We import your data and train each team on the screens they will use.' },
          { title: 'Support', body: 'We stay on after go-live to fix issues and add improvements as you grow.' },
        ],
      },
      {
        type: 'faq',
        title: 'Odoo ERP questions',
        items: [
          { q: 'Do I need Odoo Community or Enterprise?', a: 'It depends on the apps you need and your number of users. We recommend the right edition after the discovery call, before you spend anything on licences.' },
          { q: 'How long does an implementation take?', a: 'A focused Starter roll-out takes weeks rather than months; larger multi-department projects are phased. We give you a timeline after discovery.' },
          { q: 'Can you migrate our data from Tally?', a: 'Yes. We import customers, vendors, products and opening balances, and reconcile them with you before go-live.' },
          { q: 'Do you support businesses in Saudi Arabia?', a: 'Yes. We implement Odoo for businesses in India and Saudi Arabia, including ZATCA e-invoicing setup for Saudi companies.' },
          { q: 'Will our team be trained?', a: 'Yes. As an official Odoo Learning Partner, training is part of every implementation, and we also run separate Odoo courses.' },
        ],
      },
    ],
    form: { title: 'Book a free', titleGrad: 'Odoo consultation.', body: 'Tell us how you work today and we’ll show you what Odoo would look like for your business.', service: 'odoo' },
    schema: { type: 'Service', name: 'Odoo ERP implementation', description: 'Odoo ERP implementation, data migration, training and support in Kerala, India and Saudi Arabia.' },
  },
  ar: {
    label: 'نظام أودو ERP',
    crumbs: ['الحلول'],
    meta: {
      title: 'تطبيق نظام أودو ERP في المملكة العربية السعودية والهند',
      description: 'تطبيق نظام أودو ERP من شريك تعليمي رسمي لأودو: المبيعات وإدارة العملاء ونقاط البيع والمخزون والمشتريات والمحاسبة والرواتب — إعداد ونقل بيانات ودعم.',
    },
    hero: {
      eyebrow: 'تطبيق نظام أودو',
      title: 'نظام واحد',
      titleGrad: 'لأعمالك كلها.',
      intro: 'نجهّز أودو حسب طريقة عمل شركتك، وننقل بياناتك من الأنظمة الحالية أو جداول Excel، وندرّب فريقك ونستمر في الدعم. المبيعات والمخزون والحسابات والموظفون في مكان واحد.',
      ctas: [
        { label: 'احجز استشارة مجانية', href: '#consultation', primary: true },
        { label: 'اعرف ما يناسبك', href: '/tools/erp-fit-finder' },
      ],
      visual: 'odoo',
      odooBadge: true,
    },
    blocks: [
      {
        type: 'features',
        eyebrow: 'التطبيقات',
        title: 'تطبيقات أودو',
        titleGrad: 'التي نطبّقها',
        intro: 'ابدأ بالتطبيقات التي تحتاجها اليوم وأضف غيرها مع نموك — كلها تشترك في قاعدة بيانات واحدة.',
        columns: 4,
        items: [
          { icon: 'chart', title: 'المبيعات', body: 'عروض الأسعار والطلبات والفواتير بقوائم أسعارك وضرائبك.' },
          { icon: 'users', title: 'إدارة العملاء', body: 'تتبّع كل فرصة ومتابعة من أول اتصال حتى إتمام الصفقة.' },
          { icon: 'store', title: 'نقاط البيع', body: 'فوترة سريعة للمحلات والمعارض، متصلة أو دون اتصال.' },
          { icon: 'boxes', title: 'المخزون', body: 'مستودعات متعددة ودفعات وتحويلات وقواعد إعادة الطلب.' },
          { icon: 'truck', title: 'المشتريات', body: 'طلبات عروض الأسعار وفواتير الموردين والموافقات المرتبطة بالمخزون.' },
          { icon: 'calculator', title: 'المحاسبة', body: 'الدفاتر وضريبة القيمة المضافة والتسويات البنكية والتقارير المالية.' },
          { icon: 'userCog', title: 'الموارد البشرية والرواتب', body: 'الموظفون والحضور والإجازات والرواتب في سجل واحد.' },
          { icon: 'globe', title: 'الموقع والمتجر الإلكتروني', body: 'موقع ومتجر يشاركان المخزون والأسعار مع أودو.' },
        ],
      },
      {
        type: 'packages',
        title: 'باقات',
        titleGrad: 'التطبيق',
        intro: 'كل شركة مختلفة، لذلك هذه نقاط بداية. نؤكد النطاق والسعر بعد مكالمة استكشافية مجانية.',
        note: 'الأسعار لا تشمل رسوم ترخيص أودو التي تُدفع لأودو مباشرة.',
        items: [
          { name: 'الأساسية', price: '[السعر]', for: 'للفرق الصغيرة المنتقلة من Excel.', features: ['حتى [X] تطبيقات أساسية', 'استيراد البيانات من Excel', '[X] ساعات تدريب', '[X] أيام دعم بعد التشغيل'], cta: { label: 'تواصل معنا', href: '#consultation' } },
          { name: 'النمو', price: '[السعر]', for: 'للشركات النامية بعدة أقسام.', features: ['حتى [X] تطبيقات تشمل المخزون والمحاسبة', 'تقارير وسير عمل مخصصة', '[X] ساعات تدريب', '[X] أشهر دعم'], featured: true, cta: { label: 'تواصل معنا', href: '#consultation', primary: true } },
          { name: 'المؤسسات', price: '[السعر]', for: 'للعمليات متعددة الفروع أو الشركات.', features: ['جميع التطبيقات والتكاملات', 'وحدات مخصصة', 'تشغيل مرحلي لكل فرع', 'خطة دعم مخصصة'], cta: { label: 'تواصل معنا', href: '#consultation' } },
        ],
      },
      {
        type: 'split',
        eyebrow: 'نقل البيانات',
        title: 'تنتقل من',
        titleGrad: 'Excel أو نظام قديم؟',
        body: 'يبدأ معظم عملائنا من جداول البيانات أو أنظمة محاسبية قديمة. نطابق بياناتك الأساسية وأرصدتك، وننظفها، ونستوردها إلى أودو، ونشغّل النظامين معاً حتى تتطابق الأرقام.',
        points: ['استيراد العملاء والموردين والمنتجات', 'مطابقة الأرصدة الافتتاحية والمخزون', 'تشغيل متوازٍ قبل إيقاف النظام القديم'],
        visual: 'odoo',
        reverse: true,
      },
      {
        type: 'steps',
        eyebrow: 'طريقة عملنا',
        title: 'من أول مكالمة',
        titleGrad: 'حتى التشغيل',
        items: [
          { title: 'الاستكشاف', body: 'ندرس طريقة البيع والشراء والمخزون والمحاسبة لديك ونتفق على النطاق.' },
          { title: 'الإعداد', body: 'نجهّز التطبيقات وسير العمل والضرائب والتقارير بما يناسب عملك.' },
          { title: 'النقل والتدريب', body: 'نستورد بياناتك وندرّب كل فريق على الشاشات التي سيستخدمها.' },
          { title: 'الدعم', body: 'نبقى معك بعد التشغيل لحل المشكلات وإضافة التحسينات.' },
        ],
      },
      {
        type: 'faq',
        title: 'أسئلة عن أودو',
        items: [
          { q: 'هل أحتاج أودو Community أم Enterprise؟', a: 'يعتمد ذلك على التطبيقات وعدد المستخدمين. نوصي بالإصدار المناسب بعد المكالمة الاستكشافية وقبل أي إنفاق على التراخيص.' },
          { q: 'كم يستغرق التطبيق؟', a: 'التطبيق الأساسي يستغرق أسابيع لا أشهر، والمشاريع الأكبر تُنفّذ على مراحل. نقدم جدولاً زمنياً بعد الاستكشاف.' },
          { q: 'هل يمكنكم نقل بياناتنا؟', a: 'نعم. نستورد العملاء والموردين والمنتجات والأرصدة الافتتاحية ونطابقها معك قبل التشغيل.' },
          { q: 'هل تدعمون الشركات في السعودية؟', a: 'نعم، بما في ذلك إعداد فوترة زاتكا الإلكترونية للشركات السعودية.' },
          { q: 'هل سيتم تدريب فريقنا؟', a: 'نعم. بصفتنا شريكاً تعليمياً رسمياً لأودو، التدريب جزء من كل تطبيق.' },
        ],
      },
    ],
    form: { title: 'احجز استشارة', titleGrad: 'أودو مجانية.', body: 'أخبرنا بطريقة عملك اليوم وسنريك كيف سيبدو أودو في شركتك.', service: 'odoo' },
    schema: { type: 'Service', name: 'تطبيق نظام أودو ERP', description: 'تطبيق نظام أودو ونقل البيانات والتدريب والدعم في السعودية والهند.' },
  },
};

const zatca: Localized<PageContent> = {
  en: {
    label: 'ZATCA e-invoicing',
    crumbs: ['Solutions'],
    meta: {
      title: 'ZATCA E-invoicing Software (Phase 1 & Phase 2) for Saudi Arabia',
      description: 'ZATCA-compliant e-invoicing for Saudi businesses: Phase 1 and Phase 2 setup, Arabic & English tax invoices with QR codes, thermal and A4 printing, on Odoo or Sparkwings Billing.',
    },
    hero: {
      eyebrow: 'ZATCA e-invoicing',
      title: 'Tax invoices that',
      titleGrad: 'ZATCA accepts.',
      intro: 'We set up compliant e-invoicing for Saudi businesses — on Odoo or on Sparkwings Billing — with bilingual invoices, QR codes and printing that work at the counter and in the back office.',
      ctas: [
        { label: 'Check your readiness', href: '/tools/zatca-readiness-checker', primary: true },
        { label: 'See Sparkwings Billing', href: '/products/sparkwings-billing' },
      ],
      visual: 'zatca',
    },
    blocks: [
      {
        type: 'compare',
        title: 'Phase 1 and Phase 2,',
        titleGrad: 'explained',
        intro: 'ZATCA (the Zakat, Tax and Customs Authority) introduced e-invoicing in two phases.',
        note: 'Dates, waves and thresholds change — always check your own notification from ZATCA. [CONFIRM WITH ZATCA]',
        columns: [
          {
            label: 'Phase 1',
            title: 'Generation',
            points: [
              'Invoices are created and stored electronically in a compliant solution',
              'Simplified (B2C) invoices carry a QR code',
              'Handwritten or editable-document invoices are not allowed',
              'Effective date: [CONFIRM WITH ZATCA]',
            ],
          },
          {
            label: 'Phase 2',
            title: 'Integration',
            points: [
              'Your invoicing system connects to ZATCA’s FATOORA platform',
              'Standard (B2B) invoices are cleared; simplified invoices are reported',
              'Invoices use the required structured format with cryptographic stamps',
              'Applies in waves by revenue: [CONFIRM WITH ZATCA]',
            ],
          },
        ],
      },
      {
        type: 'split',
        eyebrow: 'What you get',
        title: 'Compliant invoices,',
        titleGrad: 'Arabic & English',
        body: 'Every invoice carries the fields, QR code and language your customers and ZATCA expect, printed on thermal receipt printers or A4.',
        points: ['Phase 1 & Phase 2 setup and onboarding', 'Arabic & English invoices and credit notes', 'Thermal and A4 printing', 'Works on Odoo or Sparkwings Billing'],
        visual: 'zatca',
      },
      {
        type: 'checklist',
        eyebrow: 'Who must comply',
        title: 'Is your business',
        titleGrad: 'in scope?',
        intro: 'E-invoicing applies to VAT-registered businesses in Saudi Arabia. Which wave you fall into for Phase 2 depends on rules set by ZATCA.',
        items: [
          'VAT-registered businesses issuing tax invoices [CONFIRM WITH ZATCA]',
          'Phase 2 waves set by annual revenue [CONFIRM WITH ZATCA]',
          'ZATCA notifies each taxpayer before their wave [CONFIRM WITH ZATCA]',
          'Exemptions, if any, as published by ZATCA [CONFIRM WITH ZATCA]',
        ],
      },
      {
        type: 'callout',
        title: 'Not sure where you stand?',
        body: 'Answer four quick questions and we’ll tell you which phase likely applies and what to do next.',
        ctas: [
          { label: 'Start the readiness checker', href: '/tools/zatca-readiness-checker', primary: true },
          { label: 'Small shop? See Sparkwings Billing', href: '/products/sparkwings-billing' },
        ],
      },
      {
        type: 'faq',
        title: 'ZATCA e-invoicing questions',
        items: [
          { q: 'Can I keep using my current software?', a: 'Only if it is compliant for the phase that applies to you. We can check your current setup, configure ZATCA e-invoicing in Odoo, or move you to Sparkwings Billing.' },
          { q: 'Do you handle onboarding with ZATCA?', a: 'Yes. We help you onboard your invoicing devices or system on the FATOORA portal as part of Phase 2 setup.' },
          { q: 'What about multiple branches?', a: 'Each branch or invoicing device needs to be set up correctly. We plan the roll-out branch by branch.' },
          { q: 'Do invoices have to be in Arabic?', a: 'Tax invoices must include Arabic; we produce bilingual Arabic and English invoices so they work for all your customers. [CONFIRM WITH ZATCA]' },
        ],
      },
    ],
    form: { title: 'Get ZATCA-ready', titleGrad: 'without the stress.', body: 'Tell us how you invoice today and we’ll recommend the simplest compliant setup.', service: 'zatca' },
    schema: { type: 'Service', name: 'ZATCA e-invoicing setup', description: 'ZATCA Phase 1 and Phase 2 e-invoicing setup for businesses in Saudi Arabia.' },
  },
  ar: {
    label: 'فوترة زاتكا الإلكترونية',
    crumbs: ['الحلول'],
    meta: {
      title: 'برنامج فوترة إلكترونية متوافق مع زاتكا (المرحلة الأولى والثانية)',
      description: 'فوترة إلكترونية متوافقة مع زاتكا للشركات السعودية: إعداد المرحلتين الأولى والثانية، فواتير ضريبية بالعربية والإنجليزية مع رمز QR، طباعة حرارية و A4، على أودو أو سباركوينجز للفوترة.',
    },
    hero: {
      eyebrow: 'فوترة زاتكا الإلكترونية',
      title: 'فواتير ضريبية',
      titleGrad: 'تقبلها زاتكا.',
      intro: 'نجهّز فوترة إلكترونية متوافقة للشركات السعودية — على أودو أو سباركوينجز للفوترة — بفواتير ثنائية اللغة ورموز QR وطباعة تعمل عند نقطة البيع وفي المكتب.',
      ctas: [
        { label: 'تحقق من جاهزيتك', href: '/tools/zatca-readiness-checker', primary: true },
        { label: 'سباركوينجز للفوترة', href: '/products/sparkwings-billing' },
      ],
      visual: 'zatca',
    },
    blocks: [
      {
        type: 'compare',
        title: 'المرحلتان الأولى والثانية',
        titleGrad: 'بوضوح',
        intro: 'طبّقت هيئة الزكاة والضريبة والجمارك (زاتكا) الفوترة الإلكترونية على مرحلتين.',
        note: 'التواريخ والموجات والحدود قد تتغير — راجع دائماً إشعار زاتكا الخاص بك. [يُؤكَّد مع زاتكا]',
        columns: [
          { label: 'المرحلة الأولى', title: 'الإصدار', points: ['إنشاء الفواتير وحفظها إلكترونياً عبر حل متوافق', 'الفواتير المبسطة تتضمن رمز QR', 'لا يُسمح بالفواتير المكتوبة يدوياً أو القابلة للتعديل', 'تاريخ السريان: [يُؤكَّد مع زاتكا]'] },
          { label: 'المرحلة الثانية', title: 'الربط والتكامل', points: ['ربط نظام الفوترة بمنصة فاتورة', 'اعتماد الفواتير الضريبية والإبلاغ عن الفواتير المبسطة', 'صيغة منظمة مع أختام تشفير', 'التطبيق على موجات حسب الإيرادات: [يُؤكَّد مع زاتكا]'] },
        ],
      },
      {
        type: 'split',
        eyebrow: 'ما نقدمه',
        title: 'فواتير متوافقة',
        titleGrad: 'بالعربية والإنجليزية',
        body: 'كل فاتورة تتضمن الحقول ورمز QR واللغة التي يتوقعها عملاؤك وزاتكا، مطبوعة على طابعات حرارية أو A4.',
        points: ['إعداد المرحلتين الأولى والثانية والربط', 'فواتير وإشعارات دائنة بالعربية والإنجليزية', 'طباعة حرارية و A4', 'على أودو أو سباركوينجز للفوترة'],
        visual: 'zatca',
      },
      {
        type: 'checklist',
        eyebrow: 'من يجب عليه الالتزام',
        title: 'هل منشأتك',
        titleGrad: 'ضمن النطاق؟',
        intro: 'تنطبق الفوترة الإلكترونية على المنشآت المسجلة في ضريبة القيمة المضافة في المملكة. وتحدد زاتكا موجة المرحلة الثانية لكل منشأة.',
        items: ['المنشآت المسجلة في ضريبة القيمة المضافة [يُؤكَّد مع زاتكا]', 'موجات المرحلة الثانية حسب الإيرادات السنوية [يُؤكَّد مع زاتكا]', 'إشعار زاتكا لكل مكلف قبل موجته [يُؤكَّد مع زاتكا]', 'الاستثناءات إن وجدت كما تنشرها زاتكا [يُؤكَّد مع زاتكا]'],
      },
      {
        type: 'callout',
        title: 'لست متأكداً من وضعك؟',
        body: 'أجب عن أربعة أسئلة سريعة وسنخبرك بالمرحلة المرجّح انطباقها والخطوة التالية.',
        ctas: [
          { label: 'ابدأ أداة الجاهزية', href: '/tools/zatca-readiness-checker', primary: true },
          { label: 'محل صغير؟ سباركوينجز للفوترة', href: '/products/sparkwings-billing' },
        ],
      },
      {
        type: 'faq',
        title: 'أسئلة عن فوترة زاتكا',
        items: [
          { q: 'هل يمكنني الاستمرار في برنامجي الحالي؟', a: 'فقط إذا كان متوافقاً مع المرحلة المطبقة عليك. يمكننا فحص إعدادك الحالي أو تجهيز زاتكا في أودو أو نقلك إلى سباركوينجز للفوترة.' },
          { q: 'هل تتولون الربط مع زاتكا؟', a: 'نعم، نساعدك في ربط أجهزة أو نظام الفوترة على بوابة فاتورة ضمن إعداد المرحلة الثانية.' },
          { q: 'ماذا عن الفروع المتعددة؟', a: 'يجب إعداد كل فرع أو جهاز فوترة بشكل صحيح، ونخطط للتشغيل فرعاً تلو الآخر.' },
          { q: 'هل يجب أن تكون الفواتير بالعربية؟', a: 'يجب أن تتضمن الفواتير الضريبية اللغة العربية؛ نصدر فواتير ثنائية اللغة. [يُؤكَّد مع زاتكا]' },
        ],
      },
    ],
    form: { title: 'استعد لزاتكا', titleGrad: 'بلا عناء.', body: 'أخبرنا بطريقة الفوترة الحالية وسنوصي بأبسط إعداد متوافق.', service: 'zatca' },
    schema: { type: 'Service', name: 'إعداد فوترة زاتكا الإلكترونية', description: 'إعداد الفوترة الإلكترونية للمرحلتين الأولى والثانية للمنشآت في المملكة العربية السعودية.' },
  },
};

const customSoftware: Localized<PageContent> = {
  en: {
    label: 'Custom software',
    crumbs: ['Solutions'],
    meta: {
      title: 'Custom Software Development in Kottayam, Kerala',
      description: 'Custom web and mobile software development in Kottayam, Kerala — management systems, field apps and integrations built around how your business works, for India and Saudi Arabia.',
    },
    hero: {
      eyebrow: 'Custom software',
      title: 'Software built around',
      titleGrad: 'how you work.',
      intro: 'When off-the-shelf tools don’t fit, we build web and mobile apps that do — from gym and academy management systems to van-sales apps and integrations with your ERP.',
      ctas: [
        { label: 'Get a quote', href: '#consultation', primary: true },
        { label: 'See our work', href: '/work' },
      ],
      visual: 'web',
    },
    blocks: [
      {
        type: 'features',
        title: 'What we',
        titleGrad: 'build',
        columns: 3,
        items: [
          { icon: 'layout', title: 'Management systems', body: 'Members, bookings, billing and reports for gyms, academies and service businesses.' },
          { icon: 'phone', title: 'Mobile & field apps', body: 'Apps for staff on the move, with offline mode and sync when back online.' },
          { icon: 'plug', title: 'Integrations', body: 'Connect your apps to Odoo, payment gateways, WhatsApp and other systems.' },
          { icon: 'chart', title: 'Dashboards & reports', body: 'The numbers you check every day, in one place, on any device.' },
          { icon: 'languages', title: 'English & Arabic', body: 'Bilingual interfaces with proper right-to-left layouts.' },
          { icon: 'shield', title: 'Secure by default', body: 'Role-based access, backups and audit trails built in.' },
        ],
      },
      {
        type: 'steps',
        title: 'Our',
        titleGrad: 'process',
        items: [
          { title: 'Scope', body: 'We map your workflow and agree what version one must do.' },
          { title: 'Design', body: 'Clickable screens you can review before we write code.' },
          { title: 'Build', body: 'Short cycles with a working preview you can test as we go.' },
          { title: 'Launch & support', body: 'Go-live, training and ongoing improvements.' },
        ],
      },
      {
        type: 'checklist',
        title: 'What’s',
        titleGrad: 'included',
        items: ['Requirements workshop', 'UI design for web and mobile', 'Development and testing', 'Deployment and hosting setup', 'Staff training', 'Post-launch support period'],
      },
    ],
    form: { title: 'Tell us what you', titleGrad: 'need built.', body: 'Share the problem and we’ll come back with an approach and a quote.', service: 'custom' },
    schema: { type: 'Service', name: 'Custom software development', description: 'Custom web and mobile software development in Kottayam, Kerala.' },
  },
  ar: {
    label: 'البرمجيات المخصصة',
    crumbs: ['الحلول'],
    meta: { title: 'تطوير البرمجيات المخصصة', description: 'تطوير تطبيقات ويب وجوال مخصصة — أنظمة إدارة وتطبيقات ميدانية وتكاملات مبنية حول طريقة عمل شركتك.' },
    hero: {
      eyebrow: 'البرمجيات المخصصة',
      title: 'برمجيات مبنية',
      titleGrad: 'حول طريقة عملك.',
      intro: 'عندما لا تناسبك الأدوات الجاهزة، نبني تطبيقات ويب وجوال تناسبك — من أنظمة إدارة الأندية والأكاديميات إلى تطبيقات مبيعات السيارات والتكامل مع نظامك.',
      ctas: [
        { label: 'اطلب عرض سعر', href: '#consultation', primary: true },
        { label: 'شاهد أعمالنا', href: '/work' },
      ],
      visual: 'web',
    },
    blocks: [
      {
        type: 'features',
        title: 'ما',
        titleGrad: 'نبنيه',
        columns: 3,
        items: [
          { icon: 'layout', title: 'أنظمة الإدارة', body: 'الأعضاء والحجوزات والفوترة والتقارير للأندية والأكاديميات.' },
          { icon: 'phone', title: 'تطبيقات الجوال والميدان', body: 'تطبيقات للموظفين المتنقلين مع وضع دون اتصال ومزامنة.' },
          { icon: 'plug', title: 'التكاملات', body: 'ربط تطبيقاتك بأودو وبوابات الدفع وواتساب وغيرها.' },
          { icon: 'chart', title: 'لوحات وتقارير', body: 'الأرقام التي تتابعها يومياً في مكان واحد وعلى أي جهاز.' },
          { icon: 'languages', title: 'العربية والإنجليزية', body: 'واجهات ثنائية اللغة بتخطيط صحيح من اليمين لليسار.' },
          { icon: 'shield', title: 'آمنة افتراضياً', body: 'صلاحيات حسب الأدوار ونسخ احتياطي وسجل تدقيق.' },
        ],
      },
      {
        type: 'steps',
        title: 'خطوات',
        titleGrad: 'العمل',
        items: [
          { title: 'تحديد النطاق', body: 'نرسم سير عملك ونتفق على ما يجب أن تقدمه النسخة الأولى.' },
          { title: 'التصميم', body: 'شاشات تفاعلية تراجعها قبل كتابة الكود.' },
          { title: 'البناء', body: 'دورات قصيرة مع نسخة تجريبية تختبرها أولاً بأول.' },
          { title: 'الإطلاق والدعم', body: 'التشغيل والتدريب والتحسينات المستمرة.' },
        ],
      },
      { type: 'checklist', title: 'ما', titleGrad: 'يشمله', items: ['ورشة متطلبات', 'تصميم واجهات ويب وجوال', 'التطوير والاختبار', 'النشر وإعداد الاستضافة', 'تدريب الموظفين', 'فترة دعم بعد الإطلاق'] },
    ],
    form: { title: 'أخبرنا بما', titleGrad: 'تريد بناءه.', body: 'شاركنا المشكلة وسنعود بخطة وعرض سعر.', service: 'custom' },
    schema: { type: 'Service', name: 'تطوير البرمجيات المخصصة', description: 'تطوير تطبيقات ويب وجوال مخصصة.' },
  },
};

const websiteDevelopment: Localized<PageContent> = {
  en: {
    label: 'Website development',
    crumbs: ['Solutions'],
    meta: {
      title: 'Website Designing & Development in Kottayam, Kerala',
      description: 'Website designing in Kottayam, Kerala: fast, mobile-first business websites in English and Arabic, with SEO basics, domains and Google Workspace email set up for you.',
    },
    hero: {
      eyebrow: 'Website development',
      title: 'Websites that bring',
      titleGrad: 'enquiries in.',
      intro: 'Fast, mobile-first websites in English and Arabic — designed to explain what you do in seconds and turn visitors into WhatsApp chats and calls.',
      ctas: [
        { label: 'Get a quote', href: '#consultation', primary: true },
        { label: 'See our work', href: '/work' },
      ],
      visual: 'web',
    },
    blocks: [
      {
        type: 'checklist',
        eyebrow: 'Every website includes',
        title: 'Built right',
        titleGrad: 'from day one',
        items: [
          'Custom design that matches your brand',
          'Mobile-first, fast-loading pages',
          'English and/or Arabic (right-to-left)',
          'Contact forms and WhatsApp buttons',
          'SEO basics: titles, sitemap, Google Business link',
          'Domain, hosting and SSL setup',
          'Google Workspace email on your domain',
          'Training to update your own content',
        ],
      },
      {
        type: 'steps',
        title: 'From brief',
        titleGrad: 'to launch',
        items: [
          { title: 'Brief', body: 'Your goals, audience and the pages you need.' },
          { title: 'Design', body: 'A homepage design for your feedback before we build.' },
          { title: 'Build', body: 'All pages built, filled with your content and tested on phones.' },
          { title: 'Launch', body: 'Domain, analytics and search console connected; we go live.' },
        ],
      },
      {
        type: 'callout',
        title: 'Want to see examples?',
        body: 'Browse websites and systems we’ve built for clients in Kerala and Saudi Arabia.',
        ctas: [{ label: 'View our work', href: '/work', primary: true }],
      },
    ],
    form: { title: 'Get a website', titleGrad: 'quote.', body: 'Tell us about your business and the pages you need — we’ll reply with a plan and price.', service: 'website' },
    schema: { type: 'Service', name: 'Website design and development', description: 'Website designing and development in Kottayam, Kerala, in English and Arabic.' },
  },
  ar: {
    label: 'تطوير المواقع',
    crumbs: ['الحلول'],
    meta: { title: 'تصميم وتطوير المواقع الإلكترونية', description: 'مواقع أعمال سريعة ومتجاوبة بالعربية والإنجليزية، مع أساسيات تحسين محركات البحث وإعداد النطاق والبريد المهني.' },
    hero: {
      eyebrow: 'تطوير المواقع',
      title: 'مواقع تجلب',
      titleGrad: 'الاستفسارات.',
      intro: 'مواقع سريعة ومتجاوبة بالعربية والإنجليزية — مصممة لتشرح ما تقدمه في ثوانٍ وتحوّل الزوار إلى محادثات واتساب ومكالمات.',
      ctas: [
        { label: 'اطلب عرض سعر', href: '#consultation', primary: true },
        { label: 'شاهد أعمالنا', href: '/work' },
      ],
      visual: 'web',
    },
    blocks: [
      {
        type: 'checklist',
        eyebrow: 'كل موقع يشمل',
        title: 'بناء صحيح',
        titleGrad: 'من اليوم الأول',
        items: ['تصميم مخصص يناسب علامتك', 'صفحات سريعة متجاوبة مع الجوال', 'العربية و/أو الإنجليزية', 'نماذج تواصل وأزرار واتساب', 'أساسيات تحسين محركات البحث', 'إعداد النطاق والاستضافة وشهادة SSL', 'بريد Google Workspace على نطاقك', 'تدريب على تحديث المحتوى'],
      },
      {
        type: 'steps',
        title: 'من الفكرة',
        titleGrad: 'إلى الإطلاق',
        items: [
          { title: 'الموجز', body: 'أهدافك وجمهورك والصفحات المطلوبة.' },
          { title: 'التصميم', body: 'تصميم الصفحة الرئيسية لملاحظاتك قبل البناء.' },
          { title: 'البناء', body: 'بناء الصفحات وتعبئتها بمحتواك واختبارها على الجوال.' },
          { title: 'الإطلاق', body: 'ربط النطاق والتحليلات ثم الإطلاق.' },
        ],
      },
      { type: 'callout', title: 'تريد أمثلة؟', body: 'تصفح المواقع والأنظمة التي بنيناها لعملائنا.', ctas: [{ label: 'شاهد أعمالنا', href: '/work', primary: true }] },
    ],
    form: { title: 'اطلب عرض سعر', titleGrad: 'لموقعك.', body: 'أخبرنا عن نشاطك والصفحات المطلوبة وسنرد بخطة وسعر.', service: 'website' },
    schema: { type: 'Service', name: 'تصميم وتطوير المواقع', description: 'تصميم وتطوير مواقع بالعربية والإنجليزية.' },
  },
};

const googleWorkspace: Localized<PageContent> = {
  en: {
    label: 'Google Workspace',
    crumbs: ['Solutions'],
    meta: {
      title: 'Google Workspace, Business Email & Domain Setup',
      description: 'Professional email on your own domain with Google Workspace: domain registration, DNS, email migration, shared drives and user setup for businesses in India and Saudi Arabia.',
    },
    hero: {
      eyebrow: 'Google Workspace & cloud',
      title: 'Professional email on',
      titleGrad: 'your own domain.',
      intro: 'We register or connect your domain, set up Google Workspace for every team member, move your old email across and secure it — so you look professional and work from anywhere.',
      ctas: [{ label: 'Get set up', href: '#consultation', primary: true }],
    },
    blocks: [
      {
        type: 'features',
        title: 'What we',
        titleGrad: 'set up',
        columns: 3,
        items: [
          { icon: 'globe', title: 'Domain & DNS', body: 'Register a new domain or connect your existing one, with records done right.' },
          { icon: 'mail', title: 'Business email', body: 'name@yourcompany.com for everyone, on Gmail you already know.' },
          { icon: 'sync', title: 'Email migration', body: 'Move old mailboxes and contacts without losing history.' },
          { icon: 'cloud', title: 'Drive & shared files', body: 'Shared drives organised by team, with the right permissions.' },
          { icon: 'shield', title: 'Security', body: '2-step verification, admin controls and spam protection configured.' },
          { icon: 'support', title: 'Ongoing admin', body: 'Add or remove users and get help when something breaks.' },
        ],
      },
      {
        type: 'steps',
        title: 'Up and running',
        titleGrad: 'fast',
        items: [
          { title: 'Plan', body: 'Users, aliases and which plan you need.' },
          { title: 'Connect', body: 'Domain verified and DNS records configured.' },
          { title: 'Migrate', body: 'Old email and contacts moved across.' },
          { title: 'Hand over', body: 'Logins shared and your team shown the basics.' },
        ],
      },
    ],
    form: { title: 'Get business email', titleGrad: 'set up.', body: 'Tell us your domain (or the one you want) and how many people need email.', service: 'workspace' },
    schema: { type: 'Service', name: 'Google Workspace and domain setup', description: 'Google Workspace business email, domain and DNS setup.' },
  },
  ar: {
    label: 'Google Workspace',
    crumbs: ['الحلول'],
    meta: { title: 'إعداد Google Workspace والبريد المهني والنطاق', description: 'بريد مهني على نطاقك مع Google Workspace: تسجيل النطاق وإعداد DNS ونقل البريد والمجلدات المشتركة.' },
    hero: {
      eyebrow: 'Google Workspace والسحابة',
      title: 'بريد مهني على',
      titleGrad: 'نطاقك الخاص.',
      intro: 'نسجّل نطاقك أو نربطه، ونجهّز Google Workspace لكل أعضاء فريقك، وننقل بريدك القديم ونؤمّنه — لتبدو احترافياً وتعمل من أي مكان.',
      ctas: [{ label: 'ابدأ الإعداد', href: '#consultation', primary: true }],
    },
    blocks: [
      {
        type: 'features',
        title: 'ما',
        titleGrad: 'نجهّزه',
        columns: 3,
        items: [
          { icon: 'globe', title: 'النطاق و DNS', body: 'تسجيل نطاق جديد أو ربط نطاقك الحالي بإعدادات صحيحة.' },
          { icon: 'mail', title: 'البريد المهني', body: 'name@yourcompany.com للجميع على Gmail الذي تعرفه.' },
          { icon: 'sync', title: 'نقل البريد', body: 'نقل الصناديق القديمة وجهات الاتصال دون فقدان السجل.' },
          { icon: 'cloud', title: 'Drive والملفات المشتركة', body: 'مجلدات مشتركة لكل فريق بالصلاحيات المناسبة.' },
          { icon: 'shield', title: 'الأمان', body: 'التحقق بخطوتين وضوابط المشرف والحماية من الرسائل المزعجة.' },
          { icon: 'support', title: 'إدارة مستمرة', body: 'إضافة المستخدمين أو إزالتهم والمساعدة عند الحاجة.' },
        ],
      },
      {
        type: 'steps',
        title: 'تشغيل',
        titleGrad: 'سريع',
        items: [
          { title: 'التخطيط', body: 'المستخدمون والأسماء البديلة والباقة المناسبة.' },
          { title: 'الربط', body: 'التحقق من النطاق وإعداد سجلات DNS.' },
          { title: 'النقل', body: 'نقل البريد القديم وجهات الاتصال.' },
          { title: 'التسليم', body: 'مشاركة بيانات الدخول وتعريف الفريق بالأساسيات.' },
        ],
      },
    ],
    form: { title: 'جهّز بريدك', titleGrad: 'المهني.', body: 'أخبرنا بنطاقك وعدد الأشخاص الذين يحتاجون بريداً.', service: 'workspace' },
    schema: { type: 'Service', name: 'إعداد Google Workspace والنطاق', description: 'إعداد البريد المهني والنطاق و DNS.' },
  },
};

export const solutions = {
  'odoo-erp': odooErp,
  'zatca-e-invoicing': zatca,
  'custom-software': customSoftware,
  'website-development': websiteDevelopment,
  'google-workspace': googleWorkspace,
} satisfies Record<string, Localized<PageContent>>;

export type SolutionSlug = keyof typeof solutions;
