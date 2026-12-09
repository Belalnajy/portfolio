const content = {
  "en": {
    "title": "CRITICAL, a Custom Online Store and Dashboard for a Menswear Brand",
    "summary": "An online store built from scratch for an Egyptian menswear brand, with the dashboard that runs it: orders, cash-on-delivery payments, returns and refunds, and stock counted per colour and size, so a size sells out in the store the moment its last piece is ordered. It runs on the brand's own server and domain, and installs on a phone like an app.",
    "seo": {
      "title": "Custom Clothing Store with Admin Dashboard — CRITICAL",
      "description": "A custom e-commerce store for a menswear brand in Egypt: animated storefront, cash on delivery, delivery fees per governorate, returns and refunds, stock per colour and size with a full history, and a staff dashboard. Next.js and PostgreSQL on the brand's own server.",
      "tag": "Custom online clothing store"
    },
    "facts": {
      "role": "Full-stack development, dashboard design, server setup and deployment",
      "scope": "Storefront, checkout, admin dashboard, stock, returns, installable app, hosting",
      "audience": "The brand's shoppers in Egypt and the team that runs the store"
    },
    "challenge": {
      "body": "A clothing brand sells sizes, not products: a hoodie with two pieces left in XL and none in M is a different thing to every shopper. The brand wanted a store of its own instead of a rented template, one that looks like the brand, takes cash on delivery the way Egypt actually buys, and gives the team one place for everything after the order: confirming, shipping, collecting the cash, taking a return and knowing exactly how many pieces of each size are left.",
      "points": [
        "Stock has to be exact per colour and size, even when two people order the last piece",
        "Cash on delivery first, with delivery fees that change by governorate",
        "Returns and refunds handled inside the system, not in chat",
        "A dashboard the team can use without training, with limited access for staff"
      ]
    },
    "approach": {
      "body": "One Next.js 16 application in TypeScript with React 19 and Tailwind v4, on PostgreSQL through Prisma. Money is stored in whole piasters, never in fractions. Every change to stock goes through one function that updates the count in a single database statement and writes a row to a ledger, so a sale, a cancellation, a return or a correction can always be traced, and two shoppers can never both get the last piece. Every dashboard page and action checks who is signed in, validates what was sent and records what was done. The store runs on the brand's own Ubuntu server behind nginx with HTTPS, with a nightly database backup and releases that can be rolled back.",
      "points": [
        "Stock ledger: every piece in or out has a reason, a person and a time",
        "Roles for owner and staff, with an activity log of every dashboard action",
        "Server actions validated with zod; prices and totals always computed on the server",
        "Own server: nginx, HTTPS, systemd, nightly backups, one-command deploys",
        "Automated tests for orders, pricing, returns, reports and team permissions"
      ]
    },
    "delivered": {
      "body": "A storefront that feels like the brand, and a dashboard that covers the whole life of an order.",
      "points": [
        "Storefront: animated home page with a 3D hang tag you can drag, mega menu, search with live suggestions, cart drawer and page transitions",
        "Product pages with colours, sizes that switch off when sold out, \"Only 2 left\" warnings, a size guide, reviews and questions",
        "Checkout with cash on delivery, delivery fee by governorate, a free-shipping threshold and promo codes; guests can order and track without an account",
        "Customer accounts with saved addresses, a wishlist, order tracking and a return request from the order page",
        "Orders: confirm, ship with courier and tracking number, deliver, cancel with stock put back, and print invoices and packing slips",
        "Payments: which delivered orders still have cash with the courier, and refunds that can never exceed what was paid",
        "Add a product on one page: colours, sizes, pieces of each size and several photos at once, saved as a draft or put on sale",
        "Inventory with low-stock and sold-out lists, reports, banners, promo codes, newsletter, inbox, team and store settings",
        "Installable on a phone from the browser, with an offline page"
      ]
    },
    "outcome": {
      "body": "The store is live on the brand's own domain and server, with the full dashboard in the team's hands. It opens with cash on delivery; card payments through Paymob are built in and switch on when the merchant account is ready. The brand is now loading its own products and photos ahead of the public launch.",
      "points": [
        "Live at criticalwear.store on the brand's own server",
        "Every piece of stock accounted for, from the first count to the last sale",
        "Card payments ready to switch on",
        "No monthly platform fee and no template limits"
      ]
    }
  },
  "ar": {
    "title": "CRITICAL، متجر إلكتروني خاص ولوحة تحكم لبراند ملابس رجالي",
    "summary": "متجر إلكتروني معمول من الصفر لبراند ملابس رجالي مصري، ومعاه لوحة التحكم اللي بتشغّله: الأوردرات، والدفع عند الاستلام، والمرتجعات والاسترداد، ومخزون محسوب لكل لون ومقاس، فالمقاس بيتقفل في المتجر أول ما آخر قطعة منه تتطلب. شغال على سيرفر ودومين البراند نفسه، وبيتثبت على الموبايل زي التطبيق.",
    "seo": {
      "title": "متجر ملابس إلكتروني خاص بلوحة تحكم — CRITICAL",
      "description": "متجر إلكتروني خاص لبراند ملابس رجالي في مصر: واجهة متحركة، دفع عند الاستلام، مصاريف شحن لكل محافظة، مرتجعات واسترداد، مخزون لكل لون ومقاس بسجل كامل، ولوحة تحكم للموظفين. مبني بـ Next.js وPostgreSQL على سيرفر البراند.",
      "tag": "متجر ملابس إلكتروني خاص"
    },
    "facts": {
      "role": "تطوير Full-Stack، تصميم لوحة التحكم، تجهيز السيرفر والرفع",
      "scope": "واجهة المتجر، إتمام الطلب، لوحة التحكم، المخزون، المرتجعات، تطبيق بيتثبت، الاستضافة",
      "audience": "عملاء البراند في مصر والفريق اللي بيشغّل المتجر"
    },
    "challenge": {
      "body": "براند الملابس بيبيع مقاسات مش منتجات: هودي فاضل منه قطعتين XL ومفيش منه M حاجة مختلفة عند كل عميل. البراند كان عايز متجر بتاعه هو مش قالب متأجّر، شكله شكل البراند، وبياخد الدفع عند الاستلام زي ما الناس في مصر بتشتري فعلاً، وبيدّي الفريق مكان واحد لكل اللي بييجي بعد الأوردر: التأكيد، والشحن، وتحصيل الكاش، واستلام المرتجع، ومعرفة فاضل كام قطعة من كل مقاس بالظبط.",
      "points": [
        "المخزون لازم يبقى مظبوط لكل لون ومقاس، حتى لو اتنين طلبوا آخر قطعة في نفس اللحظة",
        "الدفع عند الاستلام أولاً، ومصاريف شحن بتختلف حسب المحافظة",
        "المرتجعات والاسترداد جوه السيستم مش في الشات",
        "لوحة تحكم الفريق يشتغل عليها من غير تدريب، وصلاحيات محدودة للموظفين"
      ]
    },
    "approach": {
      "body": "تطبيق Next.js 16 واحد مكتوب بـ TypeScript مع React 19 وTailwind v4، على PostgreSQL من خلال Prisma. الفلوس متخزنة بالقرش كأرقام صحيحة من غير كسور. وأي تغيير في المخزون بيعدّي على دالة واحدة بتعدّل العدد في جملة واحدة على قاعدة البيانات وبتكتب سطر في سجل، فأي بيع أو إلغاء أو مرتجع أو تصحيح ممكن يتراجع في أي وقت، ومستحيل اتنين ياخدوا آخر قطعة. وكل صفحة وكل إجراء في لوحة التحكم بيتأكد مين اللي داخل، وبيراجع البيانات اللي اتبعتت، وبيسجّل اللي حصل. والمتجر شغال على سيرفر Ubuntu بتاع البراند ورا nginx بـ HTTPS، بنسخة احتياطية يومية لقاعدة البيانات وإصدارات ممكن نرجع لأي واحد فيها.",
      "points": [
        "سجل مخزون: كل قطعة دخلت أو خرجت ليها سبب وشخص ووقت",
        "صلاحيات لصاحب المتجر والموظفين، وسجل بكل إجراء اتعمل في لوحة التحكم",
        "Server Actions بتتراجع بـ zod، والأسعار والإجماليات بتتحسب على السيرفر دايماً",
        "سيرفر خاص: nginx وHTTPS وsystemd ونسخ احتياطي يومي ورفع بأمر واحد",
        "اختبارات آلية للأوردرات والتسعير والمرتجعات والتقارير وصلاحيات الفريق"
      ]
    },
    "delivered": {
      "body": "واجهة متجر شبه البراند، ولوحة تحكم بتغطّي حياة الأوردر كلها.",
      "points": [
        "الواجهة: صفحة رئيسية متحركة فيها تاج ملابس 3D بتسحبه بإيدك، وقايمة كبيرة، وبحث باقتراحات فورية، وسلة جانبية، وانتقالات بين الصفحات",
        "صفحات منتج بالألوان، ومقاسات بتتقفل لما تخلص، وتنبيه \"فاضل قطعتين بس\"، ودليل مقاسات، وتقييمات وأسئلة",
        "إتمام طلب بالدفع عند الاستلام، ومصاريف شحن حسب المحافظة، وحد للشحن المجاني، وأكواد خصم، والزائر يقدر يطلب ويتابع من غير حساب",
        "حسابات عملاء بعناوين محفوظة، وقايمة مفضلة، وتتبع الأوردر، وطلب إرجاع من صفحة الأوردر",
        "الأوردرات: تأكيد، وشحن بشركة الشحن ورقم التتبع، وتسليم، وإلغاء بيرجّع المخزون، وطباعة الفواتير وبوالص التجهيز",
        "المدفوعات: أنهي أوردرات اتسلّمت ولسه الكاش بتاعها عند شركة الشحن، واسترداد مستحيل يزيد عن اللي اتدفع",
        "إضافة منتج من صفحة واحدة: الألوان والمقاسات وعدد القطع لكل مقاس وكذا صورة مرة واحدة، ويتحفظ مسودة أو ينزل للبيع",
        "مخزون بقوايم اللي قرّب يخلص واللي خلص، وتقارير، وبانرات، وأكواد خصم، ونشرة بريدية، ورسايل، وفريق، وإعدادات المتجر",
        "بيتثبت على الموبايل من المتصفح، وفيه صفحة بتظهر من غير نت"
      ]
    },
    "outcome": {
      "body": "المتجر شغال لايف على دومين وسيرفر البراند، ولوحة التحكم كاملة في إيد الفريق. بيبدأ بالدفع عند الاستلام، والدفع بالكارت من خلال Paymob مبني وجاهز يتفعّل أول ما حساب التاجر يجهز. والبراند دلوقتي بيرفع منتجاته وصوره قبل الافتتاح للناس.",
      "points": [
        "شغال لايف على criticalwear.store على سيرفر البراند",
        "كل قطعة في المخزون محسوبة، من أول جرد لحد آخر بيعة",
        "الدفع بالكارت جاهز يتفعّل",
        "من غير اشتراك شهري لمنصة ومن غير قيود قوالب"
      ]
    }
  }
};

export default content;
