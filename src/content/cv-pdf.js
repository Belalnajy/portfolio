/**
 * The wording of the downloadable CV (scripts/generate-cv.mjs).
 *
 * A CV is read in seconds, so it is written differently from the site: one
 * line of who, the skills up front, and bullets that lead with what was built
 * and what came of it. Titles, companies, dates, places, education and the
 * certificates still come from the site's own data (src/lib/cv.js); this file
 * only holds the sentences.
 *
 * Every claim here is one the site already makes, in a case study, the
 * timeline or src/lib/facts.js. When one of those changes, change it here
 * too, and never write a number or a name here that the site does not carry.
 *
 * `**text**` is set in bold: one or two per bullet, on the figure or the
 * technology a reader's eye should land on. `{{projects}}`, `{{clients}}` and
 * `{{students}}` are filled from facts.js.
 */

export const CV_HEADLINE = 'Full-Stack Software Engineer | Next.js, NestJS, React Native';

export const CV_SUMMARY =
  'Full-stack software engineer who builds web platforms from zero and takes over production code that needs fixing. ' +
  '**{{projects}}+ projects for {{clients}}+ clients** across Egypt and the Gulf, with **100% positive client reviews**. ' +
  'Sole developer of a learning platform serving **thousands of enrolled students**, and builder of one LMS engine that runs **three accredited platforms**. ' +
  'Arabic-first, RTL interfaces in every project. Works remotely with teams in Saudi Arabia, Canada and Egypt.';

// The jobs, in the order they are listed under Experience. Everything else on
// the timeline that is work goes under Additional Experience, newest first,
// so the page does not read as six jobs held at once.
export const CV_MAIN_ROLES = ['opptmakers', 'ezsec', 'sf'];

// Timeline entries the CV leaves out: a one-month internship from 2022 says
// nothing that the projects do not say better.
export const CV_LEFT_OUT = ['ezdk'];

// The certificates worth a line, by their key in certifications.items, in
// order. The introductory courses stay on the site's own list.
export const CV_CERTIFICATIONS = ['web_dev', 'redhat', 'docker', 'python_django'];

// Timeline entries that are training, not employment: on the CV they go under
// Education, above the degree, named as the programme they were. With a
// business degree, this is the line that says where the engineering was
// learned. The dates and the place still come from the timeline.
export const CV_TRAINING = {
  iti_intern: {
    title: 'Full-Stack Web Development Using Python',
    company: 'Information Technology Institute (ITI)',
    points: [
      'Intensive training program: hands-on projects covering Python, Django, databases and front-end technologies.',
      'Graduation project: a clinic management system with appointment scheduling, role-based dashboards and an **AI assistant**.',
    ],
  },
};

// Bullets for a timeline entry, by its `key` in the locale. An entry without
// one here keeps the site's own description.
export const CV_EXPERIENCE = {
  opptmakers: [
    'Build and maintain the two internal systems the consultancy runs its day on: a **client and transaction CRM** and a **government-platforms compliance system**, both Arabic-first and fully RTL.',
    'CRM: a stages board with an owner and a waiting time on every card, monthly statements per employee in PDF and Excel, **QR-verified employee certificates**, internal chat with voice notes and SMS to clients.',
    'Compliance system: a column per government platform (Qiwa, Muqeem, Mudad, GOSI and more) with a countdown to expiry, a task board and a monthly report per employee; **requested and released within the same month**.',
    'Permissions set per employee, box by box. Stack: **Next.js, React, NestJS, PostgreSQL**, Tailwind CSS, Docker.',
  ],
  ezsec: [
    'Build, maintain and ship software products **end to end** in a fully remote team at a Canadian cybersecurity company.',
    'Handle the **DevOps** side: deploying to production servers, configuring environments and keeping services running.',
  ],
  indstrz: [
    'Co-founded a B2B industrial procurement platform, **selected for the Venture Ready Program** implemented by Plug and Play with support from GIZ Egypt and ITIDA.',
    'Built the digital RFQ workflow and the **real-time negotiation engine**, and led technical development in Next.js, Flask and PostgreSQL.',
  ],
  iti_instructor: [
    'Taught front-end development (HTML, CSS, JavaScript) to **{{students}}+ students**.',
    'Designed and delivered practical coding sessions and real-world project guidance.',
  ],
  freelance: [
    'Delivered **{{projects}}+ projects for {{clients}}+ clients** across Egypt and the Gulf, with **100% positive client reviews** on Khamsat.',
    'Full builds from zero and takeovers of existing production code, every one multilingual and RTL-ready: learning platforms, a healthcare booking app, a gym management package and online stores.',
  ],
};

