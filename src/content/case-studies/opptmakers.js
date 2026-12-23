const content = {
  "en": {
    "title": "Opportunities Makers, the Internal System a Company-Formation Consultancy Runs On",
    "summary": "The internal system of a Saudi consultancy that sets up companies for foreign investors. It started as a client and transaction CRM and grew, request by request, into the place the whole company works: sales from first enquiry to signed contract, formation cases through their stages, suppliers and their payments, each employee's month, and messages to the client. Every employee gets their own permissions, ticked box by box. Arabic-first and fully RTL, built for this one company rather than sold as a product.",
    "facts": {
      "role": "Software Engineer, full-time",
      "scope": "Clients and transactions, sales pipeline and contracts, suppliers, staff performance, permissions, reports",
      "audience": "Management, sales, operations and accounts at the consultancy"
    },
    "challenge": {
      "body": "Setting up a company for a foreign investor in Saudi Arabia is a long, paperwork-heavy process that runs over weeks and passes through several people. Tracked in spreadsheets and chat threads, it becomes impossible to answer the questions that matter: where is this client's file right now, who touched it, and who is falling behind. The same was true before the contract and after it: enquiries lived in a separate tool, contracts were Word files edited by hand, and work sent to outside agents was followed in shared sheets. Client files also carry commercial and identity documents, so not every employee should see every case.",
      "points": [
        "A multi-week formation process with many sequential steps",
        "Sales, operations and accounts each working in a different tool",
        "Contracts typed by hand, with clauses that must never change",
        "Outside suppliers paid per transaction, tracked in shared sheets",
        "Management needing a monthly view of each employee's work",
        "Arabic as the working language of the whole team"
      ]
    },
    "approach": {
      "body": "I built it as one internal system rather than a set of shared documents, so each client and each transaction is a record with a state and a history. Access is decided per employee through a checklist of permissions, with ready templates for a manager, a supervisor and a staff member, instead of one fixed role for everyone. New areas were added as modules on the same accounts and the same permissions, so sales, suppliers and commissions arrived without a second login or a second copy of the client list. The interface is Arabic-first with RTL designed in from the start. Features go out in close loops with the management: each one is built, tested on a copy with demo data, released when they ask for it, and listed on a What's New page inside the system.",
      "points": [
        "Client and transaction records with an explicit state and change log",
        "Per-employee permissions as checkboxes, with templates and owner-only controls",
        "Each new department added as a module on the same accounts and data",
        "Database changes as numbered migrations, with a backup before every release",
        "Next.js and React on the front, a NestJS API on PostgreSQL behind it, Docker and Caddy in production"
      ]
    },
    "delivered": {
      "body": "A working internal system the team runs the day on.",
      "points": [
        "Client and transaction management with search, filters, inline editing and Excel import and export",
        "A sales pipeline: a board of prospects by stage, follow-up tasks with reminders, price quotes, and conversion of a won prospect into a transaction",
        "Contract templates with locked clauses: the seller fills the variable fields, the official price and package tier are worked out by the system, and the contract comes out as a PDF",
        "A suppliers section: transactions per outside agent, payments and a statement of account, paper tracking, and a commissions calculator for the accountant",
        "A stages board where each stage has an owner and every card shows how long it has waited, and a client journey for each contract type",
        "A My Transactions page for every employee, with what they hold, what they finished this month, returned cases and paid services",
        "Monthly transactions per employee with PDF and Excel statements, customer ratings, and employee certificates with a QR code anyone can verify",
        "A complaints registry with period reports, an archive with a satisfaction survey, and a list of delayed cases",
        "Client documents by type with preview, plus a structured sheet of company and partner details with one-click copy",
        "A monthly and a weekly report emailed to the owner, and SMS to clients through the company's provider",
        "Custom pages that the system admin builds from fields without code, internal chat with voice notes, and live notifications"
      ]
    },
    "outcome": {
      "body": "In use as the consultancy's internal system for client files, formation cases and suppliers, with the sales module released and being handed over to the sales team. It is built for this one company, not a product on sale. I joined in July 2026 and continue to build and maintain it, together with the company's compliance system, its client and supplier portals, the installable apps and the public website.",
      "points": [
        "Running as the team's system of record, from the first enquiry to the delivered company",
        "More than eighty numbered database migrations released without losing data",
        "Case status and each employee's month visible without chasing people",
        "Built and maintained as part of my full-time role there"
      ]
    }
  },
  "ar": {
    "title": "صناع الفرص، النظام الداخلي اللي شركة تأسيس الشركات شغالة عليه",
    "summary": "النظام الداخلي لشركة سعودية متخصصة في تأسيس الشركات للمستثمرين الأجانب. بدأ كنظام لإدارة العملاء والمعاملات، وكبر طلب ورا طلب لحد ما بقى المكان اللي الشركة كلها بتشتغل منه: المبيعات من أول استفسار لحد العقد الموقّع، ومعاملات التأسيس على مراحلها، والموردين ودفعاتهم، وشغل كل موظف في الشهر، ورسايل العميل. وكل موظف ليه صلاحيات بتتحدد بالتشيك بوكس. عربي أولاً وبدعم RTL كامل، ومعمول مخصوص للشركة دي مش منتج للبيع.",
    "facts": {
      "role": "مهندس برمجيات، دوام كامل",
      "scope": "العملاء والمعاملات، المبيعات والعقود، الموردين، أداء الموظفين، الصلاحيات، التقارير",
      "audience": "الإدارة والمبيعات والتشغيل والحسابات في الشركة"
    },
    "challenge": {
      "body": "تأسيس شركة لمستثمر أجنبي في السعودية عملية طويلة ومليانة أوراق، بتاخد أسابيع وبتعدي على أكتر من موظف. لو اتتابعت على ملفات إكسل ومحادثات، بيبقى مستحيل تجاوب على الأسئلة المهمة: ملف العميل ده واقف فين دلوقتي، ومين اللي اشتغل عليه، ومين متأخر. ونفس الكلام قبل العقد وبعده: الاستفسارات كانت في برنامج لوحده، والعقود ملفات Word بتتعدل بالإيد، والشغل اللي بيروح لمكاتب خارجية بيتتابع في شيتات مشتركة. وكمان ملفات العملاء فيها مستندات تجارية وهوية، فمش كل موظف المفروض يشوف كل معاملة.",
      "points": [
        "عملية تأسيس بتمتد أسابيع بخطوات متتابعة كتير",
        "المبيعات والتشغيل والحسابات كل واحد شغال على أداة مختلفة",
        "عقود بتتكتب بالإيد وفيها بنود مينفعش تتغير",
        "موردين خارجيين بيتحاسبوا بالمعاملة وبيتتابعوا في شيتات",
        "الإدارة محتاجة تشوف شغل كل موظف في الشهر",
        "العربية هي لغة العمل للفريق كله"
      ]
    },
    "approach": {
      "body": "بنيته كنظام داخلي واحد بدل مجموعة ملفات مشتركة، فكل عميل وكل معاملة بقت سجل له حالة وتاريخ. الصلاحيات بتتحدد لكل موظف بقايمة تشيك بوكس، ومعاها قوالب جاهزة للمدير والمشرف والموظف، بدل دور واحد ثابت للكل. والأقسام الجديدة اتضافت كموديولات على نفس الحسابات ونفس الصلاحيات، فالمبيعات والموردين والعمولات دخلوا من غير تسجيل دخول تاني ولا نسخة تانية من قايمة العملاء. والواجهة عربية أولاً والـ RTL مصمم من البداية. والميزات بتطلع في دورات قصيرة مع الإدارة: كل ميزة بتتبني وتتجرب على نسخة ببيانات تجربة وتترفع لما يطلبوها، وبتتكتب في صفحة «ما الجديد» جوه النظام.",
      "points": [
        "سجلات عملاء ومعاملات بحالة واضحة وسجل لكل تغيير",
        "صلاحيات مفصّلة لكل موظف، بقوالب جاهزة وتحكم خاص بالإدارة",
        "كل قسم جديد بيتضاف كموديول على نفس الحسابات والبيانات",
        "تغييرات قاعدة البيانات ترحيلات مرقّمة، ونسخة احتياطية قبل كل رفع",
        "Next.js مع React في الواجهة، وفي الخلفية NestJS API على PostgreSQL، وعلى السيرفر Docker مع Caddy"
      ]
    },
    "delivered": {
      "body": "نظام داخلي شغال الفريق بيشتغل عليه يومياً.",
      "points": [
        "إدارة العملاء والمعاملات ببحث وفلاتر وتعديل من الجدول، واستيراد وتصدير Excel",
        "مسار مبيعات: لوحة للعملاء المحتملين بالمراحل، ومهام متابعة بتذكير، وعروض أسعار، وتحويل العميل اللي دفع لمعاملة",
        "قوالب عقود ببنود مقفولة: البائع بيملا الخانات المتغيرة، والسعر الرسمي وتصنيف الباقة بيتحسبوا من النظام، والعقد بيطلع PDF",
        "قسم الموردين: معاملات كل مكتب خارجي، والدفعات وكشف الحساب، وتتبع الأوراق، وحاسبة عمولات للمحاسب",
        "لوحة مراحل لكل مرحلة فيها مسؤول وكل كارت بيعرض أيامه في المرحلة، ورحلة عميل لكل نوع عقد",
        "صفحة «معاملاتي» لكل موظف: اللي معاه، واللي خلصه الشهر ده، والمرتجعة، والخدمات المدفوعة",
        "المعاملات الشهرية لكل موظف ببيان PDF أو Excel، وتقييمات العملاء، وشهادات للموظفين بكود QR أي حد يتأكد منه",
        "سجل شكاوى بتقارير للفترة، وأرشيف باستبيان رضا، وقايمة بالمعاملات المتأخرة",
        "مستندات العميل بأنواعها ومعاينتها، وخانات منظمة لبيانات الشركة والشركاء بزر نسخ",
        "تقرير شهري وتقرير أسبوعي بيوصلوا لصاحب الشركة بالإيميل، ورسايل SMS للعملاء من حساب الشركة",
        "صفحات خاصة مدير النظام بيبنيها بالخانات من غير كود، وتواصل داخلي برسايل صوتية، وإشعارات لحظية"
      ]
    },
    "outcome": {
      "body": "شغال كنظام الشركة الداخلي لملفات العملاء ومعاملات التأسيس والموردين، وموديول المبيعات اترفع وبيتسلّم لفريق المبيعات. وهو معمول مخصوص للشركة دي مش منتج للبيع. انضممت للشركة في يوليو 2026 وبكمّل بناءه وصيانته، ومعاه نظام الامتثال، وبوابة العميل وبوابة المورد، والتطبيقات اللي بتتسطب، وموقع الشركة العام.",
      "points": [
        "شغال كمرجع للفريق، من أول استفسار لحد تسليم الشركة",
        "أكتر من تمانين ترحيل مرقّم لقاعدة البيانات اترفعوا من غير ما بيانات تضيع",
        "حالة كل معاملة وشغل كل موظف في الشهر واضحين من غير ما حد يجري ورا حد",
        "بنيته وبصيانته ضمن شغلي بدوام كامل في الشركة"
      ]
    }
  }
};

export default content;
