import { FACTS } from '../lib/facts';

/**
 * Question/answer pairs for the home pages, phrased the way people actually
 * ask answer engines. Rendered visibly by HomeFaq and as FAQPage structured
 * data by HomeJsonLd from this one list, so the two cannot drift. Keep
 * answers factual and consistent with the page copy.
 */
export const FAQ_ITEMS = {
  en: [
    {
      question: 'Who is Belal Nagy?',
      answer:
        `Belal Nagy is a full-stack developer based in Alexandria, Egypt. He is currently a full-time Software Developer at Opportunities Makers Co., a consultancy in Saudi Arabia that handles company formation for foreign investors (working remotely), and co-founder of Indstrz, a B2B industrial procurement platform. He has delivered ${FACTS.projects} projects for ${FACTS.clients} clients across Egypt and the Gulf.`,
    },
    {
      question: 'What technologies does Belal Nagy work with?',
      answer:
        'His core stack is Next.js, React, Laravel, NestJS, Node.js, Django, Flask and PostgreSQL, with TypeScript and Python. He builds secure REST and GraphQL APIs with RBAC and JWT authentication, uses layered architectures, and ships full Arabic/RTL support in every project, including financial and data-heavy interfaces.',
    },
    {
      question: 'What kind of projects has Belal Nagy built?',
      answer:
        'Production platforms including Bilqalam Institute (a learning platform serving thousands of students, built and maintained solo), a multi-tenant LMS engine running three SCFHS-accredited platforms (Injaz, HC Holding, Mada Education), a double-blind peer-review journal system for a Saudi university, B2B marketplaces (Indstrz, Toyo228), and real-time systems like the Pro Fleet GPS tracking platform.',
    },
    {
      question: 'Does Belal Nagy take over existing codebases?',
      answer:
        'Yes, legacy takeover is one of his services. Examples include Medicta, a healthcare booking app he took over, stabilized, redesigned and shipped to Google Play and the App Store, and CMS customization work delivered within locked-down platforms.',
    },
    {
      question: 'Is Belal Nagy available for hire?',
      answer:
        'Yes, for freelance work. Alongside his full-time role as a Software Developer at Opportunities Makers Co., he takes freelance projects with a clear scope for clients in Egypt and the Gulf: full-stack builds from zero, AI and backend engineering, Arabic/RTL localization, and technical audits of existing code. The contact form on belalnagy.com is the easiest way to start.',
    },
    {
      question: 'What is Belal Nagy’s education?',
      answer:
        `A Bachelor of Business (English Section) in Business Information Systems (BIS) from Alexandria University (2019–2023), graduating with Very Good (GPA 3.265). He also completed the ITI Full Stack Development with Python program and later taught front-end development to more than ${FACTS.students} students as an external ITI instructor.`,
    },
    {
      question: 'Does Belal Nagy build Arabic and RTL websites?',
      answer:
        'Yes, Arabic-first work is a specialty. Every project ships with full RTL support, designed in from the start rather than retrofitted, including the dashboards, invoices and report views where right-to-left layouts usually break.',
    },
  ],
  ar: [
    {
      question: 'من هو بلال ناجي؟',
      answer:
        `بلال ناجي مطور Full-Stack من الإسكندرية، مصر. يعمل حالياً مطور برمجيات بدوام كامل في شركة صناع الفرص، شركة في السعودية متخصصة في تأسيس الشركات للمستثمرين الأجانب (عن بُعد)، وهو شريك مؤسس في Indstrz، منصة مشتريات صناعية B2B. سلّم ${FACTS.projects} مشروعاً لـ ${FACTS.clients} عميلاً في مصر والخليج.`,
    },
    {
      question: 'بلال ناجي بيشتغل بأنهي تقنيات؟',
      answer:
        'التقنيات الأساسية: Next.js، React، Laravel، NestJS، Node.js، Django، Flask، PostgreSQL، مع TypeScript ولغة Python. يبني واجهات برمجية (APIs) آمنة بصلاحيات RBAC ومصادقة JWT، ويعتمد على معماريات طبقية، وكل مشاريعه تدعم العربية والـ RTL بالكامل، بما في ذلك الواجهات المالية والمليئة بالبيانات.',
    },
    {
      question: 'بلال ناجي بنى مشاريع إيه؟',
      answer:
        'منصات تعمل فعلياً، منها معهد بالقلم (منصة تعليمية تخدم آلاف الطلاب، بناها ويديرها بمفرده)، ونظام تدريب إلكتروني (LMS) واحد يشغّل ثلاث منصات معتمدة من SCFHS (الإنجاز والتجمع الصحي ومدى)، ونظام تحكيم سري مزدوج لمجلة جامعة سعودية، وأسواق B2B مثل Indstrz ومنصة Toyo228، وأنظمة لحظية مثل منصة Pro Fleet لتتبع الأساطيل.',
    },
    {
      question: 'بلال بيستلم أكواد قائمة محتاجة إصلاح؟',
      answer:
        'نعم، استلام المشاريع القائمة من خدماته الأساسية. من الأمثلة: Medicta، تطبيق حجز مواعيد طبية استلمه وثبّته وأعاد تصميمه ونشره على Google Play والآب ستور، وتعديلات على مواقع مبنية على منصات مغلقة.',
    },
    {
      question: 'أقدر أتعامل مع بلال ناجي إزاي؟',
      answer:
        'نعم، للعمل الحر. إلى جانب عمله بدوام كامل مطور برمجيات في شركة صناع الفرص، يأخذ بلال مشاريع فريلانس بنطاق واضح لعملاء في مصر والخليج: بناء منصات من الصفر، وهندسة الذكاء الاصطناعي والباك إند، والتعريب ودعم RTL، والمراجعة التقنية للأكواد القائمة. أسهل طريقة للبدء هي نموذج التواصل على belalnagy.com.',
    },
    {
      question: 'إيه مؤهل بلال ناجي الدراسي؟',
      answer:
        `بكالوريوس الأعمال (القسم الإنجليزي) تخصص نظم معلومات الأعمال (BIS) من جامعة الإسكندرية (2019–2023) بتقدير جيد جداً (3.265). وأتم برنامج ITI للتطوير المتكامل ببايثون، ثم درّس تطوير الواجهات لأكثر من ${FACTS.students} طالباً كمحاضر خارجي في ITI.`,
    },
    {
      question: 'بيبني مواقع عربية بتدعم RTL؟',
      answer:
        'نعم، العمل العربي أولاً تخصص أساسي عنده. كل مشروع يُسلَّم بدعم RTL كامل مصمم من البداية وليس مضافاً لاحقاً، بما في ذلك لوحات التحكم والفواتير وشاشات التقارير التي يختل فيها التخطيط من اليمين لليسار عادةً.',
    },
  ],
};
