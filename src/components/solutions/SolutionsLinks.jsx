'use client';
import { useTranslation } from 'react-i18next';
import { FaArrowRight, FaArrowLeft } from 'react-icons/fa';
import Reveal from '../Reveal';
import { revealDelay } from '../../lib/motion';
import { SOLUTION_LINKS } from '../../lib/solution-links';

/**
 * "What clients ask me to build", on /services: the solution pages as three
 * compact links under the service cards, and the way to their index. The
 * services say what Belal does in his terms; these name a finished thing in
 * the client's, each with a page that shows it built.
 */
const SolutionsLinks = () => {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language === 'ar';
  const home = isArabic ? '/ar' : '';
  const Arrow = isArabic ? FaArrowLeft : FaArrowRight;

  return (
    <div id="solutions" className="mt-12 max-md:mt-8 max-w-6xl mx-auto scroll-mt-24 text-start">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-1 mb-5 max-md:mb-4">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[rgb(var(--foreground))] type-h3">
            {t('v4_solutions.services.title')}
          </h2>
          <p className="mt-1 text-sm text-[rgb(var(--muted-foreground))] type-small">{t('v4_solutions.services.subtitle')}</p>
        </div>
        <a
          href={`${home}/solutions`}
          className="press inline-flex items-center gap-2 min-h-11 text-sm font-semibold text-[rgb(var(--primary))] hover:underline underline-offset-4">
          {t('v4_solutions.services.all')}
          <Arrow aria-hidden="true" className="text-xs" />
        </a>
      </div>
      <ul className="sol-links">
        {SOLUTION_LINKS.map((link, index) => (
          <Reveal as="li" y={16} delay={revealDelay(index)} key={link.key}>
            <a
              href={`${home}${link.path}`}
              className="sol-card press group flex items-center justify-between gap-4 h-full min-h-[60px] px-5 py-4 rounded-2xl glass-card m-card border border-[rgb(var(--border))]/60 font-semibold text-[rgb(var(--foreground))] hover:text-[rgb(var(--primary))] transition-colors">
              <span className="leading-snug rtl:leading-[1.6]">{t(`v4_solutions.pages.${link.key}.name`)}</span>
              <Arrow aria-hidden="true" className="sol-card-arrow shrink-0 text-xs text-[rgb(var(--primary))]" />
            </a>
          </Reveal>
        ))}
      </ul>
    </div>
  );
};

export default SolutionsLinks;
