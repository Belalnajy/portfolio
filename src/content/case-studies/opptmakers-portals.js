const content = {
  "en": {
    "title": "Opportunities Makers Portals, a Client Portal and a Supplier Portal on the Company's Own System",
    "summary": "Two outward-facing portals for the same Saudi consultancy, each on its own subdomain and each showing one audience only what is theirs. An investor signs in with a contract number and mobile number and sees where the company formation stands, step by step, with the documents the team has released. An outside agent signs in and sees the transactions sent to them and their statement of account. Both read from the internal system the staff already work in, so nobody enters anything twice.",
    "facts": {
      "role": "Software Engineer, full-time",
      "scope": "Client portal with journey and document vault, supplier portal with statement, Arabic and English",
      "audience": "The consultancy's investors and its outside agents"
    },
    "challenge": {
      "body": "An investor setting up a company from abroad wants to know one thing: where is my file. The answer lived inside the staff system and reached the client by phone and WhatsApp, one question at a time. Outside agents who certify and ship documents had the same problem in the other direction: they asked what was sent to them and what they were owed. Opening the internal system to either group was out of the question, because it holds every client's commercial and identity documents.",
      "points": [
        "Clients abroad asking for status by phone and chat",
        "Documents that may be shown only after the team releases them",
        "Outside agents who must see their own work and nothing else",
        "A staff system that must stay closed to the public"
      ]
    },
    "approach": {
      "body": "Each portal is a separate front on its own subdomain, served by the same application and the same database as the internal system, with its own sign-in, its own cookie limited to its own API paths, and nothing else reachable: any other address on that subdomain returns a 404. The client's journey is not typed by anyone. It is read from the transaction status the staff already update, mapped to the steps of that contract type, so the portal is right the moment the staff save. Sign-in errors say the same thing whether the contract exists or not, and repeated attempts are locked out for a while.",
      "points": [
        "One subdomain per audience, and every other path on it is a 404",
        "Journey steps derived from the live transaction status, per contract type",
        "Each document type has a rule: shown now, shown on release, or never shown",
        "Attempt limits and identical error messages on sign-in",
        "Next.js and React on the front, NestJS and PostgreSQL behind it, Caddy routing the subdomains"
      ]
    },
    "delivered": {
      "body": "Two portals in production, each installable on a phone.",
      "points": [
        "Client sign-in with contract number and mobile number, in Arabic or English",
        "A journey timeline: done, working on it now, and coming next, with a plain sentence under each step",
        "A document vault where the client views and downloads what has been released, with document names in both languages",
        "Contract summary: number, type and package, start date and the employee responsible",
        "An invitation link sent by SMS, and a count for management of which clients have opened the portal",
        "Supplier sign-in with a username and password issued by the owner",
        "The supplier's transactions as cards with progress from start to arrival, urgent ones marked",
        "A statement of account for the supplier: amount, paid and remaining per transaction"
      ]
    },
    "outcome": {
      "body": "The client portal went live in November 2026 after the consultant approved the design, and the supplier portal followed in December with the suppliers section of the internal system. Both are part of the same full-time role.",
      "points": [
        "Clients read their status instead of asking for it",
        "Documents reach the client from the same place the staff upload them",
        "Outside agents see their own transactions and balance only"
      ]
    }
  },
  "ar": {
    "title": "بوابات صناع الفرص، بوابة للعميل وبوابة للمورد على نظام الشركة نفسه",
    "summary": "بوابتين للناس اللي بره الشركة لنفس الشركة السعودية، كل واحدة على دومين فرعي لوحدها وبتعرض لصاحبها اللي يخصه بس. المستثمر بيدخل برقم العقد ورقم الموبايل ويشوف تأسيس شركته واصل لفين خطوة بخطوة، ومعاه المستندات اللي الفريق أتاحها. والمكتب الخارجي بيدخل يشوف المعاملات اللي اتبعتتله وكشف حسابه. والاتنين بيقروا من النظام الداخلي اللي الموظفين شغالين عليه أصلاً، فمحدش بيكتب حاجة مرتين.",
    "facts": {
      "role": "مهندس برمجيات، دوام كامل",
      "scope": "بوابة العميل برحلة المعاملة وخزنة المستندات، وبوابة المورد بكشف الحساب، عربي وإنجليزي",
      "audience": "مستثمرين الشركة والمكاتب الخارجية اللي بتتعامل معاها"
    },
    "challenge": {
      "body": "المستثمر اللي بيأسس شركة وهو بره البلد عايز يعرف حاجة واحدة: ملفي واصل لفين. والإجابة كانت جوه نظام الموظفين وبتوصله بالتليفون والواتساب، سؤال بسؤال. والمكاتب الخارجية اللي بتصدّق الأوراق وتشحنها عندها نفس المشكلة من الناحية التانية: بيسألوا إيه اللي اتبعتلهم وليهم كام. وفتح النظام الداخلي لأي حد منهم مش وارد، لأن فيه المستندات التجارية ومستندات الهوية لكل العملاء.",
      "points": [
        "عملاء بره البلد بيسألوا عن الحالة بالتليفون والشات",
        "مستندات مينفعش تظهر غير لما الفريق يتيحها",
        "مكاتب خارجية لازم تشوف شغلها هي بس",
        "نظام موظفين لازم يفضل مقفول على أي حد من بره"
      ]
    },
    "approach": {
      "body": "كل بوابة واجهة منفصلة على دومين فرعي، شغالة من نفس التطبيق ونفس قاعدة البيانات بتاعة النظام الداخلي، بتسجيل دخول خاص بيها وكوكي مقصور على مسارات الـ API بتاعتها، ومفيش حاجة تانية توصلها: أي رابط تاني على الدومين ده بيرجع 404. ورحلة العميل محدش بيكتبها. بتتقري من حالة المعاملة اللي الموظف بيحدّثها أصلاً، وبتتحول لخطوات نوع العقد ده، فالبوابة بتبقى صح في نفس لحظة الحفظ. ورسالة الخطأ في الدخول واحدة سواء رقم العقد موجود أو لأ، والمحاولات المتكررة بتتقفل شوية.",
      "points": [
        "دومين فرعي لكل فئة، وأي مسار تاني عليه 404",
        "خطوات الرحلة من حالة المعاملة الحية، حسب نوع العقد",
        "كل نوع مستند ليه قاعدة: يظهر دلوقتي، أو عند الإتاحة، أو ميظهرش",
        "حد للمحاولات ورسالة خطأ واحدة في تسجيل الدخول",
        "Next.js مع React في الواجهة، وفي الخلفية NestJS مع PostgreSQL، و Caddy بيوزّع الدومينات الفرعية"
      ]
    },
    "delivered": {
      "body": "بوابتين شغالين، وكل واحدة بتتسطب على الموبايل.",
      "points": [
        "دخول العميل برقم العقد ورقم الموبايل، بالعربي أو الإنجليزي",
        "خط زمني للرحلة: اللي تم، واللي شغالين عليه دلوقتي، واللي جاي، وتحت كل خطوة جملة بسيطة",
        "خزنة مستندات العميل بيعرض وينزّل منها اللي اتيح له، وأسماء المستندات باللغتين",
        "ملخص العقد: رقمه ونوعه وباقته وتاريخ البداية والموظف المسؤول",
        "رابط دعوة بيتبعت SMS، وإحصائية للإدارة بمين من العملاء فتح البوابة",
        "دخول المورد باسم مستخدم وكلمة سر صاحب الشركة بيطلّعهم",
        "معاملات المورد ككروت بشريط تقدم من البداية للوصول، والعاجل متعلّم عليه",
        "كشف حساب للمورد: المبلغ والمدفوع والمتبقي لكل معاملة"
      ]
    },
    "outcome": {
      "body": "بوابة العميل اشتغلت في نوفمبر 2026 بعد ما المستشار وافق على التصميم، وبوابة المورد جت في ديسمبر مع قسم الموردين في النظام الداخلي. والاتنين ضمن نفس شغلي بدوام كامل.",
      "points": [
        "العميل بيقرا حالته بدل ما يسأل عليها",
        "المستندات بتوصل للعميل من نفس المكان اللي الموظف بيرفعها فيه",
        "المكتب الخارجي بيشوف معاملاته ورصيده هو بس"
      ]
    }
  }
};

export default content;
