import type { Localized, PageContent } from './types';

/** /products/[slug] pages. Arabic: TODO native review. */

const routewings: Localized<PageContent> = {
  en: {
    label: 'Routewings',
    crumbs: [{ label: 'Products', href: '/products' }],
    meta: {
      title: 'Routewings — Van Sales & Route Sales App for Saudi Arabia',
      description: 'Routewings is a van sales and route sales field app: route planning, van stock, GPS check-in, offline invoicing, daily closing, ZATCA invoices and optional Odoo sync.',
    },
    hero: {
      eyebrow: 'Field sales app',
      title: 'Van sales,',
      titleGrad: 'under control.',
      intro: 'Routewings gives your salesmen everything they need on the road — today’s route, the stock in their van and invoices that work offline — and gives you the full picture at the end of the day.',
      ctas: [
        { label: 'Request pricing', href: '#consultation', primary: true },
        { label: 'ZATCA e-invoicing', href: '/solutions/zatca-e-invoicing' },
      ],
      visual: 'routewings',
    },
    blocks: [
      {
        type: 'features',
        eyebrow: 'Feature tour',
        title: 'Everything a route',
        titleGrad: 'needs',
        columns: 3,
        items: [
          { icon: 'route', title: 'Route planning', body: 'Assign customers to routes and days; salesmen see today’s list in order.' },
          { icon: 'package', title: 'Van stock & daily closing', body: 'Load, sell, return and close the day with stock and cash reconciled.' },
          { icon: 'navigation', title: 'GPS check-in', body: 'Check-ins at each customer, so you know visits really happened.' },
          { icon: 'offline', title: 'Offline invoicing', body: 'Keep selling with no signal; everything syncs when back online.' },
          { icon: 'qr', title: 'ZATCA invoices', body: 'Compliant tax invoices with QR codes, printed on mobile printers.' },
          { icon: 'sync', title: 'Optional Odoo sync', body: 'Customers, products, prices and invoices synced with your Odoo.' },
          { icon: 'shield', title: 'Role-based users', body: 'Salesmen, supervisors and admins each see what they need.' },
        ],
      },
      {
        type: 'placeholders',
        title: 'See it in action',
        intro: 'Screens from the salesman app and the admin panel.',
        items: ['[Screenshot] Salesman — today’s route', '[Screenshot] Salesman — invoice', '[Screenshot] Admin — daily closing report'],
      },
      {
        type: 'steps',
        title: 'Rolling out',
        titleGrad: 'Routewings',
        items: [
          { title: 'Set up', body: 'We load your customers, products, prices and routes.' },
          { title: 'Pilot', body: 'One route goes live first so we can fine-tune.' },
          { title: 'Train', body: 'Salesmen and supervisors trained on their screens.' },
          { title: 'Scale', body: 'All routes live, with support when you need it.' },
        ],
      },
    ],
    form: { title: 'Request Routewings', titleGrad: 'pricing.', body: 'Tell us how many vans and routes you run and we’ll send pricing and a demo.', service: 'routewings' },
    schema: { type: 'Product', name: 'Routewings', description: 'Van sales and route sales field app with offline invoicing, GPS check-in, daily closing, ZATCA invoices and optional Odoo sync.' },
  },
  ar: {
    label: 'روت وينجز',
    crumbs: [{ label: 'المنتجات', href: '/products' }],
    meta: { title: 'روت وينجز — تطبيق مبيعات السيارات والمسارات', description: 'روت وينجز تطبيق ميداني لمبيعات السيارات: تخطيط المسارات، مخزون السيارة، تسجيل الحضور عبر GPS، فوترة دون اتصال، إقفال يومي، فواتير زاتكا ومزامنة اختيارية مع أودو.' },
    hero: {
      eyebrow: 'تطبيق المبيعات الميدانية',
      title: 'مبيعات السيارات',
      titleGrad: 'تحت السيطرة.',
      intro: 'يمنح روت وينجز مندوبيك كل ما يحتاجونه على الطريق — مسار اليوم ومخزون السيارة وفواتير تعمل دون اتصال — ويمنحك الصورة الكاملة في نهاية اليوم.',
      ctas: [
        { label: 'اطلب الأسعار', href: '#consultation', primary: true },
        { label: 'فوترة زاتكا', href: '/solutions/zatca-e-invoicing' },
      ],
      visual: 'routewings',
    },
    blocks: [
      {
        type: 'features',
        eyebrow: 'جولة في المزايا',
        title: 'كل ما يحتاجه',
        titleGrad: 'المسار',
        columns: 3,
        items: [
          { icon: 'route', title: 'تخطيط المسارات', body: 'وزّع العملاء على المسارات والأيام؛ يرى المندوب قائمة اليوم بالترتيب.' },
          { icon: 'package', title: 'مخزون السيارة والإقفال اليومي', body: 'تحميل وبيع وإرجاع وإقفال اليوم مع مطابقة المخزون والنقد.' },
          { icon: 'navigation', title: 'تسجيل الحضور عبر GPS', body: 'تسجيل عند كل عميل لتتأكد من حدوث الزيارات.' },
          { icon: 'offline', title: 'فوترة دون اتصال', body: 'استمر في البيع دون شبكة وتتم المزامنة عند عودة الاتصال.' },
          { icon: 'qr', title: 'فواتير زاتكا', body: 'فواتير ضريبية متوافقة برمز QR تُطبع على طابعات محمولة.' },
          { icon: 'sync', title: 'مزامنة اختيارية مع أودو', body: 'العملاء والمنتجات والأسعار والفواتير متزامنة مع أودو.' },
          { icon: 'shield', title: 'صلاحيات حسب الدور', body: 'المندوب والمشرف والمدير يرى كل منهم ما يحتاجه.' },
        ],
      },
      { type: 'placeholders', title: 'شاهده أثناء العمل', intro: 'شاشات من تطبيق المندوب ولوحة الإدارة.', items: ['[لقطة شاشة] المندوب — مسار اليوم', '[لقطة شاشة] المندوب — الفاتورة', '[لقطة شاشة] الإدارة — تقرير الإقفال اليومي'] },
      {
        type: 'steps',
        title: 'تشغيل',
        titleGrad: 'روت وينجز',
        items: [
          { title: 'الإعداد', body: 'نحمّل عملاءك ومنتجاتك وأسعارك ومساراتك.' },
          { title: 'التجربة', body: 'يبدأ مسار واحد أولاً لضبط التفاصيل.' },
          { title: 'التدريب', body: 'تدريب المندوبين والمشرفين على شاشاتهم.' },
          { title: 'التوسع', body: 'تشغيل كل المسارات مع الدعم عند الحاجة.' },
        ],
      },
    ],
    form: { title: 'اطلب أسعار', titleGrad: 'روت وينجز.', body: 'أخبرنا بعدد السيارات والمسارات وسنرسل الأسعار وعرضاً توضيحياً.', service: 'routewings' },
    schema: { type: 'Product', name: 'روت وينجز', description: 'تطبيق ميداني لمبيعات السيارات مع فوترة دون اتصال وفواتير زاتكا.' },
  },
};

