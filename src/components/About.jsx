"use client";
import Image from 'next/image';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { revealDelay } from '../lib/motion';
import { FaBriefcase, FaMapMarkerAlt, FaLayerGroup, FaArrowRight, FaArrowLeft } from 'react-icons/fa';
import { useTranslation, Trans } from 'react-i18next';
import { getTechIcon } from './Projects';
import { coverMeta } from '../lib/cover-meta';
import { TEACHING_PUBLIC } from '../lib/teaching';
import AlexandriaSky from './AlexandriaSky';
import { useTilt } from '../lib/use-tilt';

// A black-and-white studio portrait on a dark backdrop. It is shown as an
// object rather than a framed photo: the print, a name plate lifted off its
// corner and a few of the brand's copper modules behind and in front of it,
// each at its own depth, all turning together towards the pointer (useTilt;
// `.ab-stage` in globals.css). At rest it is a still composition.
const PORTRAIT = '/portrait.webp';

const CORE_STACK = ['Next.js', 'React', 'NestJS', 'Laravel', 'Django', 'PostgreSQL', 'TypeScript', 'Tailwind'];

/**
 * One cell of the layout. On phones each cell is an .m-card.
 */
const Cell = ({ index = 0, className = '', children }) => (
  <Reveal y={20} delay={revealDelay(index)}
    className={`ab-cell glass-card m-card max-md:shadow-[var(--elev-1)]! rounded-2xl border border-[rgb(var(--border))]/60 p-6 lg:p-7 text-start ${className}`}>
    {children}
  </Reveal>
);

const CellLabel = ({ icon, children }) => (
  <div className="flex items-center gap-2 text-[11px] max-md:text-xs font-bold uppercase tracking-[0.2em] max-md:tracking-[0.14em] text-[rgb(var(--muted-foreground))] mb-3">
    <span className="text-[rgb(var(--primary))]">{icon}</span>
    {children}
  </div>
);

