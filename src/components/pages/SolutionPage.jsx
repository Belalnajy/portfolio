'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import {
  FaArrowRight,
  FaArrowLeft,
  FaBarcode,
  FaBell,
  FaBookOpen,
  FaCertificate,
  FaChartLine,
  FaCheckCircle,
  FaCreditCard,
  FaDumbbell,
  FaFileInvoiceDollar,
  FaGlobe,
  FaGraduationCap,
  FaHospital,
  FaLanguage,
  FaMobileAlt,
  FaRegClock,
  FaSearch,
  FaShieldAlt,
  FaStar,
  FaSyncAlt,
  FaUsers,
  FaUserShield,
  FaVideo,
  FaWallet,
  FaWhatsapp,
} from 'react-icons/fa';
import { track } from '@vercel/analytics';
import SiteShell from '../SiteShell';
import Reveal from '../Reveal';
import SectionHeading from '../SectionHeading';
import HowWeStart from '../HowWeStart';
import Contact from '../Contact';
import { FaqItem } from '../HomeFaq';
import { whatsappUrl } from '../WhatsAppButton';
import SolutionStage from '../solutions/SolutionStage';
import CoverCard from '../solutions/CoverCard';
import SolutionCta from '../solutions/SolutionCta';
import { revealDelay } from '../../lib/motion';

// The page's own mark, beside its name above the headline.
const PAGE_ICONS = { lms: FaGraduationCap, gym: FaDumbbell, medical: FaHospital };

// One icon per part; a page file names them in order (`icons`).
const PART_ICONS = {
  enroll: FaGraduationCap,
  video: FaVideo,
  exam: FaCheckCircle,
  certificate: FaCertificate,
  payment: FaCreditCard,
  dashboard: FaChartLine,
  language: FaLanguage,
  accredited: FaShieldAlt,
  website: FaGlobe,
  barcode: FaBarcode,
  subscription: FaSyncAlt,
  cashier: FaFileInvoiceDollar,
  roles: FaUserShield,
  app: FaMobileAlt,
  notify: FaBell,
  coach: FaStar,
  search: FaSearch,
  clinic: FaHospital,
  wallet: FaWallet,
  family: FaUsers,
};

/**
 * A solution page: one thing a client asks for ("an online learning
 * platform", «سيستم جيم», "a booking app for my clinic"), answered on one
 * page in the order they decide. It follows /rescue, the first page of this
 * kind: the offer in the client's words with the two fastest ways to talk,
 * what they get (each part something that already runs in a named project),
 * the case studies that prove it and, right under them, the call to action;
 * then how a project runs (the site's own process, not a new one), the
 * questions asked first, and the form right on the page.
 *
 * Its words come from src/content/solutions/<slug>.js, one language of it
 * (`copy`), loaded by the route; the same list feeds the FAQPage and Service
 * structured data the route prints (src/lib/solutions.js), so the page and
 * the data cannot say different things.
 *
 * - `solution`: `{ slug, key, phone }` from the registry.
 * - `cover`: the hero's project; `projects`: the proof, in the page's order.
 * - `icons`: one name per part.
 */
