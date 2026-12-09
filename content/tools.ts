/**
 * Copy + rules for /tools/erp-fit-finder and /tools/zatca-readiness-checker.
 * ZATCA: every regulatory threshold, wave and date is a "[CONFIRM WITH ZATCA]" placeholder —
 * do not replace them from memory; take them from ZATCA's published rules.
 * Arabic: TODO native review.
 */
import type { Localized } from '@/content/pages/types';
import type { OdooApp, Industry } from '@/content/fit-finder';

// ─── ERP Fit Finder ───────────────────────────────────────────────

export const fitSteps = ['industry', 'size', 'tools', 'country', 'pain'] as const;
export type FitStep = (typeof fitSteps)[number];

export const fitOptions = {
  industry: ['retail', 'distribution', 'gyms', 'services'] as Industry[],
  size: ['1-5', '6-20', '21-50', '50+'],
  tools: ['excel', 'tally', 'otherErp', 'paper', 'none'],
  country: ['india', 'saudi', 'gcc', 'other'],
  pain: ['stock', 'billing', 'sales', 'accounts', 'hr', 'field'],
} as const;

/** Extra apps suggested by the biggest pain point */
export const painApps: Record<(typeof fitOptions.pain)[number], OdooApp[]> = {
  stock: ['inventory', 'purchase'],
  billing: ['pos', 'accounting'],
  sales: ['crm', 'sales'],
  accounts: ['accounting'],
  hr: ['hr'],
  field: ['sales', 'inventory'],
};

export const sizePackage: Record<(typeof fitOptions.size)[number], 'starter' | 'growth' | 'enterprise'> = {
  '1-5': 'starter',
  '6-20': 'growth',
  '21-50': 'growth',
  '50+': 'enterprise',
};

export type FitCopy = {
  title: string;
  titleGrad: string;
  intro: string;
  stepOf: string; // "Step {n} of {total}"
  back: string;
  next: string;
  seeResults: string;
  restart: string;
  questions: Record<FitStep, { q: string; options: Record<string, string> }>;
  result: {
    eyebrow: string;
    title: string;
    appsTitle: string;
    packageTitle: string;
    packages: Record<'starter' | 'growth' | 'enterprise', { name: string; body: string }>;
    tipsTitle: string;
    tips: { zatca: string; routewings: string; billing: string; migration: string };
    formTitle: string;
    formBody: string;
  };
};

