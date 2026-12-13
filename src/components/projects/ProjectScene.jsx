'use client';
import { useCallback, useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { useTranslation } from 'react-i18next';
import Reveal from '../Reveal';
import DeviceFrame, { frameKind, hostOf } from '../DeviceFrame';
import ProjectKindLabel from '../ProjectKindLabel';
import ProjectReactions from '../engage/ProjectReactions';
import { useTilt } from '../../lib/use-tilt';
import { useViewProgress } from '../../lib/use-view-progress';
import { TechMark } from './tech';
import {
  IndexChip,
  M_FLUSH_FRAME,
  PHONE_SHOT,
  SHORT_LABEL,
  WIDE_SHOT,
  secondaryLink,
  trackCaseStudy,
  trackSecondary,
} from './shared';

// Loads nothing and shows nothing until a scene is being looked at.
const FramePreview = dynamic(() => import('../FramePreview'), { ssr: false });

/**
 * The widths the three screens of a scene are drawn at, for next/image
 * (measured at 1440, 1280, 1150, 1023, 900 and 390: the page column steps
 * with the breakpoints, so each range has one width). The cover and the
 * walk-through over it ask for the same files.
 *
 * - cover: 85% of the stage, which is 8 of 12 columns of the 1152px column
 *   from 1280, 7 of 12 of the 976px column from 1024, then the full 720px
 *   container; on phones the screen is flush to the card, so the viewport
 *   less the gutters and the card's edge.
 * - back: 60% of the cover's stage, never drawn on phones (so never fetched).
 * - phone: 17.5% of the stage; 21% of the card on phones.
 */
export const SCENE_SIZES = {
  cover: '(min-width: 1280px) 640px, (min-width: 1024px) 470px, (min-width: 768px) 610px, calc(100vw - 42px)',
  back: '(min-width: 1280px) 425px, (min-width: 1024px) 312px, (min-width: 768px) 406px, 1px',
  phone: '(min-width: 1280px) 131px, (min-width: 1024px) 95px, (min-width: 768px) 125px, 18vw',
};

/**
 * One featured project as a scene: its real screens composed in depth
 * beside the copy.
 *
 * The stage holds up to three layers of the project's own captures: a
 * second screen standing behind, the cover in its browser frame, and the
 * phone view in front, overlapping the cover's corner. The stage turns with
 * the pointer anywhere over the scene (useTilt; the phone's own tilt on
 * Android), each layer sliding by its depth, and it arrives with the scroll:
 * tipped back and far while the row enters, flat and near by the time it
 * reaches the middle of the viewport. The oversized numeral and the copy
 * drift at their own rates. All of it is CSS ("v3:projects" in globals.css):
 * the scroll motion is bound to a view timeline, so the server HTML is the
 * finished row, at rest, and nothing here waits for an animation engine.
 *
 * Below 768px the scene is one card (.m-card-flush): the cover flush at the
 * top with the phone view peeking over its corner, then the copy and an
 * equal-width pair of actions.
 *
 * Props
 * - `project`: an entry of Projects.jsx's list (with `back` and `phone`).
 * - `index`: its place in the run; odd rows mirror the composition.
 * - `headingAs`: h3 on the home page, h2 on /work.
 * - `eager` / `rise`: the first row of /work, which is that page's largest
 *   paint: its cover is preloaded and it rises in from the first frame with
 *   no scroll settle (it is already on screen).
 * - `clamp`: three lines of description on phones (the home page).
 * - `waitForScroll`: the home page asks for reaction counts after a scroll.
 */
const ProjectScene = ({
  project,
  index,
  isArabic,
  headingAs: RowHeading = 'h3',
  eager = false,
  rise = false,
  clamp = false,
  waitForScroll = false,
}) => {
  const { t } = useTranslation();
  const flip = index % 2 === 1;
  const caseStudyHref = `${isArabic ? '/ar' : ''}${project.caseStudy}`;
  const secondary = secondaryLink(project);
  const placement = 'row';
  const kind = frameKind(project.image, project.mockups);
  const host = hostOf(project.live);
  // A phone-framed cover stands alone: it is already the phone view.
  const back = kind === 'phone' ? null : project.back;
  const phone = kind === 'phone' ? null : project.phone;
  const settle = !rise;

  // One element takes both the pointer's tilt and, where the browser has no
  // view timelines, the scroll position.
  const tilt = useTilt({ ease: 0.1 });
  const view = useViewProgress({ enabled: settle });
  const setScene = useCallback(
    (node) => {
      tilt.current = node;
      view.current = node;
    },
    [tilt, view],
  );

  // The two satellites are decoration, and the browser's own lazy-loading
  // would fetch them (for several rows at once) while the page is still
  // loading, in competition with the text and the cover that matter. Their
  // pictures are held until the page has loaded and the row is within a
  // screen or so of the viewport (the row already on screen: until the load).
  const [near, setNear] = useState(false);
  useEffect(() => {
    const node = tilt.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setNear(true);
      return undefined;
    }
    let observer;
    const start = () => {
      if (rise) {
        setNear(true);
        return;
      }
      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          setNear(true);
          observer.disconnect();
        },
        { rootMargin: '700px 0px' },
      );
      observer.observe(node);
    };
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });
    return () => {
      window.removeEventListener('load', start);
      observer?.disconnect();
    };
  }, [rise, tilt]);

  return (
    // The first row of /work is the page's largest paint: it rises in from the
    // first frame instead of waiting, transparent, for the scroll observer.
    // The pre-paint script (RootDocument) stamps `data-rendered` on the later
    // rows before React hydrates them: an attribute React did not render, and
    // is told here not to report.
    <Reveal as="article" y={32} duration={0.55} rise={rise} className="group" suppressHydrationWarning>
      <div
        ref={setScene}
        className="pj-scene"
        data-settle={settle ? '' : undefined}
        data-flip={flip ? '' : undefined}
        data-solo={!back && !phone ? '' : undefined}>
        <div className="pj-scene-grid grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center max-md:gap-0 m-card-flush">
          {/* The screens: the larger share of the row from 1280 up. */}
          <div className={`lg:col-span-7 xl:col-span-8 min-w-0 ${flip ? 'lg:order-2' : ''}`}>
            <div className="pj-scene-stage">
              <div className="pj-scene-settle">
                {/* A pointer shortcut to the case study; kept out of the tab
                    order and the accessibility tree, since the "Case study"
                    link below is the same destination with a name. */}
                <a
                  href={caseStudyHref}
                  onClick={() => trackCaseStudy(project, 'row_screen')}
                  tabIndex={-1}
                  aria-hidden="true"
                  className="pj-scene-plane tilt-surface max-md:transition-opacity max-md:active:opacity-80">
                  {back && (
                    <div className="pj-scene-back">
                      <DeviceFrame
                        src={back}
                        alt=""
                        kind={frameKind(back, project.mockups)}
                        host={host}
                        ratio="natural"
                        meta={WIDE_SHOT}
                        sizes={SCENE_SIZES.back}
                        hold={!near}
                      />
                    </div>
                  )}
                  <div className="pj-scene-main">
                    <DeviceFrame
                      src={project.image}
                      alt={project.title}
                      kind={kind}
                      host={host}
                      sizes={SCENE_SIZES.cover}
                      // The first row is the LCP element: fetched with the
                      // document instead of waiting for lazy-load to discover it.
                      preload={eager}
                      glare
                      style={{ viewTransitionName: `cover-${project.slug}` }}
                      className={`transition-colors duration-300 group-hover:border-[rgb(var(--primary))]/40 ${M_FLUSH_FRAME}`}
                      // The project's other screens, walked through while the
                      // row is being looked at (FramePreview). Phone-framed
                      // covers keep still.
                      overlay={kind !== 'phone' && <FramePreview screens={project.screens} sizes={SCENE_SIZES.cover} />}
                    />
                  </div>
                  {phone && (
                    <div className="pj-scene-phone">
                      <DeviceFrame src={phone} alt="" kind="phone" ratio="natural" meta={PHONE_SHOT} sizes={SCENE_SIZES.phone} hold={!near} />
                    </div>
                  )}
                </a>
              </div>
            </div>
          </div>

          {/* Copy */}
          <div className={`pj-scene-copy lg:col-span-5 xl:col-span-4 min-w-0 text-start max-md:p-5 ${flip ? 'lg:order-1' : ''}`}>
            {/* The block follows the page direction (start side in Arabic
                too); only the digits themselves are marked left-to-right. On
                phones a small solid chip replaces the outline numeral. */}
            <p aria-hidden="true" className="pj-scene-numeral max-md:hidden font-display font-bold text-outline select-none">
              <span dir="ltr">{String(index + 1).padStart(2, '0')}</span>
            </p>
            <div className="pj-scene-text relative">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <IndexChip n={index + 1} className="md:hidden" />
                {project.impact && (
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[rgb(var(--muted))]/40 text-[rgb(var(--muted-foreground))] border border-[rgb(var(--border))]">
                    {project.impact}
                  </span>
                )}
                {/* Featured rows are client work today; the label keeps it honest if that changes. */}
                <ProjectKindLabel kind={project.kind} />
              </div>
              <RowHeading
                id={`row-title-${project.slug}`}
                className="font-display text-2xl md:text-3xl font-bold text-balance text-[rgb(var(--foreground))] mb-3 leading-tight max-md:text-[1.375rem] max-md:leading-[1.3] max-md:mb-2 rtl:leading-[1.45] max-md:rtl:leading-[1.6]">
                {project.title}
              </RowHeading>
              <p className={`text-[rgb(var(--muted-foreground))] leading-relaxed mb-5 max-md:mb-4 ${clamp ? 'max-md:line-clamp-3' : ''}`}>
                {project.description}
              </p>
              <div className="flex flex-wrap items-center gap-3 mb-6 text-lg max-md:mb-5">
                {project.tags.slice(0, 6).map((tech) => (
                  <TechMark key={tech} tech={tech} />
                ))}
              </div>
              {/* Reactions: a quiet row of their own, not a third route out. */}
              <ProjectReactions
                slug={project.slug}
                title={project.title}
                describedBy={`row-title-${project.slug}`}
                waitForScroll={waitForScroll}
                className="-mt-3 mb-4 max-md:-mt-2"
              />
              {/* Two routes out. On phones they are an equal-width pair, the
                  case study filled as the primary. */}
              <div className={`flex flex-wrap gap-3 max-md:grid ${secondary ? 'max-md:grid-cols-2' : 'max-md:grid-cols-1'}`}>
                <a
                  href={caseStudyHref}
                  onClick={() => trackCaseStudy(project, placement)}
                  className="press group/cta inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl font-semibold text-sm bg-[rgb(var(--primary))]/10 text-[rgb(var(--primary))] border border-[rgb(var(--primary))]/30 hover:bg-[rgb(var(--primary))]/20 hover:border-[rgb(var(--primary))]/60 transition-colors max-md:justify-center max-md:min-h-12 max-md:px-3 max-md:rounded-[var(--radius-btn,0.875rem)] max-md:bg-[rgb(var(--accent))] max-md:text-[rgb(var(--accent-contrast))] max-md:border-transparent">
                  <span className="md:hidden">{t('mPages.case_study_short')}</span>
                  <span className="max-md:hidden">{t('projects.modal.case_study')}</span>
                  {/* Every row has these controls: the project name makes each
                      one distinct in a links list. */}
                  <span className="sr-only">: {project.title}</span>
                  <svg aria-hidden="true" viewBox="0 0 16 16" className="max-md:hidden size-3.5 rtl:-scale-x-100 transition-transform duration-300 group-hover/cta:translate-x-0.5 rtl:group-hover/cta:-translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 8h10M9 4l4 4-4 4" />
                  </svg>
                </a>
                {secondary && (
                  <a
                    href={secondary.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackSecondary(project, secondary, placement)}
                    className="press inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl font-semibold text-sm border border-[rgb(var(--border-control))] text-[rgb(var(--foreground))] hover:border-[rgb(var(--primary))] hover:text-[rgb(var(--primary))] transition-colors max-md:justify-center max-md:min-h-12 max-md:px-3 max-md:rounded-[var(--radius-btn,0.875rem)]">
                    <secondary.Icon aria-hidden="true" className="text-xs shrink-0" />
                    <span className="md:hidden">{t(SHORT_LABEL[secondary.type])}</span>
                    <span className="max-md:hidden">{t(secondary.label)}</span>
                    <span className="sr-only">: {project.title}</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
};

export default ProjectScene;
