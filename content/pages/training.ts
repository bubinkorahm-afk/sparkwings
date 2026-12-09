import type { Localized, PageContent } from './types';

/**
 * /training — Sparkwings Training Academy. Durations, batch dates and fees are placeholders until
 * real schedules exist (see CONTENT-TODO.md). Arabic: TODO native review.
 */
export const training: Localized<PageContent> = {
  en: {
    label: 'Training Academy',
    meta: {
      title: 'Python, Full-Stack, Odoo and AI & ML Training in Kottayam, Kerala',
      description:
        'Sparkwings Training Academy in Kottayam, Kerala: hands-on Python, Full-Stack Developer, Odoo, and AI & ML courses for students, with dedicated support for engineering students. Official Odoo Learning Partner.',
    },
    hero: {
      eyebrow: 'Sparkwings Training Academy',
      title: 'Learn the skills',
      titleGrad: 'companies hire for.',
      intro:
        'Hands-on courses in Python, full-stack development, Odoo and AI & ML — built for students and taught by people who build real software for real clients. Engineering students get extra support for projects and careers.',
      ctas: [
        { label: 'Enquire about a course', href: '#consultation', primary: true },
        { label: 'Explore courses', href: '#courses' },
      ],
      odooBadge: true,
    },
    blocks: [
      {
        type: 'features',
        anchor: 'courses',
        eyebrow: 'Courses',
        title: 'Choose your',
        titleGrad: 'track',
        intro: 'Every course is practical: you build working projects, not just slides.',
        columns: 4,
        items: [
          { icon: 'code', title: 'Python Programming', body: 'From fundamentals to real programs: data structures, OOP, files, APIs and automation. Duration: [Duration] · Next batch: [Next date]' },
          { icon: 'layers', title: 'Full-Stack Developer', body: 'Front end, back end and databases — build and deploy complete web applications. Duration: [Duration] · Next batch: [Next date]' },
          { icon: 'award', title: 'Odoo Training', body: 'Functional and technical Odoo from an official Odoo Learning Partner — configure apps and build modules. Duration: [Duration] · Next batch: [Next date]' },
          { icon: 'rocket', title: 'AI & ML', body: 'Machine learning foundations, working with data and building models with Python. Duration: [Duration] · Next batch: [Next date]' },
        ],
      },
      {
        type: 'checklist',
        eyebrow: 'For engineering students',
        title: 'Support beyond',
        titleGrad: 'the classroom',
        intro: 'We work with engineering students from their first line of code to their final-year project and first job.',
        items: [
          'Guidance for academic and final-year projects',
          'Hands-on labs on real business problems',
          'Learn the tools used in industry today',
          'Portfolio projects you can show employers',
          'Interview and career preparation',
          'Batches planned around college schedules',
        ],
      },
      {
        type: 'steps',
        title: 'How the academy',
        titleGrad: 'works',
        items: [
          { title: 'Pick a track', body: 'Talk to us and choose the course that fits your goals and level.' },
          { title: 'Learn by building', body: 'Short concepts, then hands-on exercises every session.' },
          { title: 'Build a project', body: 'Finish with a real project for your portfolio.' },
          { title: 'Get career-ready', body: 'Review your work, sharpen your CV and prepare for interviews.' },
        ],
      },
      {
        type: 'features',
        title: 'Why learn',
        titleGrad: 'with Sparkwings',
        columns: 3,
        items: [
          { icon: 'workflow', title: 'Taught by practitioners', body: 'Our trainers build Odoo systems, websites and apps for clients in India and Saudi Arabia.' },
          { icon: 'graduation', title: 'Made for students', body: 'Clear explanations from the basics, with plenty of practice and support.' },
          { icon: 'award', title: 'Official Odoo Learning Partner', body: 'Odoo training from a recognised Odoo partner.' },
        ],
      },
      {
        type: 'faq',
        title: 'Training questions',
        items: [
          { q: 'Do I need prior programming experience?', a: 'Not for Python — it starts from the basics. For Full-Stack and AI & ML, some Python helps; we’ll recommend the right starting point when you enquire.' },
          { q: 'Are classes online or in person?', a: 'Batch formats are announced with each schedule. Ask us about the next batch for your course.' },
          { q: 'Can engineering students get help with their projects?', a: 'Yes. We guide engineering students on academic and final-year projects as part of our student support.' },
          { q: 'What are the fees and timings?', a: 'Fees and batch timings are shared on enquiry: [Fees] · [Timings].' },
        ],
      },
    ],
    form: { title: 'Enquire about', titleGrad: 'a course.', body: 'Tell us which course you’re interested in and we’ll share the next batch dates and fees.', service: 'training' },
    schema: {
      type: 'Service',
      name: 'Sparkwings Training Academy',
      description: 'Python, Full-Stack Developer, Odoo and AI & ML training for students in Kottayam, Kerala.',
    },
  },
  ar: {
    label: 'أكاديمية التدريب',
    meta: {
      title: 'تدريب بايثون وتطوير الويب الشامل وأودو والذكاء الاصطناعي',
      description: 'أكاديمية سباركوينجز للتدريب: دورات عملية في بايثون وتطوير الويب الشامل وأودو والذكاء الاصطناعي وتعلّم الآلة للطلاب، مع دعم خاص لطلاب الهندسة.',
    },
    hero: {
      eyebrow: 'أكاديمية سباركوينجز للتدريب',
      title: 'تعلّم المهارات',
      titleGrad: 'التي تطلبها الشركات.',
      intro: 'دورات عملية في بايثون وتطوير الويب الشامل وأودو والذكاء الاصطناعي — مصممة للطلاب ويقدمها من يبنون برمجيات حقيقية لعملاء حقيقيين. ولطلاب الهندسة دعم إضافي في المشاريع والمسار المهني.',
      ctas: [
        { label: 'استفسر عن دورة', href: '#consultation', primary: true },
        { label: 'استكشف الدورات', href: '#courses' },
      ],
      odooBadge: true,
    },
    blocks: [
      {
        type: 'features',
        anchor: 'courses',
        eyebrow: 'الدورات',
        title: 'اختر',
        titleGrad: 'مسارك',
        intro: 'كل دورة عملية: تبني مشاريع تعمل فعلاً.',
        columns: 4,
        items: [
          { icon: 'code', title: 'برمجة بايثون', body: 'من الأساسيات إلى برامج حقيقية: هياكل البيانات والبرمجة الكائنية والملفات والأتمتة. المدة: [المدة] · الدفعة القادمة: [التاريخ]' },
          { icon: 'layers', title: 'مطوّر ويب شامل', body: 'الواجهة الأمامية والخلفية وقواعد البيانات — ابنِ تطبيقات ويب كاملة وانشرها. المدة: [المدة] · الدفعة القادمة: [التاريخ]' },
          { icon: 'award', title: 'تدريب أودو', body: 'أودو الوظيفي والتقني من شريك تعليمي رسمي — إعداد التطبيقات وبناء الوحدات. المدة: [المدة] · الدفعة القادمة: [التاريخ]' },
          { icon: 'rocket', title: 'الذكاء الاصطناعي وتعلّم الآلة', body: 'أساسيات تعلّم الآلة والتعامل مع البيانات وبناء النماذج ببايثون. المدة: [المدة] · الدفعة القادمة: [التاريخ]' },
        ],
      },
      {
        type: 'checklist',
        eyebrow: 'لطلاب الهندسة',
        title: 'دعم يتجاوز',
        titleGrad: 'قاعة الدرس',
        intro: 'نرافق طلاب الهندسة من أول سطر برمجي حتى مشروع التخرج وأول وظيفة.',
        items: ['إرشاد في المشاريع الأكاديمية ومشاريع التخرج', 'مختبرات عملية على مشكلات أعمال حقيقية', 'تعلّم الأدوات المستخدمة في سوق العمل', 'مشاريع لملف أعمالك', 'التحضير للمقابلات والمسار المهني', 'دفعات تراعي جداول الكلية'],
      },
      {
        type: 'steps',
        title: 'كيف تعمل',
        titleGrad: 'الأكاديمية',
        items: [
          { title: 'اختر مسارك', body: 'تحدث معنا واختر الدورة المناسبة لأهدافك ومستواك.' },
          { title: 'تعلّم بالتطبيق', body: 'مفاهيم مختصرة ثم تمارين عملية في كل جلسة.' },
          { title: 'ابنِ مشروعاً', body: 'اختم بمشروع حقيقي لملف أعمالك.' },
          { title: 'استعد للعمل', body: 'مراجعة أعمالك وتحسين سيرتك والتحضير للمقابلات.' },
        ],
      },
      {
        type: 'features',
        title: 'لماذا تتعلم',
        titleGrad: 'مع سباركوينجز',
        columns: 3,
        items: [
          { icon: 'workflow', title: 'مدربون ممارسون', body: 'مدربونا يبنون أنظمة أودو والمواقع والتطبيقات لعملاء في الهند والسعودية.' },
          { icon: 'graduation', title: 'مصمم للطلاب', body: 'شرح واضح من الأساسيات مع تدريب ودعم كافيين.' },
          { icon: 'award', title: 'شريك تعليمي رسمي لأودو', body: 'تدريب أودو من شريك معتمد.' },
        ],
      },
      {
        type: 'faq',
        title: 'أسئلة عن التدريب',
        items: [
          { q: 'هل أحتاج خبرة برمجية سابقة؟', a: 'ليس لدورة بايثون — تبدأ من الأساسيات. لدورتي الويب الشامل والذكاء الاصطناعي تفيد معرفة بايثون؛ سنوصي بنقطة البداية المناسبة.' },
          { q: 'هل الدروس حضورية أم عن بُعد؟', a: 'يُعلن شكل كل دفعة مع جدولها. اسألنا عن الدفعة القادمة.' },
          { q: 'هل يحصل طلاب الهندسة على مساعدة في مشاريعهم؟', a: 'نعم، نرشد طلاب الهندسة في المشاريع الأكاديمية ومشاريع التخرج.' },
          { q: 'ما الرسوم والمواعيد؟', a: 'تُشارك الرسوم والمواعيد عند الاستفسار: [الرسوم] · [المواعيد].' },
        ],
      },
    ],
    form: { title: 'استفسر عن', titleGrad: 'دورة.', body: 'أخبرنا بالدورة التي تهمك وسنشاركك مواعيد الدفعة القادمة والرسوم.', service: 'training' },
    schema: { type: 'Service', name: 'أكاديمية سباركوينجز للتدريب', description: 'تدريب بايثون وتطوير الويب الشامل وأودو والذكاء الاصطناعي للطلاب.' },
  },
};