const billing: Localized<PageContent> = {
  en: {
    label: 'Sparkwings Billing',
    crumbs: [{ label: 'Products', href: '/products' }],
    meta: {
      title: 'Sparkwings Billing — ZATCA Phase 2 Billing Software for Small Shops',
      description: 'ZATCA-compliant billing software for small shops in Saudi Arabia: Arabic and English receipts, QR codes, thermal and A4 printing, simple stock and daily sales reports.',
    },
    hero: {
      eyebrow: 'Billing for small shops',
      title: 'ZATCA billing,',
      titleGrad: 'made simple.',
      intro: 'Sparkwings Billing is built for small shops in Saudi Arabia: print compliant Arabic and English receipts in seconds, keep an eye on stock and see today’s sales at a glance.',
      ctas: [
        { label: 'Book a free trial', href: '#consultation', primary: true },
        { label: 'About ZATCA e-invoicing', href: '/solutions/zatca-e-invoicing' },
      ],
      visual: 'billing',
    },
    blocks: [
      {
        type: 'features',
        title: 'Made for the',
        titleGrad: 'counter',
        columns: 3,
        items: [
          { icon: 'receipt', title: 'Compliant receipts', body: 'Simplified tax invoices with QR codes, ready for ZATCA.' },
          { icon: 'languages', title: 'Arabic & English', body: 'Bilingual receipts and an interface your staff can use either way.' },
          { icon: 'printer', title: 'Thermal & A4 printing', body: 'Works with common receipt printers and regular A4 printers.' },
          { icon: 'boxes', title: 'Simple stock', body: 'Products, prices and stock levels without the complexity.' },
          { icon: 'chart', title: 'Daily reports', body: 'Sales, VAT and payment totals for every day and shift.' },
          { icon: 'support', title: 'Local support', body: 'Help in Arabic and English when you need it.' },
        ],
      },
      {
        type: 'split',
        title: 'From sale to receipt',
        titleGrad: 'in seconds',
        body: 'Scan or tap products, take payment and print — the receipt carries everything a compliant simplified tax invoice needs.',
        points: ['Barcode scanning', 'Cash and card payments', 'Returns and credit notes'],
        visual: 'billing',
      },
      {
        type: 'callout',
        title: 'Outgrowing a single counter?',
        body: 'When you add branches, warehouses or accounting, Odoo takes over — and we can move your data across.',
        ctas: [{ label: 'See Odoo ERP', href: '/solutions/odoo-erp' }],
      },
    ],
    form: { title: 'Book a free', titleGrad: 'trial.', body: 'Tell us about your shop and we’ll set up a trial and show you how it works.', service: 'billing' },
    schema: { type: 'Product', name: 'Sparkwings Billing', description: 'ZATCA-compliant billing software for small shops in Saudi Arabia with Arabic and English receipts and thermal/A4 printing.' },
  },
  ar: {
    label: 'سباركوينجز للفوترة',
    crumbs: [{ label: 'المنتجات', href: '/products' }],
    meta: { title: 'سباركوينجز للفوترة — برنامج فوترة متوافق مع زاتكا للمحلات الصغيرة', description: 'برنامج فوترة متوافق مع زاتكا للمحلات الصغيرة في المملكة: إيصالات بالعربية والإنجليزية برمز QR، طباعة حرارية و A4، مخزون بسيط وتقارير يومية.' },
    hero: {
      eyebrow: 'فوترة للمحلات الصغيرة',
      title: 'فوترة زاتكا',
      titleGrad: 'ببساطة.',
      intro: 'سباركوينجز للفوترة مصمم للمحلات الصغيرة في المملكة: اطبع إيصالات متوافقة بالعربية والإنجليزية في ثوانٍ، وتابع المخزون، واطلع على مبيعات اليوم بنظرة.',
      ctas: [
        { label: 'احجز تجربة مجانية', href: '#consultation', primary: true },
        { label: 'عن فوترة زاتكا', href: '/solutions/zatca-e-invoicing' },
      ],
      visual: 'billing',
    },
    blocks: [
      {
        type: 'features',
        title: 'مصمم',
        titleGrad: 'لنقطة البيع',
        columns: 3,
        items: [
          { icon: 'receipt', title: 'إيصالات متوافقة', body: 'فواتير ضريبية مبسطة برمز QR جاهزة لزاتكا.' },
          { icon: 'languages', title: 'العربية والإنجليزية', body: 'إيصالات ثنائية اللغة وواجهة يستخدمها موظفوك بسهولة.' },
          { icon: 'printer', title: 'طباعة حرارية و A4', body: 'يعمل مع طابعات الإيصالات الشائعة وطابعات A4.' },
          { icon: 'boxes', title: 'مخزون بسيط', body: 'المنتجات والأسعار ومستويات المخزون دون تعقيد.' },
          { icon: 'chart', title: 'تقارير يومية', body: 'إجمالي المبيعات والضريبة والمدفوعات لكل يوم ووردية.' },
          { icon: 'support', title: 'دعم محلي', body: 'مساعدة بالعربية والإنجليزية عند الحاجة.' },
        ],
      },
      { type: 'split', title: 'من البيع إلى الإيصال', titleGrad: 'في ثوانٍ', body: 'امسح المنتجات أو اخترها، واستلم الدفع واطبع — يتضمن الإيصال كل ما تحتاجه الفاتورة الضريبية المبسطة.', points: ['مسح الباركود', 'الدفع نقداً وبالبطاقة', 'المرتجعات والإشعارات الدائنة'], visual: 'billing' },
      { type: 'callout', title: 'تجاوزت نقطة بيع واحدة؟', body: 'عند إضافة فروع أو مستودعات أو محاسبة، يتولى أودو المهمة — وننقل بياناتك.', ctas: [{ label: 'نظام أودو ERP', href: '/solutions/odoo-erp' }] },
    ],
    form: { title: 'احجز تجربة', titleGrad: 'مجانية.', body: 'أخبرنا عن محلك وسنجهّز تجربة ونريك طريقة العمل.', service: 'billing' },
    schema: { type: 'Product', name: 'سباركوينجز للفوترة', description: 'برنامج فوترة متوافق مع زاتكا للمحلات الصغيرة.' },
  },
};

