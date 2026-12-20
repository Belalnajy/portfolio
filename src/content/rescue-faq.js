/**
 * The /rescue FAQ, phrased the way a stuck owner types the problem into a
 * search box or an assistant («المبرمج سابني», "nobody understands the code"),
 * not in developer terms ("legacy takeover"). Rendered visibly by RescuePage
 * and as FAQPage structured data by the rescue layouts from this one list,
 * so the two cannot drift.
 *
 * Every answer restates something the site already says (the rescue steps,
 * the services list, the contact block, the takeover article, the Medicta and
 * Amarna case studies). No prices, durations or guarantees that are not
 * stated elsewhere: add a fact here only after it is on the site.
 */
export const RESCUE_FAQ = {
  en: [
    {
      question: 'The developer who built my website left. Can you take it over?',
      answer:
        'Yes, that is what this page is for: taking over projects abandoned by a previous developer is one of my services. It starts with an audit. I get the project building and running, map what exists, and hand you a written report of what is broken, what is risky and what it costs to fix, before any work starts. Medicta is a real example: a live app I took over from another developer, stabilized, redesigned, and still develop.',
    },
    {
      question: 'My website is old and nobody understands the code. Will you rebuild it from scratch?',
      answer:
        'Not by default. A full rewrite usually means paying twice for a product you already own. I read and map the code first, then fix it in small, reviewable changes while the site keeps serving your users. A rewrite is right only in a few cases, such as a dead platform or an unsupported framework, and if the audit finds that, the report says so plainly.',
    },
    {
      question: 'My site is down or full of bugs, and nobody knows how to change anything. What do I do?',
      answer:
        'Send me a short description of the project and its current state, on WhatsApp or through the form on this page; I reply within 24 hours. After the audit, the problems that lose you money or users are fixed first (payment failures, crashes, broken flows), so you see visible progress in the first week. Every release stays small enough to roll back safely.',
    },
    {
      question: 'How do I make sure the code, the server and the domain are mine?',
      answer:
        'That is part of the handover: documented setup, the code and the credentials in your hands, and a clear map of the codebase, so you are never hostage to a single developer again. On a new build, launch day ends with the repository, the credentials and a short walkthrough handed to you.',
    },
    {
      question: 'Do you work on old Laravel, WordPress or React projects?',
      answer:
        'Laravel and React are part of my everyday stack, along with Next.js, NestJS, Node.js and Django, and I took over a live React Native app (Medicta). I have also customized sites that run on a hosted platform, such as Amarna Travel on the TrekkSoft CMS. For anything else, WordPress included, tell me what the project is built with and I will tell you up front whether I can take it on, with no obligation.',
    },
    {
      question: 'How are the cost and the timeline decided?',
      answer:
        'After the audit, not before. The audit is the first step you pay for, and its written report says what is broken and what it costs to fix, so you decide with real information. When you send me the project, I reply with what the audit covers, what it costs and how soon I can start. There are no fixed prices: every quote is on request, with no obligation. Ongoing maintenance afterwards is optional, monthly, and you can stop it anytime.',
    },
    {
      question: 'Are you a company or a freelancer? Who will I deal with?',
      answer:
        'A freelancer, and you deal with me directly. I work full-time as a Software Engineer at Opportunities Makers and take freelance projects with a clear scope alongside it, for clients in Egypt and the Gulf. I am based in Alexandria, Egypt, and work remotely.',
    },
  ],
  ar: [
    {
      question: 'المبرمج اللي عمل الموقع سابني، تقدر تستلمه؟',
      answer:
        'أيوه، ودي بالظبط الصفحة اللي معمولة عشان كده: استلام المشاريع اللي سابها مبرمج قبلي من خدماتي الأساسية. ببدأ بالفحص: بشغّل المشروع، وأرسم خريطة باللي موجود، وأسلّمك تقرير مكتوب فيه إيه المكسور، وإيه الخطر، وتكلفة الإصلاح قد إيه، قبل أي شغل. ومثال حقيقي: تطبيق Medicta، استلمته من مطوّر تاني وهو شغال، ثبّته وعدت تصميمه ولسه بطوّره.',
    },
    {
      question: 'الموقع قديم ومحدش فاهم الكود، هتعيده من الأول؟',
      answer:
        'مش شرط، وغالباً لأ. إعادة البناء من الصفر معناها إنك تدفع تمن نفس المنتج مرتين. بقرا الكود وأفهمه الأول، وبعدين أصلّحه بتعديلات صغيرة سهل نراجعها، والموقع شغال ومستخدمينك مكمّلين عليه. إعادة الكتابة بتبقى صح في حالات قليلة، زي إن المنصة نفسها ماتت أو الـ framework ملوش دعم، ولو الفحص بيّن كده التقرير هيقولها بوضوح.',
    },
    {
      question: 'الموقع واقف أو فيه مشاكل ومحدش عارف يعدّل فيه، أعمل إيه؟',
      answer:
        'ابعتلي وصف قصير للمشروع وحالته دلوقتي على واتساب أو من فورم التواصل في الصفحة دي، وهرد عليك خلال 24 ساعة. بعد الفحص، المشاكل اللي بتخسّرك فلوس أو عملاء بتتصلح الأول (الدفع اللي بيفشل، الأعطال، الصفحات المكسورة)، فهتشوف تقدم ملموس من أول أسبوع. وكل تحديث بينزل صغير بحيث نقدر نرجع فيه بأمان.',
    },
    {
      question: 'إزاي أضمن إن الكود والسيرفر والدومين ملكي؟',
      answer:
        'ده جزء أساسي من التسليم: إعداد موثّق، والكود وبيانات الدخول في إيدك، وخريطة واضحة للكود، عشان ما تبقاش تاني رهينة لمبرمج واحد. ولو بنبني حاجة جديدة، يوم الإطلاق بسلّمك الكود وبيانات الدخول وشرح سريع للسيستم.',
    },
    {
      question: 'بتشتغل على Laravel أو WordPress أو React قديم؟',
      answer:
        'Laravel وReact من التقنيات اللي بشتغل بيها كل يوم، ومعاهم Next.js وNestJS وNode.js وDjango، واستلمت قبل كده تطبيق React Native شغال (Medicta). واشتغلت كمان على مواقع مبنية على منصات جاهزة، زي موقع Amarna Travel على TrekkSoft. لو مشروعك معمول بحاجة تانية، WordPress مثلاً، قولّي هو معمول بإيه وهقولك من الأول أقدر أستلمه ولا لأ، من غير أي التزام.',
    },
    {
      question: 'التكلفة والمدة بتتحدد إزاي؟',
      answer:
        'بعد الفحص، مش قبله. الفحص هو أول خطوة بتدفع فيها، وتقريره المكتوب بيقولك إيه المكسور وتكلفة إصلاحه قد إيه، فتقرر وإنت شايف الصورة كاملة. ولما تبعتلي حالة المشروع، بردّ عليك وأقولك الفحص هيشمل إيه، وتكلفته، وإمتى أقدر أبدأ. مفيش أسعار ثابتة: السعر حسب مشروعك ومن غير أي التزام. والصيانة بعد كده اختيارية، باتفاق شهري تقدر توقفه في أي وقت.',
    },
    {
      question: 'إنت شركة ولا فريلانسر؟ هتتعامل مع مين؟',
      answer:
        'فريلانسر، وهتتعامل معايا أنا على طول. شغال دوام كامل مهندس برمجيات في صناع الفرص، وباخد جنبه مشاريع فريلانس بنطاق واضح لعملاء في مصر والخليج. أنا من الإسكندرية، مصر، وبشتغل أونلاين.',
    },
  ],
};

/** FAQPage structured data for /rescue or /ar/rescue, from the same list the page shows. */
export const rescueFaqJsonLd = (lang, url) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${url}#faq`,
  url,
  inLanguage: lang,
  mainEntity: RESCUE_FAQ[lang].map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
});
