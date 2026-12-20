/**
 * /solutions/online-learning-platform — the words, in both languages.
 *
 * Every claim restates a case study: Bilqalam Institute (bilqalam), the LMS
 * engine behind Injaz, HC Holding and Mada Education (injaz, hcholding,
 * mada), Tahsili (sems) and Itimad Tibbi (cme); the process and packages
 * strings; and the contact block. No durations and no prices: the honest
 * answer to both is the written scope.
 *
 * `icons` names one icon per part, in order (see PART_ICONS in
 * components/pages/SolutionPage.jsx); the two languages share it.
 */
const content = {
  icons: ['enroll', 'video', 'exam', 'certificate', 'payment', 'dashboard', 'language', 'accredited'],
  en: {
    seo: {
      title: 'Online Learning Platform (LMS) for Your Institute',
      description:
        'Online learning platforms (LMS) for institutes and training centers: enrollment, video courses, exams, certificates and online payment, in Arabic and English.',
      shareTitle: 'An online learning platform for your institute | Belal Nagy',
    },
    badge: 'Learning platforms',
    h1: 'An online learning platform, built for your institute',
    lead: 'Enrollment, video courses, exams, certificates and online payment in one system, in Arabic and English. Bilqalam Institute runs on a platform I built alone for thousands of students, and one LMS engine of mine runs three accredited training platforms.',
    heroAlt: 'The website of Bilqalam Institute, an online academy on a platform built by Belal Nagy',
    whatsapp: 'Hi Belal, I need an online learning platform for my institute. Can we talk?',
    parts: {
      title: 'What your students and your team can do',
      subtitle:
        'Every part below already runs in one of the platforms I built. Yours is scoped from the same list: you take what your institute needs.',
      items: [
        {
          title: 'Students enroll, and you know who is in which programme',
          desc: 'Enrollment and student management in one place, the way Bilqalam Institute tracks thousands of enrolled students.',
          source: 'Bilqalam Institute',
        },
        {
          title: 'Video lessons with progress tracking',
          desc: 'Video lessons with progress tracking and quizzes; on HC Holding a quiz after each video gates the next.',
          source: 'Injaz, HC Holding',
        },
        {
          title: 'Exams and mock exams',
          desc: 'Multiple-choice (MCQ) exams on Injaz, and on Tahsili automated mock exams with a results analysis that shows each student their weak areas.',
          source: 'Injaz, Tahsili',
        },
        {
          title: 'Certificates issued automatically, and verifiable',
          desc: 'Certificates are generated automatically with a unique ID and an online verification system; on HC Holding each one is verified by a QR code.',
          source: 'Injaz, HC Holding, Mada Education',
        },
        {
          title: 'Online payment, coupons and invoices',
          desc: 'Trainees pay online through MyFatoorah, with a cart and discount coupons. HC Holding also takes bank transfers with a receipt upload, and Bilqalam Institute bills its students and issues invoices.',
          source: 'Mada Education, HC Holding, Bilqalam Institute',
        },
        {
          title: 'A dashboard for every role',
          desc: 'Admins, instructors and trainees each get their own dashboard, and the administration gets reports it can act on.',
          source: 'HC Holding, Mada Education, Bilqalam Institute',
        },
        {
          title: 'Arabic and English, with right-to-left done properly',
          desc: 'A bilingual interface with full RTL, designed in from the start, including the invoices, tables and report screens where Arabic layouts usually break.',
          source: 'Injaz, Bilqalam Institute',
        },
        {
          title: 'Ready for accredited courses, where yours need it',
          desc: 'For regulated training in Saudi Arabia: SCFHS-accredited courses, NELC integration, and on Itimad Tibbi a personal dashboard where each clinician tracks their CME hours. The accreditation itself comes from the regulator; the platform handles the reporting and certificates it asks for.',
          source: 'Injaz, HC Holding, Itimad Tibbi',
        },
      ],
    },
    proof: {
      title: 'Learning platforms I have built',
      subtitle: 'Open any of them for the full story: the challenge, what I built and where it stands now.',
      items: [
        {
          slug: 'bilqalam',
          name: 'Bilqalam Institute',
          line: 'An online academy for Qur’an, Arabic and Islamic studies, in production for thousands of enrolled students. I built it and maintain it alone.',
        },
        {
          slug: 'injaz',
          name: 'Injaz',
          line: 'SCFHS-accredited medical training for Saudi Arabia: video courses, MCQ exams, verifiable certificates, MyFatoorah payments and NELC integration.',
        },
        {
          slug: 'hcholding',
          name: 'HC Holding',
          line: 'The training center of the Makkah Health Cluster: CPR, BLS, First Aid and nursing courses, with a quiz after every video and QR-verified certificates.',
        },
        {
          slug: 'mada',
          name: 'Mada Education',
          line: 'The same LMS engine under its own brand, catalogue and pricing: the third platform on one shared core.',
        },
        {
          slug: 'sems',
          name: 'Tahsili Platform',
          line: 'Exam preparation for Saudi students: structured study materials, mock exams with results analysis and personal progress tracking. Live demo online.',
        },
        {
          slug: 'cme',
          name: 'Itimad Tibbi',
          line: 'Where clinicians earn and track SCFHS-accredited CME hours: courses, exams, instant certificates and a personal hours dashboard.',
        },
      ],
      more: { label: 'How one engine runs three platforms (article)', href: '/blog/one-engine-three-platforms' },
    },
    faq: {
      title: 'What institute owners ask before they start',
      items: [
        {
          question: 'How long does an online learning platform take, and what does it cost?',
          answer:
            'It depends on what the platform has to do, so I give no duration or price before I know the scope. We start with a call, then I write the scope down: the features split into phases, and a realistic timeline with milestones. There are no fixed prices: every project is quoted on request, with no obligation. From the first milestone you get a staging link, so you follow the work as it is built.',
        },
        {
          question: 'Can it take online payments?',
          answer:
            'Yes. The LMS platforms I built take payments through MyFatoorah, with a cart and discount coupons, and HC Holding also accepts bank transfers with a receipt upload. Bilqalam Institute has billing and invoicing tied to enrollment. Which payment gateway your platform uses is settled in the written scope.',
        },
        {
          question: 'Will my students get certificates? Can it run accredited courses?',
          answer:
            'Certificates, yes: on Injaz and Mada Education they are issued automatically, each with a unique ID and an online verification system; on HC Holding they are verified by a QR code. For regulated medical training in Saudi Arabia, Injaz and HC Holding run SCFHS-accredited courses and integrate with NELC. The accreditation itself comes from the regulator; the platform handles the reporting and certificates it asks for.',
        },
        {
          question: 'Does it work in Arabic and English?',
          answer:
            'Yes. Arabic and right-to-left layout go into every project I ship, designed in from the start, not added later. Injaz has a bilingual Arabic and English interface with full RTL, and Bilqalam Institute is fully Arabic, including the invoices and report screens where right-to-left layouts usually break.',
        },
        {
          question: 'Can my team run the platform without a developer?',
          answer:
            'That is what the dashboards are for. HC Holding and Mada Education have separate dashboards for admins, instructors and trainees, and Bilqalam Institute runs its day-to-day operations on the platform: enrollment, billing, and the reports its administrators act on. Exactly what your team manages on its own is listed in the written scope before work starts.',
        },
        {
          question: 'Do I own the code?',
          answer:
            'Yes. Launch day ends with the repository, the credentials and a short walkthrough handed to you, so you are never tied to a single developer. After launch there is a warranty window for any defect in what was delivered, and ongoing maintenance is optional: a monthly arrangement you can stop anytime.',
        },
      ],
    },
    cta: {
      title: 'Tell me about your institute',
      body: 'Send a few lines: what you teach, roughly how many students, and what you use today. I reply within 24 hours. Quote on request, no obligation.',
    },
  },
  ar: {
    seo: {
      title: 'منصة تعليمية أونلاين (LMS) لمعهدك أو أكاديميتك',
      description:
        'ببني منصات تعليمية أونلاين (LMS) للمعاهد ومراكز التدريب: تسجيل الطلاب، كورسات فيديو، اختبارات، شهادات ودفع أونلاين، بالعربي والإنجليزي.',
      shareTitle: 'منصة تعليمية أونلاين لمعهدك أو أكاديميتك | بلال ناجي',
    },
    badge: 'منصات تعليمية',
    h1: 'منصة تعليمية أونلاين لمعهدك أو أكاديميتك',
    lead: 'تسجيل الطلاب، كورسات فيديو، اختبارات، شهادات ودفع أونلاين في سيستم واحد، بالعربي والإنجليزي. معهد بالقلم شغال على منصة بنيتها لوحدي لآلاف الطلاب، ومحرك LMS واحد من شغلي بيشغّل تلات منصات تدريب معتمدة.',
    heroAlt: 'موقع معهد بالقلم، أكاديمية أونلاين على منصة بناها بلال ناجي',
    whatsapp: 'أهلاً بلال، محتاج منصة تعليمية أونلاين لمعهدي. ممكن نتكلم؟',
    parts: {
      title: 'طلابك وفريقك هيقدروا يعملوا إيه',
      subtitle:
        'كل جزء هنا شغال فعلاً في منصة من اللي بنيتهم. ومنصتك بنحدّد اللي فيها من نفس القايمة: بتاخد اللي معهدك محتاجه.',
      items: [
        {
          title: 'الطالب يسجّل، وإنت عارف مين في أنهي برنامج',
          desc: 'تسجيل الطلاب وإدارتهم في مكان واحد، زي ما معهد بالقلم بيتابع آلاف الطلاب المسجلين.',
          source: 'معهد بالقلم',
        },
        {
          title: 'دروس فيديو بمتابعة لتقدّم كل متدرب',
          desc: 'دروس فيديو بمتابعة للتقدّم واختبارات، وفي التجمع الصحي القابضة اختبار بعد كل فيديو قبل ما المتدرب يفتح اللي بعده.',
          source: 'الإنجاز، التجمع الصحي القابضة',
        },
        {
          title: 'اختبارات وامتحانات تجريبية',
          desc: 'اختبارات MCQ في الإنجاز، وفي تحصيلي امتحانات تجريبية أوتوماتيك بتحليل للنتيجة يبيّن لكل طالب نقط ضعفه.',
          source: 'الإنجاز، تحصيلي',
        },
        {
          title: 'شهادات بتطلع أوتوماتيك وتقدر تتحقق منها',
          desc: 'الشهادة بتطلع أوتوماتيك برقم فريد ونظام تحقق أونلاين، وفي التجمع الصحي القابضة التحقق برمز QR.',
          source: 'الإنجاز، التجمع الصحي القابضة، مدى التعليمية',
        },
        {
          title: 'دفع أونلاين وكوبونات وفواتير',
          desc: 'المتدرب بيدفع أونلاين عن طريق MyFatoorah بسلة وكوبونات خصم. والتجمع الصحي القابضة بتقبل كمان تحويل بنكي برفع الإيصال، ومعهد بالقلم بيحصّل من طلابه ويطلّع فواتير.',
          source: 'مدى التعليمية، التجمع الصحي القابضة، معهد بالقلم',
        },
        {
          title: 'لوحة تحكم لكل دور',
          desc: 'الإدارة والمدرب والمتدرب، كل واحد ليه لوحة تحكم خاصة بيه، والإدارة عندها تقارير تقدر تتصرف على أساسها.',
          source: 'التجمع الصحي القابضة، مدى التعليمية، معهد بالقلم',
        },
        {
          title: 'عربي وإنجليزي، والـ RTL مظبوط',
          desc: 'واجهة بلغتين بدعم RTL كامل متصمم من الأول، حتى في الفواتير والجداول وشاشات التقارير اللي التصميم العربي بيبوظ فيها عادةً.',
          source: 'الإنجاز، معهد بالقلم',
        },
        {
          title: 'جاهزة للدورات المعتمدة، لو كورساتك محتاجة ده',
          desc: 'للتدريب اللي عليه جهة رسمية في السعودية: دورات معتمدة من SCFHS، وتكامل مع NELC، وفي اعتماد طبي لوحة شخصية كل ممارس بيتابع منها ساعات الـ CME بتاعته. الاعتماد نفسه بتاخده من الجهة، والمنصة بتعمل التقارير والشهادات اللي بتطلبها.',
          source: 'الإنجاز، التجمع الصحي القابضة، اعتماد طبي',
        },
      ],
    },
    proof: {
      title: 'منصات تعليمية بنيتها',
      subtitle: 'افتح أي واحدة وهتلاقي الحكاية كاملة: المشكلة، واللي بنيته، ووصلت لفين دلوقتي.',
      items: [
        {
          slug: 'bilqalam',
          name: 'معهد بالقلم',
          line: 'أكاديمية أونلاين للقرآن الكريم واللغة العربية والعلوم الشرعية، شغالة فعلاً لآلاف الطلاب المسجلين. بنيتها وبصونها لوحدي.',
        },
        {
          slug: 'injaz',
          name: 'الإنجاز',
          line: 'تدريب طبي معتمد من SCFHS للسعودية: كورسات فيديو، اختبارات MCQ، شهادات قابلة للتحقق، دفع بـ MyFatoorah وتكامل مع NELC.',
        },
        {
          slug: 'hcholding',
          name: 'التجمع الصحي القابضة',
          line: 'مركز تدريب تجمع مكة الصحي: دورات CPR وBLS وإسعافات أولية وتمريض، باختبار بعد كل فيديو وشهادات بتحقق QR.',
        },
        {
          slug: 'mada',
          name: 'مدى التعليمية',
          line: 'نفس محرك الـ LMS بهوية وكتالوج وتسعير خاصين بيها: تالت منصة على نواة واحدة مشتركة.',
        },
        {
          slug: 'sems',
          name: 'تحصيلي',
          line: 'استعداد لاختبارات التحصيلي لطلاب السعودية: مواد منظمة، امتحانات تجريبية بتحليل للنتايج، ومتابعة لمستوى كل طالب. الديمو متاح أونلاين.',
        },
        {
          slug: 'cme',
          name: 'اعتماد طبي',
          line: 'منصة الممارس الصحي بيحصّل ويتابع منها ساعات الـ CME المعتمدة من SCFHS: كورسات واختبارات، شهادات فورية، ولوحة ساعات شخصية.',
        },
      ],
      more: { label: 'إزاي محرك واحد بيشغّل تلات منصات (مقالة)', href: '/blog/one-engine-three-platforms' },
    },
    faq: {
      title: 'أسئلة أصحاب المعاهد قبل ما نبدأ',
      items: [
        {
          question: 'المنصة التعليمية هتاخد قد إيه وتتكلف كام؟',
          answer:
            'على حسب المنصة هتعمل إيه، وعشان كده مش بقول مدة ولا سعر قبل ما أعرف المطلوب. بنبدأ بمكالمة، وبعدها بكتبلك نطاق الشغل: المميزات متقسّمة على مراحل، وجدول زمني واقعي بمواعيد تسليم. مفيش أسعار ثابتة: السعر حسب مشروعك ومن غير أي التزام. ومن أول مرحلة بيبقى معاك لينك تجريبي تتابع عليه الشغل وهو بيتبني.',
        },
        {
          question: 'ينفع الطلاب يدفعوا أونلاين؟',
          answer:
            'أيوه. منصات الـ LMS اللي بنيتها بتقبل الدفع عن طريق MyFatoorah بسلة وكوبونات خصم، والتجمع الصحي القابضة بتقبل كمان التحويل البنكي برفع الإيصال. وفي معهد بالقلم الفوترة والفواتير مربوطة بالتسجيل. وبوابة الدفع اللي منصتك هتشتغل بيها بتتحدد في نطاق الشغل المكتوب.',
        },
        {
          question: 'الطلاب هياخدوا شهادات؟ وتنفع للدورات المعتمدة؟',
          answer:
            'الشهادات أيوه: في الإنجاز ومدى التعليمية بتطلع أوتوماتيك، كل واحدة برقم فريد ونظام تحقق أونلاين، وفي التجمع الصحي القابضة التحقق برمز QR. وللتدريب الطبي اللي عليه جهة رسمية في السعودية، الإنجاز والتجمع الصحي القابضة عليهم دورات معتمدة من SCFHS ومتكاملين مع NELC. الاعتماد نفسه بتاخده من الجهة، والمنصة بتعمل التقارير والشهادات اللي بتطلبها.',
        },
        {
          question: 'المنصة بتشتغل عربي وإنجليزي؟',
          answer:
            'أيوه. العربي والـ RTL موجودين في كل مشروع بسلّمه، ومتصممين من الأول مش متضافين بعدين. الإنجاز واجهتها عربي وإنجليزي بدعم RTL كامل، ومعهد بالقلم عربي بالكامل، حتى الفواتير وشاشات التقارير اللي التصميم من اليمين للشمال بيبوظ فيها عادةً.',
        },
        {
          question: 'فريقي يقدر يدير المنصة من غير مبرمج؟',
          answer:
            'ده دور لوحات التحكم. التجمع الصحي القابضة ومدى التعليمية فيهم لوحة للإدارة ولوحة للمدرب ولوحة للمتدرب، ومعهد بالقلم بيدير شغله اليومي على المنصة: التسجيل والفوترة والتقارير اللي الإدارة بتتصرف على أساسها. واللي فريقك هيديره بنفسه بالظبط بيتكتب في نطاق الشغل قبل ما نبدأ.',
        },
        {
          question: 'الكود هيبقى ملكي؟',
          answer:
            'أيوه. يوم الإطلاق بسلّمك الكود وبيانات الدخول وشرح سريع للسيستم، عشان ما تبقاش مربوط بمبرمج واحد. وبعد الإطلاق فيه فترة ضمان لأي خطأ في اللي اتسلّم، والصيانة بعد كده اختيارية: اتفاق شهري تقدر توقفه في أي وقت.',
        },
      ],
    },
    cta: {
      title: 'احكيلي عن معهدك',
      body: 'ابعتلي سطرين: بتدرّس إيه، عدد الطلاب تقريباً، وشغال دلوقتي بإيه. هرد عليك خلال 24 ساعة. السعر حسب مشروعك ومن غير أي التزام.',
    },
  },
};

export default content;
