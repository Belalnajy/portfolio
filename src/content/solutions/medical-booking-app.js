/**
 * /solutions/medical-booking-app — the words, in both languages.
 *
 * Every claim restates a case study: Medicta (medicta), DiaMonitor (dpms,
 * a live demo) and the clinic management system (clinic), which is an ITI
 * graduation project and is labelled as one wherever it appears; the
 * process and packages strings; the rescue page; and the contact block. No
 * durations and no prices: the honest answer to both is the written scope.
 *
 * `icons` names one icon per part, in order (see PART_ICONS in
 * components/pages/SolutionPage.jsx); the two languages share it.
 */
const content = {
  icons: ['search', 'clinic', 'payment', 'wallet', 'family', 'notify', 'app', 'dashboard'],
  en: {
    seo: {
      title: 'Medical Booking App for Your Clinic or Center',
      description:
        'Booking apps for clinics and medical centers: doctors, radiology, lab tests, online payment and family bookings, on Android and iPhone, in Arabic and English.',
      shareTitle: 'A booking app for your clinic or medical center | Belal Nagy',
    },
    badge: 'Medical booking apps',
    h1: 'A booking app for your clinic or medical center',
    lead: 'Patients find a doctor, book the visit, a scan or a lab test, and pay from their phone, in Arabic and English. That is what Medicta does, live on Google Play and the App Store: I took it over from another developer, rebuilt its booking and payment flows, and still develop it.',
    heroAlt: 'Medicta, a healthcare booking app for Android and iPhone, taken over and developed by Belal Nagy',
    whatsapp: 'Hi Belal, I need a booking app for my clinic. Can we talk?',
    parts: {
      title: 'What your patients can do from their phone',
      subtitle:
        'Every part below is live in Medicta, a healthcare booking app in Saudi Arabia, except the last one, which comes from DiaMonitor, a live demo. Your app is scoped from the same list.',
      items: [
        {
          title: 'Find a doctor and pick a time',
          desc: 'Search by specialty, see each day’s time slots, and have the nearest branch picked by location.',
          source: 'Medicta',
        },
        {
          title: 'Book scans, lab tests and offers',
          desc: 'Radiology and lab tests are booked in the same app, and medical offers show each branch’s own price.',
          source: 'Medicta',
        },
        {
          title: 'Several bookings, one payment',
          desc: 'A cart holds several bookings at once, and the patient pays online by card.',
          source: 'Medicta',
        },
        {
          title: 'Wallet and refunds',
          desc: 'A wallet with an account statement, and refunds that go back to the original payment method.',
          source: 'Medicta',
        },
        {
          title: 'Book for the family, change or cancel',
          desc: 'Patients book for family members, modify or cancel a booking, and share it as a PDF.',
          source: 'Medicta',
        },
        {
          title: 'Notifications, ratings and favourites',
          desc: 'Push notifications, ratings and favourites, and service texts shown as they are written in the admin editor.',
          source: 'Medicta',
        },
        {
          title: 'On Android and iPhone',
          desc: 'One React Native app in Arabic and English, on Google Play and the App Store. Doctor and offer links from the website open straight in the app.',
          source: 'Medicta',
        },
        {
          title: 'For follow-up: a portal for the doctor, one for the patient',
          desc: 'DiaMonitor, a diabetes monitoring platform (live demo), has separate portals for doctors and patients, with live readings, health alerts and reports for clinical follow-up.',
          source: 'DiaMonitor',
        },
      ],
    },
    proof: {
      title: 'Healthcare projects I have built',
      subtitle:
        'Open any of them for the full story. The clinic system is my ITI graduation project, and it is labelled as one.',
      items: [
        {
          slug: 'medicta',
          name: 'Medicta',
          line: 'A healthcare booking app in Saudi Arabia: doctors, radiology, lab tests and offers, with online payment. Taken over from another developer while live, redesigned screen by screen, and released on Google Play and the App Store.',
        },
        {
          slug: 'dpms',
          name: 'DiaMonitor',
          line: 'A diabetes care platform: glucose readings synced from CGM and IoT devices, separate portals for doctors and patients, trend predictions and health alerts. Live demo online.',
        },
        {
          slug: 'clinic',
          name: 'Clinic Management System',
          line: 'A clinic system with appointment scheduling and reminders, dashboards for doctors, staff and patients, prescriptions and billing, and an AI chatbot that helps patients book.',
        },
      ],
    },
    faq: {
      title: 'What clinic owners ask before they start',
      items: [
        {
          question: 'How long does a medical booking app take, and what does it cost?',
          answer:
            'It depends on what the app has to do and on what already exists on your side (a booking system, a backend, a website), so I give no duration or price before I know the scope. We start with a call, then I write the scope down: the features split into phases, and a realistic timeline with milestones. Every project is quoted on request, with no obligation. On Medicta the work runs in rounds: the client sends notes, I build a test version on the test server, they try it, and only then does it go to the stores.',
        },
        {
          question: 'Will the app be on both Google Play and the App Store?',
          answer:
            'Yes. Medicta is one React Native app for Android and iPhone, in Arabic and English, live on Google Play and the App Store. It was Android only when I took it over; I brought it to the App Store, and its iOS builds and releases go through Codemagic and the App Store Connect API.',
        },
        {
          question: 'Can patients pay online inside the app?',
          answer:
            'Yes. In Medicta a patient puts several bookings in one cart and pays online by card. There is a wallet with an account statement, and a refund goes back to the original payment method.',
        },
        {
          question: 'We already have an app that another developer built. Can you take it over instead of starting again?',
          answer:
            'Yes, that is how Medicta started. I took it over in mid-2026 from another developer while it was live on Google Play, redesigned it screen by screen, rebuilt its booking and payment flows and brought it to the App Store, without taking the product offline. Taking over a stuck project has its own page on this site, Legacy Code Rescue, and it always starts with an audit and a written report.',
        },
        {
          question: 'Do you build the backend and the clinic’s dashboard too?',
          answer:
            'It depends on what you already have. On Medicta I am the lead mobile developer and work with the backend team: I document every endpoint the app uses and send them clear requests, so the app and the server move together. Where there is no backend, I build that side too: a custom backend, role-based dashboards and an admin panel are part of my full-stack work, as in DiaMonitor’s separate portals for doctors and patients. Which of the two your project needs is written into the scope.',
        },
        {
          question: 'Is the code mine? What happens after launch?',
          answer:
            'Yes. At launch I hand over the repository, the credentials and a short walkthrough, so you are never tied to a single developer. After launch there is a warranty window for any defect in what was delivered, and continued development is optional and monthly: I still develop Medicta with its client on a monthly basis.',
        },
      ],
    },
    cta: {
      title: 'Tell me about your clinic',
      body: 'Send a few lines: what patients should be able to book, and what you use today. I reply within 24 hours. Quote on request, no obligation.',
    },
  },
  ar: {
    seo: {
      title: 'تطبيق حجز لعيادتك أو مركزك الطبي',
      description:
        'ببني تطبيقات حجز للعيادات والمراكز الطبية: دكاترة وأشعة وتحاليل، دفع أونلاين وحجز لأفراد العيلة، على أندرويد وآيفون، بالعربي والإنجليزي.',
      shareTitle: 'تطبيق حجز لعيادتك أو مركزك الطبي | بلال ناجي',
    },
    badge: 'تطبيقات الحجز الطبي',
    h1: 'تطبيق حجز لعيادتك أو مركزك الطبي',
    lead: 'المريض بيلاقي الدكتور، ويحجز الكشف أو الأشعة أو التحليل، ويدفع من موبايله، بالعربي والإنجليزي. وده اللي بيعمله Medicta على Google Play والآب ستور: تطبيق استلمته، وبنيت الحجز والدفع فيه من جديد، ولسه بطوّره.',
    heroAlt: 'Medicta، تطبيق حجز طبي لأندرويد وآيفون، استلمه وبيطوّره بلال ناجي',
    whatsapp: 'أهلاً بلال، محتاج تطبيق حجز لعيادتي. ممكن نتكلم؟',
    parts: {
      title: 'المريض هيقدر يعمل إيه من موبايله',
      subtitle:
        'كل جزء هنا شغال فعلاً في Medicta، تطبيق حجز طبي في السعودية، ما عدا آخر واحد فهو من DiaMonitor، وده ديمو. وتطبيقك بنحدّد اللي فيه من نفس القايمة.',
      items: [
        {
          title: 'يلاقي الدكتور ويختار الميعاد',
          desc: 'بحث بالتخصص، ومواعيد كل يوم قدامه، وأقرب فرع بيتختار حسب موقعه.',
          source: 'Medicta',
        },
        {
          title: 'يحجز أشعة وتحاليل وعروض',
          desc: 'الأشعة والتحاليل بتتحجز من نفس التطبيق، والعروض الطبية بتظهر بسعر كل فرع.',
          source: 'Medicta',
        },
        {
          title: 'كذا حجز ودفعة واحدة',
          desc: 'سلة فيها كذا حجز مع بعض، والدفع أونلاين بالكارت.',
          source: 'Medicta',
        },
        {
          title: 'محفظة واسترداد',
          desc: 'محفظة وكشف حساب، والمبلغ المسترد بيرجع لنفس طريقة الدفع.',
          source: 'Medicta',
        },
        {
          title: 'يحجز للعيلة، ويعدّل أو يلغي',
          desc: 'المريض بيحجز لأفراد عيلته، ويعدّل الحجز أو يلغيه، ويشاركه PDF.',
          source: 'Medicta',
        },
        {
          title: 'إشعارات وتقييمات ومفضلة',
          desc: 'إشعارات وتقييمات ومفضلة، ونصوص الخدمات بتتعرض زي ما بتتكتب في لوحة التحكم.',
          source: 'Medicta',
        },
        {
          title: 'على أندرويد وآيفون',
          desc: 'تطبيق React Native واحد بالعربي والإنجليزي، على Google Play والآب ستور. وروابط الدكاترة والعروض من الموقع بتفتح في التطبيق على طول.',
          source: 'Medicta',
        },
        {
          title: 'للمتابعة: بوابة للدكتور وبوابة للمريض',
          desc: 'DiaMonitor، منصة لمتابعة مرضى السكر (ديمو متاح أونلاين)، فيها بوابة للدكتور وبوابة للمريض بقراءات لحظية وتنبيهات صحية وتقارير للمتابعة.',
          source: 'DiaMonitor',
        },
      ],
    },
    proof: {
      title: 'مشاريع طبية بنيتها',
      subtitle: 'افتح أي واحد وهتلاقي الحكاية كاملة. وسيستم العيادة مشروع تخرجي من ITI، ومكتوب عليه كده.',
      items: [
        {
          slug: 'medicta',
          name: 'Medicta',
          line: 'تطبيق حجز طبي في السعودية: دكاترة وأشعة وتحاليل وعروض، ودفع أونلاين. استلمته من مطوّر تاني وهو شغال، عدت تصميمه شاشة شاشة، ونزل على Google Play والآب ستور.',
        },
        {
          slug: 'dpms',
          name: 'DiaMonitor',
          line: 'منصة لمتابعة مرضى السكر: قراءات السكر بتتزامن من أجهزة الـ CGM والـ IoT، بوابة للدكتور وبوابة للمريض، توقّع لاتجاه القراءات وتنبيهات صحية. الديمو متاح أونلاين.',
        },
        {
          slug: 'clinic',
          name: 'نظام إدارة العيادات',
          line: 'سيستم عيادة فيه جدولة مواعيد وتذكيرات، لوحات تحكم للدكتور والموظف والمريض، روشتات وفواتير، وشات بوت AI بيساعد المرضى يحجزوا.',
        },
      ],
    },
    faq: {
      title: 'أسئلة أصحاب العيادات قبل ما نبدأ',
      items: [
        {
          question: 'تطبيق الحجز الطبي هياخد قد إيه ويتكلف كام؟',
          answer:
            'على حسب التطبيق هيعمل إيه واللي موجود عندك فعلاً (سيستم حجز، باك إند، موقع)، وعشان كده مش بقول مدة ولا سعر قبل ما أعرف المطلوب. بنبدأ بمكالمة، وبعدها بكتبلك نطاق الشغل: المميزات متقسّمة على مراحل، وجدول زمني واقعي بمواعيد تسليم. والسعر حسب مشروعك ومن غير أي التزام. وفي Medicta الشغل ماشي بجولات: العميل يبعت ملاحظاته، أعمل نسخة اختبار على سيرفر الاختبار، يجرّبها، وبعدها بس تنزل على المتجر.',
        },
        {
          question: 'التطبيق هينزل على Google Play والآب ستور؟',
          answer:
            'أيوه. Medicta تطبيق React Native واحد لأندرويد وآيفون، بالعربي والإنجليزي، ومنشور على Google Play والآب ستور. لما استلمته كان أندرويد بس، وأنا اللي نزّلته على الآب ستور، وبيلد الآيفون والرفع بيتموا عن طريق Codemagic مع App Store Connect API.',
        },
        {
          question: 'المريض يقدر يدفع أونلاين من التطبيق؟',
          answer:
            'أيوه. في Medicta المريض بيحط كذا حجز في سلة واحدة ويدفع أونلاين بالكارت. وفيه محفظة وكشف حساب، والمبلغ المسترد بيرجع لنفس طريقة الدفع.',
        },
        {
          question: 'عندنا تطبيق عمله مبرمج تاني، تقدر تستلمه بدل ما نبدأ من الأول؟',
          answer:
            'أيوه، وMedicta نفسه بدأ كده. استلمته في نص 2026 من مطوّر تاني وهو شغال على Google Play، عدت تصميمه شاشة شاشة، وبنيت مسارات الحجز والدفع من جديد، ونزّلته على الآب ستور، ومن غير ما التطبيق يقف. واستلام المشاريع الواقفة ليه صفحة لوحده في الموقع (إنقاذ المشاريع)، ودايماً بيبدأ بفحص وتقرير مكتوب.',
        },
        {
          question: 'بتعمل الباك إند ولوحة تحكم العيادة كمان؟',
          answer:
            'على حسب اللي موجود عندك. في Medicta أنا مطوّر الموبايل الأساسي وبشتغل مع فريق الباك إند: بوثّق كل endpoint التطبيق بيستخدمه وببعتلهم طلبات واضحة، عشان التطبيق والسيرفر يمشوا مع بعض. ولو مفيش باك إند، ببني الجزء ده كمان: باك إند مخصوص ولوحات تحكم حسب الدور ولوحة إدارة من شغلي كمطوّر Full-Stack، زي بوابة الدكتور وبوابة المريض في DiaMonitor. وأنهي واحد من الاتنين مشروعك محتاجه بيتكتب في نطاق الشغل.',
        },
        {
          question: 'الكود هيبقى ملكي؟ وإيه اللي بيحصل بعد الإطلاق؟',
          answer:
            'أيوه. يوم الإطلاق بسلّمك الكود وبيانات الدخول وشرح سريع، عشان ما تبقاش مربوط بمبرمج واحد. وبعد الإطلاق فيه فترة ضمان لأي خطأ في اللي اتسلّم، والتطوير بعد كده اختياري وباتفاق شهري: Medicta لسه بطوّره مع العميل بشكل شهري.',
        },
      ],
    },
    cta: {
      title: 'احكيلي عن عيادتك',
      body: 'ابعتلي سطرين: المريض المفروض يحجز إيه، وشغال دلوقتي بإيه. هرد عليك خلال 24 ساعة. السعر حسب مشروعك ومن غير أي التزام.',
    },
  },
};

export default content;
