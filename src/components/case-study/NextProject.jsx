'use client';
import { useTranslation } from 'react-i18next';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import DeviceFrame, { frameKind, hostOf } from '../DeviceFrame';
import Reveal from '../Reveal';
import { useTilt } from '../../lib/use-tilt';
import { CASE_STUDIES } from '../../lib/case-studies';

/**
 * The finale: the next case study as one large card that leans towards the
 * pointer, its cover standing off the card in the same frame the lists use,
 * and under it a quiet link to the previous one. The archive stays a loop,
 * in the order the routes hand over (`nav`, registry order, wrapping).
 *
 * The whole card is one link whose text is what it always was: "Next case
 * study" and the project's name. The cover is decoration here (empty alt),
 * and it carries the next page's `cover-<slug>` view-transition name, so it
 * travels into that page's opening stage.
 *
 * `nav`: { prev: { slug, name }, next: { slug, name, tag? } }. `tag` is the
 * next study's own short label; without one the card shows its industry.
 */
const NextProject = ({ nav, home }) => {
  const { t, i18n } = useTranslation();
  const rtl = i18n.language === 'ar';
  const ref = useTilt({ ease: 0.1 });
  const Back = rtl ? FaArrowRight : FaArrowLeft;
  const Forward = rtl ? FaArrowLeft : FaArrowRight;
  const next = CASE_STUDIES[nav.next.slug];
  const nextHost = next ? hostOf(next.appStoreUrl ? null : next.liveUrl) : '';
  const tag = nav.next.tag || (next?.industry ? t(`projects.industries.${next.industry}`) : '');

  return (
    <nav className="container mx-auto px-5 sm:px-6 max-w-6xl pb-20 max-md:pb-8" aria-label={t('case_studies.label')}>
      <Reveal y={28}>
        <a ref={ref} href={`${home}/case-study/${nav.next.slug}`} className="cs-next stage-3d group rounded-[1.75rem] max-md:rounded-[var(--radius-card)]">
          <div className="cs-next-surface grid md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] items-center gap-8 lg:gap-14 p-8 lg:p-14 max-md:p-5 max-md:gap-6 text-start">
            <div className="max-md:order-2">
              <p className="mb-4 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] rtl:tracking-normal rtl:text-xs text-[rgb(var(--accent))] max-md:mb-3 max-md:text-xs max-md:tracking-[0.14em]">
                {t('case_studies.next')}
              </p>
              <p className="font-display font-bold tracking-tight text-4xl lg:text-[3.25rem] leading-[1.05] rtl:leading-[1.35] text-[rgb(var(--foreground))] max-md:text-[1.75rem] max-md:leading-[1.15]">
                {nav.next.name}
              </p>
              {tag && (
                <p className="mt-5 max-md:mt-3">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold text-[rgb(var(--muted-foreground))] border border-[rgb(var(--border-control))]/50">
                    {tag}
                  </span>
                </p>
              )}
              <p aria-hidden="true" className="mt-8 max-md:mt-5 inline-flex items-center gap-3 text-sm font-semibold text-[rgb(var(--foreground))]">
                <span className="inline-flex items-center justify-center size-11 rounded-full bg-[rgb(var(--accent))] text-[rgb(var(--accent-contrast))]">
                  <Forward className="cs-next-arrow text-sm" />
                </span>
                {t('projects.modal.case_study')}
              </p>
            </div>
            {next && (
              <div className={`cs-next-cover max-md:order-1 ${nextHost ? '' : 'cs-nohost'}`}>
                <DeviceFrame
                  src={next.image}
                  alt=""
                  kind={frameKind(next.image, next.mockups)}
                  host={nextHost}
                  // Six elevenths of the 1104px card less its padding.
                  sizes="(min-width: 1152px) 530px, (min-width: 768px) 48vw, calc(100vw - 82px)"
                  style={{ viewTransitionName: `cover-${nav.next.slug}` }}
                />
              </div>
            )}
          </div>
        </a>
      </Reveal>

      <Reveal y={16} className="mt-4 max-md:mt-3">
        <a
          href={`${home}/case-study/${nav.prev.slug}`}
          className="press group inline-flex max-md:flex items-center gap-4 min-h-14 px-5 rounded-2xl border border-[rgb(var(--border))]/60 hover:border-[rgb(var(--primary))]/40 transition-colors text-start m-card max-md:py-4!">
          <Back aria-hidden="true" className="shrink-0 text-xs text-[rgb(var(--muted-foreground))]" />
          <span>
            <span className="block text-[11px] font-bold uppercase tracking-[0.2em] rtl:tracking-normal rtl:text-xs text-[rgb(var(--muted-foreground))] max-md:text-xs max-md:tracking-[0.14em]">
              {t('case_studies.previous')}
            </span>
            <span className="block font-display font-bold text-[rgb(var(--foreground))] group-hover:text-[rgb(var(--primary))] transition-colors">
              {nav.prev.name}
            </span>
          </span>
        </a>
      </Reveal>
    </nav>
  );
};

export default NextProject;
