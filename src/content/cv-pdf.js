/**
 * The wording of the downloadable CV (scripts/generate-cv.mjs).
 *
 * A CV is read in seconds, so it is written differently from the site: one
 * line of who, the skills up front, and bullets that lead with what was built
 * and what came of it. Titles, companies, dates, places, education and the
 * certificates still come from the site's own data (src/lib/cv.js); this file
 * only holds the sentences.
 *
 * Every claim here is one the site already makes, in a case study, the
 * timeline or src/lib/facts.js. When one of those changes, change it here
 * too, and never write a number or a name here that the site does not carry.
 *
 * `**text**` is set in bold: one or two per bullet, on the figure or the
 * technology a reader's eye should land on. `{{projects}}`, `{{clients}}` and
 * `{{students}}` are filled from facts.js.
 */

export const CV_HEADLINE = 'Full-Stack Software Engineer | Next.js, NestJS, React Native';

export const CV_SUMMARY =
  'Full-stack software engineer who builds web platforms from zero and takes over production code that needs fixing. ' +
  '**{{projects}}+ projects for {{clients}}+ clients** across Egypt and the Gulf, with **100% positive client reviews**. ' +
  'Sole developer of a learning platform serving **thousands of enrolled students**, and builder of one LMS engine that runs **three accredited platforms**. ' +
  'Arabic-first, RTL interfaces in every project. Has worked remotely with teams in Saudi Arabia, Canada and Egypt.';

// The jobs, in the order they are listed under Experience. Everything else on
// the timeline that is work goes under Additional Experience, newest first,
// so the page does not read as six jobs held at once.
export const CV_MAIN_ROLES = ['opptmakers', 'ezsec'];

// Timeline entries the CV leaves out: a one-month internship from 2022 says
// nothing that the projects do not say better, and the owner asked for the
// part-time S&F role to stay off the CV (it is still on the site's timeline).
export const CV_LEFT_OUT = ['ezdk', 'sf'];

// The certificates worth a line, by their key in certifications.items, in
// order. The introductory courses stay on the site's own list.
export const CV_CERTIFICATIONS = ['web_dev', 'redhat', 'docker', 'python_django'];

// Timeline entries that are training, not employment: on the CV they go under
// Education, above the degree, named as the programme they were. With a
// business degree, this is the line that says where the engineering was
// learned. The dates and the place still come from the timeline.
export const CV_TRAINING = {
  iti_intern: {
    title: 'Full-Stack Web Development Using Python',
    company: 'Information Technology Institute (ITI)',
    points: [
      'Intensive training program: hands-on projects covering Python, Django, databases and front-end technologies.',
      'Graduation project: a clinic management system with appointment scheduling, role-based dashboards and an **AI assistant**.',
    ],
  },
};

// Bullets for a timeline entry, by its `key` in the locale. An entry without
// one here keeps the site's own description.
export const CV_EXPERIENCE = {
  opptmakers: [
    'Build and maintain everything the consultancy runs on: an internal **CRM with sales, contracts and suppliers**, a **government-platforms compliance system**, client and supplier portals, and the public website; all Arabic-first and fully RTL.',
    'CRM: sales pipeline with quotes and **contract templates rendered to PDF**, stages board, monthly statements per employee, supplier payments and statements, **QR-verified certificates**, reports emailed to the owner.',
    '**Client portal** where investors follow their company formation and download released documents; all four systems ship as **installable PWAs** with a mobile layout, no app store.',
    'Permissions set per employee, box by box; 80+ database migrations released with a backup before each. Stack: **Next.js, React, NestJS, PostgreSQL**, Tailwind CSS, Docker, Caddy.',
  ],
  ezsec: [
    'Built, maintained and shipped software products **end to end** in a fully remote team at a Canadian cybersecurity company.',
    'Handled the **DevOps** side: deploying to production servers, configuring environments and keeping services running.',
  ],
  indstrz: [
    'Co-founded a B2B industrial procurement platform, **selected for the Venture Ready Program** implemented by Plug and Play with support from GIZ Egypt and ITIDA.',
    'Built the digital RFQ workflow and the **real-time negotiation engine**, and led technical development in Next.js, Flask and PostgreSQL.',
  ],
  iti_instructor: [
    'Taught front-end development (HTML, CSS, JavaScript) to **{{students}}+ students**.',
    'Designed and delivered practical coding sessions and real-world project guidance.',
  ],
  freelance: [
    'Delivered **{{projects}}+ projects for {{clients}}+ clients** across Egypt and the Gulf, with **100% positive client reviews** on Khamsat.',
    'Full builds from zero and takeovers of existing production code, every one multilingual and RTL-ready: learning platforms, a healthcare booking app, a gym management package and online stores.',
  ],
};