const trustee: Localized<PageContent> = {
  en: {
    label: 'The Trustee',
    crumbs: [{ label: 'Products', href: '/products' }],
    meta: {
      title: 'The Trustee — Church & Parish Management System on Odoo 20',
      description: 'The Trustee is a church and parish management system on Odoo 20: family and member directory, sacramental registers and certificates, subscription and offertory accounting, and trustee committee workflows.',
    },
    hero: {
      eyebrow: 'Odoo 20 module · Churches & parishes',
      title: 'The Trustee: complete parish administration',
      titleGrad: '& financial governance.',
      intro: 'Purpose-built for churches, dioceses and religious trusts to manage member directories, sacramental registers, offertory accounting and committee workflows in one secure system.',
      ctas: [
        { label: 'Request a parish demo', href: '#consultation', primary: true },
        { label: 'About Odoo ERP', href: '/solutions/odoo-erp' },
      ],
      visual: 'odoo',
    },
    blocks: [
      {
        type: 'features',
        eyebrow: 'Key features',
        title: 'Everything a parish office',
        titleGrad: 'needs',
        columns: 2,
        items: [
          { icon: 'users', title: 'Family & member directory', body: 'Centralized household profiles, ward/unit grouping, member status tracking and quick contact lookup.' },
          { icon: 'book', title: 'Sacramental & parish registers', body: 'Digital records and certificate generation for baptisms, marriages, confirmations and parish events.' },
          { icon: 'wallet', title: 'Transparent fund & subscription accounting', body: 'Automated tracking of annual family subscriptions, donations and offertories, with audit-ready financial statements built on Odoo Accounting.' },
          { icon: 'shield', title: 'Trustee & committee management', body: 'Role-based access for vicars, trustees and secretaries, with approval workflows and meeting/activity logs.' },
        ],
      },
    ],
    form: { title: 'Request a', titleGrad: 'parish demo.', body: 'Tell us about your parish or trust and we’ll walk you through The Trustee.', service: 'odoo' },
    schema: { type: 'Product', name: 'The Trustee', description: 'Church and parish management system on Odoo 20: member directory, sacramental registers, fund and subscription accounting, and committee workflows.' },
  },
  ar: {
    label: 'ذا ترستي',
    crumbs: [{ label: 'المنتجات', href: '/products' }],
    meta: {
      title: 'ذا ترستي — نظام إدارة الكنائس والأبرشيات على أودو 20',
      description: 'ذا ترستي نظام لإدارة الكنائس والأبرشيات على أودو 20: دليل العائلات والأعضاء، سجلات الأسرار والشهادات، محاسبة الاشتراكات والتقدمات، وسير عمل اللجان.',
    },
    hero: {
      eyebrow: 'وحدة أودو 20 · الكنائس والأبرشيات',
      title: 'ذا ترستي: إدارة متكاملة للأبرشية',
      titleGrad: 'وحوكمة مالية.',
      intro: 'مصمم للكنائس والأبرشيات والأوقاف الدينية لإدارة أدلة الأعضاء وسجلات الأسرار ومحاسبة التقدمات وسير عمل اللجان في نظام واحد آمن.',
      ctas: [
        { label: 'اطلب عرضاً للأبرشية', href: '#consultation', primary: true },
        { label: 'نظام أودو ERP', href: '/solutions/odoo-erp' },
      ],
      visual: 'odoo',
    },
    blocks: [
      {
        type: 'features',
        eyebrow: 'المزايا الرئيسية',
        title: 'كل ما يحتاجه',
        titleGrad: 'مكتب الأبرشية',
        columns: 2,
        items: [
          { icon: 'users', title: 'دليل العائلات والأعضاء', body: 'ملفات مركزية للأسر، وتجميع حسب الوحدات، ومتابعة حالة الأعضاء، وبحث سريع عن جهات الاتصال.' },
          { icon: 'book', title: 'سجلات الأسرار والأبرشية', body: 'سجلات رقمية وإصدار شهادات للمعمودية والزواج والتثبيت وفعاليات الأبرشية.' },
          { icon: 'wallet', title: 'محاسبة شفافة للصناديق والاشتراكات', body: 'متابعة تلقائية للاشتراكات العائلية السنوية والتبرعات والتقدمات، مع قوائم مالية جاهزة للتدقيق مبنية على محاسبة أودو.' },
          { icon: 'shield', title: 'إدارة الأمناء واللجان', body: 'صلاحيات حسب الدور للكهنة والأمناء والسكرتارية، مع سير عمل للموافقات وسجلات للاجتماعات والأنشطة.' },
        ],
      },
    ],
    form: { title: 'اطلب عرضاً', titleGrad: 'للأبرشية.', body: 'أخبرنا عن أبرشيتك أو وقفك وسنعرض لك ذا ترستي.', service: 'odoo' },
    schema: { type: 'Product', name: 'ذا ترستي', description: 'نظام إدارة الكنائس والأبرشيات على أودو 20.' },
  },
};

