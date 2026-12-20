// Article body, both languages. Loaded per page via src/lib/blog.js.
// `[label](/path)` in a paragraph is a link, and a section may end in a
// `points` list (src/lib/blog-prose.js, BlogArticle.jsx).
// Every project fact here restates that project's case study. No prices and
// no durations: add one only after it is on the site.
const post = {
  en: {
    title: "Online Learning Platform: A Checklist Before a Quote",
    intro: [
      "Nobody can price an online learning platform from its name, because the name covers very different products. A platform where an institute enrolls its own students and invoices them is one thing. A platform where a stranger buys a course by card, watches it, passes an exam and downloads a certificate that a regulator accepts is another. Both are called a learning platform, and they do not share a quote.",
      "I have built both kinds. [Bilqalam Institute](/case-study/bilqalam) is an online academy for Qur'an, Arabic and Islamic studies with thousands of enrolled students, and I am its only developer. [Injaz](/case-study/injaz), [HC Holding](/case-study/hcholding) and [Mada Education](/case-study/mada) are three accredited training platforms that run on one engine I built. Below are the parts such a platform is made of, each with where I built it, so you can tick what you need before you ask anyone for a number.",
    ],
    sections: [
      {
        heading: "Enrollment and student management",
        paragraphs: [
          "Everything else hangs on this: who the students are, and which programme or course each one is in. At Bilqalam, enrollment is the data that billing and reporting read from, because an institute of that size cannot track thousands of students in spreadsheets and chat messages.",
          "Decide early who does the enrolling. If students sign up and pay on their own, you need a public catalogue and a checkout. If your staff enroll them, you need good admin screens instead, and the public side can stay small.",
        ],
      },
      {
        heading: "Billing, invoices and online payment",
        paragraphs: [
          "Money comes in two shapes. Bilqalam bills its students and issues invoices, and that billing is tied to enrollment: the same data says who is enrolled and what they owe, so the two cannot drift apart. The accredited platforms sell courses online instead, with a cart, discount coupons and payment through MyFatoorah, a gateway that fits their local market.",
          "Ask how your students really pay. HC Holding needed bank transfers as well, so the trainee uploads the transfer receipt and it is handled inside the platform, next to the online payments. A payment method that lives outside the system turns into somebody's manual work every day.",
        ],
      },
      {
        heading: "Lessons, progress and tests",
        paragraphs: [
          "On Injaz the courses are video lessons with progress tracking and quizzes, plus an engine for multiple-choice exams. On HC Holding a quiz after each video gates the next one. That platform teaches CPR, BLS and First Aid, training people rely on in an emergency, so the certificate has to mean the trainee really followed the material.",
          "What you need here depends on what you teach. Recorded video needs a place to live, a player and a way to remember where each student stopped. Tests need rules: how many attempts, what counts as a pass, and what happens after a fail. Write those rules down, because they are the part of a quote that is easiest to get wrong.",
        ],
      },
      {
        heading: "Certificates that someone can check",
        paragraphs: [
          "A certificate is worth what a third party can verify. On the accredited platforms certificates are generated automatically, each with a unique ID, and can be verified online. HC Holding's carry a QR code for that. Decide what your certificate has to prove, and to whom: an employer, a regulator, or only the student.",
        ],
      },
      {
        heading: "Accreditation, when a regulator is involved",
        paragraphs: [
          "If your courses carry accredited hours, the platform is compliance infrastructure with learning on top. Injaz delivers medical training accredited by SCFHS and is integrated with NELC, Saudi Arabia's national e-learning center, and those requirements were built into the product. In the engine this integration is a module of its own, switched on only for a brand that needs it. I describe that in [One Django Engine, Three Accredited Platforms](/blog/one-engine-three-platforms).",
          "If no regulator is involved, say so and skip this part. It is one of the biggest differences between two platforms that look alike from the outside.",
        ],
      },
      {
        heading: "Reports and roles for the people who run it",
        paragraphs: [
          "Students are not the only users. Bilqalam's administrators work from reporting dashboards that the institute runs on. HC Holding and Mada have separate dashboards for admins, instructors and trainees. On Injaz the slow jobs, such as notifications, exports and report generation, run in the background, so a lesson never waits for them.",
          "List who logs in besides the students, and what each of them has to see on a normal day. A report nobody asked for is wasted work. A number the manager needs every morning and cannot get means the platform has failed at its job.",
        ],
      },
      {
        heading: "Arabic and RTL where it is hardest",
        paragraphs: [
          "Translating the home page is the easy part. Arabic breaks in the tables, the invoices and the report views. Bilqalam is fully Arabic and right-to-left, including those financial and data-heavy views, and it was designed that way from the start instead of being flipped afterwards. Injaz is bilingual, Arabic and English, with full RTL.",
          "If your students or your staff read Arabic, ask to see an invoice and a report in Arabic, not only the landing page. I wrote about why in [Arabic RTL That Survives Dashboards and Invoices](/blog/rtl-beyond-the-landing-page).",
        ],
      },
      {
        heading: "One academy, or several",
        paragraphs: [
          "If you run more than one brand, or expect to, say it at the start. Injaz, HC Holding and Mada Education look like three unrelated products, each with its own identity and course catalogue, and underneath they are one engine. An improvement to the engine reaches all three, and HC Holding went live through brand and configuration work, not a rebuild.",
          "Asking for a second academy later, from a system that was built for one, is a much harder conversation than planning for it on the first day.",
        ],
      },
      {
        heading: "Answer these before you ask for a quote",
        paragraphs: [
          "You do not need technical answers, only true ones. A developer who has these answers can tell you what to build first and what to leave for later, and two quotes built on the same answers can finally be compared.",
        ],
        points: [
          "Who enrolls whom: do students register themselves, or do your staff add them?",
          "Who pays, and how: by card online, by bank transfer with a receipt, or against invoices the institute issues?",
          "What do you teach with: recorded video, a quiz after each lesson, a final exam?",
          "What must a certificate prove, and who is going to check it?",
          "Is a regulator or an accrediting body involved, and what does it need reported?",
          "Who updates the content: your team from a dashboard, or the developer each time?",
          "Who logs in besides students, and what does each of them need to see?",
          "Which languages, and are the invoices and reports in Arabic as well?",
          "One academy, or more than one brand on the same system?",
        ],
      },
    ],
    takeaway: {
      heading: "The takeaway",
      paragraphs: [
        "A learning platform is enrollment, payment, lessons, tests, certificates, reports and language, plus accreditation and several brands if you need them. Decide which of those you need on day one, and the quote stops being a guess.",
        "If you want a second pair of eyes on your answers, send them through the [contact form](/#contact) or on WhatsApp. I reply within 24 hours, and every quote is on request, with no obligation. What I build for institutes is on the [online learning platform page](/solutions/online-learning-platform).",
      ],
    },
  },
  ar: {
    title: "منصة تعليمية أونلاين: تحدّد إيه قبل ما تطلب عرض سعر؟",
    intro: [
      "محدش يقدر يسعّر «منصة تعليمية أونلاين» من اسمها، لأن الاسم ده بيغطّي منتجات مختلفة خالص. منصة المعهد بيسجّل فيها طلابه ويطلّع لهم فواتير حاجة. ومنصة واحد غريب بيشتري منها كورس بالكارت، ويتفرج عليه، وينجح في امتحان، وينزّل شهادة جهة رسمية بتقبلها حاجة تانية. الاتنين اسمهم منصة تعليمية، وعرض السعر مش واحد.",
      "أنا بنيت النوعين. [معهد بالقلم](/case-study/bilqalam) أكاديمية أونلاين لتعليم القرآن والعربي والعلوم الشرعية، عليها آلاف الطلاب المسجلين، وأنا المطوّر الوحيد عليها. و[الإنجاز](/case-study/injaz) و[التجمع الصحي القابضة](/case-study/hcholding) و[مدى التعليمية](/case-study/mada) تلات منصات تدريب معتمدة شغالين على محرّك واحد أنا اللي بنيته. تحت هتلاقي الأجزاء اللي المنصة بتتكوّن منها، ومع كل جزء أنا عملته فين، عشان تعلّم على اللي محتاجه قبل ما تطلب رقم من أي حد.",
    ],
    sections: [
      {
        heading: "تسجيل الطلاب وإدارتهم",
        paragraphs: [
          "كل حاجة تانية متعلّقة على الجزء ده: مين الطلاب، وكل واحد في أنهي برنامج أو كورس. في معهد بالقلم التسجيل هو البيانات اللي التحصيل والتقارير بيقروا منها، لأن معهد بالحجم ده مينفعش يتابع آلاف الطلاب في ملفات إكسل ورسايل.",
          "وحدّد بدري مين اللي هيسجّل. لو الطالب بيسجّل ويدفع لوحده، هتحتاج صفحة كورسات للناس وصفحة دفع. ولو موظفينك هم اللي بيسجّلوا الطلاب، هتحتاج شاشات إدارة مظبوطة، والجزء اللي قدام الناس ممكن يفضل صغير.",
        ],
      },
      {
        heading: "التحصيل والفواتير والدفع الأونلاين",
        paragraphs: [
          "الفلوس ليها شكلين. معهد بالقلم بيحصّل من طلابه وبيطلّع فواتير، والتحصيل مربوط بالتسجيل: نفس البيانات بتقول مين مسجّل وعليه كام، فمفيش حاجة بتمشي في ناحية والتانية في ناحية. أما المنصات المعتمدة فبتبيع الكورسات أونلاين: سلة، وكوبونات خصم، ودفع عن طريق MyFatoorah، بوابة دفع مناسبة للسوق اللي شغالين فيه.",
          "واسأل نفسك طلابك بيدفعوا إزاي فعلاً. منصة التجمع الصحي كانت محتاجة التحويل البنكي كمان، فالمتدرب بيرفع إيصال التحويل وبيتعامل معاه جوّه المنصة، جنب الدفع الأونلاين. وأي طريقة دفع بتتم برّه السيستم بتتحوّل لشغل يدوي على حد كل يوم.",
        ],
      },
      {
        heading: "الدروس والمتابعة والاختبارات",
        paragraphs: [
          "في الإنجاز الكورسات دروس فيديو بمتابعة للتقدّم واختبارات قصيرة، ومعاها محرّك لامتحانات الاختيار من متعدد (MCQ). وفي التجمع الصحي فيه اختبار بعد كل فيديو، والفيديو اللي بعده مش بيفتح غير لما تعدّيه. المنصة دي بتدرّس الإنعاش القلبي ودعم الحياة والإسعافات الأولية، تدريب الناس بتعتمد عليه في الطوارئ، فالشهادة لازم تبقى معناها إن المتدرب تابع فعلاً.",
          "واللي هتحتاجه هنا على حسب إنت بتدرّس إيه. الفيديو المسجّل محتاج مكان يتحط فيه، ومشغّل، وطريقة تفتكر كل طالب وقف فين. والاختبارات محتاجة قواعد: كام محاولة، والنجاح من كام، وإيه اللي بيحصل بعد السقوط. اكتب القواعد دي، لأنها أسهل حتة عرض السعر يغلط فيها.",
        ],
      },
      {
        heading: "شهادات حد يقدر يتأكد منها",
        paragraphs: [
          "قيمة الشهادة في إن طرف تالت يقدر يتأكد منها. في المنصات المعتمدة الشهادات بتطلع أوتوماتيك، كل واحدة برقم فريد، وبيتحقق منها أونلاين. وشهادات التجمع الصحي عليها QR للتحقق. فحدّد الشهادة عندك المفروض تثبت إيه، ولمين: صاحب شغل، جهة رسمية، ولا الطالب نفسه وبس.",
        ],
      },
      {
        heading: "الاعتماد، لو فيه جهة رسمية في الموضوع",
        paragraphs: [
          "لو كورساتك بساعات معتمدة، المنصة بتبقى سيستم بينفّذ اشتراطات الجهة، والتعليم فوقه. الإنجاز بتقدّم تدريب طبي معتمد من هيئة التخصصات الصحية (SCFHS) ومربوطة بالمركز الوطني للتعليم الإلكتروني (NELC) في السعودية، والمتطلبات دي مبنية جوّه المنتج نفسه. وفي المحرّك الربط ده جزء لوحده، بيشتغل بس للمنصة اللي محتاجاه. شرحت ده في مقال [محرّك Django واحد… ثلاث منصات معتمدة](/blog/one-engine-three-platforms).",
          "ولو مفيش جهة رسمية، قول كده من الأول وعدّي الجزء ده. ده من أكبر الفروق بين منصتين شكلهم من برّه زي بعض.",
        ],
      },
      {
        heading: "تقارير وصلاحيات للي بيشغّلوا المنصة",
        paragraphs: [
          "الطلاب مش المستخدمين الوحيدين. إدارة معهد بالقلم شغالة من لوحات تقارير المعهد ماشي عليها. والتجمع الصحي ومدى فيهم لوحة للأدمن ولوحة للمدرب ولوحة للمتدرب. وفي الإنجاز الشغل التقيل، زي الإشعارات والتصدير وتجهيز التقارير، بيتم في الخلفية، فالدرس عمره ما بيستنى عليه.",
          "اكتب مين بيدخل على المنصة غير الطلاب، وكل واحد فيهم محتاج يشوف إيه في يوم عادي. التقرير اللي محدش طلبه شغل ضايع. والرقم اللي المدير محتاجه كل يوم الصبح ومش لاقيه معناه إن المنصة مش بتعمل شغلها.",
        ],
      },
      {
        heading: "العربي والـ RTL في أصعب حتة",
        paragraphs: [
          "ترجمة الصفحة الرئيسية أسهل حاجة. العربي بيبوظ في الجداول والفواتير وشاشات التقارير. معهد بالقلم عربي و RTL بالكامل، بما فيه الشاشات المالية والمليانة بيانات دي، واتصمّم كده من الأول مش اتقلب بعدين. والإنجاز بالعربي والإنجليزي مع RTL كامل.",
          "لو طلابك أو موظفينك بيقروا عربي، اطلب تشوف فاتورة وتقرير بالعربي، مش الصفحة الرئيسية بس. كتبت عن السبب في مقال [واجهات عربية RTL تصمد أمام لوحات التحكم والفواتير](/blog/rtl-beyond-the-landing-page).",
        ],
      },
      {
        heading: "أكاديمية واحدة ولا أكتر",
        paragraphs: [
          "لو عندك أكتر من براند، أو ناوي، قول ده من الأول. الإنجاز والتجمع الصحي ومدى التعليمية شكلهم تلات منتجات ملهمش علاقة ببعض، كل واحدة بهويتها وكتالوج كورساتها، ومن تحت هم محرّك واحد. أي تحسين في المحرّك بيوصل للتلاتة، ومنصة التجمع الصحي طلعت بشغل هوية وإعدادات، مش ببناء من الأول.",
          "وإنك تطلب أكاديمية تانية بعدين من سيستم اتعمل لواحدة بس كلام أصعب بكتير من إنك تحسبها من أول يوم.",
        ],
      },
      {
        heading: "جاوب على دول قبل ما تطلب عرض سعر",
        paragraphs: [
          "مش محتاج إجابات تقنية، محتاج إجابات صح وبس. المطوّر اللي معاه الإجابات دي يقدر يقولك نبني إيه الأول ونأجّل إيه، وعرضين سعر مبنيين على نفس الإجابات تقدر أخيراً تقارن بينهم.",
        ],
        points: [
          "مين بيسجّل مين: الطالب بيسجّل لوحده، ولا موظفينك بيضيفوه؟",
          "مين بيدفع وإزاي: كارت أونلاين، تحويل بنكي بإيصال، ولا فواتير المعهد بيطلّعها؟",
          "بتدرّس بإيه: فيديو مسجّل، اختبار بعد كل درس، امتحان نهائي؟",
          "الشهادة لازم تثبت إيه، ومين اللي هيتأكد منها؟",
          "فيه جهة رسمية أو جهة اعتماد، ومحتاجة يترفع لها إيه؟",
          "مين بيحدّث المحتوى: فريقك من لوحة تحكم، ولا المطوّر كل مرة؟",
          "مين بيدخل على المنصة غير الطلاب، وكل واحد محتاج يشوف إيه؟",
          "أنهي لغات، والفواتير والتقارير بالعربي كمان؟",
          "أكاديمية واحدة، ولا أكتر من براند على نفس السيستم؟",
        ],
      },
    ],
    takeaway: {
      heading: "الخلاصة",
      paragraphs: [
        "المنصة التعليمية تسجيل ودفع ودروس واختبارات وشهادات وتقارير ولغة، ومعاهم الاعتماد وتعدد البراندات لو محتاجهم. حدّد محتاج إيه من دول من أول يوم، وعرض السعر مش هيبقى تخمين.",
        "ولو عايز حد يراجع معاك إجاباتك، ابعتها من [فورم التواصل](/#contact) أو على واتساب. برد خلال 24 ساعة، والسعر حسب مشروعك ومن غير أي التزام. واللي ببنيه للمعاهد في [صفحة المنصة التعليمية](/solutions/online-learning-platform).",
      ],
    },
  },
};

export default post;