// The projects, in the order they are read. `slug` ties each to the site's
// registry for its name and links; `what` is the line beside the name.
export const CV_PROJECTS = [
  {
    slug: 'bilqalam',
    what: 'Online learning platform',
    points: [
      '**Sole developer** of a production learning platform serving **thousands of enrolled students**.',
      'Student enrollment and management, billing and invoicing, and admin reporting dashboards, fully Arabic and RTL.',
    ],
    stack: 'Next.js, React, Laravel, PHP, Tailwind CSS',
  },
  {
    slug: 'medicta',
    what: 'Healthcare booking app, Android and iPhone',
    points: [
      'Took over a live React Native app from another developer, redesigned it screen by screen and rebuilt its booking and payment flows; **live on Google Play and the App Store**, with **400+ commits** since the takeover.',
      'Doctor, radiology and lab booking, cart with online card payment, wallet with refunds; iOS releases via Codemagic.',
    ],
    stack: 'React Native, React Query, Redux, Firebase, Codemagic, App Store Connect API',
  },
  {
    slug: 'injaz',
    name: 'LMS engine: Injaz, HC Holding, Mada Education',
    what: 'Accredited medical training',
    points: [
      '**One multi-tenant LMS engine running three separately branded accredited platforms**.',
      'SCFHS-accredited video courses, MCQ assessments, verified certificates, MyFatoorah payments, NELC integration.',
    ],
    stack: 'Django, Python, PostgreSQL, Celery, Redis',
  },
  {
    slug: 'oxgym',
    what: 'Gym website, management system and members app',
    points: [
      'A bilingual website that books free trials, a management system for the front desk and owner, and an installable members app, all on **one live database**.',
      'Barcode check-in, subscriptions, cashier shifts, Excel reports and push notifications; live on its own domain.',
    ],
    stack: 'JavaScript, Node.js, PostgreSQL, PWA, Web Push',
  },
  {
    slug: 'critical',
    what: 'Custom online store and dashboard',
    points: [
      'A store built from scratch for a menswear brand, with the dashboard that runs it: orders, cash on delivery, returns and refunds, and **stock counted per colour and size**.',
      'Runs on the brand\'s own server and domain and installs on a phone like an app.',
    ],
    stack: 'Next.js, React, TypeScript, PostgreSQL, Prisma, Tailwind CSS',
  },
  {
    slug: 'toyo228',
    what: 'B2B marketplace for auto parts',
    points: [
      'Connects Toyota spare-parts wholesalers with retail shops; retailers **search hundreds of parts at once by uploading an Excel file**.',
      'Separate admin, wholesaler and shop dashboards with per-role access, in one Turborepo codebase.',
    ],
    stack: 'Next.js, NestJS, TypeORM, PostgreSQL, TypeScript, Turborepo',
  },
];

// Skills first, because a recruiter and a keyword filter both look for them
// before anything else.
export const CV_SKILLS = [
  ['Languages', 'JavaScript, TypeScript, Python, PHP, SQL, HTML, CSS'],
  ['Front end', 'React, Next.js, React Native, Tailwind CSS, Redux, React Query'],
  ['Back end', 'Node.js, NestJS, Express, Laravel, Django, Flask, REST APIs, WebSockets'],
  ['Databases', 'PostgreSQL, MySQL, MongoDB, Redis'],
  ['DevOps and tools', 'Docker, Git, Linux, Nginx, CI/CD, production deployment'],
  ['Spoken languages', 'Arabic (native), English (professional)'],
];

/* ----------------------------------------------------------------------------
 * The Arabic edition (`node scripts/generate-cv.mjs --lang ar`).
 *
 * The same CV, sentence for sentence: every `*_AR` export below mirrors the
 * English one above it, with the same roles, bullets, projects and numbers.
 * Change one and change the other. It is written in the clear modern standard
 * Arabic of an Egyptian engineer's CV, with the technical terms left in
 * English (Next.js, RTL, CRM). Titles, companies, dates and places come from
 * src/locales/ar.js, as the English ones come from en.js.
 *
 * Latin lists inside a sentence keep the Latin comma (", ") so the browser
 * sets them left to right as one run; the Arabic comma («،») separates
 * Arabic items.
 * -------------------------------------------------------------------------- */

export const CV_NAME_AR = 'بلال ناجي';