const vehicleService: Localized<PageContent> = {
  en: {
    label: 'Vehicle Service Center Management',
    crumbs: [{ label: 'Products', href: '/products' }],
    meta: {
      title: 'Vehicle Service Center Management — Workshop & Garage ERP on Odoo 20',
      description: 'Workshop and garage ERP on Odoo 20: digital job cards, live technician tracking, spare-parts inventory and one-click GST / ZATCA VAT invoicing for service centers in India and Saudi Arabia.',
    },
    hero: {
      eyebrow: 'Odoo 20 module · Workshops & garages',
      title: 'Job card to invoice —',
      titleGrad: 'fast, seamless, connected.',
      intro: 'Digitally run your automotive workshop or multi-bay service center on Odoo 20. Connect customer check-ins, technician progress, spare-parts inventory and tax-compliant invoicing without paperwork bottlenecks.',
      ctas: [
        { label: 'Book a workshop walkthrough', href: '#consultation', primary: true },
        { label: 'ZATCA e-invoicing', href: '/solutions/zatca-e-invoicing' },
      ],
      visual: 'odoo',
    },
    blocks: [
      {
        type: 'features',
        eyebrow: 'Key features',
        title: 'Built for the',
        titleGrad: 'service bay',
        columns: 2,
        items: [
          { icon: 'fileCheck', title: 'Digital job card creation', body: 'Fast vehicle check-in capturing customer details, plate/RC numbers, VIN, odometer readings and service requests.' },
          { icon: 'workflow', title: 'Live service & technician tracking', body: 'Track job status from Draft → In Service → Completed → Invoiced, with clear visibility across service bays.' },
          { icon: 'package', title: 'Automated spare parts & inventory', body: 'Issue spare parts directly from the job card with live stock checks and automatic warehouse deduction on completion.' },
          { icon: 'receipt', title: 'One-click tax invoicing (GST & VAT ready)', body: 'Combine labour charges and consumed parts into one itemized invoice — ready for Indian GST / e-invoicing and 15% KSA VAT / ZATCA compliance.' },
        ],
      },
    ],
    form: { title: 'Book a workshop', titleGrad: 'walkthrough.', body: 'Tell us how many bays and technicians you run and we’ll show you the full job-card flow.', service: 'odoo' },
    schema: { type: 'Product', name: 'Vehicle Service Center Management', description: 'Workshop and garage ERP on Odoo 20 with digital job cards, technician tracking, spare-parts inventory and GST / ZATCA VAT invoicing.' },
  },
  ar: {
    label: 'إدارة مراكز صيانة السيارات',
    crumbs: [{ label: 'المنتجات', href: '/products' }],
    meta: {
      title: 'إدارة مراكز صيانة السيارات — نظام ورش على أودو 20',
      description: 'نظام ERP للورش ومراكز الصيانة على أودو 20: بطاقات عمل رقمية، متابعة الفنيين، مخزون قطع الغيار، وفوترة بنقرة واحدة متوافقة مع ضريبة القيمة المضافة وزاتكا.',
    },
    hero: {
      eyebrow: 'وحدة أودو 20 · الورش ومراكز الصيانة',
      title: 'من بطاقة العمل إلى الفاتورة —',
      titleGrad: 'بسرعة وسلاسة.',
      intro: 'أدر ورشتك أو مركز الصيانة متعدد المسارات رقمياً على أودو 20. اربط استقبال العملاء وتقدم الفنيين ومخزون قطع الغيار والفوترة المتوافقة ضريبياً دون عوائق ورقية.',
      ctas: [
        { label: 'احجز جولة للورشة', href: '#consultation', primary: true },
        { label: 'فوترة زاتكا', href: '/solutions/zatca-e-invoicing' },
      ],
      visual: 'odoo',
    },
    blocks: [
      {
        type: 'features',
        eyebrow: 'المزايا الرئيسية',
        title: 'مصمم',
        titleGrad: 'لمسار الصيانة',
        columns: 2,
        items: [
          { icon: 'fileCheck', title: 'إنشاء بطاقة عمل رقمية', body: 'استقبال سريع للمركبة مع بيانات العميل ورقم اللوحة والاستمارة ورقم الهيكل وقراءة العداد وطلبات الخدمة.' },
          { icon: 'workflow', title: 'متابعة مباشرة للخدمة والفنيين', body: 'تتبع حالة العمل من مسودة ← قيد الخدمة ← مكتمل ← مفوتر، مع رؤية واضحة لكل مسارات الصيانة.' },
          { icon: 'package', title: 'قطع غيار ومخزون تلقائي', body: 'صرف قطع الغيار مباشرة من بطاقة العمل مع فحص المخزون لحظياً وخصم تلقائي من المستودع عند الإكمال.' },
          { icon: 'receipt', title: 'فوترة ضريبية بنقرة واحدة', body: 'دمج أجور العمل والقطع المستهلكة في فاتورة مفصلة واحدة — جاهزة لضريبة القيمة المضافة 15% وزاتكا في المملكة وضريبة GST في الهند.' },
        ],
      },
    ],
    form: { title: 'احجز جولة', titleGrad: 'للورشة.', body: 'أخبرنا بعدد المسارات والفنيين وسنعرض لك دورة بطاقة العمل كاملة.', service: 'odoo' },
    schema: { type: 'Product', name: 'إدارة مراكز صيانة السيارات', description: 'نظام ورش ومراكز صيانة على أودو 20 مع بطاقات عمل رقمية وفوترة متوافقة مع زاتكا.' },
  },
};

