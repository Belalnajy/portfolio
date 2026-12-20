/**
 * /solutions/gym-management-system — the words, in both languages.
 *
 * Every claim restates a case study: OX GYM (oxgym) and Coach Mohamed
 * Nasser (coach-nasser); the process and packages strings; and the contact
 * block. Medicta is named once, as the store app that already exists. No
 * durations and no prices: the honest answer to both is the written scope.
 *
 * `icons` names one icon per part, in order (see PART_ICONS in
 * components/pages/SolutionPage.jsx); the two languages share it.
 */
const content = {
  icons: ['website', 'barcode', 'subscription', 'cashier', 'roles', 'app', 'notify', 'coach'],
  en: {
    seo: {
      title: 'Gym Management System, Website and Members App',
      description:
        'A complete gym system: a website that books free trials, front-desk software with barcode check-in, subscriptions and reports, and a members app. Live at OX GYM.',
      shareTitle: 'A gym management system, website and members app | Belal Nagy',
    },
    badge: 'Gym systems',
    h1: 'A gym management system, website and members app',
    lead: 'One package: a website that books free trials, a system for the front desk and the owner, and an app your members install on their phones, all on one live database. OX GYM in Alexandria runs on it every day, and it is ready to be set up for your gym.',
    heroAlt: 'OX GYM: the gym management system, the website and the members app, built by Belal Nagy',
    whatsapp: 'Hi Belal, I need a system and a website for my gym. Can we talk?',
    parts: {
      title: 'What your front desk, your coaches and your members can do',
      subtitle:
        'Every part below is running at OX GYM or on Coach Mohamed Nasser’s website. A gym takes the whole package; a coach may need only the website.',
      items: [
        {
          title: 'A website that books free trials',
          desc: 'Visitors see your plans with live prices pulled from the system and book a free trial from the site, in Arabic or English.',
          source: 'OX GYM',
        },
        {
          title: 'Barcode check-in at the front desk',
          desc: 'Fast check-in by barcode at the desk, on the same live data the website and the members app use.',
          source: 'OX GYM',
        },
        {
          title: 'Subscriptions, renewals and freezes',
          desc: 'Subscriptions and freezes are managed in the system, with a follow-up page for members who are about to expire or have stopped coming, ready WhatsApp messages and a call log.',
          source: 'OX GYM',
        },
        {
          title: 'Cashier shifts, expenses and reports',
          desc: 'Cashier shifts and expenses are recorded, reports export to Excel, and an audit log keeps every financial and subscription action.',
          source: 'OX GYM',
        },
        {
          title: 'The right access for each person',
          desc: 'Separate permissions for the owner, the manager, the front desk and the coaches.',
          source: 'OX GYM',
        },
        {
          title: 'A members app with no store download',
          desc: 'Members install it from the browser on Android or iPhone: a digital membership card, their workout program, progress charts, points and rewards. It opens offline from the last synced data.',
          source: 'OX GYM',
        },
        {
          title: 'Notifications that bring members back',
          desc: 'Push notifications for renewals, approvals and announcements, and a monthly attendance leaderboard with automatic point prizes.',
          source: 'OX GYM',
        },
        {
          title: 'For a coach: results that turn into bookings',
          desc: 'A coach’s own website: a before/after results gallery, fitness calculators, and a booking sheet that opens WhatsApp with a ready message.',
          source: 'Coach Mohamed Nasser',
        },
      ],
    },
    proof: {
      title: 'Running today',
      subtitle: 'Two fitness projects, both live. Open either case study for the full story.',
      items: [
        {
          slug: 'oxgym',
          name: 'OX GYM',
          line: 'A gym in Alexandria: a bilingual website that books free trials, a management system for the front desk, owner and coaches, and an installable members app, all on one live database.',
        },
        {
          slug: 'coach-nasser',
          name: 'Coach Mohamed Nasser',
          line: 'A fitness coach’s website in Arabic and English: 29 real client transformations, four fitness calculators, and booking that ends in a ready WhatsApp message.',
        },
      ],
    },
    faq: {
      title: 'What gym owners ask before they start',
      items: [
        {
          question: 'How long does a gym system take to set up, and what does it cost?',
          answer:
            'It depends on what your gym needs, so I give no duration or price before I know the scope. The OX GYM package already exists and can be set up for another gym with its own brand, domain and plans, which is a different job from building one from zero. We start with a call, then I write down the scope and a realistic timeline with milestones. Every project is quoted on request, with no obligation.',
        },
        {
          question: 'Do my members have to download an app from the store?',
          answer:
            'No. The members app is a PWA: it installs from the browser on Android and iPhone, with nothing to download from a store. It opens offline from the last synced data and receives push notifications (on iPhone, once added to the Home Screen). If you need a store app, I build those too: Medicta, a React Native app I took over and still develop, is on Google Play and the App Store.',
        },
        {
          question: 'Can you move my members from the program I use now?',
          answer:
            'It was part of the OX GYM project: the gym ran on a desktop program and paper, and its member records were migrated from the old system into the new one. For your gym it depends on what your current program can export, and I check that before the scope is written.',
        },
        {
          question: 'Can I change prices and plans myself?',
          answer:
            'Yes. At OX GYM the website pulls its plans and prices straight from the system, so a price changed at the front desk shows on the website by itself, with no developer in between. Who may change what is set by role: owner, manager, front desk and coach.',
        },
        {
          question: 'I am a coach, not a gym. Do I need the whole system?',
          answer:
            'No. Coach Mohamed Nasser’s website is a site on its own: his real client results in a before/after gallery, four fitness calculators, his programs, and a booking sheet that opens WhatsApp with a ready message. It is fully static, with no backend, and built on a template, so the next coach is a content change, not a rebuild.',
        },
        {
          question: 'Will it run on my own domain? Is the code mine?',
          answer:
            'Yes. OX GYM runs on its own domain, with separate addresses for the public website, the members app and the staff system. Launch day ends with the repository, the credentials and a short walkthrough handed to you. After launch there is a warranty window for any defect in what was delivered, and ongoing maintenance is optional: a monthly arrangement you can stop anytime.',
        },
      ],
    },
    cta: {
      title: 'Tell me about your gym',
      body: 'Send a few lines: roughly how many members, what you use today, and what you want first. I reply within 24 hours. Quote on request, no obligation.',
    },
  },
  ar: {
    seo: {
      title: 'سيستم إدارة جيم مع موقع وتطبيق للأعضاء',
      description:
        'سيستم جيم كامل: موقع بيحجز حصص تجريبية، وبرنامج للريسبشن بدخول بالباركود واشتراكات وتقارير، وتطبيق للأعضاء. شغال فعلاً في OX GYM بالإسكندرية.',
      shareTitle: 'سيستم جيم كامل: موقع وإدارة وتطبيق للأعضاء | بلال ناجي',
    },
    badge: 'سيستم الجيم',
    h1: 'سيستم جيم كامل: موقع وإدارة وتطبيق للأعضاء',
    lead: 'باقة واحدة: موقع بيحجز حصص تجريبية، وسيستم للريسبشن وصاحب الجيم، وتطبيق الأعضاء بيثبّتوه على موبايلاتهم، وكلهم على قاعدة بيانات واحدة لايف. OX GYM في الإسكندرية شغال عليها كل يوم، وجاهزة تتعمل للجيم بتاعك.',
    heroAlt: 'OX GYM: سيستم إدارة الجيم والموقع وتطبيق الأعضاء، من شغل بلال ناجي',
    whatsapp: 'أهلاً بلال، محتاج سيستم وموقع للجيم بتاعي. ممكن نتكلم؟',
    parts: {
      title: 'الريسبشن والكباتن والأعضاء هيقدروا يعملوا إيه',
      subtitle:
        'كل جزء هنا شغال فعلاً في OX GYM أو في موقع الكابتن محمد ناصر. الجيم بياخد الباقة كلها، والكابتن ممكن يكفيه الموقع.',
      items: [
        {
          title: 'موقع بيحجز حصص تجريبية',
          desc: 'الزائر بيشوف باقاتك بأسعار لايف من السيستم، ويحجز حصة تجريبية من الموقع، بالعربي أو بالإنجليزي.',
          source: 'OX GYM',
        },
        {
          title: 'دخول بالباركود في الريسبشن',
          desc: 'تسجيل دخول سريع بالباركود في الريسبشن، على نفس الداتا اللايف اللي الموقع وتطبيق الأعضاء شغالين عليها.',
          source: 'OX GYM',
        },
        {
          title: 'اشتراكات وتجديد وتجميد',
          desc: 'الاشتراكات والتجميد من السيستم، ومعاهم صفحة متابعة للي اشتراكهم قرّب يخلص واللي بطّلوا ييجوا، برسايل واتساب جاهزة وتسجيل للمكالمات.',
          source: 'OX GYM',
        },
        {
          title: 'ورديات وخزنة ومصروفات وتقارير',
          desc: 'الورديات والمصروفات متسجّلة، والتقارير بتتصدّر Excel، وفيه سجل لكل عملية مالية أو على اشتراك.',
          source: 'OX GYM',
        },
        {
          title: 'كل واحد بصلاحياته',
          desc: 'صلاحيات منفصلة لصاحب الجيم والمدير والريسبشن والكباتن.',
          source: 'OX GYM',
        },
        {
          title: 'تطبيق للأعضاء من غير متجر',
          desc: 'العضو بيثبّته من المتصفح على أندرويد أو آيفون: كارت عضوية رقمي، برنامج التمرين، ورسومات بتوضّح تقدّمه، ونقاط وجوايز. وبيفتح من غير نت بآخر داتا.',
          source: 'OX GYM',
        },
        {
          title: 'إشعارات بترجّع العضو تاني',
          desc: 'إشعارات للتجديد والموافقات والإعلانات، وترتيب حضور شهري بجوايز نقاط أوتوماتيك.',
          source: 'OX GYM',
        },
        {
          title: 'للكابتن: نتايج بتتحوّل لحجوزات',
          desc: 'موقع خاص بالكابتن: معرض نتايج قبل وبعد، حاسبات لياقة، وحجز بيفتح واتساب برسالة جاهزة.',
          source: 'الكابتن محمد ناصر',
        },
      ],
    },
    proof: {
      title: 'شغال دلوقتي',
      subtitle: 'مشروعين في اللياقة، والاتنين لايف. افتح أي دراسة حالة وهتلاقي الحكاية كاملة.',
      items: [
        {
          slug: 'oxgym',
          name: 'OX GYM',
          line: 'جيم في الإسكندرية: موقع بالعربي والإنجليزي بيحجز حصص تجريبية، وسيستم إدارة للريسبشن وصاحب الجيم والكباتن، وتطبيق للأعضاء بيتثبت على الموبايل، وكلهم على قاعدة بيانات واحدة لايف.',
        },
        {
          slug: 'coach-nasser',
          name: 'الكابتن محمد ناصر',
          line: 'موقع مدرب لياقة بالعربي والإنجليزي: 29 تحوّل حقيقي لعملائه، أربع حاسبات لياقة، وحجز بيخلص برسالة واتساب جاهزة.',
        },
      ],
    },
    faq: {
      title: 'أسئلة أصحاب الجيمات قبل ما نبدأ',
      items: [
        {
          question: 'سيستم الجيم هياخد قد إيه ويتكلف كام؟',
          answer:
            'على حسب الجيم بتاعك محتاج إيه، وعشان كده مش بقول مدة ولا سعر قبل ما أعرف المطلوب. باقة OX GYM موجودة فعلاً وتتعمل لأي جيم بهويته ودومينه وباقات اشتراكه، وده غير إنها تتبني من الصفر. بنبدأ بمكالمة، وبعدها بكتبلك نطاق الشغل وجدول زمني واقعي بمواعيد تسليم. والسعر حسب مشروعك ومن غير أي التزام.',
        },
        {
          question: 'الأعضاء لازم ينزّلوا تطبيق من المتجر؟',
          answer:
            'لأ. تطبيق الأعضاء PWA: بيتثبت من المتصفح على أندرويد وآيفون، من غير ما حد ينزّل حاجة من المتجر. وبيفتح من غير نت بآخر داتا، وبيستقبل إشعارات (على الآيفون بعد ما يتضاف للشاشة الرئيسية). ولو محتاج تطبيق على المتجر فأنا ببني ده كمان: Medicta تطبيق React Native استلمته وبطوّره، وموجود على Google Play والآب ستور.',
        },
        {
          question: 'ينفع تنقل داتا الأعضاء من البرنامج اللي شغال بيه دلوقتي؟',
          answer:
            'ده كان جزء من مشروع OX GYM: الجيم كان شغال على برنامج ديسكتوب وورق، وداتا الأعضاء اتنقلت من السيستم القديم للجديد. وفي الجيم بتاعك على حسب البرنامج الحالي بيطلّع الداتا إزاي، وبشوف ده قبل ما نكتب نطاق الشغل.',
        },
        {
          question: 'أقدر أغيّر الأسعار والباقات بنفسي؟',
          answer:
            'أيوه. في OX GYM الموقع بيسحب الباقات والأسعار من السيستم مباشرة، فأي سعر يتغيّر في الريسبشن بيظهر على الموقع لوحده، من غير ما ترجع لمبرمج. ومين يقدر يغيّر إيه بيتحدد بالصلاحيات: صاحب الجيم، المدير، الريسبشن، والكابتن.',
        },
        {
          question: 'أنا كابتن مش صاحب جيم، محتاج السيستم كله؟',
          answer:
            'لأ. موقع الكابتن محمد ناصر موقع لوحده: نتايج عملائه الحقيقية في معرض قبل وبعد، أربع حاسبات لياقة، باقاته، وحجز بيفتح واتساب برسالة جاهزة. الموقع static من غير باك إند، ومبني على قالب، فأي كابتن جديد هيبقى تعديل محتوى مش بناء من الأول.',
        },
        {
          question: 'السيستم هيشتغل على الدومين بتاعي؟ والكود ملكي؟',
          answer:
            'أيوه. OX GYM شغال على دومينه الخاص، بعنوان للموقع وعنوان لتطبيق الأعضاء وعنوان لسيستم الموظفين. ويوم الإطلاق بسلّمك الكود وبيانات الدخول وشرح سريع للسيستم. وبعد الإطلاق فيه فترة ضمان لأي خطأ في اللي اتسلّم، والصيانة بعد كده اختيارية: اتفاق شهري تقدر توقفه في أي وقت.',
        },
      ],
    },
    cta: {
      title: 'احكيلي عن الجيم بتاعك',
      body: 'ابعتلي سطرين: عدد الأعضاء تقريباً، وشغال دلوقتي بإيه، وعايز تبدأ بإيه. هرد عليك خلال 24 ساعة. السعر حسب مشروعك ومن غير أي التزام.',
    },
  },
};

export default content;