export const fitCopy: Localized<FitCopy> = {
  en: {
    title: 'ERP',
    titleGrad: 'Fit Finder',
    intro: 'Five quick questions. We’ll suggest the Odoo apps and package that fit your business — and send the answers with your enquiry so you don’t have to repeat yourself.',
    stepOf: 'Step {n} of {total}',
    back: 'Back',
    next: 'Next',
    seeResults: 'See my results',
    restart: 'Start again',
    questions: {
      industry: { q: 'What kind of business do you run?', options: { retail: 'Retail & shops', distribution: 'Distribution & trading', gyms: 'Gyms & academies', services: 'Services' } },
      size: { q: 'How many people will use the system?', options: { '1-5': '1–5', '6-20': '6–20', '21-50': '21–50', '50+': 'More than 50' } },
      tools: { q: 'What do you use today?', options: { excel: 'Excel / spreadsheets', tally: 'Tally', otherErp: 'Another ERP', paper: 'Paper & notebooks', none: 'Nothing yet' } },
      country: { q: 'Where is your business?', options: { india: 'India', saudi: 'Saudi Arabia', gcc: 'Other GCC country', other: 'Somewhere else' } },
      pain: { q: 'What’s your biggest headache?', options: { stock: 'Stock never matches', billing: 'Billing is slow', sales: 'Losing track of leads & orders', accounts: 'Accounts take too long', hr: 'Attendance & payroll', field: 'Managing field sales' } },
    },
    result: {
      eyebrow: 'Your results',
      title: 'Here’s where we’d start',
      appsTitle: 'Recommended Odoo apps',
      packageTitle: 'Suggested package',
      packages: {
        starter: { name: 'Starter', body: 'Core apps for a small team, with data import and training.' },
        growth: { name: 'Growth', body: 'Several departments on one system, with custom reports and workflows.' },
        enterprise: { name: 'Enterprise', body: 'Multi-branch roll-out, integrations and a dedicated support plan.' },
      },
      tipsTitle: 'Also worth knowing',
      tips: {
        zatca: 'In Saudi Arabia, your invoices must be ZATCA-compliant — we set this up as part of the implementation.',
        routewings: 'For van sales and route sales, Routewings adds a field app that syncs with Odoo.',
        billing: 'For a single shop counter, Sparkwings Billing is a simpler ZATCA-ready option.',
        migration: 'We’ll import your existing customers, products and balances, so you don’t start from zero.',
      },
      formTitle: 'Get this plan reviewed — free',
      formBody: 'Your answers are sent with your details, so we can come back with a concrete proposal.',
    },
  },
  ar: {
    title: 'أداة اختيار',
    titleGrad: 'نظام ERP',
    intro: 'خمسة أسئلة سريعة. سنقترح تطبيقات أودو والباقة المناسبة لأعمالك — ونرسل إجاباتك مع طلبك فلا تحتاج لتكرارها.',
    stepOf: 'الخطوة {n} من {total}',
    back: 'السابق',
    next: 'التالي',
    seeResults: 'عرض النتائج',
    restart: 'ابدأ من جديد',
    questions: {
      industry: { q: 'ما نوع نشاطك التجاري؟', options: { retail: 'التجزئة والمحلات', distribution: 'التوزيع والتجارة', gyms: 'الأندية والأكاديميات', services: 'الخدمات' } },
      size: { q: 'كم شخصاً سيستخدم النظام؟', options: { '1-5': '1–5', '6-20': '6–20', '21-50': '21–50', '50+': 'أكثر من 50' } },
      tools: { q: 'ماذا تستخدم اليوم؟', options: { excel: 'Excel / جداول البيانات', tally: 'Tally', otherErp: 'نظام ERP آخر', paper: 'الورق والدفاتر', none: 'لا شيء بعد' } },
      country: { q: 'أين يقع نشاطك؟', options: { india: 'الهند', saudi: 'المملكة العربية السعودية', gcc: 'دولة خليجية أخرى', other: 'مكان آخر' } },
      pain: { q: 'ما أكبر مشكلة تواجهك؟', options: { stock: 'المخزون لا يتطابق', billing: 'الفوترة بطيئة', sales: 'ضياع متابعة العملاء والطلبات', accounts: 'الحسابات تستغرق وقتاً طويلاً', hr: 'الحضور والرواتب', field: 'إدارة المبيعات الميدانية' } },
    },
    result: {
      eyebrow: 'نتائجك',
      title: 'من هنا نبدأ',
      appsTitle: 'تطبيقات أودو المقترحة',
      packageTitle: 'الباقة المقترحة',
      packages: {
        starter: { name: 'الأساسية', body: 'تطبيقات أساسية لفريق صغير مع استيراد البيانات والتدريب.' },
        growth: { name: 'النمو', body: 'عدة أقسام على نظام واحد مع تقارير وسير عمل مخصصة.' },
        enterprise: { name: 'المؤسسات', body: 'تشغيل متعدد الفروع وتكاملات وخطة دعم مخصصة.' },
      },
      tipsTitle: 'من المفيد أيضاً',
      tips: {
        zatca: 'في المملكة يجب أن تكون فواتيرك متوافقة مع زاتكا — نجهّز ذلك ضمن التطبيق.',
        routewings: 'لمبيعات السيارات والمسارات، يضيف روت وينجز تطبيقاً ميدانياً متزامناً مع أودو.',
        billing: 'لنقطة بيع واحدة، سباركوينجز للفوترة خيار أبسط وجاهز لزاتكا.',
        migration: 'سنستورد عملاءك ومنتجاتك وأرصدتك الحالية فلا تبدأ من الصفر.',
      },
      formTitle: 'راجع هذه الخطة معنا — مجاناً',
      formBody: 'تُرسل إجاباتك مع بياناتك لنعود إليك بعرض واضح.',
    },
  },
};

// ─── ZATCA Readiness Checker ──────────────────────────────────────

export const zatcaSteps = ['vat', 'revenue', 'tool', 'branches'] as const;
export type ZatcaStep = (typeof zatcaSteps)[number];

