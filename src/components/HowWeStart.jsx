'use client';
import { useTranslation } from 'react-i18next';
import { FaLifeRing, FaArrowRight, FaArrowLeft } from 'react-icons/fa';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import ProcessSteps from './ProcessSteps';

/**
 * "How we start", on the home page: the first three steps of the delivery
 * process (the full six are on /services), and beside them a way in for the
 * visitor whose project already exists and is stuck: the /rescue page.
 */
const HowWeStart = () => {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language === 'ar';
  const home = isArabic ? '/ar' : '';
  const Arrow = isArabic ? FaArrowLeft : FaArrowRight;

  return (
    <section id="how-we-start" className="m-section sec-plane relative text-start" data-plane="floor">
      <div className="shell relative z-10">
        <SectionHeading
          eyebrow={t('mHome.eyebrow.process')}
          title={t('start.title')}
          subtitle={t('start.subtitle')}
        />

        <ProcessSteps count={3} className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5" />
        <a
          href={`${home}/services#process`}
          className="inline-flex items-center gap-2 min-h-[44px] mt-3 max-md:mt-2 max-md:ms-14 text-sm font-semibold text-[rgb(var(--primary))] hover:underline underline-offset-4">
          {t('start.full_process')}
          <Arrow aria-hidden="true" className="text-xs" />
        </a>

        {/* The rescue teaser: a different starting point, so a door of its
            own. The whole card is the link (the button's ::after covers it).
            Beside the copy, a small grid of the brand's modules that sits
            knocked out of line and settles into place when the card comes on
            screen: a stuck project, put right (`.rescue-door`). */}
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
            <h3 className="font-display text-2xl md:text-[1.75rem] font-bold leading-snug text-[rgb(var(--foreground))] mb-2 type-h3">
              {t('start.rescue_title')}
            </h3>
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
      </div>
    </section>
  );
};

export default HowWeStart;