// The projects, in the order they are read. `slug` ties each to the site's
// registry for its name and links; `what` is the line beside the name.
export const CV_PROJECTS = [
  {
    slug: 'bilqalam',
    what: 'Online learning platform',
    points: [
      '**Sole developer** of a production learning platform serving **thousands of enrolled students**.',
      'Student enrollment and management, billing and invoicing, and admin reporting dashboards, fully Arabic and RTL.',
    ],
    stack: 'Next.js, React, Laravel, PHP, Tailwind CSS',
  },
  {
    slug: 'medicta',
    what: 'Healthcare booking app, Android and iPhone',
    points: [
      'Took over a live React Native app from another developer, redesigned it screen by screen and rebuilt its booking and payment flows; **live on Google Play and the App Store**, with **400+ commits** since the takeover.',
      'Doctor, radiology and lab booking, cart with online card payment, wallet with refunds; iOS releases via Codemagic.',
    ],
    stack: 'React Native, React Query, Redux, Firebase, Codemagic, App Store Connect API',
  },
  {
    slug: 'injaz',
    name: 'LMS engine: Injaz, HC Holding, Mada Education',
    what: 'Accredited medical training',
    points: [
      '**One multi-tenant LMS engine running three separately branded accredited platforms**.',
      'SCFHS-accredited video courses, MCQ assessments, verified certificates, MyFatoorah payments, NELC integration.',
    ],
    stack: 'Django, Python, PostgreSQL, Celery, Redis',
  },
  {
    slug: 'oxgym',
    what: 'Gym website, management system and members app',
    points: [
      'A bilingual website that books free trials, a management system for the front desk and owner, and an installable members app, all on **one live database**.',
      'Barcode check-in, subscriptions, cashier shifts, Excel reports and push notifications; live on its own domain.',
    ],
    stack: 'JavaScript, Node.js, PostgreSQL, PWA, Web Push',
  },
  {
    slug: 'critical',
    what: 'Custom online store and dashboard',
    points: [
      'A store built from scratch for a menswear brand, with the dashboard that runs it: orders, cash on delivery, returns and refunds, and **stock counted per colour and size**.',
      'Runs on the brand\'s own server and domain and installs on a phone like an app.',
    ],
    stack: 'Next.js, React, TypeScript, PostgreSQL, Prisma, Tailwind CSS',
  },
  {
    slug: 'toyo228',
    what: 'B2B marketplace for auto parts',
    points: [
      'Connects Toyota spare-parts wholesalers with retail shops; retailers **search hundreds of parts at once by uploading an Excel file**.',
      'Separate admin, wholesaler and shop dashboards with per-role access, in one Turborepo codebase.',
    ],
    stack: 'Next.js, NestJS, TypeORM, PostgreSQL, TypeScript, Turborepo',
  },
];

// Skills first, because a recruiter and a keyword filter both look for them
// before anything else.
export const CV_SKILLS = [
  ['Languages', 'JavaScript, TypeScript, Python, PHP, SQL, HTML, CSS'],
  ['Front end', 'React, Next.js, React Native, Tailwind CSS, Redux, React Query'],
  ['Back end', 'Node.js, NestJS, Express, Laravel, Django, Flask, REST APIs, WebSockets'],
  ['Databases', 'PostgreSQL, MySQL, MongoDB, Redis'],
  ['DevOps and tools', 'Docker, Git, Linux, Nginx, CI/CD, production deployment'],
  ['Spoken languages', 'Arabic (native), English (professional)'],
];