/**
 * Revenue bands for the Phase 2 wave question. Band labels and the wave each maps to are
 * placeholders until confirmed against ZATCA's published waves.
 */
export const zatcaConfig = {
  revenueBands: ['band1', 'band2', 'band3', 'band4'] as const,
  /** Wave / timing shown for each band */
  bandWave: {
    band1: '[CONFIRM WITH ZATCA]',
    band2: '[CONFIRM WITH ZATCA]',
    band3: '[CONFIRM WITH ZATCA]',
    band4: '[CONFIRM WITH ZATCA]',
  },
  phase1Effective: '[CONFIRM WITH ZATCA]',
} as const;

export const zatcaOptions = {
  vat: ['yes', 'no', 'unsure'],
  revenue: zatcaConfig.revenueBands,
  tool: ['manual', 'excel', 'odoo', 'pos', 'other'],
  branches: ['1', '2-5', '6+'],
} as const;

export type ZatcaCopy = {
  title: string;
  titleGrad: string;
  intro: string;
  disclaimer: string;
  stepOf: string;
  back: string;
  next: string;
  seeResults: string;
  restart: string;
  questions: Record<ZatcaStep, { q: string; options: Record<string, string> }>;
  result: {
    eyebrow: string;
    phase1: string;
    phase2: string;
    applies: string;
    yourWave: string;
    notRegistered: { title: string; body: string };
    unsure: { title: string; body: string };
    nextTitle: string;
    next: Record<(typeof zatcaOptions.tool)[number], string>;
    branches: string;
    formTitle: string;
    formBody: string;
  };
};