const studentMasterDb: Localized<PageContent> = {
  en: {
    label: 'The StudentMasterDB',
    crumbs: [{ label: 'Products', href: '/products' }],
    meta: {
      title: 'The StudentMasterDB — Student, Attendance & Exam Management Web App',
      description: 'The StudentMasterDB is a Node.js and cloud MySQL web app for schools and training academies: student profiles, batch/class rosters, daily attendance and exam results, with Admin and Teacher portals.',
    },
    hero: {
      eyebrow: 'Node.js web app · Schools & academies',
      title: 'Every student record,',
      titleGrad: 'in one cloud portal.',
      intro: 'Cloud-based student profiles, batch/class rosters, daily attendance and exam result management, with separate Admin and Teacher portals. Built on Node.js and cloud MySQL for schools and training academies.',
      ctas: [
        { label: 'Request a demo', href: '#consultation', primary: true },
        { label: 'Custom software', href: '/solutions/custom-software' },
      ],
      visual: 'web',
    },
    blocks: [
      {
        type: 'features',
        eyebrow: 'Key features',
        title: 'Built for',
        titleGrad: 'schools & academies',
        columns: 3,
        items: [
          { icon: 'graduation', title: 'Student profiles', body: 'Cloud-based profiles for every student, available to the right staff from anywhere.' },
          { icon: 'users', title: 'Batch & class rosters', body: 'Organize students into batches and classes and keep rosters up to date.' },
          { icon: 'calendarCheck', title: 'Daily attendance', body: 'Teachers mark attendance each day; admins see it across every batch.' },
          { icon: 'chart', title: 'Exam results', body: 'Record and manage exam results for each student and class.' },
          { icon: 'userCog', title: 'Admin & Teacher portals', body: 'Separate portals so admins and teachers each see what they need.' },
          { icon: 'database', title: 'Node.js & cloud MySQL', body: 'A cloud stack your institution can access from any browser.' },
        ],
      },
    ],
    form: { title: 'Request a', titleGrad: 'StudentMasterDB demo.', body: 'Tell us about your school or academy and we’ll show you how it works.', service: 'custom' },
    schema: { type: 'Product', name: 'The StudentMasterDB', description: 'Node.js and cloud MySQL web app for student profiles, class rosters, daily attendance and exam results, with Admin and Teacher portals.' },
  },
  ar: {
    label: 'ذا ستيودنت ماستر دي بي',
    crumbs: [{ label: 'المنتجات', href: '/products' }],
    meta: {
      title: 'ذا ستيودنت ماستر دي بي — تطبيق ويب لإدارة الطلاب والحضور والاختبارات',
      description: 'تطبيق ويب مبني على Node.js وقاعدة بيانات MySQL سحابية للمدارس وأكاديميات التدريب: ملفات الطلاب، قوائم الفصول، الحضور اليومي ونتائج الاختبارات، مع بوابتين للإدارة والمعلمين.',
    },
    hero: {
      eyebrow: 'تطبيق ويب Node.js · المدارس والأكاديميات',
      title: 'كل سجلات الطلاب',
      titleGrad: 'في بوابة سحابية واحدة.',
      intro: 'ملفات طلاب سحابية، وقوائم الدفعات والفصول، والحضور اليومي، وإدارة نتائج الاختبارات، مع بوابتين منفصلتين للإدارة والمعلمين. مبني على Node.js و MySQL السحابية للمدارس وأكاديميات التدريب.',
      ctas: [
        { label: 'اطلب عرضاً', href: '#consultation', primary: true },
        { label: 'البرمجيات المخصصة', href: '/solutions/custom-software' },
      ],
      visual: 'web',
    },
    blocks: [
      {
        type: 'features',
        eyebrow: 'المزايا الرئيسية',
        title: 'مصمم',
        titleGrad: 'للمدارس والأكاديميات',
        columns: 3,
        items: [
          { icon: 'graduation', title: 'ملفات الطلاب', body: 'ملف سحابي لكل طالب، متاح للموظفين المعنيين من أي مكان.' },
          { icon: 'users', title: 'قوائم الدفعات والفصول', body: 'نظّم الطلاب في دفعات وفصول وحافظ على تحديث القوائم.' },
          { icon: 'calendarCheck', title: 'الحضور اليومي', body: 'يسجل المعلمون الحضور يومياً وترى الإدارة كل الدفعات.' },
          { icon: 'chart', title: 'نتائج الاختبارات', body: 'تسجيل وإدارة نتائج الاختبارات لكل طالب وفصل.' },
          { icon: 'userCog', title: 'بوابتا الإدارة والمعلمين', body: 'بوابتان منفصلتان ليرى كل من المدير والمعلم ما يحتاجه.' },
          { icon: 'database', title: 'Node.js و MySQL سحابية', body: 'بنية سحابية يمكن لمؤسستك الوصول إليها من أي متصفح.' },
        ],
      },
    ],
    form: { title: 'اطلب عرضاً', titleGrad: 'توضيحياً.', body: 'أخبرنا عن مدرستك أو أكاديميتك وسنريك طريقة العمل.', service: 'custom' },
    schema: { type: 'Product', name: 'ذا ستيودنت ماستر دي بي', description: 'تطبيق ويب لإدارة ملفات الطلاب والحضور ونتائج الاختبارات.' },
  },
};

