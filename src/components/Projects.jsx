"use client";
import { useState, useEffect, useMemo, useRef } from 'react';
import { m, AnimatePresence } from 'framer-motion';
import { FaSearch } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';
import dynamic from 'next/dynamic';
import Reveal from './Reveal';
import { CASE_STUDIES, CASE_STUDY_SLUGS, INDUSTRIES } from '../lib/case-studies';
import { asArray } from '../lib/as-array';
import SectionHeading from './SectionHeading';
import ProjectScene from './projects/ProjectScene';
import ProjectCard from './projects/ProjectCard';
import ArchiveWall from './projects/ArchiveWall';
import { galleryParts } from './projects/shared';

// Only needed once a card is opened, so it stays out of the first load.
const ProjectModal = dynamic(() => import('./ProjectModal'), { ssr: false });

// The pieces of the showcase live in ./projects; these names are re-exported
// for the modules that have always imported them from here (About, CaseStudy,
// PlatformSuite).
export { TECH_ICONS, getTechIcon } from './projects/tech';
export { secondaryLink, trackCaseStudy, trackSecondary, IndexChip } from './projects/shared';

/**
 * One Django LMS engine deployed under several brands — each client gets its own
 * visual identity while sharing accreditation, payments and certification logic.
 * Single source of truth: consumed by ProjectModal and the PlatformSuite section.
 */
export const LMS_SUITE = {
  key: 'lms_suite',
  members: [
    {
      slug: 'injaz',
      name: 'Injaz',
      url: 'https://lms-injaz.com/',
      image: '/covers/injaz.webp',
      accent: 'rgb(var(--accent))',
    },
    {
      slug: 'hcholding',
      name: 'HC Holding',
      url: 'https://lms-hcholding.org/',
      image: '/covers/hcholding.webp',
      accent: 'rgb(var(--success))',
    },
    {
      slug: 'mada',
      name: 'Mada Education',
      url: 'https://mada-education.com/',
      image: '/covers/mada.webp',
      accent: 'rgb(var(--accent-hover))',
    },
  ],
};

/**
 * The featured run is editorial, not chronological: the two projects that
 * should be read first, then the strongest work that is actually running in
 * production. The home page shows the first four of these, so the order here
 * decides what most visitors ever see. Anything featured but unlisted sorts
 * to the end rather than jumping to the front.
 */
const FEATURED_ORDER = [
  'indstrz',
  'oxgym',
  'medicta',
  'bilqalam',
  'critical',
  'idrar',
  'coach-nasser',
  'injaz',
  'opptmakers',
  'toyo228',
  'uduipa',
  'profleet',
  'motors',
];

/**
 * The order of the full archive grid, which is editorial too and differs from
 * the registry order (that one drives previous/next between case studies).
 * A project missing from this list sorts to the end, so a new registry entry
 * shows up without touching this file.
 */
const ARCHIVE_ORDER = [
  'opptmakers', 'opptmakers-platforms', 'opptmakers-portals', 'opptmakers-apps',
  'opptmakers-website', 'bilqalam', 'medicta', 'critical',
  'idrar', 'coach-nasser', 'toyo228',
  'injaz', 'hcholding', 'mada', 'mutlq', 'indstrz', 'sonomedix', 'kmbc',
  'rabzan', 'manqla', 'sems', 'nextstop', 'quotemate', 'dmagni', 'cme',
  'dpms', 'motors', 'uduipa', 'waferlee', 'baserah', 'sf_portal', 'journal',
  'oxgym', 'profleet', 'clinic', 'orca', 'amarna', 'inventory', 'cinemascore',
  'movieweb', 'hms_odoo', 'bookstore', 'library', 'alva_ai',
];

const rankIn = (order) => (slug) => {
  const index = order.indexOf(slug);
  return index === -1 ? Number.MAX_SAFE_INTEGER : index;
};
const archiveRank = rankIn(ARCHIVE_ORDER);
const byArchiveOrder = (a, b) => archiveRank(a.slug) - archiveRank(b.slug);

const LMS_SUITE_SLUGS = new Set(LMS_SUITE.members.map((member) => member.slug));

const featuredRank = (slug) => {
  const index = FEATURED_ORDER.indexOf(slug);
  return index === -1 ? Number.MAX_SAFE_INTEGER : index;
};

