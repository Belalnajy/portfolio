// Article body, both languages. Loaded per page via src/lib/blog.js.
// `[label](/path)` in a paragraph is a link (src/lib/blog-prose.js).
// Every project fact here restates that project's case study.
const post = {
  en: {
    title: "Website, Web App or Mobile App: Which Do You Need?",
    intro: [
      "A website, a web app and a mobile app are not three sizes of the same thing. They are three different answers, and the right one depends on what your customer (or your team) has to do with it, not on which one sounds bigger. Pick the wrong one and you either pay for things nobody uses, or you launch something that cannot do the one job you needed.",
      "I have built all of them, so each option below is tied to a project you can open and look at. For each one: what it is good at, what it does not do, and the sign that it is the one you need.",
    ],
    sections: [
      {
        heading: "Start with what the customer has to do",
        paragraphs: [
          "Before you think about technology, write the action down in one sentence. A visitor sees my results and books a session. My front desk checks members in and takes payments all day. A member opens his card and his workout at the gym. A patient books a doctor and pays from her phone. Those four sentences lead to four different products.",
          "Then ask three things about that action. Does it end in a conversation with you, or does the system have to finish it alone? Does the same person come back every day, or once? And does it need something only a phone gives you: a place in the app stores, notifications, the person's location?",
        ],
      },
      {
        heading: "A website: when the job is to be found and to convince",
        paragraphs: [
          "The site I built for [Coach Mohamed Nasser](/case-study/coach-nasser), a fitness coach in Egypt, is the clearest case. His proof already existed in his own posts. What was missing was one place that shows it properly and turns a visitor into a booking. So the site has a results page with before and after photos of his real clients, four fitness calculators, and a booking sheet where the visitor picks a package, a goal, a day and a time. Then WhatsApp opens with the message already written, because that is where his bookings actually happen.",
          "There is no backend and no database behind it. The pages are static, which keeps them fast on a phone, and everything about the coach lives in one config folder, so his content can change without anyone touching the code. That is the right shape when the action ends in a conversation and the content changes now and then.",
          "What a site like this does not do: nobody logs in, nothing is stored about the visitor, and there are no orders or subscriptions to manage afterwards. The moment you need one of those, you are describing the next option.",
        ],
      },
      {
        heading: "A web system: when your team works in it all day",
        paragraphs: [
          "[OX GYM](/case-study/oxgym) in Alexandria ran on a desktop program and paper. Renewals were missed, and nobody noticed the members who stopped coming. What the gym needed was not a nicer website. It needed a system that the front desk, the owner and the coaches work in: barcode check-in, subscriptions and freezes, cashier shifts, expenses, reports that export to Excel, and a follow-up page for members whose subscription is about to end or who have stopped coming. Each role has its own permissions: owner, manager, front desk, coach.",
          "The system I build in my full-time job at Opportunities Makers is the same kind of product for a different business: the internal system of a consultancy in Saudi Arabia that sets up companies for foreign investors. It holds the client files, moves every case through its stages on a board where each stage has an owner, and gives every employee their own permissions, ticked box by box. It was built for that one company, not to be sold as a product.",
          "Both are web apps on purpose. They open in a browser, on the computer at the desk and on the owner's phone, there is nothing to install from a store, and when I ship a fix everyone has it at once. If the people using it are your staff and they are in it for hours, this is usually the answer, and a store app would only add cost.",
        ],
      },
      {
        heading: "An installable web app: the middle path",
        paragraphs: [
          "Between a website and a store app there is an option many owners have not heard of: a web app that installs on the phone straight from the browser. The technical name is PWA. It gets an icon on the home screen and opens like any other app, but it never passes through Google Play or the App Store.",
          "OX GYM's members app works this way. A member installs it on Android or iPhone and finds his digital membership card, his workout program, his progress and his points. It keeps working offline from the last data it synced, and it sends push notifications for renewals and announcements. [CRITICAL](/case-study/critical), the online store I built for a menswear brand in Egypt, does the same on a smaller scale: the store installs on a phone from the browser and has an offline page.",
          "Choose it when the same people come back often and you can tell them where to install it: your members, your regular customers, your own staff. The price of skipping the stores is that nobody finds you by searching a store, and a phone lets a web app do fewer things than it lets a store app do.",
        ],
      },
      {
        heading: "A store app: when you need the stores and the phone itself",
        paragraphs: [
          "[Medicta](/case-study/medicta) is a healthcare booking app in Saudi Arabia. Patients search for a doctor by specialty, book radiology and lab tests, pay online by card and follow their bookings. It is on Google Play and the App Store, one React Native app for Android and iPhone. Here a store app earns its cost: it sits where the public looks for apps, it picks the nearest branch from the phone's location, it sends push notifications, and a doctor's link on medicta.com opens straight inside the app.",
          "A store app also costs more to own, and it is better to know that before you start. There are two stores, each with its own account and rules, every version goes through the store before users get it, and test builds have to be kept apart from production builds. On Medicta the iPhone releases needed a pipeline of their own. None of that is a reason to avoid an app. It is a reason to be sure you need one.",
        ],
      },
      {
        heading: "Start smaller than you think",
        paragraphs: [
          "My advice is usually to start one step below what you had in mind. If you do not know yet whether customers will come back, a fast website that ends in WhatsApp will tell you, and it is a much smaller thing to build than an app. If you are sure you need an app, ask whether an installable web app covers it before you take on two stores.",
          "Starting smaller is not a dead end, because these products stack. OX GYM is all three at once: a marketing website that books free trials, the management system, and the members app, sharing one live database, so a price changed at the desk is live on the website within the hour. You can launch one piece and add the next when the first has earned it. How I set that package up for a gym is on the [gym system page](/solutions/gym-management-system).",
          "There is one case where smaller is wrong: when the transaction itself is the business. A store has to take orders and count stock from its first day, and a booking app has to book. Then build the real thing, and keep its first version narrow instead.",
        ],
      },
    ],
    takeaway: {
      heading: "The takeaway",
      paragraphs: [
        "Write the one sentence that says what your customer has to do, then pick the smallest product that lets them do it: a website when the job is to convince and start a conversation, a web system when your team lives in it, an installable web app when the same people keep coming back, and a store app when you need the stores or the phone itself.",
        "If you are not sure which one fits, send me that sentence through the [contact form](/#contact) or on WhatsApp. I reply within 24 hours, and every quote is on request, with no obligation. What I build is on the [services page](/services).",
      ],
    },
  },
  ar: {
    title: "موقع ولا ويب أبلكيشن ولا تطبيق موبايل: محتاج إيه؟",
    intro: [
      "الموقع والويب أبلكيشن وتطبيق الموبايل مش تلات مقاسات لنفس الحاجة. دول تلات إجابات مختلفة، والصح فيهم بيتحدد باللي عميلك (أو فريقك) محتاج يعمله، مش بأنهي واحد اسمه أكبر. لو اخترت غلط، يا هتدفع في حاجات محدش هيستخدمها، يا هتطلّع حاجة مش بتعمل الشغلانة الوحيدة اللي كنت عايزها.",
      "أنا بنيت الأنواع دي كلها، فكل اختيار تحت مربوط بمشروع تقدر تفتحه وتشوفه بنفسك. ومع كل واحد هقولك: بينفع في إيه، ومش بيعمل إيه، وإيه العلامة اللي تعرف منها إن ده اللي إنت محتاجه.",
    ],
    sections: [
      {
        heading: "ابدأ من اللي العميل هيعمله",
        paragraphs: [
          "قبل ما تفكر في التقنية، اكتب اللي هيحصل في جملة واحدة. زائر يشوف نتايجي ويحجز جلسة. موظف الريسبشن يسجّل دخول الأعضاء ويحصّل الاشتراكات طول اليوم. العضو يفتح الكارت بتاعه وتمرينه وهو في الجيم. مريضة تحجز دكتور وتدفع من موبايلها. الأربع جمل دول بيودّوا لأربع منتجات مختلفة.",
          "وبعدين اسأل تلات أسئلة عن الجملة دي. هل الموضوع بيخلص بكلام بينك وبين العميل، ولا السيستم لازم يخلّصه لوحده؟ هل نفس الشخص بيرجع كل يوم، ولا مرة وخلاص؟ وهل محتاج حاجة الموبايل بس اللي بيديهالك: مكان على المتاجر، إشعارات، موقع الشخص على الخريطة؟",
        ],
      },
      {
        heading: "موقع: لما المطلوب إن الناس تلاقيك وتقتنع",
        paragraphs: [
          "الموقع اللي عملته لـ[الكابتن محمد ناصر](/case-study/coach-nasser)، مدرب لياقة في مصر، أوضح مثال. الدليل على شغله كان موجود أصلاً في بوستاته. اللي كان ناقص مكان واحد يعرضه صح ويحوّل الزائر لحجز. فالموقع فيه صفحة نتايج بصور قبل وبعد لعملائه الحقيقيين، وأربع حاسبات لياقة، وشاشة حجز الزائر بيختار فيها الباقة والهدف واليوم والوقت. وبعدها واتساب بيفتح والرسالة مكتوبة جاهزة، لأن الحجز عنده بيتم هناك فعلاً.",
          "الموقع ده مفيش وراه باك إند ولا قاعدة بيانات. الصفحات static، وده اللي مخلّيها سريعة على الموبايل، وكل بيانات الكابتن في فولدر إعدادات واحد، فالمحتوى يتغيّر من غير ما حد يلمس الكود. ده الشكل المناسب لما الموضوع بيخلص بمحادثة والمحتوى بيتغيّر كل فترة.",
          "طيب الموقع من النوع ده مش بيعمل إيه؟ محدش بيسجّل دخول، ومفيش حاجة بتتخزّن عن الزائر، ومفيش طلبات ولا اشتراكات تتابعها بعد كده. أول ما تحتاج حاجة من دول، يبقى إنت بتتكلم عن الاختيار اللي بعده.",
        ],
      },
      {
        heading: "سيستم ويب: لما فريقك شغال عليه طول اليوم",
        paragraphs: [
          "[OX GYM](/case-study/oxgym) في إسكندرية كان ماشي ببرنامج على الكمبيوتر وورق. تجديدات بتفوت، ومحدش واخد باله من الأعضاء اللي بطّلوا ييجوا. الجيم مكانش محتاج موقع أشيك. كان محتاج سيستم الريسبشن وصاحب الجيم والكباتن يشتغلوا عليه: تسجيل حضور بالباركود، اشتراكات وتجميد، ورديات كاشير، مصروفات، تقارير بتتصدّر Excel، وصفحة متابعة للأعضاء اللي اشتراكهم قرّب يخلص أو اللي اختفوا. وكل دور ليه صلاحياته: صاحب الجيم، المدير، الريسبشن، الكابتن.",
          "والسيستم اللي ببنيه في شغلي بدوام كامل في صناع الفرص من نفس النوع بس لبيزنس تاني: السيستم الداخلي لشركة استشارات في السعودية بتأسّس شركات للمستثمرين الأجانب. فيه ملفات العملاء، وكل معاملة بتتحرك بين مراحلها على لوحة كل مرحلة فيها ليها مسؤول، وكل موظف ليه صلاحياته اللي بتتحدد خانة خانة. والسيستم معمول للشركة دي بس، مش منتج بيتباع.",
          "الاتنين ويب أبلكيشن عن قصد. بيفتحوا من المتصفح، على كمبيوتر الريسبشن وعلى موبايل صاحب المكان، ومفيش حاجة تتثبّت من متجر، ولما بنزّل تعديل بيوصل للكل في نفس اللحظة. لو اللي هيستخدموه موظفينك وقاعدين عليه بالساعات، ده في الغالب الاختيار الصح، وتطبيق المتاجر هنا هيزوّد تكلفة وبس.",
        ],
      },
      {
        heading: "ويب أبلكيشن بيتثبّت على الموبايل: الحل الوسط",
        paragraphs: [
          "بين الموقع وتطبيق المتاجر فيه اختيار ناس كتير متعرفوش: ويب أبلكيشن بيتثبّت على الموبايل من المتصفح على طول. اسمه التقني PWA. بياخد أيقونة على الشاشة الرئيسية وبيفتح زي أي تطبيق، بس مش بيعدّي على Google Play ولا الآب ستور.",
          "تطبيق الأعضاء بتاع OX GYM شغال كده. العضو بيثبّته على أندرويد أو آيفون ويلاقي كارت العضوية الرقمي، وبرنامج التمرين، وتقدّمه، ونقطه. وبيفضل شغال من غير نت بآخر بيانات اتحمّلت، وبيبعت إشعارات بالتجديد والإعلانات. و[CRITICAL](/case-study/critical)، المتجر الإلكتروني اللي عملته لبراند ملابس رجالي في مصر، فيه نفس الفكرة بس على نطاق أصغر: المتجر بيتثبّت على الموبايل من المتصفح وليه صفحة بتظهر من غير نت.",
          "اختاره لما نفس الناس بيرجعوا كتير وتقدر تقولهم يثبّتوه منين: أعضاءك، عملاءك الدايمين، موظفينك. والتمن اللي بتدفعه قصاد إنك تستغنى عن المتاجر إن محدش هيلاقيك بالبحث في المتجر، وإن الموبايل بيسمح للويب أبلكيشن بحاجات أقل من اللي بيسمح بيها لتطبيق المتاجر.",
        ],
      },
      {
        heading: "تطبيق على المتاجر: لما تحتاج المتجر والموبايل نفسه",
        paragraphs: [
          "[Medicta](/case-study/medicta) تطبيق حجز طبي في السعودية. المريض بيدوّر على دكتور بالتخصص، ويحجز أشعة وتحاليل، ويدفع أونلاين بالكارت، ويتابع حجوزاته. موجود على Google Play والآب ستور، تطبيق React Native واحد لأندرويد وآيفون. هنا تطبيق المتاجر يستاهل تكلفته: موجود في المكان اللي الناس بتدوّر فيه على التطبيقات، وبيختار أقرب فرع من موقع الموبايل، وبيبعت إشعارات، ولينك الدكتور على medicta.com بيفتح جوّه التطبيق على طول.",
          "بس تطبيق المتاجر مصاريفه بعد كده أكتر، والأحسن تعرف ده قبل ما تبدأ. فيه متجرين، كل واحد بحسابه وقواعده، وكل نسخة لازم تعدّي على المتجر قبل ما توصل للناس، ونسخ الاختبار لازم تفضل منفصلة عن نسخ الإنتاج. وفي Medicta إصدارات الآيفون لوحدها احتاجت مسار رفع خاص بيها. كل ده مش سبب إنك تبعد عن التطبيق. ده سبب إنك تتأكد إنك محتاجه.",
        ],
      },
      {
        heading: "ابدأ أصغر من اللي في دماغك",
        paragraphs: [
          "نصيحتي في الغالب: ابدأ بدرجة أقل من اللي كنت ناويه. لو لسه مش عارف العملاء هيرجعوا ولا لأ، موقع سريع بيخلص على واتساب هيقولك، وبناؤه أصغر بكتير من بناء تطبيق. ولو متأكد إنك محتاج تطبيق، اسأل الأول: ويب أبلكيشن بيتثبّت من المتصفح يكفّي؟ قبل ما تشيل همّ متجرين.",
          "والبداية الصغيرة مش طريق مقفول، لأن الحاجات دي بتتركّب على بعض. OX GYM التلاتة مع بعض: موقع تسويقي بيحجز حصص تجريبية، وسيستم الإدارة، وتطبيق الأعضاء، والتلاتة على قاعدة بيانات واحدة، فالسعر اللي بيتغيّر عند الريسبشن بيظهر على الموقع في خلال ساعة. تقدر تطلّع حتة واحدة، وتزوّد اللي بعدها لما الأولى تثبت نفسها. وإزاي بعمل الباقة دي لأي جيم موجود في [صفحة سيستم الجيم](/solutions/gym-management-system).",
          "فيه حالة واحدة الأصغر فيها غلط: لما العملية نفسها هي البيزنس. المتجر لازم ياخد طلبات ويعدّ المخزون من أول يوم، وتطبيق الحجز لازم يحجز. ساعتها ابني الحاجة الحقيقية، وخلّي أول نسخة منها ضيّقة.",
        ],
      },
    ],
    takeaway: {
      heading: "الخلاصة",
      paragraphs: [
        "اكتب الجملة اللي بتقول عميلك محتاج يعمل إيه، واختار أصغر منتج يخلّيه يعملها: موقع لما المطلوب إقناع وبداية كلام، سيستم ويب لما فريقك عايش عليه، ويب أبلكيشن بيتثبّت لما نفس الناس بيرجعوا، وتطبيق على المتاجر لما تحتاج المتجر أو الموبايل نفسه.",
        "ولو مش متأكد أنهي واحد يناسبك، ابعتلي الجملة دي من [فورم التواصل](/#contact) أو على واتساب. برد خلال 24 ساعة، والسعر حسب مشروعك ومن غير أي التزام. واللي بعمله موجود في [صفحة الخدمات](/services).",
      ],
    },
  },
};

export default post;
