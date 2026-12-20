'use client';
import { useTranslation } from 'react-i18next';
import { FaLifeRing, FaArrowRight, FaArrowLeft } from 'react-icons/fa';
import SiteShell from '../SiteShell';
import Reveal from '../Reveal';
import SectionHeading from '../SectionHeading';
import Contact from '../Contact';
import CoverCard from '../solutions/CoverCard';

/**
 * The front door of /solutions: the pages that each answer one thing a
 * client asks for, as cards with the proof project's cover, and beside them
 * the fourth door, for a project that already exists and is stuck (/rescue,
 * drawn as the same `.rescue-door` card the home page uses for it).
 *
 * - `cards`: `[{ key, path, project }]` from the registry, in order; the
 *   names and one-liners are `v4_solutions.pages.<key>` in the locale files.
 */
const SolutionsIndexContent = ({ cards }) => {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language === 'ar';
  const home = isArabic ? '/ar' : '';
  const Arrow = isArabic ? FaArrowLeft : FaArrowRight;

  return (
    <div className="shell pt-36 m-page-top pb-20 max-md:pb-12 text-start">
      {/* First viewport: moved, not faded, so the heading is in the first paint. */}
      <SectionHeading
        as="h1"
        rise
        eyebrow={t('v4_solutions.nav')}
        title={t('v4_solutions.index.title')}
        subtitle={t('v4_solutions.index.subtitle')}
      />

      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-md:gap-4">
        {cards.map((card, index) => (
          <CoverCard
            key={card.key}
            project={card.project}
            title={t(`v4_solutions.pages.${card.key}.name`)}
            line={t(`v4_solutions.pages.${card.key}.line`)}
            href={`${home}${card.path}`}
            cta={t('v4_solutions.index.cta')}
            index={index}
            // The cards are the first screen: in the first paint, not
            // waiting for script. The first cover is in it at every width,
            // and on a phone it is the largest thing there.
            rise
            preload={index === 0}
            sizes="(min-width: 1280px) 344px, (min-width: 1024px) 30vw, (min-width: 768px) 46vw, calc(100vw - 40px)"
            headingAs="h2"
          />
        ))}
      </ul>

      {/* A different starting point, so a door of its own (see HowWeStart). */}
      <Reveal near y={24} duration={0.6} className="rescue-door m-card mt-10 max-md:mt-6">
        <span aria-hidden="true" className="rescue-blocks">
          {Array.from({ length: 16 }, (_, i) => (
            <i key={i} style={{ '--i': i }} />
          ))}
        </span>
        <div className="flex-1 min-w-0 relative">
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] max-md:tracking-[0.14em] text-[rgb(var(--primary))] mb-3">
            <FaLifeRing aria-hidden="true" />
            {t('rescue_page.badge')}
          </p>
          <h2 className="font-display text-2xl md:text-[1.75rem] font-bold leading-snug text-[rgb(var(--foreground))] mb-2 type-h3">
            {t('v4_solutions.index.rescue_title')}
          </h2>
          <p className="text-sm md:text-base text-[rgb(var(--muted-foreground))] leading-relaxed max-w-2xl type-small">
            {t('start.rescue_body')}
          </p>
        </div>
        <a href={`${home}/rescue`} className="rescue-cta press">
          {t('start.rescue_cta')}
          <span aria-hidden="true" className="rescue-cta-arrow">
            <Arrow className="text-xs" />
          </span>
        </a>
      </Reveal>

      <a
        href={`${home}/services`}
        className="press inline-flex items-center gap-2 min-h-11 mt-6 max-md:mt-4 text-sm font-semibold text-[rgb(var(--primary))] hover:underline underline-offset-4">
        {t('v4_solutions.index.other')}
        <Arrow aria-hidden="true" className="text-xs" />
      </a>
    </div>
  );
};

const SolutionsIndexPage = ({ lang, bundle, cards }) => (
  <SiteShell lang={lang} bundle={bundle}>
    <SolutionsIndexContent cards={cards} />
    <Contact />
  </SiteShell>
);

export default SolutionsIndexPage;