const byFeaturedOrder = (a, b) => featuredRank(a.slug) - featuredRank(b.slug);

// Grid pages render in steps of this size; a sentinel near the bottom of the
// grid loads the next step, so 30+ cards never mount (or decode images) at once.
const GRID_PAGE_SIZE = 12;

const scrollBehavior = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';

/**
 * variant="home": the four flagship scenes, then the wall of every other
 * project's cover and one call to action into /work; no filters, search or
 * grid. variant="full" (default) is the complete archive experience used on
 * /work: the featured scenes, or the filtered grid of cards and its sheet.
 *
 * The pieces are in ./projects: ProjectScene (a featured row), ArchiveWall
 * (the breadth, home only) and ProjectCard (the grid).
 */
const Projects = ({ variant = 'full' }) => {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language === 'ar';
  const isHome = variant === 'home';
  const Heading = isHome ? 'h2' : 'h1';
  const itemHeading = isHome ? 'h3' : 'h2';
  const [industry, setIndustry] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);
  const [showArchive, setShowArchive] = useState(false);
  const [gridLimit, setGridLimit] = useState(GRID_PAGE_SIZE);
  const sentinelRef = useRef(null);
  const resultsRef = useRef(null);
  // Set when the archive toggle opens the full grid, so focus can follow the
  // content instead of staying on a button now 38 cards further down.
  const focusResultsRef = useRef(false);
  const searchRef = useRef(null);
  const railRef = useRef(null);
  // True once a ?industry= link has been applied (or found absent); until
  // then the results are hidden (see IndustryLinkGuard).
  const [linkResolved, setLinkResolved] = useState(false);

  // A new filter, search or archive toggle starts the grid from page one again.
  useEffect(() => {
    setGridLimit(GRID_PAGE_SIZE);
  }, [industry, searchTerm, showArchive]);

  // Lock scroll when modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [selectedProject]);

  // A filter can be linked to: /work?industry=healthcare opens on it, and
  // choosing one updates the address (replaceState: no history entry per
  // click). Read after hydration, so the prerendered page stays static and
  // unfiltered; IndustryLinkGuard keeps the results hidden until the filter
  // has been applied here, so the featured rows do not flash first.
  useEffect(() => {
    if (isHome) return;
    const wanted = new URLSearchParams(window.location.search).get('industry');
    if (INDUSTRIES.includes(wanted)) setIndustry(wanted);
    // Only a ?industry= link has anything to resolve (the guard hid the
    // results for it). Setting this on every visit re-rendered the whole
    // archive once more, straight after hydration, for nothing.
    if (wanted !== null) setLinkResolved(true);
  }, [isHome]);

  // Runs after the commit that rendered the filtered grid, so the results
  // are shown already filtered.
  useEffect(() => {
    if (linkResolved) document.documentElement.removeAttribute('data-industry-link');
  }, [linkResolved]);

  const chooseIndustry = (id) => {
    setIndustry(id);
    const url = new URL(window.location.href);
    if (id === 'all') url.searchParams.delete('industry');
    else url.searchParams.set('industry', id);
    window.history.replaceState(window.history.state, '', url);
    // On a phone the chip rail sticks under the header once the list is
    // scrolled. A new filter then starts its list at the top, just under the
    // rail, instead of leaving the reader somewhere in the middle of it.
    const rail = railRef.current;
    if (!rail || !window.matchMedia('(max-width: 767.98px)').matches) return;
    requestAnimationFrame(() => {
      const results = document.getElementById('project-results');
      if (!results) return;
      const railBottom = rail.getBoundingClientRect().bottom;
      const top = results.getBoundingClientRect().top;
      if (top < railBottom) window.scrollBy({ top: top - railBottom - 12, behavior: scrollBehavior() });
    });
  };

  // Keeps the chosen chip in view inside the rail (a ?industry= link can
  // open on one that starts off screen). Horizontal only: measured from the
  // boxes, so it is the same in both directions.
  useEffect(() => {
    const rail = railRef.current;
    const chip = rail?.querySelector('[aria-pressed="true"]');
    if (!rail || !chip || rail.scrollWidth <= rail.clientWidth) return;
    const box = rail.getBoundingClientRect();
    const own = chip.getBoundingClientRect();
    const pad = 20;
    const shift =
      own.left < box.left + pad ? own.left - box.left - pad
        : own.right > box.right - pad ? own.right - box.right + pad
          : 0;
    if (shift) rail.scrollBy({ left: shift, behavior: scrollBehavior() });
  }, [industry]);

  // The empty state's way out: everything back to the default view, and
  // focus to the search, since the button that was pressed disappears.
  const clearFilters = () => {
    chooseIndustry('all');
    setSearchTerm('');
    searchRef.current?.focus();
  };

  // Every card is derived from the case-study registry: slug, cover, stack,
  // links, industry and featured flag are typed once, in
  // src/lib/case-studies.js, and only the wording comes from the locale
  // bundle. The cards used to carry their own copy of those facts, and 12
  // stacks and one live URL had drifted from the registry.
  const projectsData = useMemo(
    () =>
      CASE_STUDY_SLUGS.map((slug) => {
        const { image, mockups, gallery, stack, liveUrl, appStoreUrl, github, industry: sector, featured, kind } = CASE_STUDIES[slug];
        return {
          slug,
          featured: Boolean(featured),
          title: t(`projects.items.${slug}.title`),
          impact: t(`projects.items.${slug}.impact`, { defaultValue: '' }),
          description: t(`projects.items.${slug}.desc`),
          features: asArray(t(`projects.items.${slug}.features`, { returnObjects: true })),
          image,
          mockups: mockups ?? [],
          // What a scene composes with: `screens` (the wide captures the
          // cover walks through), `back` and `phone`.
          ...galleryParts(gallery),
          tags: stack,
          // null, not a '#' placeholder, when there is nothing to link to.
          live: liveUrl ?? null,
          appStore: appStoreUrl ?? null,
          github: github ?? null,
          industry: sector,
          kind,
          caseStudy: `/case-study/${slug}`,
          ...(LMS_SUITE_SLUGS.has(slug) && { suite: LMS_SUITE }),
        };
      }).sort(byArchiveOrder),
    [t],
  );

  // Industry buttons, each with how many projects it holds. "All" has no
  // count: unfiltered, /work shows the featured rows, not all 38, and the
  // archive toggle below already says how many there are in total.
  const industries = [
    { id: 'all', count: null },
    ...INDUSTRIES.map((id) => ({ id, count: projectsData.filter((project) => project.industry === id).length })),
  ];

  // The search also reads the stack, which is where the old Full Stack /
  // Frontend / Backend buttons went: "Django" or "React Native" still finds
  // the work, without a row of buttons that only meant something to developers.
  const query = searchTerm.trim().toLowerCase();
  const filteredProjects = projectsData.filter((project) => {
    const matchesFilter = industry === 'all' || project.industry === industry;
    const matchesSearch =
      !query ||
      project.title.toLowerCase().includes(query) ||
      project.description.toLowerCase().includes(query) ||
      project.tags.some((tech) => tech.toLowerCase().includes(query));
    return matchesFilter && matchesSearch;
  });

  // The default view curates the strongest work; filtering or searching always
  // looks through the complete archive so nothing becomes unreachable.
  const isDefaultView = industry === 'all' && query === '';
  const visibleProjects = isHome
    ? projectsData.filter((project) => project.featured).sort(byFeaturedOrder).slice(0, 4)
    : isDefaultView && !showArchive
      ? filteredProjects.filter((project) => project.featured).sort(byFeaturedOrder)
      : filteredProjects;

  const isGridView = !isHome && !(isDefaultView && !showArchive);
  const gridProjects = isGridView
    ? visibleProjects.slice(0, gridLimit)
    : visibleProjects;
  const hasMoreGrid = isGridView && visibleProjects.length > gridLimit;

  useEffect(() => {
    if (!showArchive || !focusResultsRef.current) return;
    // Opened by a tap or a click, focus still moves to the first card, but
    // without the keyboard ring (it drew an orange frame round the card on
    // phones); by keyboard the ring shows as usual.
    const byPointer = focusResultsRef.current === 'pointer';
    focusResultsRef.current = false;
    resultsRef.current?.querySelector('button')?.focus(byPointer ? { focusVisible: false } : undefined);
  }, [showArchive]);

  // Load the next grid page when the sentinel scrolls near the viewport.
  // Re-observes after every page load: the re-render can replace the sentinel
  // node, and an observer on a detached node never fires again.
  useEffect(() => {
    // Without an observer the sentinel is still a button that loads the next page.
    if (!hasMoreGrid || !sentinelRef.current || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setGridLimit((prev) => prev + GRID_PAGE_SIZE);
        }
      },
      { rootMargin: '600px 0px' },
    );
    observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, [hasMoreGrid, gridLimit]);

  return (
    <section id="projects" className={`py-20 relative ${isHome ? 'max-md:py-14' : 'min-h-screen max-md:pt-0 max-md:pb-14'}`}>
      <div className="container mx-auto px-6 max-sm:px-5 relative z-10">
        {/* On /work this is the top of the page and its h1, so it moves from
            the first paint without a fade; on the home page it is a section
            heading and a scroll reveal. */}
        <SectionHeading
          as={Heading}
          rise={!isHome}
          className="max-w-6xl mx-auto"
          eyebrow={t(isHome ? 'mPages.eyebrow.featured' : 'mPages.eyebrow.work')}
          title={t(isHome ? 'projects.title' : 'projects.archive_title')}
          subtitle={t('projects.subtitle')}
        />

        {/* Industry filter and search. From 768 up the industries are
            toggle buttons that wrap onto a second line rather than scroll off
            it, and the search sits at the end of the row from lg up. Below
            768 the search comes first and the same buttons become a rail of
            chips that sticks under the header while the list scrolls: the
            wrapper is `display: contents` there, so the rail's sticky box is
            the whole section, not this block. */}
        {!isHome && (
        <Reveal y={20} duration={0.5} delay={0.2} immediate
          className="mb-12 flex flex-col lg:flex-row gap-4 lg:gap-8 lg:items-start lg:justify-between max-w-6xl mx-auto max-md:contents">
          {/* Search */}
          <div className="relative w-full lg:w-72 shrink-0 md:order-last max-md:mb-3">
            <FaSearch aria-hidden="true" className="md:hidden pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-sm text-[rgb(var(--muted-foreground))]" />
            {/* 16px text: anything smaller makes iOS zoom the page on focus. */}
            <input
              ref={searchRef}
              type="search"
              aria-label={t('a11y.search_projects')}
              aria-controls="project-results"
              placeholder={t('projects.search_placeholder')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full min-h-[44px] px-5 py-2.5 rounded-full bg-[rgb(var(--background))] border border-[rgb(var(--border-control))] focus:border-[rgb(var(--primary))] focus:ring-1 focus:ring-[rgb(var(--primary))]/50 outline-none transition-all shadow-sm text-base text-[rgb(var(--foreground))] max-md:min-h-12 max-md:ps-10 max-md:bg-[rgb(var(--surface))] max-md:border-[rgb(var(--border-subtle))]"
            />
          </div>

          {/* The rail's backdrop runs edge to edge under the sticky header,
              a solid fill with a hairline (no blur: the header and the tab
              bar already blur); the chips scroll inside it, faded at both
              ends. */}
          <div className="md:contents max-md:sticky max-md:z-20 max-md:top-[var(--header-h)] max-md:-mx-5 sm:max-md:-mx-6 max-md:mb-5 max-md:bg-[rgb(var(--background))] max-md:border-b max-md:border-[rgb(var(--border-subtle))] max-md:transition-transform max-md:duration-[260ms] max-md:ease-[var(--ease-out)] motion-safe:max-md:[html[data-header=hidden]:not([data-menu-open]):not([data-sheet-open])_&]:-translate-y-[var(--header-h)]">
            <div
              ref={railRef}
              role="group"
              aria-label={t('a11y.filter_projects')}
              className="flex md:flex-wrap gap-2 max-md:overflow-x-auto max-md:overscroll-x-contain max-md:snap-x max-md:snap-proximity max-md:px-5 sm:max-md:px-6 max-md:scroll-px-5 max-md:py-2.5 max-md:[scrollbar-width:none] max-md:[&::-webkit-scrollbar]:hidden max-md:[mask-image:linear-gradient(to_right,transparent,black_14px,black_calc(100%-14px),transparent)]">
              {industries.map(({ id, count }) => {
                const active = industry === id;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => chooseIndustry(id)}
                    className={`press relative shrink-0 snap-start inline-flex items-center gap-2 min-h-[44px] rounded-full text-sm font-medium border whitespace-nowrap transition-[color,border-color,background-color] duration-200 ${
                      count === null ? 'px-5' : 'ps-4 pe-2.5'
                    } ${
                      active
                        ? 'border-transparent text-[rgb(var(--accent-contrast))]'
                        : 'border-[rgb(var(--border))] text-[rgb(var(--muted-foreground))] hover:text-[rgb(var(--foreground))] hover:border-[rgb(var(--border-control))] hover:bg-[rgb(var(--muted))]/30 max-md:bg-[rgb(var(--surface))] max-md:border-[rgb(var(--border-subtle))] max-md:text-[rgb(var(--foreground))]'
                    }`}>
                    {/* The copper pill is one element shared by the buttons:
                        it slides from the old choice to the new one. */}
                    {active && (
                      <m.span
                        aria-hidden="true"
                        layoutId="activeFilter"
                        className="pj-filter-on absolute -inset-px rounded-full"
                        transition={{ type: 'spring', stiffness: 420, damping: 36, mass: 0.8 }}
                      />
                    )}
                    <span className="relative">{t(`projects.industries.${id}`)}</span>
                    {/* The count is a visual hint; the status line below
                        announces the result once a button is chosen. */}
                    {count !== null && (
                      <span
                        aria-hidden="true"
                        dir="ltr"
                        className={`relative inline-flex items-center justify-center min-w-6 h-6 px-1.5 rounded-full text-[11px] font-semibold tabular-nums transition-colors duration-200 ${
                          active ? 'bg-[rgb(var(--accent-contrast))]/10' : 'bg-[rgb(var(--muted))]/60 max-md:bg-[rgb(var(--background))]'
                        }`}>
                        {count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>
        )}

        {/* Announces what a filter or a search left on screen. */}
        {!isHome && (
          <p className="sr-only" role="status" aria-live="polite">
            {visibleProjects.length === 0
              ? t('projects.no_results')
              : t('a11y.projects_count', { count: visibleProjects.length })}
          </p>
        )}

        {isHome || (isDefaultView && !showArchive) ? (
          /* Curated view: one scene per flagship. */
          <div id="project-results" className="space-y-24 lg:space-y-32 max-w-6xl mx-auto max-md:space-y-4">
            {visibleProjects.map((project, index) => (
              <ProjectScene
                key={project.slug}
                project={project}
                index={index}
                isArabic={isArabic}
                headingAs={itemHeading}
                // The home page is a preview: three lines of description on
                // a phone; /work gives the whole paragraph.
                clamp={isHome}
                // The home page asks for reaction counts only after a scroll.
                waitForScroll={isHome}
                // On /work the first screen is the page's LCP element (measured
                // at 390 and 1440), so it alone is preloaded and rises
                // in without a fade. On the home page it is not: the hero
                // heading is the LCP at 390 and 1440 and the first row sits
                // below the fold, so preloading it would only compete with
                // the hero's fonts.
                eager={!isHome && index === 0}
                rise={!isHome && index === 0}
              />
            ))}
          </div>
        ) : (
          <>
          {/* The same 1152px column as the heading, filters and rows, so
              the grid no longer starts left of everything above it. */}
          <div id="project-results" ref={resultsRef} className="relative grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 max-md:gap-3 max-w-6xl mx-auto">
            {gridProjects.length > 0 ? (
              // A new filter or search re-sorts the grid in place: the cards
              // that stay glide to their new cell (a transform, so nothing
              // reflows twice), the ones that go fade where they stood, and
              // the new ones rise in with the card's own CSS entrance. The
              // grid only exists after a click, so none of this is in the
              // server HTML, and with reduced motion the cards simply swap.
              <AnimatePresence mode="popLayout" initial={false}>
                {gridProjects.map((project, index) => (
                  <m.div
                    key={project.slug}
                    layout="position"
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{
                      layout: { type: 'spring', stiffness: 360, damping: 38, mass: 0.9 },
                      opacity: { duration: 0.16 },
                      scale: { duration: 0.16 },
                    }}
                    className="pj-card-cell">
                    <ProjectCard
                      project={project}
                      // Stagger within the freshly loaded page, not the whole list.
                      index={index % GRID_PAGE_SIZE}
                      onClick={setSelectedProject}
                      headingAs={itemHeading}
                    />
                  </m.div>
                ))}
              </AnimatePresence>
            ) : (
              <m.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full flex flex-col items-center justify-center gap-6 py-20 text-[rgb(var(--muted-foreground))]">
                {/* The status line already announces this. */}
                <p aria-hidden="true" className="text-xl">{t('projects.no_results')}</p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="min-h-[44px] px-6 rounded-full border border-[rgb(var(--border-control))] text-sm font-semibold text-[rgb(var(--foreground))] hover:border-[rgb(var(--primary))] hover:text-[rgb(var(--primary))] transition-colors">
                  {t('projects.clear_filters')}
                </button>
              </m.div>
            )}
          </div>
          {/* Progressive-load sentinel: also a real button, so keyboard and
              find-in-page users are not stuck with only the first page. */}
          {hasMoreGrid && (
            <div ref={sentinelRef} className="mt-12 max-md:mt-6 flex justify-center">
              <button
                type="button"
                onClick={() => setGridLimit((prev) => prev + GRID_PAGE_SIZE)}
                className="press max-md:w-full max-md:min-h-12 min-h-[44px] px-8 py-3 rounded-full border border-[rgb(var(--border))] bg-[rgb(var(--muted))]/30 hover:border-[rgb(var(--primary))] hover:text-[rgb(var(--primary))] transition-colors text-sm font-semibold text-[rgb(var(--foreground))]">
                {t('projects.load_more', {
                  count: visibleProjects.length - gridLimit,
                })}
              </button>
            </div>
          )}
          </>
        )}

        {/* Archive toggle — only meaningful in the curated default view */}
        {!isHome && isDefaultView && (
          <div className="mt-12 max-md:mt-8 flex flex-col items-center gap-3 text-center">
            {!showArchive && (
              <p className="text-sm text-[rgb(var(--muted-foreground))]">
                {t('projects.featured_note')}
              </p>
            )}
            <button
              type="button"
              aria-expanded={showArchive}
              aria-controls="project-results"
              onClick={(event) => {
                // A click with no pointer behind it (detail 0) came from the
                // keyboard; see the focus effect above.
                focusResultsRef.current = showArchive ? false : event.detail === 0 ? 'keyboard' : 'pointer';
                setShowArchive((prev) => !prev);
              }}
              className="press max-md:w-full min-h-[52px] px-8 py-3 rounded-full border border-[rgb(var(--accent))]/45 bg-[rgb(var(--surface))] hover:border-[rgb(var(--accent))] transition-colors text-[15px] font-semibold text-[rgb(var(--foreground))] max-md:rounded-[var(--radius-card)]">
              {showArchive
                ? t('projects.show_featured')
                : t('projects.show_all', { count: projectsData.length })}
            </button>
          </div>
        )}
      </div>

      {/* Home: the rest of the archive as a wall of covers, edge to edge,
          and the one way into the full archive page under it. */}
      {isHome && (
        <ArchiveWall
          projects={projectsData.filter((project) => !visibleProjects.includes(project))}
          isArabic={isArabic}
          skipTo="projects-archive-link">
          <a
            id="projects-archive-link"
            href={`${isArabic ? '/ar' : ''}/work`}
            className="pj-wall-link press group/all inline-flex items-center gap-4 min-h-[60px] ps-7 pe-2.5 py-2 rounded-full border border-[rgb(var(--accent))]/45 bg-[rgb(var(--surface))] text-base font-semibold text-[rgb(var(--foreground))] hover:border-[rgb(var(--accent))] transition-colors max-md:w-full max-md:justify-between max-md:min-h-14 max-md:ps-5 max-md:text-[15px] max-md:rounded-[var(--radius-card)] max-md:text-start">
            <span>{t('projects.view_all', { count: projectsData.length })}</span>
            <span aria-hidden="true" className="shrink-0 inline-flex items-center justify-center size-10 rounded-full bg-[rgb(var(--accent))] text-[rgb(var(--accent-contrast))] transition-transform duration-300 ease-[var(--ease-out)] group-hover/all:translate-x-1 rtl:group-hover/all:-translate-x-1">
              <svg viewBox="0 0 16 16" className="size-4 rtl:-scale-x-100" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </span>
          </a>
        </ArchiveWall>
      )}

      {/* Only the archive cards open the sheet; the home rows link straight
          to the case study, so the home page never loads it. */}
      {!isHome && (
        <ProjectModal
          project={selectedProject}
          isOpen={!!selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
};
export default Projects;
