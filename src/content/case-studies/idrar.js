const content = {
  "en": {
    "title": "Idrar, a Fast Arabic Website with a Real 3D Logo for a Health Association",
    "summary": "A new website for a licensed breastfeeding-awareness association in Jazan, Saudi Arabia, replacing the template site it had on a shared platform. Every page is a static file, the hero is the association's logo drawn as a 3D drop of liquid in WebGL without a 3D library, and the site still scores in the mid-90s for mobile performance. It runs on its own server and its own domain.",
    "seo": {
      "title": "Association Website with a WebGL 3D Hero — Idrar",
      "description": "A static Arabic RTL website for a Saudi health association: a logo raymarched in WebGL with hand-written GLSL, cards that tilt, swipe rows on phones, governance and donation pages, and a page for its scientific journal. Next.js on its own server and domain.",
      "tag": "Association and non-profit website"
    },
    "facts": {
      "role": "Design, front-end development, 3D shader, server setup, domain and deployment",
      "scope": "Home, about, programs, news, gallery, governance, donation, journal and contact pages, hosting",
      "audience": "Mothers and families in Jazan, donors, volunteers and the health bodies the association works with"
    },
    "challenge": {
      "body": "The association already had a website, but it was a ready-made template on a shared platform, under the platform's own address, and it looked like every other association on that platform. It wanted a site that reads as its own: Arabic first, good on a phone, with its licence, board, policies and bank details where a donor or a ministry reviewer expects them. Then the brief grew: much stronger, with real 3D and animation, without becoming a slow page that a mother on mobile data gives up on.",
      "points": [
        "Stand apart from a platform template while keeping all the content and documents",
        "Real 3D and motion, on phones too, with no cost to loading speed",
        "Governance pages a reviewer can check: licence, board, assembly, policies",
        "Its own domain, with visitors of the old address pointed to the new one"
      ]
    },
    "approach": {
      "body": "A Next.js 16 site exported as plain static files, in TypeScript with React 19 and Tailwind v4, so there is no application server to keep alive and nothing to attack. All content sits in a few typed files, one place to change a phone number, a programme or a board member. The 3D is not a library: the logo drop is a signed-distance shape raymarched in a WebGL fragment shader I wrote by hand, with smaller drops that orbit it and merge into it like liquid, and the logo projected onto its face. It turns with the pointer, with the phone's tilt and with the scroll. It starts only after the page has loaded, only when the device has real graphics acceleration and the visitor has not asked for reduced motion; everyone else gets a still drop drawn in CSS, so the 3D never costs them anything.",
      "points": [
        "Static export: 27 pages as files behind nginx, no Node server in production",
        "Hand-written GLSL raymarcher, about 4 KB compressed, loaded after the page is ready",
        "Software renderers and reduced-motion visitors get the CSS drop instead",
        "The shader lowers its own resolution if frames run slow, and pauses off screen",
        "Scroll effects in CSS where the browser supports them, plain reveals elsewhere"
      ]
    },
    "delivered": {
      "body": "A complete association website in Arabic, right to left, built around the phone.",
      "points": [
        "Home page with the 3D logo, quick actions, programmes, targets from the association's operating plan, news, gallery, partners and donation",
        "Cards that tilt under the pointer, and on phones rows that swipe as a coverflow",
        "A phone layout of its own: bottom tab bar, side drawer and thumb-sized actions",
        "About pages: chair's message, vision and mission, goals, operating goals, plan, and the registration certificate and decision with their PDFs",
        "Governance: board of directors, general assembly members, and policies and regulations to download",
        "A featured event with its official poster on a 3D stage, and a page for every programme and news item",
        "Donation page with the bank account on a 3D card and one-tap copy of the IBAN",
        "A page for the Saudi Journal of Medicine and Public Health, which the association presents as its official scientific journal, with links to submit and read",
        "Search basics done: sitemap, canonical links, share images and structured data"
      ]
    },
    "outcome": {
      "body": "The site is live on the association's own domain, on a server I set up: nginx, HTTPS that renews itself, and releases that can be switched back in one command. The home page measures in the mid-90s for mobile performance in Lighthouse with 100 for accessibility, best practices and SEO, 3D included. The old platform site now opens with a notice that sends visitors to the new address.",
      "points": [
        "Live at idrar.org, with www and the earlier test address redirecting to it",
        "Mobile Lighthouse: mid-90s performance, 100 accessibility, best practices and SEO",
        "The 3D drop holds 60 frames a second on an ordinary laptop's built-in graphics",
        "No horizontal scroll and no errors across every page at a 336 px wide screen"
      ]
    }
  },
  "ar": {
    "title": "إدرار، موقع عربي سريع بشعار ثلاثي الأبعاد حقيقي لجمعية صحية",
    "summary": "موقع جديد لجمعية مرخّصة للتوعية بالرضاعة الطبيعية في جازان بالسعودية، بدل موقع القالب اللي كان عندها على منصة مشتركة. كل صفحة فيه ملف ثابت، وأول الصفحة شعار الجمعية مرسوم كقطرة سائل ثلاثية الأبعاد بـ WebGL من غير أي مكتبة 3D، ومع كده الأداء على الموبايل في منتصف التسعينات. وشغال على سيرفره ودومينه الخاص.",
    "seo": {
      "title": "موقع جمعية بواجهة ثلاثية الأبعاد WebGL — إدرار",
      "description": "موقع عربي ثابت RTL لجمعية صحية سعودية: شعار مرسوم بـ WebGL بشيدر GLSL مكتوب باليد، وكروت بتميل، وصفوف بتتسحب على الموبايل، وصفحات حوكمة وتبرع، وصفحة لمجلتها العلمية. مبني بـ Next.js على سيرفر ودومين خاص.",
      "tag": "موقع جمعية ومنظمة غير ربحية"
    },
    "facts": {
      "role": "التصميم، تطوير الواجهة، شيدر الـ 3D، تجهيز السيرفر، الدومين والرفع",
      "scope": "الرئيسية، من نحن، البرامج، الأخبار، المعرض، الحوكمة، التبرع، المجلة، تواصل معنا، والاستضافة",
      "audience": "الأمهات والأسر في جازان، والمتبرعون والمتطوعات، والجهات الصحية اللي الجمعية بتشتغل معاها"
    },
    "challenge": {
      "body": "الجمعية كان عندها موقع فعلاً، بس كان قالب جاهز على منصة مشتركة وبعنوان المنصة نفسها، وشكله زي أي جمعية تانية على نفس المنصة. كانت عايزة موقع يبان إنه بتاعها: عربي أولاً، ومظبوط على الموبايل، وفيه الترخيص ومجلس الإدارة واللوائح وبيانات الحساب البنكي في المكان اللي المتبرع أو المراجع من الوزارة متوقع يلاقيها فيه. وبعدين الطلب كبر: أقوى بكتير، وفيه 3D وحركة حقيقية، من غير ما يبقى صفحة تقيلة الأم اللي فاتحة من باقة الموبايل تقفلها.",
      "points": [
        "يتميز عن قالب المنصة ويحتفظ بكل المحتوى والمستندات",
        "3D وحركة حقيقية، على الموبايل كمان، من غير ما سرعة التحميل تتأثر",
        "صفحات حوكمة المراجع يقدر يتأكد منها: الترخيص والمجلس والجمعية العمومية واللوائح",
        "دومين خاص، وزوار العنوان القديم يتوجهوا للجديد"
      ]
    },
    "approach": {
      "body": "موقع Next.js 16 بيتصدّر ملفات ثابتة، مكتوب بـ TypeScript مع React 19 وTailwind v4، فمفيش سيرفر تطبيق محتاج يفضل شغال ومفيش حاجة تتهاجم. والمحتوى كله في كام ملف مكتوبين بأنواع محددة، مكان واحد تغيّر منه رقم تليفون أو برنامج أو عضو مجلس. والـ 3D مش مكتبة: قطرة الشعار شكل معرّف بدالة مسافة ومرسوم بتتبع الأشعة جوه شيدر WebGL كتبته باليد، وحواليها قطرات أصغر بتلف وبتندمج فيها زي السائل، والشعار معروض على وشّها. بتلف مع الماوس ومع ميل الموبايل ومع السكرول. وبتبدأ بعد ما الصفحة تحمّل، وبس لو الجهاز فيه تسريع رسوميات حقيقي والزائر مش طالب تقليل الحركة؛ غير كده بتظهر قطرة ثابتة مرسومة بـ CSS، فالـ 3D ما بيكلّفش حد حاجة.",
      "points": [
        "تصدير ثابت: 27 صفحة كملفات ورا nginx، من غير سيرفر Node في التشغيل",
        "شيدر GLSL بتتبع الأشعة مكتوب باليد، حوالي 4 كيلوبايت مضغوط، بيتحمّل بعد ما الصفحة تجهز",
        "الأجهزة اللي بترسم بالبرمجيات والزوار اللي طالبين تقليل الحركة بياخدوا قطرة الـ CSS",
        "الشيدر بيقلل دقته لوحده لو الفريمات بطيئة، وبيقف لما يخرج من الشاشة",
        "تأثيرات السكرول بـ CSS في المتصفحات اللي بتدعمها، وظهور عادي في الباقي"
      ]
    },
    "delivered": {
      "body": "موقع جمعية كامل بالعربي من اليمين للشمال، ومبني حوالين الموبايل.",
      "points": [
        "رئيسية فيها الشعار ثلاثي الأبعاد، وأزرار وصول سريع، والبرامج، ومستهدفات من الخطة التشغيلية للجمعية، والأخبار، والمعرض، والشركاء، والتبرع",
        "كروت بتميل تحت الماوس، وعلى الموبايل صفوف بتتسحب بشكل كوفر فلو",
        "تخطيط خاص للموبايل: شريط تنقل سفلي وقايمة جانبية وأزرار على مقاس الإبهام",
        "صفحات من نحن: كلمة رئيسة المجلس، والرؤية والرسالة، والأهداف، والأهداف التشغيلية، والخطة، وشهادة وقرار التسجيل بملفات PDF",
        "الحوكمة: مجلس الإدارة، وأعضاء الجمعية العمومية، واللوائح والسياسات للتحميل",
        "فعالية مميزة ببوسترها الرسمي على مسرح ثلاثي الأبعاد، وصفحة لكل برنامج ولكل خبر",
        "صفحة تبرع فيها الحساب البنكي على كارت ثلاثي الأبعاد ونسخ الآيبان بضغطة",
        "صفحة للمجلة السعودية للطب والصحة العامة، اللي الجمعية بتقدمها كمجلتها العلمية الرسمية، بروابط للتقديم والقراءة",
        "أساسيات البحث جاهزة: خريطة موقع وروابط أساسية وصور مشاركة وبيانات منظمة"
      ]
    },
    "outcome": {
      "body": "الموقع شغال لايف على دومين الجمعية، على سيرفر جهّزته أنا: nginx وHTTPS بيتجدد لوحده وإصدارات ممكن نرجع لأي واحد فيها بأمر واحد. والرئيسية بتقيس في منتصف التسعينات في أداء الموبايل على Lighthouse و100 في سهولة الوصول وأفضل الممارسات والـ SEO، والـ 3D موجود. وموقع المنصة القديم بقى بيفتح بتنبيه بيودّي الزوار للعنوان الجديد.",
      "points": [
        "شغال لايف على idrar.org، وwww وعنوان التجربة القديم بيتحولوا عليه",
        "Lighthouse على الموبايل: أداء في منتصف التسعينات، و100 في سهولة الوصول وأفضل الممارسات والـ SEO",
        "القطرة ثلاثية الأبعاد ثابتة على 60 فريم في الثانية على كارت الشاشة المدمج في لابتوب عادي",
        "من غير تمرير أفقي ومن غير أخطاء في كل الصفحات على شاشة عرضها 336 بكسل"
      ]
    }
  }
};

export default content;