export const CV_HEADLINE_AR = 'مهندس برمجيات Full-Stack | Next.js, NestJS, React Native';

export const CV_SUMMARY_AR =
  'مهندس برمجيات Full-Stack يبني منصات الويب من الصفر ويستلم الأكواد العاملة في الإنتاج التي تحتاج إلى إصلاح. ' +
  '**أكثر من {{projects}} مشروعاً لأكثر من {{clients}} عميلاً** في مصر والخليج، **بتقييمات إيجابية 100% من العملاء**. ' +
  'المطور الوحيد لمنصة تعليمية تخدم **آلاف الطلاب المسجلين**، وباني محرك LMS واحد تعمل عليه **ثلاث منصات معتمدة**. ' +
  'واجهات عربية أولاً بدعم RTL في كل مشروع. عمل عن بُعد مع فرق في السعودية وكندا ومصر.';

// The ITI programme, under «التعليم» above the degree, as CV_TRAINING.
export const CV_TRAINING_AR = {
  iti_intern: {
    title: 'تطوير الويب Full-Stack باستخدام Python',
    company: 'معهد تكنولوجيا المعلومات (ITI)',
    points: [
      'برنامج تدريبي مكثف: مشاريع عملية تشمل Python و Django وقواعد البيانات وتقنيات الواجهات.',
      'مشروع التخرج: نظام لإدارة العيادات يشمل جدولة المواعيد، ولوحات تحكم حسب الدور، و**مساعد ذكاء اصطناعي**.',
    ],
  },
};

export const CV_EXPERIENCE_AR = {
  opptmakers: [
    'بناء وصيانة كل ما تعمل عليه شركة الاستشارات: **نظام CRM داخلي يشمل المبيعات والعقود والموردين**، و**نظام الامتثال على المنصات الحكومية**، وبوابتا العميل والمورد، والموقع العام؛ وكلها عربية أولاً وبدعم RTL كامل.',
    'نظام CRM: مسار مبيعات بعروض أسعار و**قوالب عقود تصدر PDF**، ولوحة مراحل، وكشوف شهرية لكل موظف، ودفعات الموردين وكشوف حساباتهم، و**شهادات موثقة برمز QR**، وتقارير تصل المالك بالبريد.',
    '**بوابة العميل** يتابع منها المستثمر تأسيس شركته وينزّل مستنداته المتاحة؛ والأنظمة الأربعة تُثبَّت **كتطبيقات PWA** بتصميم للجوال، بلا متجر تطبيقات.',
    'صلاحيات محددة لكل موظف، خانة بخانة؛ وأكثر من 80 ترحيلاً لقاعدة البيانات بنسخة احتياطية قبل كل إصدار. التقنيات: **Next.js, React, NestJS, PostgreSQL**, Tailwind CSS, Docker, Caddy.',
  ],
  ezsec: [
    'بناء وصيانة وإطلاق منتجات برمجية **من البداية إلى النهاية** ضمن فريق يعمل عن بُعد بالكامل في شركة كندية للأمن السيبراني.',
    'تولي مهام **DevOps**: النشر على سيرفرات الإنتاج، وتهيئة البيئات، وضمان استمرار تشغيل الخدمات.',
  ],
  indstrz: [
    'شريك مؤسس لمنصة B2B للتوريد الصناعي، **اختيرت ضمن برنامج Venture Ready** الذي تنفذه Plug and Play بدعم من GIZ Egypt و ITIDA.',
    'بناء دورة طلبات عروض الأسعار (RFQ) الرقمية و**محرك التفاوض اللحظي**، وقيادة التطوير التقني باستخدام Next.js و Flask و PostgreSQL.',
  ],
  iti_instructor: [
    'تدريس تطوير الواجهات (HTML, CSS, JavaScript) **لأكثر من {{students}} طالباً**.',
    'تصميم وتقديم جلسات برمجة عملية، وإرشاد الطلاب في مشاريع واقعية.',
  ],
  freelance: [
    'تسليم **أكثر من {{projects}} مشروعاً لأكثر من {{clients}} عميلاً** في مصر والخليج، **بتقييمات إيجابية 100% من العملاء** على خمسات.',
    'بناء كامل من الصفر واستلام أكواد قائمة تعمل في الإنتاج، وكلها متعددة اللغات وجاهزة لـ RTL: منصات تعليمية، وتطبيق حجز طبي، وباقة لإدارة جيم، ومتاجر إلكترونية.',
  ],
};

