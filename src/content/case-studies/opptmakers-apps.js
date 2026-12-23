const content = {
  "en": {
    "title": "Opportunities Makers Apps, Four Web Systems Turned Into Installable Phone Apps",
    "summary": "The consultancy's four systems, the staff CRM, the compliance system, the client portal and the supplier portal, rebuilt for the phone and installable from the browser as four separate apps, each with its own icon and name. Below desktop width the wide tables become cards, a bottom bar replaces the side menu, and the top bar turns dark like a native app. The desktop the staff work on all day did not change by a pixel.",
    "facts": {
      "role": "Software Engineer, full-time",
      "scope": "Mobile layout, bottom navigation, PWA manifests and icons, install guide, offline page",
      "audience": "Staff away from their desks, the consultant, investors and outside agents"
    },
    "challenge": {
      "body": "The systems were built for people at a desk: tables with twenty columns, a side menu, sticky filter bars. On a phone they worked, in the sense that nothing was broken, and nobody wanted to use them. The consultant asked for apps. Publishing four native apps to two stores for a team of this size would mean a second codebase and a release cycle that waits on store review, for systems that change several times a week.",
      "points": [
        "Wide tables that are unusable at 390 pixels",
        "Four systems, each needing its own identity on the home screen",
        "Releases several times a week, with no room for store review",
        "Client documents that must never be stored on a shared phone"
      ]
    },
    "approach": {
      "body": "I made each system a progressive web app instead. One shared kit, a bottom bar, a card, a bottom sheet and a hook that knows the viewport, is used by all the pages, and everything it changes sits under the desktop breakpoint, so the desktop layout is untouched. Each system has its own manifest, name, colour and icon, so the phone shows four apps. The service worker stores an offline page and nothing else: no client data is ever cached on the device. An install page inside each system shows the steps for Android, iPhone and desktop, because iPhone users do not get an install prompt.",
      "points": [
        "One mobile kit shared by every page: bottom bar, cards, bottom sheet",
        "All changes below the desktop breakpoint, so the desk layout stays as it was",
        "A manifest, icon and theme colour per system",
        "A service worker that keeps an offline page only, never data",
        "A release is the same deploy as the website, with nothing to submit"
      ]
    },
    "delivered": {
      "body": "Four apps the team and its clients install from the browser.",
      "points": [
        "Bottom bar with the first four pages the signed-in user is allowed to open, and More for the rest",
        "Tables shown as cards with the same actions, tested down to 320 pixels wide",
        "Touch targets of at least 44 pixels, and pages checked for sideways scrolling before release",
        "An install banner that can be dismissed and an install guide for Android, iPhone and desktop",
        "Separate icons: black and gold for the CRM, navy for platforms, gold for clients, green for suppliers",
        "A PDF install guide in Arabic for the staff"
      ]
    },
    "outcome": {
      "body": "Released in December 2026 across all four systems. The consultant asked for cards on mobile only and the desk layout left alone, and that is how it shipped.",
      "points": [
        "Four apps from the existing codebases, with no store account",
        "The same release reaches desktop and phone at once",
        "Nothing from a client's file is kept on the phone"
      ]
    }
  },
  "ar": {
    "title": "تطبيقات صناع الفرص، أربع أنظمة ويب بقت تطبيقات بتتسطب على الموبايل",
    "summary": "أنظمة الشركة الأربعة، نظام الموظفين ونظام الامتثال وبوابة العميل وبوابة المورد، اتعاد تصميمها للموبايل وبقت بتتسطب من المتصفح كأربع تطبيقات منفصلة، كل واحد بأيقونته واسمه. تحت عرض الديسكتوب الجداول العريضة بتبقى كروت، وشريط سفلي بياخد مكان القايمة الجانبية، والشريط العلوي بيبقى غامق زي أي تطبيق. والديسكتوب اللي الموظفين شغالين عليه طول اليوم متغيرش فيه ولا بكسل.",
    "facts": {
      "role": "مهندس برمجيات، دوام كامل",
      "scope": "تصميم الموبايل، التنقل السفلي، ملفات وأيقونات PWA، دليل التثبيت، صفحة بدون نت",
      "audience": "الموظفين وهم بعيد عن المكتب، والمستشار، والمستثمرين والمكاتب الخارجية"
    },
    "challenge": {
      "body": "الأنظمة اتعملت لناس قاعدة على مكتب: جداول بعشرين عمود، وقايمة جانبية، وشرايط فلاتر ثابتة. على الموبايل كانت شغالة، بمعنى إن مفيش حاجة بايظة، بس محدش كان عايز يستعملها. والمستشار طلب تطبيقات. ونشر أربع تطبيقات native على متجرين لفريق بالحجم ده معناه كود تاني ودورة رفع بتستنى مراجعة المتجر، لأنظمة بتتغير كذا مرة في الأسبوع.",
      "points": [
        "جداول عريضة مينفعش تتقري على 390 بكسل",
        "أربع أنظمة كل واحد محتاج هويته على الشاشة الرئيسية",
        "رفع كذا مرة في الأسبوع ومفيش وقت لمراجعة المتاجر",
        "مستندات عملاء مينفعش تتخزن على موبايل مشترك"
      ]
    },
    "approach": {
      "body": "خليت كل نظام progressive web app. عدّة واحدة مشتركة، شريط سفلي وكارت وشيت سفلي و hook بيعرف عرض الشاشة، كل الصفحات بتستعملها، وكل اللي بتغيره تحت نقطة الديسكتوب، فتصميم الديسكتوب متلمسش. وكل نظام ليه manifest واسم ولون وأيقونة، فالموبايل بيعرض أربع تطبيقات. والـ service worker بيخزن صفحة «بدون نت» وبس: ولا بيان عميل بيتخزن على الجهاز. وصفحة تثبيت جوه كل نظام بتشرح الخطوات لأندرويد وآيفون والكمبيوتر، لأن الآيفون مبيظهرش فيه زر تثبيت.",
      "points": [
        "عدّة موبايل واحدة لكل الصفحات: شريط سفلي وكروت وشيت سفلي",
        "كل التغييرات تحت نقطة الديسكتوب، فشكل المكتب زي ما هو",
        "manifest وأيقونة ولون لكل نظام",
        "service worker بيحتفظ بصفحة «بدون نت» بس، مش بيانات",
        "الرفع هو نفس رفع الموقع، ومفيش حاجة تتقدم لمتجر"
      ]
    },
    "delivered": {
      "body": "أربع تطبيقات الفريق والعملاء بيسطبوها من المتصفح.",
      "points": [
        "شريط سفلي بأول أربع صفحات المستخدم مسموحله بيها، و«المزيد» للباقي",
        "الجداول بتتعرض كروت بنفس الأزرار، ومتجربة لحد عرض 320 بكسل",
        "أزرار اللمس 44 بكسل على الأقل، والصفحات بتتفحص من التمرير بالعرض قبل الرفع",
        "بانر تثبيت بيتقفل، ودليل تثبيت لأندرويد وآيفون والكمبيوتر",
        "أيقونات منفصلة: أسود ودهبي لنظام الموظفين، كحلي للمنصات، دهبي للعملاء، أخضر للموردين",
        "دليل تثبيت PDF بالعربي للموظفين"
      ]
    },
    "outcome": {
      "body": "اترفعت في ديسمبر 2026 على الأنظمة الأربعة. المستشار طلب الكروت على الموبايل بس وشكل المكتب يفضل زي ما هو، وكده اترفعت.",
      "points": [
        "أربع تطبيقات من نفس الكود الموجود، من غير حساب على أي متجر",
        "نفس الرفع بيوصل الديسكتوب والموبايل مع بعض",
        "ولا حاجة من ملف العميل بتفضل على الموبايل"
      ]
    }
  }
};

export default content;
