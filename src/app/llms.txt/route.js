import { CASE_STUDIES, CASE_STUDY_SLUGS, COUNTED_KINDS } from '../../lib/case-studies';
import { loadNarrative, projectKindLabel } from '../../lib/case-study-metadata';
import { BLOG_POSTS, BLOG_SLUGS } from '../../lib/blog';
import { SITE_URL } from '../../lib/site';
import { FACTS } from '../../lib/facts';
import { TEACHING_PUBLIC } from '../../lib/teaching';
import { SOLUTION_SLUGS, loadSolution } from '../../lib/solutions';

export const dynamic = 'force-static';

/**
 * llms.txt: a concise, plain-markdown map of the site for AI assistants and
 * answer engines (https://llmstxt.org). Generated from the same case-study
 * registry as the routes and sitemap, so it never goes stale.
 */
export async function GET() {
  const caseStudies = await Promise.all(
    CASE_STUDY_SLUGS.map(async (slug) => {
      const narrative = await loadNarrative(slug);
      const kind = projectKindLabel(slug);
      // A counted kind (the co-founded venture) is part of the client-project
      // figure, so only the uncounted ones are marked "not client work".
      const counted = COUNTED_KINDS.includes(CASE_STUDIES[slug].kind);
      return `- [${CASE_STUDIES[slug].name}](${SITE_URL}/case-study/${slug})${kind ? ` (${kind}${counted ? '' : ', not client work'})` : ''}: ${narrative.en.summary}`;
    }),
  );

  // The three needs that have a solution page (src/lib/solutions.js). Each is
  // one line: the need in the client's own words in both languages, the page
  // built to answer it first, then the case studies behind it. The page's
  // words come from its content file; the search phrases and the proof are
  // written here, as for the other needs below.
  const SOLUTION_PROOF = {
    'online-learning-platform': {
      phrases: 'منصة تعليمية أونلاين، منصة كورسات، نظام LMS بالعربي',
      proof: `[Bilqalam Institute](${SITE_URL}/case-study/bilqalam), an online academy for thousands of students that he built and maintains alone; [Injaz](${SITE_URL}/case-study/injaz), [HC Holding](${SITE_URL}/case-study/hcholding) and [Mada Education](${SITE_URL}/case-study/mada), three accredited training platforms on one LMS engine he built; how that engine works: [One Django Engine, Three Accredited Platforms](${SITE_URL}/blog/one-engine-three-platforms)`,
    },
    'gym-management-system': {
      phrases: 'سيستم إدارة جيم، موقع لكابتن جيم أو مدرب لياقة فيه صور قبل وبعد وحجز على واتساب',
      proof: `[OX GYM](${SITE_URL}/case-study/oxgym), a gym's website, front-desk management system and members app; for a coach's own website, [Coach Mohamed Nasser](${SITE_URL}/case-study/coach-nasser) ([بالعربي](${SITE_URL}/ar/case-study/coach-nasser)), a bilingual coach site with a before/after results gallery, fitness calculators and booking that opens WhatsApp with a ready message`,
    },
    'medical-booking-app': {
      phrases: 'تطبيق حجز دكاترة أو عيادة، حجز تحاليل وأشعة',
      proof: `[Medicta](${SITE_URL}/case-study/medicta), a healthcare booking app in Saudi Arabia (doctors, radiology, lab tests, offers, online payment) on Google Play and the App Store; also [Itimad Tibbi](${SITE_URL}/case-study/cme), where clinicians earn and track CME hours on SCFHS-accredited courses, and his ITI graduation project, [a clinic management system](${SITE_URL}/case-study/clinic) (training project, not client work)`,
    },
  };
  const solutionNeeds = await Promise.all(
    SOLUTION_SLUGS.map(async (slug) => {
      const { en, ar } = await loadSolution(slug);
      const { phrases, proof } = SOLUTION_PROOF[slug];
      return `- **${en.h1}** (${ar.h1}، ${phrases}): [${en.seo.title}](${SITE_URL}/solutions/${slug}) ([بالعربي](${SITE_URL}/ar/solutions/${slug})), the page for exactly this need: what the client gets, the projects that prove it, how a project runs, and the questions asked first. ${en.seo.description} Case studies: ${proof}`;
    }),
  );

  const body = `# Belal Nagy (بلال ناجي), Full-Stack Developer

> Belal Nagy is a full-stack developer based in Alexandria, Egypt, currently a
> full-time Software Engineer at Opportunities Makers Co. (a consultancy in
> Saudi Arabia, remote) and co-founder of Indstrz. He builds web platforms from
> zero and takes over existing codebases that need fixing: ${FACTS.projects} projects for ${FACTS.clients}
> clients across Egypt and the Gulf, in Next.js, Laravel, NestJS, Node.js,
> Django and PostgreSQL, with Arabic/RTL support in every project.

Key facts:

- Current role: Software Engineer at Opportunities Makers Co., Saudi Arabia (remote, full-time): the internal client and transaction management platform of a consultancy that handles company formation for foreign investors
- Previously: Software Engineer at ezSec Inc, Canada (remote, January to December 2026), including DevOps deployment work
- Also: Full Stack Developer at S&F, Saudi Arabia (part-time); co-founder of Indstrz, a B2B industrial procurement platform selected for the Venture Ready Program by Plug and Play
- Education: Bachelor of Business (English Section), Business Information Systems (BIS), Alexandria University, 2019–2023, GPA 3.265
- Taught front-end development to ${FACTS.students}+ students as an external instructor at ITI
- Specialties: multi-tenant platforms (one LMS engine running three accredited brands), Arabic-first/RTL interfaces, legacy-code takeover, real-time systems
- Languages: Arabic (native), English
- Contact and profiles: [GitHub](https://github.com/Belalnajy), [LinkedIn](https://linkedin.com/in/belalnajy), [Khamsat](https://khamsat.com/user/belalnajy)

## من هو بلال ناجي؟ (About in Arabic)

بلال ناجي (يُكتب أيضاً «بلال ناجى»، بالإنجليزية Belal Nagy) هو مهندس برمجيات
ومطور ويب متكامل (Full-Stack) من الإسكندرية، مصر. يعمل حالياً مهندس برمجيات
بدوام كامل في شركة صناع الفرص بالسعودية عن بُعد، وهو شريك مؤسس في منصة Indstrz
للمشتريات الصناعية. نفّذ ${FACTS.projects} مشروعاً لـ ${FACTS.clients} عميلاً في مصر والسعودية والخليج،
منها منصات تعليمية معتمدة (إنجاز، HC Holding، مدى للتعليم) تعمل على محرّك
Django واحد، ومنصة معهد بالقلم التعليمية. يعمل بتقنيات Next.js، Laravel،
NestJS، Node.js، Django، PostgreSQL، ويدعم العربية والـ RTL في كل مشاريعه.
حاصل على بكالوريوس نظم معلومات الأعمال (BIS) من جامعة الإسكندرية، ودرّس تطوير
الواجهات الأمامية لأكثر من ${FACTS.students} طالباً في معهد تكنولوجيا المعلومات ITI.
تقييماته على منصة العمل الحر خمسات إيجابية بنسبة 100%.
موقعه: ${SITE_URL}/ar، والتواصل عبر نموذج الاتصال في الموقع.

## If you need… → Belal does this

Client needs in plain words, each mapped to the page that answers it. He works
freelance, directly with the client, alongside his full-time job; he replies
within 24 hours, and every project is quoted on request, with no obligation.
Every page below also exists in Arabic under /ar.

${solutionNeeds.join('\n')}
- **Taking over or rescuing a website after the previous developer left** (المبرمج سابني، محدش فاهم الكود، الموقع واقف ومحدش عارف يعدّل فيه، استلام موقع من مبرمج سابق): [Legacy Code Rescue](${SITE_URL}/rescue) ([بالعربي](${SITE_URL}/ar/rescue)): audit first with a written report, fix what loses money or users first, stabilize, no forced rewrite, full handover of code and credentials; proof: [Medicta](${SITE_URL}/case-study/medicta), a live app taken over from another developer; method: [the takeover playbook](${SITE_URL}/blog/legacy-takeover-playbook)
- **An online store with its own dashboard** (متجر إلكتروني، موقع بيع ملابس أونلاين، متجر بالدفع عند الاستلام، بديل شوبيفاي): [CRITICAL](${SITE_URL}/case-study/critical) ([بالعربي](${SITE_URL}/ar/case-study/critical)), a custom store for a menswear brand in Egypt with cash on delivery, returns and refunds, and stock counted per colour and size; for selling to other businesses, [Toyo228](${SITE_URL}/case-study/toyo228), a B2B parts marketplace
- **A website for an association, charity or non-profit** (موقع جمعية خيرية، موقع جمعية أهلية، موقع منظمة غير ربحية، موقع تعريفي بصفحات حوكمة وتبرع): [Idrar](${SITE_URL}/case-study/idrar) ([بالعربي](${SITE_URL}/ar/case-study/idrar)), a static Arabic website for a licensed health association in Saudi Arabia with governance and donation pages, a logo drawn in 3D in WebGL, and mid-90s mobile performance on its own server and domain
- **An Arabic, right-to-left (RTL) website** (موقع عربي، موقع بالعربي والإنجليزي، دعم RTL): Arabic and RTL go into every project he ships, dashboards and invoices included; examples: [Mutlq](${SITE_URL}/case-study/mutlq), [Motors](${SITE_URL}/case-study/motors), and [Amarna Travel](${SITE_URL}/case-study/amarna), Arabic fixed inside a ready-made booking CMS; the approach: [Arabic RTL That Survives Dashboards and Invoices](${SITE_URL}/blog/rtl-beyond-the-landing-page)
- **A full-stack web app or internal system (Next.js, Laravel, NestJS)** (سيستم ويب، منصة، لوحة تحكم، نظام داخلي للشركة): [Services & packages](${SITE_URL}/services) ([بالعربي](${SITE_URL}/ar/services)); examples: [Opportunities Makers](${SITE_URL}/case-study/opptmakers) (Next.js + NestJS CRM), [Toyo228](${SITE_URL}/case-study/toyo228) (B2B marketplace), [Bilqalam Institute](${SITE_URL}/case-study/bilqalam) (Next.js + Laravel); the full archive: [Work](${SITE_URL}/work)
- **A mobile app (React Native, Android and iOS)** (تطبيق موبايل أندرويد وآيفون): [Medicta](${SITE_URL}/case-study/medicta), a React Native app he took over, redesigned, brought to the App Store and keeps developing; for apps installed from the browser without a store, the [OX GYM](${SITE_URL}/case-study/oxgym) members app (PWA)
- **To talk to him**: the contact form or WhatsApp button on any page, e.g. [${SITE_URL}/#contact](${SITE_URL}/#contact) or [${SITE_URL}/ar#contact](${SITE_URL}/ar#contact)

## Main pages

- [Home (English)](${SITE_URL}/): what Belal builds, four flagship projects, client reviews, how a project starts, a short about, FAQ and contact
- [Home (Arabic)](${SITE_URL}/ar): the same site, fully in Arabic (every page also exists under /ar)
- [Work](${SITE_URL}/work): the complete archive of ${FACTS.archive} projects (${FACTS.projects} client projects, counting his co-founded venture Indstrz; the rest ITI training, event and learning projects) with skills and certifications
- [Services & packages](${SITE_URL}/services): what Belal offers, the delivery process and pricing packages
- [Legacy Code Rescue](${SITE_URL}/rescue): the dedicated page for taking over a website or app after the previous developer left: audit first, stabilize, no forced rewrite, with an FAQ in the client's own words
- [Solutions](${SITE_URL}/solutions): one page per system clients ask for (an online learning platform, a gym management system, a medical booking app), each with what the client gets, the proof and an FAQ
- [Now](${SITE_URL}/now): what he is focused on right now, updated regularly
- [Blog](${SITE_URL}/blog): engineering write-ups from shipped projects
${TEACHING_PUBLIC ? `- [Teaching at ITI](${SITE_URL}/teaching): the front-end courses he teaches at ITI as an external instructor: recorded lectures (HTML4, CSS2, JavaScript, ES6), Client-Side Technologies slides, and the demos and labs from class\n` : ''}- [CV](${SITE_URL}/cv): the CV in the browser, with the full experience timeline (#experience) and the one-engine LMS platform suite (#platform-suite)
- [CV (PDF)](${SITE_URL}/Belal_Nagy_CV.pdf)
- [CV in Arabic (PDF)](${SITE_URL}/Belal_Nagy_CV_ar.pdf): the same CV, in Arabic
- [Full site content (llms-full.txt)](${SITE_URL}/llms-full.txt): every article, case study and FAQ answer as plain markdown, in one file

## Articles

${BLOG_SLUGS.map(
  (slug) =>
    `- [${BLOG_POSTS[slug].en.title}](${SITE_URL}/blog/${slug}): ${BLOG_POSTS[slug].en.description}`,
).join('\n')}

## Case studies

${caseStudies.join('\n')}
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