// By slug. The order, the links and the stack line are the English entry's,
// so the two editions cannot list different projects.
export const CV_PROJECTS_AR = {
  bilqalam: {
    what: 'منصة تعليمية أونلاين',
    points: [
      '**المطور الوحيد** لمنصة تعليمية تعمل فعلياً وتخدم **آلاف الطلاب المسجلين**.',
      'تسجيل الطلاب وإدارتهم، والفوترة وإصدار الفواتير، ولوحات تقارير للإدارة، عربية بالكامل وبدعم RTL.',
    ],
  },
  medicta: {
    what: 'تطبيق حجز طبي على Android و iPhone',
    points: [
      'استلام تطبيق React Native يعمل فعلياً من مطور آخر، وإعادة تصميمه شاشة بشاشة، وإعادة بناء مسارات الحجز والدفع فيه؛ **متاح على Google Play و App Store**، مع **أكثر من 400 commit** منذ الاستلام.',
      'حجز الأطباء والأشعة والتحاليل، وسلة بدفع إلكتروني بالبطاقة، ومحفظة مع استرداد المبالغ؛ وإصدارات iOS عبر Codemagic.',
    ],
  },
  injaz: {
    name: 'محرك LMS: Injaz, HC Holding, Mada Education',
    what: 'تدريب طبي معتمد',
    points: [
      '**محرك LMS واحد متعدد العملاء (multi-tenant) تعمل عليه ثلاث منصات معتمدة، لكل منها هويتها المستقلة**.',
      'دورات فيديو معتمدة من SCFHS، واختبارات MCQ، وشهادات موثقة، ومدفوعات MyFatoorah، وتكامل مع NELC.',
    ],
  },
  oxgym: {
    what: 'موقع جيم ونظام إدارة وتطبيق للأعضاء',
    points: [
      'موقع بلغتين يحجز الحصص التجريبية المجانية، ونظام إدارة للاستقبال والمالك، وتطبيق للأعضاء قابل للتثبيت على الهاتف، وكلها على **قاعدة بيانات حية واحدة**.',
      'تسجيل الحضور بالباركود، والاشتراكات، وورديات الكاشير، وتقارير Excel، والإشعارات؛ ويعمل على نطاقه الخاص.',
    ],
  },
  critical: {
    what: 'متجر إلكتروني مخصص ولوحة تحكم',
    points: [
      'متجر مبني من الصفر لعلامة ملابس رجالية، مع لوحة التحكم التي تديره: الطلبات، والدفع عند الاستلام، والمرتجعات واسترداد المبالغ، و**مخزون محسوب لكل لون ومقاس**.',
      'يعمل على سيرفر العلامة ونطاقها الخاص، وقابل للتثبيت على الهاتف مثل التطبيق.',
    ],
  },
  toyo228: {
    what: 'سوق B2B لقطع غيار السيارات',
    points: [
      'يربط تجار الجملة لقطع غيار Toyota بمحلات التجزئة؛ ويبحث أصحاب المحلات عن **مئات القطع دفعة واحدة برفع ملف Excel**.',
      'لوحات تحكم منفصلة للإدارة وتاجر الجملة والمحل بصلاحيات لكل دور، في codebase واحد على Turborepo.',
    ],
  },
};

// Row for row with CV_SKILLS. A row with one item keeps the English list (the
// tools are written in Latin in both editions).
export const CV_SKILLS_AR = [
  ['لغات البرمجة'],
  ['Front end'],
  ['Back end'],
  ['قواعد البيانات'],
  ['DevOps والأدوات'],
  ['اللغات', 'العربية (اللغة الأم)، الإنجليزية (مستوى مهني)'],
];

// Entries whose Arabic title or company already says what kind of engagement
// it is («مطور ويب مستقل، عمل حر»), so it is not added in brackets. The
// English edition works this out from the words themselves.
export const CV_EMPLOYMENT_IMPLIED_AR = ['freelance'];

// The words of the page itself: the section names and the few labels.
export const CV_LABELS = {
  en: {
    title: 'CV',
    profile: 'Profile',
    skills: 'Skills',
    experience: 'Experience',
    additional: 'Additional Experience',
    projects: 'Projects',
    education: 'Education',
    certifications: 'Certifications',
    stack: 'Stack',
  },
  ar: {
    title: 'السيرة الذاتية',
    profile: 'نبذة',
    skills: 'المهارات',
    experience: 'الخبرات',
    additional: 'خبرات إضافية',
    projects: 'المشاريع',
    education: 'التعليم',
    certifications: 'الشهادات',
    stack: 'التقنيات',
  },
};
