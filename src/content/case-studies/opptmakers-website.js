const content = {
  "en": {
    "title": "Opportunities Makers Website, a Bilingual Company Site for Foreign Investors in Saudi Arabia",
    "summary": "The public website of the same Saudi consultancy, rebuilt from scratch in Arabic and English around one question a foreign investor asks: what do I have to do, and in what order. A gold-wave visual identity, an interactive five-step journey with three starting points, a side-by-side package comparison, a page for the founding consultant, and a request form that lands in the company's own sales pipeline. A static site, served from the company's server.",
    "facts": {
      "role": "Software Engineer, full-time",
      "scope": "Design, build, Arabic and English content structure, SEO, lead form into the sales system",
      "audience": "Foreign investors and companies looking to set up in Saudi Arabia"
    },
    "challenge": {
      "body": "A company-formation site usually lists services in the company's order, not the newcomer's. An investor arriving from abroad does not know the difference between an investment licence and a commercial registration, and does not know whether they need a company abroad first. The site also had to work for two audiences at once, Arabic speakers and English speakers and its enquiries had to reach the sales team without anyone copying them over.",
      "points": [
        "A process with five stages that visitors do not know the names of",
        "Three kinds of visitor, each starting from a different step",
        "Arabic and English as equals, not a translation bolted on",
        "Enquiries that should reach sales without retyping"
      ]
    },
    "approach": {
      "body": "I built the page around the journey rather than around a list of services. The visitor picks where they are starting from, from scratch, with a company abroad, or with a Saudi company already, and the five steps redraw for that path. The look, black and gold with a wave line running through the page, was requested by the consultant and approved from a preview address before anything touched the main domain. The site is static, built with Vite and served by Caddy, so it is fast and has no admin panel to break into. The request form posts to the company's sales system, where it appears as a new prospect with its source marked.",
      "points": [
        "One page that answers in the visitor's order, not the company's",
        "A preview address for approval, the main domain switched only at the end",
        "Arabic and English pages with matching structure, hreflang and their own URLs",
        "Static build: no database and no login on the public site",
        "Structured data, sitemap and social cards as one technical SEO pass"
      ]
    },
    "delivered": {
      "body": "The company's site on its main domain, in two languages.",
      "points": [
        "Hero with the Riyadh skyline and the company's figures",
        "Investment activities as cards the visitor opens one at a time",
        "The five-step journey with three starting points and a time estimate",
        "Package comparison table, service by service",
        "A page for the founding consultant, animated, with its own mobile layout and an English edition",
        "A section and mailbox for corporate requests, branch addresses and working hours",
        "Request form that creates a prospect in the internal sales pipeline",
        "Privacy, refund and terms pages in both languages"
      ]
    },
    "outcome": {
      "body": "Requested on 7 December 2026, approved by the consultant from the preview two days later, and live on the main domain from the 15th. Content was corrected section by section with the sales lead before each part was published.",
      "points": [
        "From request to the main domain in eight days",
        "Enquiries arrive in the sales system without retyping",
        "Same server and same deploy routine as the company's other systems"
      ]
    }
  },
  "ar": {
    "title": "موقع صناع الفرص، موقع شركة بلغتين للمستثمر الأجنبي في السعودية",
    "summary": "الموقع العام لنفس الشركة السعودية، اتبنى من الأول بالعربي والإنجليزي حوالين سؤال واحد المستثمر الأجنبي بيسأله: أنا المفروض أعمل إيه وبأنهي ترتيب. هوية بصرية بموجة دهبية، ورحلة تفاعلية من خمس خطوات بتلات نقط بداية، ومقارنة الباقات جنب بعض، وصفحة للمستشار المؤسس، وفورم طلب بينزل في مسار المبيعات بتاع الشركة نفسها. موقع static شغال من سيرفر الشركة.",
    "facts": {
      "role": "مهندس برمجيات، دوام كامل",
      "scope": "التصميم والبناء، هيكلة المحتوى بالعربي والإنجليزي، الـ SEO، ربط فورم الطلب بنظام المبيعات",
      "audience": "المستثمرين الأجانب والشركات اللي عايزة تأسس في السعودية"
    },
    "challenge": {
      "body": "مواقع تأسيس الشركات في العادة بتعرض الخدمات بترتيب الشركة مش بترتيب الواحد الجديد. المستثمر اللي جاي من بره ميعرفش الفرق بين رخصة الاستثمار والسجل التجاري، وميعرفش هو محتاج شركة بره الأول ولا لأ. والموقع كان لازم يشتغل لجمهورين في نفس الوقت، اللي بيقرا عربي واللي بيقرا إنجليزي واستفساراته لازم توصل فريق المبيعات من غير ما حد ينقلها بإيده.",
      "points": [
        "عملية من خمس مراحل الزائر ميعرفش أساميها",
        "تلات أنواع زوار، كل واحد بيبدأ من خطوة مختلفة",
        "العربي والإنجليزي بنفس الأهمية، مش ترجمة متلزقة",
        "استفسارات لازم توصل المبيعات من غير كتابة تانية"
      ]
    },
    "approach": {
      "body": "بنيت الصفحة حوالين الرحلة مش حوالين قايمة خدمات. الزائر بيختار هو بادئ منين، من الصفر أو عنده شركة بره أو عنده شركة سعودية أصلاً، والخطوات الخمسة بتترسم للمسار ده. والشكل، أسود ودهبي بخط موجة ماشي في الصفحة كلها، طلبه المستشار ووافق عليه من رابط معاينة قبل ما أي حاجة تلمس الدومين الأساسي. والموقع static مبني بـ Vite وشغال من Caddy، فسريع ومفيش لوحة تحكم حد يخترقها. وفورم الطلب بيبعت لنظام المبيعات بتاع الشركة، وبيظهر هناك كعميل محتمل جديد ومصدره مكتوب.",
      "points": [
        "صفحة بتجاوب بترتيب الزائر مش ترتيب الشركة",
        "رابط معاينة للموافقة، والدومين الأساسي اتحوّل في الآخر",
        "صفحات عربي وإنجليزي بنفس الهيكل، و hreflang وروابط خاصة بكل لغة",
        "بناء static: لا قاعدة بيانات ولا تسجيل دخول على الموقع العام",
        "بيانات منظمة و sitemap وكروت مشاركة في مرة واحدة للـ SEO التقني"
      ]
    },
    "delivered": {
      "body": "موقع الشركة على دومينها الأساسي، بلغتين.",
      "points": [
        "واجهة بأفق الرياض وأرقام الشركة",
        "أنشطة الاستثمار ككروت الزائر بيفتحها واحدة واحدة",
        "رحلة الخمس خطوات بتلات نقط بداية ومدة تقديرية",
        "جدول مقارنة الباقات خدمة بخدمة",
        "صفحة للمستشار المؤسس، متحركة، بتصميم موبايل خاص ونسخة إنجليزية",
        "قسم وإيميل لطلبات الشركات، وعناوين الفروع ومواعيد العمل",
        "فورم طلب بيعمل عميل محتمل في مسار المبيعات الداخلي",
        "صفحات الخصوصية والاسترجاع والشروط باللغتين"
      ]
    },
    "outcome": {
      "body": "اتطلب يوم 7 ديسمبر 2026، والمستشار وافق عليه من المعاينة بعدها بيومين، واشتغل على الدومين الأساسي من يوم 15. والمحتوى اتصحح قسم بقسم مع مسؤول المبيعات قبل ما كل جزء يتنشر.",
      "points": [
        "من الطلب للدومين الأساسي في تمن أيام",
        "الاستفسارات بتوصل نظام المبيعات من غير كتابة تانية",
        "نفس السيرفر ونفس طريقة الرفع بتاعة باقي أنظمة الشركة"
      ]
    }
  }
};

export default content;