const examPortal: Localized<PageContent> = {
  en: {
    label: 'Online Exam & Practice Portal',
    crumbs: [{ label: 'Products', href: '/products' }],
    meta: {
      title: 'Online Exam & Practice Portal — Interactive Assessment Web App',
      description: 'A browser-based online exam and practice web app built on Node.js: timed mock exams, randomized question banks, instant scoring with answer review and a mobile-first interface.',
    },
    hero: {
      eyebrow: 'Node.js web app · Assessment',
      title: 'Smart online exam',
      titleGrad: '& practice web app.',
      intro: 'Empower students and trainees with an interactive, browser-based examination platform designed for timed mock tests, certification prep and instant self-evaluation.',
      ctas: [
        { label: 'Try the live practice portal', href: '#consultation', primary: true },
        { label: 'Training academy', href: '/training' },
      ],
      visual: 'web',
    },
    blocks: [
      {
        type: 'features',
        eyebrow: 'Key features',
        title: 'Practice smarter,',
        titleGrad: 'score faster',
        columns: 3,
        items: [
          { icon: 'clock', title: 'Timed mock exams & practice modes', body: 'Configurable countdown timers, randomized question banks and subject-wise practice sets.' },
          { icon: 'gauge', title: 'Instant scoring & answer review', body: 'Automated grading the moment an exam is submitted, with a clear breakdown of correct and incorrect answers.' },
          { icon: 'devices', title: 'Mobile-first exam interface', body: 'A lightweight, distraction-free UI that works smoothly on desktops, tablets and smartphones.' },
        ],
      },
      {
        type: 'checklist',
        title: 'Tech',
        titleGrad: 'stack',
        items: ['Node.js', 'HTML5 / CSS3 / JavaScript', 'Cloud database'],
      },
    ],
    form: { title: 'Try the live', titleGrad: 'practice portal.', body: 'Tell us about your students or trainees and we’ll send you access to the practice portal.', service: 'custom' },
    schema: { type: 'Product', name: 'Online Exam & Practice Portal', description: 'Browser-based online exam and practice web app with timed mock exams, randomized question banks, instant scoring and a mobile-first interface.' },
  },
  ar: {
    label: 'بوابة الاختبارات والتدريب الإلكترونية',
    crumbs: [{ label: 'المنتجات', href: '/products' }],
    meta: {
      title: 'بوابة الاختبارات والتدريب الإلكترونية — تطبيق تقييم تفاعلي',
      description: 'تطبيق ويب للاختبارات والتدريب عبر المتصفح مبني على Node.js: اختبارات تجريبية مؤقتة، بنوك أسئلة عشوائية، تصحيح فوري مع مراجعة الإجابات، وواجهة مصممة للجوال أولاً.',
    },
    hero: {
      eyebrow: 'تطبيق ويب Node.js · التقييم',
      title: 'تطبيق ذكي للاختبارات',
      titleGrad: 'والتدريب الإلكتروني.',
      intro: 'منصة اختبارات تفاعلية عبر المتصفح للطلاب والمتدربين، مصممة للاختبارات التجريبية المؤقتة والتحضير للشهادات والتقييم الذاتي الفوري.',
      ctas: [
        { label: 'جرّب بوابة التدريب', href: '#consultation', primary: true },
        { label: 'أكاديمية التدريب', href: '/training' },
      ],
      visual: 'web',
    },
    blocks: [
      {
        type: 'features',
        eyebrow: 'المزايا الرئيسية',
        title: 'تدرّب بذكاء',
        titleGrad: 'واحصل على نتيجتك فوراً',
        columns: 3,
        items: [
          { icon: 'clock', title: 'اختبارات تجريبية مؤقتة وأوضاع تدريب', body: 'مؤقتات قابلة للضبط، وبنوك أسئلة عشوائية، ومجموعات تدريب حسب المادة.' },
          { icon: 'gauge', title: 'تصحيح فوري ومراجعة الإجابات', body: 'تصحيح تلقائي فور التسليم مع تفصيل واضح للإجابات الصحيحة والخاطئة.' },
          { icon: 'devices', title: 'واجهة للجوال أولاً', body: 'واجهة خفيفة وخالية من المشتتات تعمل بسلاسة على الحاسوب والجهاز اللوحي والهاتف.' },
        ],
      },
      { type: 'checklist', title: 'التقنيات', titleGrad: 'المستخدمة', items: ['Node.js', 'HTML5 / CSS3 / JavaScript', 'قاعدة بيانات سحابية'] },
    ],
    form: { title: 'جرّب بوابة', titleGrad: 'التدريب.', body: 'أخبرنا عن طلابك أو متدربيك وسنرسل لك رابط الوصول إلى بوابة التدريب.', service: 'custom' },
    schema: { type: 'Product', name: 'بوابة الاختبارات والتدريب الإلكترونية', description: 'تطبيق ويب للاختبارات والتدريب عبر المتصفح مع تصحيح فوري.' },
  },
};

export const products = {
  routewings,
  'sparkwings-billing': billing,
  'the-trustee': trustee,
  'vehicle-service-center': vehicleService,
  studentmasterdb: studentMasterDb,
  'online-exam-portal': examPortal,
} satisfies Record<string, Localized<PageContent>>;

export type ProductSlug = keyof typeof products;
