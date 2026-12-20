// Article body, both languages. Loaded per page via src/lib/blog.js.
// `[label](/path)` in a paragraph is a link, and a section may end in a
// `points` list (src/lib/blog-prose.js, BlogArticle.jsx).
// One case told in order. Every fact restates the Medicta case study
// (src/content/case-studies/medicta.js) or the takeover playbook
// (legacy-takeover-playbook.js); add nothing that is in neither.
const post = {
  en: {
    title: "Developer Left a Live App? How I Took Over Medicta",
    intro: [
      "In mid-2026 I took over Medicta, a healthcare booking app in Saudi Arabia, from another developer. It was already live on Google Play, with patients booking doctors, scans and lab tests through it, and it came without a real handover: an old design, fragile flows, and code where every change was a risk.",
      "I wrote the general method in [the takeover playbook](/blog/legacy-takeover-playbook). This article is the other half: one case, told in order, from the day I received the code to both app stores. If you own an app that a developer left behind, this is what the work looks like from your side.",
    ],
    sections: [
      {
        heading: "What I was handed, and what the client wanted",
        paragraphs: [
          "The client wanted three things at once: a completely new look, an iPhone version (the app was Android only), and room for the backend to keep changing underneath the app, because the backend team was still developing it. One condition sat above all three: the app could never go offline while any of it happened.",
          "That condition decides the whole plan. It rules out the rewrite that disappears from view and comes back one day as a new app. The work had to move feature by feature, with the app ready to ship every week.",
        ],
      },
      {
        heading: "First, the app in the store has to come from my machine",
        paragraphs: [
          "Before design and before features, I needed proof that the code I had been given really becomes the app users have: check out, install, build, run on a device, and a written record of every step and every credential needed to do it again. Inherited mobile projects break exactly here, on undocumented signing keys and dependencies that no longer resolve. Until that works, nothing you fix can reach a user.",
          "Then I read before I changed anything: which screens exist, which API endpoints they call, where the state lives. Code that looks wrong in a live app is often holding something up.",
        ],
      },
      {
        heading: "A design system before a single new screen",
        paragraphs: [
          "The redesign did not start with a screen. It started with the parts every screen is made of: theme tokens, one icon set and shared UI components. Only then did I rebuild the app on top of them, from splash and login to home, search, booking, cart and account.",
          "That order is what makes a redesign possible on a live app. Each release replaced a handful of screens with the new design while the rest kept working as before, and because the new screens were built from the same parts, they matched each other. Users got an app that kept getting better, not one big update with everything changed at once.",
        ],
      },
      {
        heading: "Rounds of notes, each ending in a test build",
        paragraphs: [
          "The work with the client runs in rounds. They send notes and screenshots. I fix and build, and a test version goes up against the test server. They try it. Only after that does the version go to the stores.",
          "A round has an end that both sides can see: a build in the client's hands. It keeps the feedback concrete, because a note that comes with a screenshot of a real screen is hard to misread, and it means nothing reaches users that the client has not already tried.",
        ],
      },
      {
        heading: "Two servers, two builds",
        paragraphs: [
          "Test and production are kept apart the whole way: a test server with its own builds, and production with its own. It sounds like housekeeping, and it is what makes the rounds safe. A new booking or payment flow can be tried in a test build without touching the app that real patients are using.",
        ],
      },
      {
        heading: "An inventory of the API",
        paragraphs: [
          "The app is only half of the product. The server belongs to another team, and it was changing while I worked. So I documented every endpoint the app uses, and I send the backend team clear requests, so that the app and the server move together.",
          "With no handover, that inventory is also the one written map of what the app depends on, and it is what makes a clear request to the backend team possible in the first place.",
        ],
      },
      {
        heading: "Android first, then iPhone, built from Linux",
        paragraphs: [
          "The app was already on Google Play, so Android came first: the new design reached the users it already had there, release by release. The iPhone version followed, from the same React Native codebase.",
          "An iPhone build needs Apple's tools, and I work on Linux. So the iOS builds run through Codemagic, and the releases reach the App Store through the App Store Connect API. It is worth knowing as an owner: your developer does not need a Mac on the desk to ship your iPhone app, but the pipeline has to be set up properly, once.",
        ],
      },
      {
        heading: "Where it stands today",
        paragraphs: [
          "Medicta is live on Google Play and the App Store, released from this codebase since October 2026. In five months the project grew to more than 400 commits, and I keep developing it with the client month by month.",
          "It is one app, in Arabic and English, that covers the booking journey from search to payment: doctors by specialty with the nearest branch picked by location, radiology and lab tests, a cart that takes several bookings at once, online card payment, a wallet with refunds, and booking for family members. The full list is in [the Medicta case study](/case-study/medicta), and what I build for a clinic or a medical center is on the [medical booking app page](/solutions/medical-booking-app).",
        ],
      },
      {
        heading: "What I would do the same on the next takeover",
        paragraphs: [
          "Five things from this project go straight into the next one.",
        ],
        points: [
          "The build before anything else: until the code on my machine becomes the app in the store, nothing else counts.",
          "Shared parts first, then screens: a design system is what lets a live app be redesigned a few screens at a time.",
          "Every round ends in a test build the client tries, on a test server kept apart from production.",
          "An inventory of every endpoint the app uses, kept up with the team that owns the server.",
          "Small releases: each one small enough to fix in the next build.",
        ],
      },
    ],
    takeaway: {
      heading: "The takeaway",
      paragraphs: [
        "What I would not do is stop the app in order to rebuild it. A rewrite is right in a few cases, such as a dead platform or an unsupported framework, and none of them applied here. A live app can change its developer, its design and its platforms without a gap for its users, if the work is cut into pieces that each end in something you can install and try.",
        "If a developer left you with an app or a website that nobody can change, that is what my [rescue page](/rescue) is for: an audit first, with a written report, then fixes in small releases. Tell me what you have through the [contact form](/#contact) or on WhatsApp. I reply within 24 hours.",
      ],
    },
  },
  ar: {
    title: "مبرمج ساب تطبيقك؟ إزاي استلمت Medicta من غير ما يقف",
    intro: [
      "في نص 2026 استلمت Medicta، تطبيق حجز طبي في السعودية، من مطوّر تاني. التطبيق كان شغال فعلاً على Google Play، والمرضى بيحجزوا منه دكاترة وأشعة وتحاليل، واتسلّم من غير تسليم حقيقي: تصميم قديم، ومسارات هشة، وكود أي تعديل فيه مخاطرة.",
      "الطريقة العامة كتبتها في مقال [استلام مشروع قديم بدون إعادة كتابته من الصفر](/blog/legacy-takeover-playbook). المقال ده النص التاني: حالة واحدة بالترتيب، من يوم ما استلمت الكود لحد المتجرين. لو عندك تطبيق مبرمج سابه ومشي، ده شكل الشغل من ناحيتك إنت.",
    ],
    sections: [
      {
        heading: "استلمت إيه، والعميل كان عايز إيه",
        paragraphs: [
          "العميل كان عايز تلات حاجات مع بعض: شكل جديد خالص، ونسخة آيفون (التطبيق كان أندرويد بس)، وإن الباك إند يفضل يتغيّر تحت التطبيق، لأن فريق الباك إند لسه بيطوّر فيه. وفوق التلاتة شرط واحد: التطبيق ميقفش ولا مرة وكل ده بيحصل.",
          "الشرط ده هو اللي بيحدد الخطة كلها. معناه إن مفيش إعادة كتابة تختفي عن العين وترجع في يوم تطبيق جديد. الشغل لازم يمشي ميزة ميزة، والتطبيق يفضل جاهز للرفع كل أسبوع.",
        ],
      },
      {
        heading: "الأول: التطبيق اللي في المتجر لازم يطلع من جهازي",
        paragraphs: [
          "قبل التصميم وقبل أي ميزة، كنت محتاج أتأكد إن الكود اللي استلمته هو فعلاً اللي بيطلع منه التطبيق اللي في إيد الناس: أسحب الكود، أثبّت، أعمل بيلد، أشغّله على موبايل، وأكتب كل خطوة وكل بيانات دخول محتاجها عشان أعيد ده تاني. مشاريع الموبايل المستلمة بتقع هنا بالظبط: مفاتيح توقيع مش متوثّقة، ومكتبات نسخها مبقتش بتتحمّل. وطول ما الخطوة دي مش شغالة، أي حاجة هتصلّحها مش هتوصل لمستخدم.",
          "وبعدها قريت قبل ما أغيّر أي حاجة: إيه الشاشات الموجودة، وبتكلّم أنهي endpoints، والـ state عايشة فين. الكود اللي شكله غلط في تطبيق شغال كتير بيبقى شايل حاجة.",
        ],
      },
      {
        heading: "design system قبل أي شاشة جديدة",
        paragraphs: [
          "إعادة التصميم مبدأتش بشاشة. بدأت بالحاجات اللي كل الشاشات بتتبني منها: ألوان ومقاسات موحّدة، ومجموعة أيقونات واحدة، ومكوّنات مشتركة. وبعد كده بس عدت بناء التطبيق عليهم، من شاشة البداية وتسجيل الدخول للرئيسية والبحث والحجز والسلة والحساب.",
          "الترتيب ده هو اللي بيخلّي إعادة التصميم ممكنة في تطبيق شغال. كل إصدار كان بيبدّل كام شاشة بالتصميم الجديد والباقي شغال زي ما هو، ولأن الشاشات الجديدة مبنية من نفس الحاجات فطالعة شبه بعض. المستخدم شاف تطبيق بيتحسّن واحدة واحدة، مش تحديث واحد كبير كل حاجة فيه متغيّرة مرة واحدة.",
        ],
      },
      {
        heading: "جولات ملاحظات، وكل جولة بتخلص بنسخة اختبار",
        paragraphs: [
          "الشغل مع العميل ماشي بجولات. بيبعت ملاحظات وصور. بصلّح وأعمل بيلد، ونسخة اختبار تطلع على سيرفر الاختبار. يجرّبها. وبعدها بس النسخة تنزل على المتاجر.",
          "الجولة ليها آخر الطرفين شايفينه: نسخة في إيد العميل. ده بيخلّي الملاحظات محددة، لأن الملاحظة اللي جاية معاها صورة من شاشة حقيقية صعب تتفهم غلط، ومعناه إن مفيش حاجة بتوصل للمستخدمين العميل مجرّبهاش قبلهم.",
        ],
      },
      {
        heading: "سيرفرين ونسختين",
        paragraphs: [
          "الاختبار والإنتاج منفصلين من الأول للآخر: سيرفر اختبار بنسخه، والإنتاج بنسخه. شكلها حاجة تنظيمية، بس هي اللي مخلّية الجولات أمان. مسار حجز أو دفع جديد يتجرّب في نسخة اختبار من غير ما يقرّب للتطبيق اللي المرضى شغالين عليه.",
        ],
      },
      {
        heading: "جرد كامل للـ API",
        paragraphs: [
          "التطبيق نص المنتج بس. السيرفر مع فريق تاني، وكان بيتغيّر وأنا شغال. فوثّقت كل endpoint التطبيق بيستخدمه، وببعت لفريق الباك إند طلبات واضحة، عشان التطبيق والسيرفر يمشوا مع بعض.",
          "ومن غير تسليم، الجرد ده كمان هو الخريطة المكتوبة الوحيدة للي التطبيق معتمد عليه، وهو اللي بيخلّي الطلب اللي بيروح لفريق الباك إند واضح أصلاً.",
        ],
      },
      {
        heading: "أندرويد الأول وبعدين آيفون، ومن لينكس",
        paragraphs: [
          "التطبيق كان على Google Play أصلاً، فأندرويد جه الأول: التصميم الجديد وصل للمستخدمين اللي عنده هناك، إصدار ورا إصدار. وبعد كده نسخة الآيفون، من نفس كود React Native.",
          "بيلد الآيفون محتاج أدوات Apple، وأنا شغال على لينكس. فبيلدات iOS بتتعمل عن طريق Codemagic، والرفع للآب ستور بيتم بـ App Store Connect API. ودي حاجة تهمّك كصاحب تطبيق: المطوّر مش لازم يبقى قدامه Mac عشان ينزّل تطبيقك على الآيفون، بس مسار الرفع لازم يتظبط صح، مرة واحدة.",
        ],
      },
      {
        heading: "التطبيق فين دلوقتي",
        paragraphs: [
          "Medicta شغال على Google Play والآب ستور، وبينزل من الكود ده من أكتوبر 2026. وفي خمس شهور المشروع وصل لأكتر من 400 commit، ولسه بطوّره مع العميل شهر بشهر.",
          "تطبيق واحد بالعربي والإنجليزي بيغطّي رحلة الحجز من البحث للدفع: دكاترة بالتخصص وأقرب فرع بيتختار حسب الموقع، وأشعة وتحاليل، وسلة بتاخد كذا حجز مع بعض، ودفع أونلاين بالكارت، ومحفظة واسترداد، وحجز لأفراد العيلة. والقايمة كاملة في [دراسة حالة Medicta](/case-study/medicta)، واللي ببنيه لعيادة أو مركز طبي في [صفحة تطبيق الحجز الطبي](/solutions/medical-booking-app).",
        ],
      },
      {
        heading: "اللي هعمله تاني في أي استلام جاي",
        paragraphs: [
          "خمس حاجات من المشروع ده هاخدهم معايا للي بعده.",
        ],
        points: [
          "البيلد قبل أي حاجة: طول ما الكود اللي على جهازي مش بيطلّع التطبيق اللي في المتجر، مفيش حاجة تانية ليها لازمة.",
          "الحاجات المشتركة الأول وبعدين الشاشات: الـ design system هو اللي بيخلّي تطبيق شغال يتعاد تصميمه كام شاشة في المرة.",
          "كل جولة بتخلص بنسخة اختبار العميل بيجرّبها، على سيرفر اختبار منفصل عن الإنتاج.",
          "جرد بكل endpoint التطبيق بيستخدمه، ماشي مع الفريق اللي معاه السيرفر.",
          "إصدارات صغيرة: كل إصدار صغير كفاية إن اللي يبوظ فيه يتصلّح في البيلد اللي بعده.",
        ],
      },
    ],
    takeaway: {
      heading: "الخلاصة",
      paragraphs: [
        "اللي مش هعمله إني أوقّف التطبيق عشان أبنيه من الأول. إعادة الكتابة بتبقى صح في حالات قليلة، زي منصة ماتت أو framework ملوش دعم، ومفيش حاجة من دي كانت موجودة هنا. التطبيق الشغال يقدر يغيّر المطوّر والتصميم والمنصات من غير ما مستخدمينه يحسّوا بانقطاع، لو الشغل اتقسّم حتت كل حتة فيها بتخلص بحاجة تتثبّت وتتجرّب.",
        "ولو مبرمج سابك بتطبيق أو موقع محدش عارف يعدّل فيه، دي الخدمة اللي في [صفحة إنقاذ المشاريع](/rescue): فحص الأول بتقرير مكتوب، وبعدين إصلاحات في إصدارات صغيرة. ابعتلي اللي عندك من [فورم التواصل](/#contact) أو على واتساب، وبرد خلال 24 ساعة.",
      ],
    },
  },
};

export default post;