export const zatcaCopy: Localized<ZatcaCopy> = {
  en: {
    title: 'ZATCA Readiness',
    titleGrad: 'Checker',
    intro: 'Four questions to see which e-invoicing phase likely applies to your business and what to do next.',
    disclaimer: 'This is a guide, not legal or tax advice. ZATCA notifies each taxpayer of their obligations — always follow your official notification.',
    stepOf: 'Step {n} of {total}',
    back: 'Back',
    next: 'Next',
    seeResults: 'See my results',
    restart: 'Start again',
    questions: {
      vat: { q: 'Is your business VAT-registered in Saudi Arabia?', options: { yes: 'Yes', no: 'No', unsure: 'Not sure' } },
      revenue: {
        q: 'What is your annual revenue subject to VAT?',
        options: { band1: 'Up to SAR [X]', band2: 'SAR [X] – [Y]', band3: 'SAR [Y] – [Z]', band4: 'More than SAR [Z]' },
      },
      tool: { q: 'How do you create invoices today?', options: { manual: 'By hand / paper', excel: 'Excel or Word', odoo: 'Odoo', pos: 'A POS / cash register', other: 'Other accounting software' } },
      branches: { q: 'How many branches or billing points do you have?', options: { '1': 'One', '2-5': '2–5', '6+': '6 or more' } },
    },
    result: {
      eyebrow: 'Your readiness',
      phase1: 'Phase 1 — Generation',
      phase2: 'Phase 2 — Integration',
      applies: 'Applies to VAT-registered businesses. Effective: {date}',
      yourWave: 'Your likely wave: {wave}',
      notRegistered: { title: 'E-invoicing applies once you’re VAT-registered', body: 'ZATCA e-invoicing obligations apply to VAT-registered businesses [CONFIRM WITH ZATCA]. If you expect to register, choosing compliant software now saves a second switch later.' },
      unsure: { title: 'First, confirm your VAT status', body: 'Your VAT registration decides whether e-invoicing applies. We can help you check and plan from there.' },
      nextTitle: 'What to do next',
      next: {
        manual: 'Handwritten invoices are not compliant. You need e-invoicing software — Sparkwings Billing for a shop counter, or Odoo if you also need stock and accounts.',
        excel: 'Invoices made in Excel or Word are not compliant. Move to e-invoicing software — Sparkwings Billing or Odoo.',
        odoo: 'Odoo supports ZATCA e-invoicing. We configure it, onboard you on FATOORA and test your invoices.',
        pos: 'Check with your POS vendor that it is compliant for your phase — or switch to Sparkwings Billing.',
        other: 'Ask your software vendor to confirm Phase 2 compliance in writing. We can review your setup if you’re unsure.',
      },
      branches: 'With several branches or billing points, each one needs to be set up and onboarded — plan the roll-out branch by branch.',
      formTitle: 'Get a free ZATCA review',
      formBody: 'Your answers are sent with your details so we can recommend the simplest compliant setup.',
    },
  },
  ar: {
    title: 'أداة جاهزية',
    titleGrad: 'زاتكا',
    intro: 'أربعة أسئلة لمعرفة مرحلة الفوترة الإلكترونية المرجّح انطباقها على منشأتك وما يجب فعله بعد ذلك.',
    disclaimer: 'هذا دليل إرشادي وليس استشارة قانونية أو ضريبية. تُشعر زاتكا كل مكلف بالتزاماته — اتبع دائماً الإشعار الرسمي.',
    stepOf: 'الخطوة {n} من {total}',
    back: 'السابق',
    next: 'التالي',
    seeResults: 'عرض النتائج',
    restart: 'ابدأ من جديد',
    questions: {
      vat: { q: 'هل منشأتك مسجلة في ضريبة القيمة المضافة في المملكة؟', options: { yes: 'نعم', no: 'لا', unsure: 'لست متأكداً' } },
      revenue: { q: 'ما إيراداتك السنوية الخاضعة للضريبة؟', options: { band1: 'حتى [X] ريال', band2: '[X] – [Y] ريال', band3: '[Y] – [Z] ريال', band4: 'أكثر من [Z] ريال' } },
      tool: { q: 'كيف تصدر الفواتير اليوم؟', options: { manual: 'يدوياً / ورقياً', excel: 'Excel أو Word', odoo: 'أودو', pos: 'نقطة بيع / آلة كاشير', other: 'برنامج محاسبة آخر' } },
      branches: { q: 'كم عدد الفروع أو نقاط الفوترة؟', options: { '1': 'واحد', '2-5': '2–5', '6+': '6 أو أكثر' } },
    },
    result: {
      eyebrow: 'جاهزيتك',
      phase1: 'المرحلة الأولى — الإصدار',
      phase2: 'المرحلة الثانية — الربط',
      applies: 'تنطبق على المنشآت المسجلة في الضريبة. السريان: {date}',
      yourWave: 'موجتك المرجّحة: {wave}',
      notRegistered: { title: 'تنطبق الفوترة الإلكترونية بعد التسجيل في الضريبة', body: 'تنطبق التزامات الفوترة الإلكترونية على المنشآت المسجلة في ضريبة القيمة المضافة [يُؤكَّد مع زاتكا]. إن كنت تتوقع التسجيل، فاختيار برنامج متوافق الآن يوفر عليك التغيير لاحقاً.' },
      unsure: { title: 'أولاً، تأكد من حالة التسجيل في الضريبة', body: 'تسجيلك في الضريبة يحدد انطباق الفوترة الإلكترونية. يمكننا مساعدتك في التحقق والتخطيط.' },
      nextTitle: 'الخطوة التالية',
      next: {
        manual: 'الفواتير اليدوية غير متوافقة. تحتاج برنامج فوترة إلكترونية — سباركوينجز للفوترة لنقطة البيع، أو أودو إن احتجت المخزون والحسابات.',
        excel: 'فواتير Excel أو Word غير متوافقة. انتقل إلى برنامج فوترة إلكترونية — سباركوينجز للفوترة أو أودو.',
        odoo: 'يدعم أودو فوترة زاتكا. نجهّزها ونربطك بمنصة فاتورة ونختبر فواتيرك.',
        pos: 'تأكد من مورد نقطة البيع أنها متوافقة مع مرحلتك — أو انتقل إلى سباركوينجز للفوترة.',
        other: 'اطلب من مورد البرنامج تأكيداً مكتوباً بالتوافق مع المرحلة الثانية. يمكننا مراجعة إعدادك.',
      },
      branches: 'مع تعدد الفروع أو نقاط الفوترة، يجب إعداد وربط كل منها — خطط للتشغيل فرعاً تلو الآخر.',
      formTitle: 'احصل على مراجعة زاتكا مجانية',
      formBody: 'تُرسل إجاباتك مع بياناتك لنوصي بأبسط إعداد متوافق.',
    },
  },
};