const About = () => {
  const { t, i18n } = useTranslation();
  const portrait = coverMeta(PORTRAIT);
  const home = i18n.language === 'ar' ? '/ar' : '';
  const Arrow = i18n.language === 'ar' ? FaArrowLeft : FaArrowRight;
  const stage = useTilt({ ease: 0.09 });

  const emphasis = {
    1: <span className="text-[rgb(var(--primary))] font-semibold" />,
    3: <span className="text-[rgb(var(--primary))] font-semibold" />,
  };

  // The short version for the home page: who, where, now, the core stack.
  // The full story (every role, the platform suite, education) is on /cv.
  return (
    // Phones: one of the two proof sections on the alternate band.
    <section id="about" className="py-20 max-md:py-14 md:py-24 m-band sec-plane relative" data-plane="light">
      <div className="shell relative z-10">
        <SectionHeading eyebrow={t('mHome.eyebrow.about')} title={t('about.title')} subtitle={t('about.subtitle')} />

        {/* From lg: the portrait object beside the story (summary, then Now
            and Based in side by side), the core stack across the bottom.
            Phones: one column, Now and Based in as a pair. */}
        <div className="ab-grid">
          {/* Portrait. The crop favours the top of the frame: a centred crop
              cut the hair off in a short cell. */}
          <Reveal y={24} duration={0.6} className="ab-portrait">
            <div ref={stage} className="ab-stage stage-3d">
              <div className="ab-object tilt-surface">
                <span aria-hidden="true" className="ab-block ab-block-back" />
                <div className="ab-photo">
                  <Image
                    src={PORTRAIT}
                    alt={t('about.portrait_alt')}
                    width={portrait.w}
                    height={portrait.h}
                    sizes="(min-width: 1024px) 420px, (min-width: 768px) 320px, 100vw"
                    placeholder={portrait.blur ? 'blur' : 'empty'}
                    blurDataURL={portrait.blur}
                    className="absolute inset-0 w-full h-full object-cover object-[50%_15%]"
                  />
                  <span aria-hidden="true" className="ab-photo-shade scrim-b" />
                </div>
                <div className="ab-plate tilt-slide-2">
                  <p className="text-[rgb(var(--on-scrim))] font-display font-bold text-2xl max-md:text-[1.5rem] leading-tight">
                    {t('about.values.name')}
                  </p>
                  <p className="text-[rgb(var(--on-scrim-muted))] text-sm mt-0.5">{t('about.values.role')}</p>
                </div>
                <span aria-hidden="true" className="ab-block ab-block-front depth-3" />
                <span aria-hidden="true" className="ab-block ab-block-dot depth-4" />
              </div>
            </div>
          </Reveal>

          <div className="ab-story">
            {/* Professional summary: the first paragraph leads. */}
            <Cell index={1} className="ab-summary space-y-4 max-md:space-y-3">
              <CellLabel icon={<FaBriefcase />}>{t('about.professional_summary')}</CellLabel>
              <p className="ab-lead text-[rgb(var(--foreground))] type-body">
                <Trans i18nKey="about.summary_p1" components={emphasis} />
              </p>
              <p className="text-[rgb(var(--muted-foreground))] leading-relaxed type-body">
                <Trans i18nKey="about.summary_p2" components={emphasis} />
              </p>
              <div className="flex flex-wrap gap-x-6">
                <a
                  href={`${home}/cv#experience`}
                  className="inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-[rgb(var(--primary))] hover:underline underline-offset-4">
                  {t('about.cv_link')}
                  <Arrow aria-hidden="true" className="text-xs" />
                </a>
                {TEACHING_PUBLIC && (
                  <a
                    href={`${home}/teaching`}
                    className="inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-[rgb(var(--primary))] hover:underline underline-offset-4">
                    {t('about.teaching_link')}
                    <Arrow aria-hidden="true" className="text-xs" />
                  </a>
                )}
              </div>
            </Cell>

            <div className="ab-facts">
              {/* Now */}
              <Cell index={2} className="max-md:p-4!">
                <CellLabel icon={<FaBriefcase />}>{t('about.bento.now')}</CellLabel>
                <p className="font-semibold text-[rgb(var(--foreground))] flex items-baseline gap-2 max-md:text-[15px] leading-snug">
                  {/* The ping loops forever; on phones the hero's is the only one. */}
                  <span className="relative flex h-2 w-2 shrink-0 translate-y-[-2px] max-md:translate-y-[-1px]">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-[rgb(var(--success))] opacity-75 animate-ping max-md:hidden" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[rgb(var(--success))]" />
                  </span>
                  {t('about.bento.now_value')}
                </p>
                <p className="text-sm max-md:text-xs text-[rgb(var(--muted-foreground))] mt-1">{t('about.bento.now_meta')}</p>
              </Cell>

              {/* Based in */}
              <Cell index={3} className="ab-base max-md:p-4!">
                <CellLabel icon={<FaMapMarkerAlt />}>{t('about.bento.base')}</CellLabel>
                <p className="font-semibold text-[rgb(var(--foreground))] md:text-lg max-md:text-[15px] max-md:leading-snug">{t('about.bento.base_value')}</p>
                {/* Only the coordinates are monospace and left-to-right; the
                    sentence after them follows the page's language and face. */}
                <p className="text-sm max-md:text-xs text-[rgb(var(--muted-foreground))] mt-1">
                  <span className="font-mono max-md:block" dir="ltr">31.2°N 29.9°E</span>
                  <span className="max-md:hidden">{' · '}</span>
                  {t('about.bento.base_meta')}
                </p>
                {/* His local time and the sky over the city; tints the section. */}
                <AlexandriaSky />
              </Cell>
            </div>
          </div>

          {/* Core stack: eight lit plates in a row (four across on phones). */}
          <Cell index={4} className="ab-stack">
            <CellLabel icon={<FaLayerGroup />}>{t('about.bento.stack_title')}</CellLabel>
            <ul className="ab-stack-grid">
              {CORE_STACK.map((tech) => (
                <li key={tech} className="ab-tech">
                  <span aria-hidden="true" className="ab-tech-icon">{getTechIcon(tech)}</span>
                  <span dir="ltr">{tech}</span>
                </li>
              ))}
            </ul>
          </Cell>
        </div>
      </div>
    </section>
  );
};

export default About;
