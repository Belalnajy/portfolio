/**
 * Registry for the technical articles. Card-level facts for both languages
 * live here (small enough to import anywhere); the article bodies live in
 * `src/content/blog/<slug>.js` and are loaded per page, exactly like the
 * case-study narratives. Routes, sitemap and llms.txt all read from here.
 */
export const BLOG_POSTS = {
  'one-engine-three-platforms': {
    date: '2026-07-14',
    minutes: 9,
    tags: ['Django', 'PostgreSQL', 'Architecture', 'LMS'],
    en: {
      title: 'One Django Engine, Three Accredited Platforms',
      description:
        'How I run Injaz, HC Holding and Mada Education, three separately branded, separately accredited learning platforms, on a single hardened Django and PostgreSQL core, and what that architecture costs and buys.',
    },
    ar: {
      title: 'محرّك Django واحد… ثلاث منصات معتمدة',
      description:
        'كيف أُشغّل الإنجاز والتجمع الصحي القابضة ومدى التعليمية، وهي ثلاث منصات تعليمية بهويات واعتمادات منفصلة، على نواة واحدة من Django مع PostgreSQL، وما الذي تكلّفه هذه البنية وما الذي توفّره.',
    },
  },
  'legacy-takeover-playbook': {
    date: '2026-08-11',
    minutes: 8,
    tags: ['Legacy Code', 'React Native', 'Refactoring'],
    en: {
      title: 'Taking Over a Legacy Codebase Without Rewriting It',
      description:
        'The playbook I used to take over Medicta, a live React Native app on Google Play with real users and real bugs, stabilize it, redesign its UI and ship updates, without the rewrite everyone reaches for first.',
    },
    ar: {
      title: 'استلام مشروع قديم بدون إعادة كتابته من الصفر',
      description:
        'الخطة التي استخدمتها لاستلام Medicta، وهو تطبيق React Native حي على Google Play بمستخدمين حقيقيين وأخطاء حقيقية، وتثبيته وإعادة تصميم واجهته وإطلاق التحديثات، بدون "إعادة الكتابة من الصفر" التي يبدأ بها الجميع.',
    },
  },
  'rtl-beyond-the-landing-page': {
    date: '2026-09-01',
    minutes: 8,
    tags: ['RTL', 'Arabic', 'i18n', 'Frontend'],
    en: {
      title: 'Arabic RTL That Survives Dashboards and Invoices',
      description:
        'Flipping a landing page to RTL is easy. Keeping Arabic correct through data tables, financial documents, charts and mixed-direction text is engineering. Here is what shipping RTL in every one of my projects has taught me.',
    },
    ar: {
      title: 'واجهات عربية RTL تصمد أمام لوحات التحكم والفواتير',
      description:
        'قلب صفحة هبوط إلى RTL أمرٌ سهل. أما بقاء العربية صحيحة عبر جداول البيانات والمستندات المالية والرسوم البيانية والنصوص مختلطة الاتجاه فهو هندسة. هذا ما علّمني إياه شحن RTL في كل مشروع عملت عليه.',
    },
  },
  // Round 4: the questions a client asks before hiring. Titles stay within 65
  // characters with the " | Belal Nagy" / " | بلال ناجي" suffix
  // (tests/unit/registry.test.mjs), and every project fact in the bodies
  // restates a case study. `minutes` is the English body at about 200 words
  // a minute, rounded up.
  'website-web-app-or-mobile-app': {
    date: '2026-12-20',
    minutes: 7,
    tags: ['Planning', 'Web Apps', 'PWA', 'Mobile Apps'],
    en: {
      title: 'Website, Web App or Mobile App: Which Do You Need?',
      description:
        'A website, a web system, an installable web app or a store app? How to choose by what your customer has to do, with a real project behind each option.',
    },
    ar: {
      title: 'موقع ولا ويب أبلكيشن ولا تطبيق موبايل: محتاج إيه؟',
      description:
        'موقع، ولا سيستم ويب، ولا ويب أبلكيشن بيتثبّت على الموبايل، ولا تطبيق على المتاجر؟ إزاي تختار على حسب اللي عميلك محتاج يعمله، ومع كل اختيار مشروع حقيقي.',
    },
  },
  'online-learning-platform-checklist': {
    date: '2026-12-20',
    minutes: 6,
    tags: ['LMS', 'E-learning', 'Planning', 'Arabic'],
    en: {
      title: 'Online Learning Platform: A Checklist Before a Quote',
      description:
        'The parts a real online learning platform needs, from enrollment and payment to certificates and reports, and what to answer before you ask for a quote.',
    },
    ar: {
      title: 'منصة تعليمية أونلاين: تحدّد إيه قبل ما تطلب عرض سعر؟',
      description:
        'الأجزاء اللي أي منصة تعليمية أونلاين حقيقية محتاجاها، من التسجيل والدفع للشهادات والتقارير، والأسئلة اللي تجاوب عليها قبل ما تطلب عرض سعر.',
    },
  },
  'medicta-live-app-takeover': {
    date: '2026-12-20',
    minutes: 6,
    tags: ['Legacy Code', 'React Native', 'Mobile Apps', 'Case Study'],
    en: {
      title: 'Developer Left a Live App? How I Took Over Medicta',
      description:
        'How I took over Medicta, a healthcare booking app live on Google Play with no handover, and rebuilt it screen by screen without ever taking it offline.',
    },
    ar: {
      title: 'مبرمج ساب تطبيقك؟ إزاي استلمت Medicta من غير ما يقف',
      description:
        'إزاي استلمت Medicta، تطبيق حجز طبي شغال على Google Play من غير تسليم، وعدت بناءه شاشة شاشة ونزّلته على الآب ستور من غير ما يقف يوم واحد.',
    },
  },
};

// Newest first, so the index and the feed agree without either sorting again.
export const BLOG_SLUGS = Object.keys(BLOG_POSTS).sort(
  (a, b) => BLOG_POSTS[b].date.localeCompare(BLOG_POSTS[a].date),
);

/**
 * Loads one article's full bilingual body. Server-side only in practice
 * (pages resolve it before render), so article prose never rides in the
 * client bundle of the listing.
 */
export const loadPost = async (slug) =>
  (await import(`../content/blog/${slug}.js`)).default;