const SolutionContent = ({ solution, copy, icons, cover, projects }) => {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language === 'ar';
  const home = isArabic ? '/ar' : '';
  const Arrow = isArabic ? FaArrowLeft : FaArrowRight;
  const PageIcon = PAGE_ICONS[solution.key] ?? FaStar;
  const placement = `solution_${solution.key}`;
  // Attached after hydration, like every other WhatsApp link that is not
  // behind a click: the number is not in the prerendered HTML.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const proofBySlug = Object.fromEntries(copy.proof.items.map((item) => [item.slug, item]));
  // Two case studies stand side by side. More than two are a grid of three,
  // and on a phone a rail to swipe (.m-rail), not a column six cards long.
  const pair = projects.length <= 2;
  const proofCols = pair ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3 m-rail';
  const proofSizes = pair
    ? '(min-width: 1280px) 540px, (min-width: 768px) 46vw, calc(100vw - 40px)'
    : '(min-width: 1280px) 344px, (min-width: 1024px) 30vw, (min-width: 768px) 46vw, 82vw';

  return (
    <>
      {/* The offer. The text is in the first paint and moves without fading
          (see Reveal), so the headline is on screen before any JavaScript. */}
      <header className="shell sol-hero pt-36 m-page-top pb-16 max-md:pb-10 text-start">
        <div className="sol-hero-grid">
          <Reveal rise y={16} duration={0.5}>
            <nav aria-label={t('v4_solutions.breadcrumb')} className="mb-3 max-md:mb-2">
              <ol className="flex flex-wrap items-center gap-x-2.5 max-sm:gap-x-2 text-sm max-md:text-xs font-bold max-md:font-semibold uppercase tracking-widest max-md:tracking-[0.14em] max-sm:tracking-[0.1em] text-[rgb(var(--primary))]">
                <li>
                  <Link
                    href={`${home}/solutions`}
                    className="inline-flex items-center gap-2 min-h-11 text-[rgb(var(--muted-foreground))] hover:text-[rgb(var(--primary))] transition-colors">
                    {t('v4_solutions.nav')}
                  </Link>
                </li>
                <li aria-hidden="true" className="text-[rgb(var(--muted-foreground))]">
                  /
                </li>
                <li aria-current="page" className="inline-flex items-center gap-2">
                  <PageIcon aria-hidden="true" />
                  {copy.badge}
                </li>
              </ol>
            </nav>
            <h1 className="sol-title font-display font-bold text-[rgb(var(--foreground))] mb-5 max-md:mb-4 type-h1">
              {copy.h1}
            </h1>
            <p className="text-lg text-[rgb(var(--foreground))]/90 leading-relaxed max-w-2xl mb-8 type-body max-md:mb-6">
              {copy.lead}
            </p>
            {/* On a phone both are full width, in the thumb zone. */}
            <div className="flex flex-wrap gap-3 max-md:flex-col">
              <a
                href={mounted ? whatsappUrl(copy.whatsapp) : undefined}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track('whatsapp_click', { placement: `${placement}_hero` })}
                className="press max-md:justify-center max-md:min-h-[52px] max-md:rounded-[var(--radius-btn)] inline-flex items-center gap-2 min-h-[48px] px-7 lg:max-xl:px-5 rounded-xl font-semibold bg-gradient-to-r from-[rgb(var(--accent))] to-[rgb(var(--accent-hover))] hover:from-[rgb(var(--accent-hover))] hover:to-[rgb(var(--accent))] text-[rgb(var(--accent-contrast))] shadow-lg transition-all active:scale-[0.98]">
                <FaWhatsapp aria-hidden="true" className="text-lg" />
                {t('contact.info.whatsapp_cta')}
              </a>
              <a
                href="#contact"
                onClick={() => track('quote_click', { placement: `${placement}_hero` })}
                className="press max-md:justify-center max-md:min-h-[52px] max-md:rounded-[var(--radius-btn)] inline-flex items-center gap-2 min-h-[48px] px-7 lg:max-xl:px-5 rounded-xl font-semibold border border-[rgb(var(--border-control))] text-[rgb(var(--foreground))] hover:border-[rgb(var(--primary))] hover:text-[rgb(var(--primary))] transition-colors">
                {t('packages.cta')}
              </a>
            </div>
            <p className="mt-5 max-md:mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-[rgb(var(--muted-foreground))]">
              <span className="inline-flex items-center gap-1.5 font-medium text-[rgb(var(--foreground))]">
                <FaRegClock aria-hidden="true" className="text-xs text-[rgb(var(--primary))]" />
                {t('contact.reply_time')}
              </span>
              <span aria-hidden="true" className="max-sm:hidden">
                ·
              </span>
              <span className="max-sm:w-full">{t('contact.quote_note')}</span>
            </p>
          </Reveal>
          <SolutionStage project={cover} phone={solution.phone} alt={copy.heroAlt} />
        </div>
      </header>

      {/* What they get: each part is something that runs in a named project. */}
      <section id="what-you-get" className="sec-plane relative text-start" data-plane="floor">
        <div className="shell relative z-10">
          <SectionHeading
            eyebrow={t('v4_solutions.parts_eyebrow')}
            title={copy.parts.title}
            subtitle={copy.parts.subtitle}
          />
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-5 max-md:gap-3">
            {copy.parts.items.map((part, index) => {
              const Icon = PART_ICONS[icons[index]] ?? FaCheckCircle;
              return (
                <Reveal
                  as="li"
                  y={20}
                  delay={revealDelay(index)}
                  key={part.title}
                  className="m-card glass-card rounded-2xl border border-[rgb(var(--border))]/60 p-6 flex items-start gap-4 max-md:gap-3">
                  <span
                    aria-hidden="true"
                    className="inline-flex shrink-0 items-center justify-center w-12 h-12 max-md:w-11 max-md:h-11 max-md:text-lg rounded-xl bg-[rgb(var(--muted))]/50 border border-[rgb(var(--border))] text-[rgb(var(--primary))] text-xl">
                    <Icon />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-bold leading-snug text-[rgb(var(--foreground))] mb-1.5 rtl:leading-[1.6]">
                      {part.title}
                    </h3>
                    <p className="text-sm text-[rgb(var(--muted-foreground))] leading-relaxed max-md:text-[0.9375rem]">
                      {part.desc}
                    </p>
                    <p className="mt-3 text-xs text-[rgb(var(--muted-foreground))]">
                      {t('v4_solutions.seen_in')}{' '}
                      <span className="font-semibold text-[rgb(var(--foreground))]">{part.source}</span>
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Proof: the case studies, each one a way into its full story. */}
      <section id="proof" className="sec-plane relative text-start" data-plane="light">
        <div className="shell relative z-10">
          <SectionHeading
            eyebrow={t('v4_solutions.proof_eyebrow')}
            title={copy.proof.title}
            subtitle={copy.proof.subtitle}
          />
          <ul className={`grid grid-cols-1 ${proofCols} gap-6 max-md:gap-4 ${pair ? '' : 'max-md:gap-3 max-md:pb-1'}`}>
            {projects.map((project, index) => (
              <CoverCard
                key={project.slug}
                project={project}
                title={proofBySlug[project.slug]?.name ?? project.name}
                line={proofBySlug[project.slug]?.line}
                href={`${home}/case-study/${project.slug}`}
                cta={t('projects.modal.case_study')}
                onOpen={() => track('case_study_open', { project: project.slug, placement })}
                index={index}
                sizes={proofSizes}
                // In the rail every card is as tall as the tallest: a
                // percentage height would switch the row's stretch off.
                className={pair ? '' : 'max-md:w-[82vw] max-md:max-w-[340px] max-md:h-auto'}
              />
            ))}
          </ul>
          {copy.proof.more && (
            <Link
              href={`${home}${copy.proof.more.href}`}
              className="press inline-flex items-center gap-2 min-h-11 mt-6 max-md:mt-4 text-sm font-semibold text-[rgb(var(--primary))] hover:underline underline-offset-4">
              <FaBookOpen aria-hidden="true" className="text-xs" />
              {copy.proof.more.label}
              <Arrow aria-hidden="true" className="text-xs" />
            </Link>
          )}
        </div>
      </section>

      {/* The call to action, where the proof has just been read: the slab
          stands on the line between the two sections, as on the home page.
          The page then ends as every page does, FAQ and the form. */}
      <SolutionCta title={copy.cta.title} body={copy.cta.body} message={copy.whatsapp} placement={placement} />

      {/* How it goes: the site's own process (the first three steps, the way
          to all six, and the door for a project that is already stuck). */}
      <HowWeStart />

      {/* The questions asked first. The route prints the same list as
          FAQPage structured data. */}
      <section id="faq" className="sec-plane relative text-start">
        <div className="shell relative z-10">
          <div className="faq-layout">
            <div className="faq-side">
              <SectionHeading eyebrow={t('v4_solutions.faq_eyebrow')} title={copy.faq.title} />
            </div>
            <div className="faq-list space-y-3 max-md:space-y-2.5">
              {copy.faq.items.map(({ question, answer }) => (
                <FaqItem key={question} question={question} answer={answer} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

const SolutionPage = ({ lang, bundle, ...page }) => (
  <SiteShell lang={lang} bundle={bundle}>
    <SolutionContent {...page} />
    {/* The form right on the page: both calls to action end here. */}
    <Contact />
  </SiteShell>
);

export default SolutionPage;
