"use client";
import { useEffect, useRef, useState } from 'react';
import { track } from '@vercel/analytics';
import { I18nextProvider } from 'react-i18next';
import Reveal from './Reveal';
import { useTranslation } from 'react-i18next';
import {
  FaArrowLeft,
  FaArrowRight,
  FaExternalLinkAlt,
  FaLayerGroup,
  FaGooglePlay,
  FaApple,
  FaGithub,
  FaMoon,
  FaSun,
  FaChevronLeft,
  FaChevronRight,
} from 'react-icons/fa';
import { getTechIcon } from './projects/tech';
import IconDefaults from './IconDefaults';
import LanguageToggle from './LanguageToggle';
import ProjectKindLabel from './ProjectKindLabel';
import { frameKind, hostOf } from './DeviceFrame';
import HeroStage from './case-study/HeroStage';
import { Chapter, ChapterHeader, ChapterRail } from './case-study/Chapters';
import Showcase, { LightboxPortal, loadedSrc } from './case-study/Showcase';
import NextProject from './case-study/NextProject';
import { useReducedMotion } from './case-study/use-reduced-motion';
import { coverMeta } from '../lib/cover-meta';
import { galleryMeta } from '../lib/gallery-meta';
import { asArray } from '../lib/as-array';
import { useTheme } from '../lib/useTheme';
import { useTilt } from '../lib/use-tilt';
import { CASE_STUDIES } from '../lib/case-studies';
import { solutionForProject } from '../lib/solution-links';
import Engagement from './engage/LazyEngagement';
import { caseTarget } from '../lib/engage/shared';
import { createI18nInstance, DEFAULT_LANGUAGE } from '../i18n';

/**
 * Long-form write-up for a single project. The per-project copy comes in via
 * `narrative` ({ en, ar }) from src/content/case-studies/<slug>.js, so each
 * page ships only its own story; shared labels still come from the
 * translation bundle. Further case studies only need a content module plus an
 * entry in src/lib/case-studies.js.
 *
 * Renders outside <App/>, so it owns its own i18n instance: `lang` is the
 * language the route prerenders in and `bundle` its translations.
 */
const CaseStudy = ({ lang = DEFAULT_LANGUAGE, bundle, ...props }) => {
  const [i18nInstance] = useState(() => createI18nInstance(lang, bundle));
  return (
    <I18nextProvider i18n={i18nInstance}>
      <IconDefaults>
        <CaseStudyContent {...props} />
      </IconDefaults>
    </I18nextProvider>
  );
};

/**
 * Light or dark. The page stands outside the site shell, so it had no way to
 * change the theme; this is the same store the shell's toggles use.
 */
const ThemeButton = () => {
  const { t } = useTranslation();
  const { isDark, toggle } = useTheme();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={t('theme.toggle')}
      className="press inline-flex items-center justify-center w-11 h-11 shrink-0 rounded-xl bg-[rgb(var(--muted))]/40 text-[rgb(var(--accent))] border border-[rgb(var(--border))] hover:bg-[rgb(var(--primary))]/20 transition-colors">
      {isDark ? <FaMoon aria-hidden="true" /> : <FaSun aria-hidden="true" />}
    </button>
  );
};

// The story's chapters, in order, and how each lists its points (Chapters.jsx).
const CHAPTERS = [
  { key: 'challenge', variant: 'cards' },
  { key: 'approach', variant: 'steps' },
  { key: 'delivered', variant: 'tiles' },
  { key: 'outcome', variant: 'result' },
];

const isPhoneShot = (src) => src.endsWith('-m.webp');

const CaseStudyContent = ({ slug, narrative, image, mockups = [], liveUrl, appStoreUrl, github, stack, gallery, nav, kind }) => {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language === 'ar';
  const Back = isArabic ? FaArrowRight : FaArrowLeft;
  const Chevron = isArabic ? FaChevronLeft : FaChevronRight;
  const copy = (isArabic && narrative.ar) || narrative.en;
  // Links back into the site follow the language being read. "Back to
  // projects" goes to the full archive on /work, where every case study is
  // listed, not to the four-card section on the home page.
  const home = isArabic ? '/ar' : '';
  const solution = solutionForProject(slug);
  const host = hostOf(appStoreUrl ? null : liveUrl);
  // Same event as the rows, cards and sheet (Projects.jsx), from this page.
  const trackLink = (type) => track('project_link', { project: slug, type, placement: 'case_study' });
  // The home page's contact section. `/ar#contact`, not `/ar/#contact`: the
  // trailing slash is redirected, which turned the jump into a full reload.
  const contactHref = home ? `${home}#contact` : '/#contact';

  // The sticky bar on phones repeats the closing card's two actions, so it
  // steps away once that card is on screen, and stays away below it.
  const ctaRef = useRef(null);
  const ctaStage = useTilt({ ease: 0.09 });
  const storyRef = useRef(null);
  const [ctaReached, setCtaReached] = useState(false);
  const reduceMotion = useReducedMotion();
  useEffect(() => {
    const card = ctaRef.current;
    if (!card || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(([entry]) =>
      setCtaReached(entry.isIntersecting || entry.boundingClientRect.top < 0),
    );
    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  // The product's own links: the live site, or both stores for a mobile app,
  // and the source where it is published. A private system has none. In the
  // header and the facts band from 768 up; on a phone they sit under the
  // summary, where there is room to name them.
  const links = [
    ...(liveUrl && appStoreUrl
      ? [
          { href: liveUrl, label: 'Google Play', Icon: FaGooglePlay, type: 'google_play' },
          { href: appStoreUrl, label: 'App Store', Icon: FaApple, type: 'app_store' },
        ]
      : []),
    ...(liveUrl && !appStoreUrl ? [{ href: liveUrl, label: t('case_studies.visit'), Icon: FaExternalLinkAlt, type: 'live' }] : []),
    ...(github ? [{ href: github, label: 'GitHub', Icon: FaGithub, type: 'github', aria: `GitHub: ${t('projects.modal.source_code')}` }] : []),
  ];

  // The screens. The opening stage borrows two of them: the first desktop
  // screen stands behind the cover, the phone capture in front of it. The
  // showcase lists them all, desktop screens first.
  // A study without a gallery has its cover and nothing else: the opening
  // shows it once, smaller and in its own shape, and the cover itself opens
  // the lightbox; there is no showcase to repeat it in.
  const thin = !(gallery?.length > 0);
  const [coverOpen, setCoverOpen] = useState(null);
  const name = CASE_STUDIES[slug]?.name || copy.title;
  const wideShots = (gallery ?? []).filter((src) => !isPhoneShot(src));
  const phoneShot = (gallery ?? []).find(isPhoneShot);
  const shots =
    gallery?.length > 0
      ? [
          ...wideShots.map((src, i) => ({
            src,
            alt: t('case_studies.screen_alt', { name, n: i + 1 }),
            kind: frameKind(src, mockups),
            ...galleryMeta(src),
          })),
          ...(phoneShot
            ? [{ src: phoneShot, alt: t('case_studies.screen_mobile_alt', { name }), kind: 'phone', ...galleryMeta(phoneShot) }]
            : []),
        ]
      : [{ src: image, alt: copy.title, kind: frameKind(image, mockups), ...coverMeta(image) }];

  const chapters = CHAPTERS.filter(({ key }) => copy[key]);
  // The showcase, where there is one, is the last numbered chapter.
  const total = chapters.length + (thin ? 0 : 1);
  const railItems = [
    ...chapters.map(({ key }) => ({ id: key, label: t(`case_studies.sections.${key}`) })),
    ...(thin ? [] : [{ id: 'screens', label: t('case_studies.screens_title') }]),
  ];

  const factLabel =
    'text-[11px] font-bold uppercase tracking-[0.16em] rtl:tracking-normal rtl:text-xs text-[rgb(var(--accent))] mb-2 max-md:text-xs max-md:font-semibold max-md:tracking-[0.14em]';

  return (
    <div className="min-h-screen bg-[rgb(var(--background))] text-[rgb(var(--foreground))] overflow-x-clip">
      {/* Standalone page without SiteShell, so it carries its own skip link:
          the first focusable element, past the header to the story. */}
      <a href="#main" className="skip-link">
        {t('a11y.skip_to_content')}
      </a>
      {/* Header: a banner landmark of its own, outside <main>. */}
      <header className="sticky top-0 z-40 bg-[rgb(var(--background))]/90 backdrop-blur-xl max-md:backdrop-blur-md border-b border-[rgb(var(--border))]/50">
        <div className="container mx-auto px-5 sm:px-6 h-14 md:h-16 flex items-center justify-between gap-3">
          <a
            href={`${home}/work`}
            className="inline-flex items-center gap-2 min-h-[44px] min-w-0 px-3 -mx-3 rounded-lg text-sm font-medium text-[rgb(var(--muted-foreground))] hover:text-[rgb(var(--foreground))] transition-colors"
          >
            <Back className="text-xs shrink-0" />
            <span className="truncate">{t('case_studies.back')}</span>
          </a>
          <div className="flex items-center gap-2">
            {/* A mobile app lists both stores: one button each instead of
                "Visit Live Site". The source is here too, for the projects
                that publish it: rows, cards and the sheet offer one link
                besides the case study, so this page is where the source of
                a live project is found. */}
            {links.map(({ href, label, Icon, type, aria }) => (
              <a
                key={type}
                href={href}
                onClick={() => trackLink(type)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={aria ?? label}
                className="max-md:hidden inline-flex items-center gap-2 min-h-[44px] min-w-[44px] justify-center px-4 rounded-xl text-sm font-semibold bg-[rgb(var(--muted))]/40 text-[rgb(var(--muted-foreground))] border border-[rgb(var(--border))] hover:bg-[rgb(var(--primary))]/20 transition-colors"
              >
                <Icon className={type === 'live' ? 'text-xs' : 'text-sm'} />
                <span className="hidden sm:inline">{label}</span>
              </a>
            ))}
            {/* Standalone page, no site navbar: theme and language live here. */}
            <ThemeButton />
            <LanguageToggle />
          </div>
        </div>
      </header>

      {/* tabIndex -1 so the skip link moves focus here, not just the scroll.
          On a phone the bottom padding clears the sticky action bar. */}
      <main id="main" tabIndex={-1} className="focus:outline-none max-md:pb-[calc(5.5rem+env(safe-area-inset-bottom))]">
      {/* Opening: the pitch, then the project's screens composed in space. */}
      <section className="relative pt-12 md:pt-14 max-md:pt-8 overflow-hidden">
        {/* The copper light, as gradients: no blur filter to repaint. */}
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[34rem] max-md:h-80 pointer-events-none bg-[radial-gradient(60%_70%_at_50%_0%,rgb(var(--accent)/0.14),transparent_72%)]" />
        <div aria-hidden="true" className="max-md:hidden absolute inset-x-0 top-0 h-[40rem] pointer-events-none dot-grid [mask-image:radial-gradient(55%_60%_at_50%_10%,#000,transparent_75%)]" />

        <div className="container mx-auto px-5 sm:px-6 relative z-10 max-w-5xl text-center max-md:text-start">
          {/* The hero animates with CSS from the first paint (see Reveal).
              The title, summary and cover move without fading: one of them
              is the page's largest paint and must not start transparent. */}
          <Reveal immediate y={12} duration={0.5}
            className="flex flex-wrap items-center justify-center max-md:justify-start gap-2 mb-6 max-md:mb-4"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase bg-[rgb(var(--accent))]/10 text-[rgb(var(--foreground))] border border-[rgb(var(--accent))]/30">
              <FaLayerGroup className="text-[10px] text-[rgb(var(--accent))]" />
              {t('case_studies.label')}
            </span>
            {/* What kind of project this is, in the words a client searches
                with ("Gym coach website"). A chip of its own, so a long one
                wraps to the next line instead of breaking the label. */}
            {copy.seo?.tag && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap text-[rgb(var(--muted-foreground))] border border-[rgb(var(--border-control))]/50">
                {copy.seo.tag}
              </span>
            )}
          </Reveal>

          {/* Not client work: said up front, under the eyebrow. */}
          {kind && (
            <Reveal immediate y={12} duration={0.5} className="mb-5 max-md:mb-4">
              <ProjectKindLabel kind={kind} />
            </Reveal>
          )}

          <Reveal as="h1" rise y={16} duration={0.6} delay={0.05}
            className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-bold tracking-tight leading-tight lg:leading-[1.1] lg:rtl:leading-[1.38] text-balance mb-5 max-md:mb-4 max-md:text-[2rem] max-md:leading-[1.12] max-md:rtl:leading-[1.45]"
          >
            {copy.title}
          </Reveal>

          <Reveal as="p" rise y={16} duration={0.6} delay={0.1}
            className="mx-auto max-w-[52rem] text-base sm:text-lg text-[rgb(var(--muted-foreground))] leading-relaxed rtl:leading-[1.85] max-md:text-base max-md:leading-[1.65]"
          >
            {copy.summary}
          </Reveal>

          {/* The product's links, on a phone (the header and the facts band
              have them from 768 up). */}
          {links.length > 0 && (
            <Reveal immediate y={12} duration={0.5} delay={0.12} className="md:hidden mt-5 flex flex-wrap gap-2">
              {links.map(({ href, label, Icon, type, aria }) => (
                <a
                  key={type}
                  href={href}
                  onClick={() => trackLink(type)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={aria}
                  className="press inline-flex items-center gap-2 min-h-11 px-4 rounded-full text-sm font-semibold bg-[rgb(var(--surface))] border border-[rgb(var(--border-subtle))] text-[rgb(var(--foreground))] shadow-[var(--elev-1)]">
                  <Icon aria-hidden="true" className="text-xs text-[rgb(var(--accent))]" />
                  {label}
                </a>
              ))}
            </Reveal>
          )}
        </div>

        {/* The stage. Its padding is the room the layers standing off the
            cover need (a screen behind its top, the phone past its bottom),
            fixed in CSS, so nothing moves when an image arrives. Between 768
            and 1280 it is inset, so those layers stay inside the viewport. A
            lone cover stands on a smaller stage: 720px, where one screenshot
            stays sharp. */}
        <div className="container mx-auto px-5 sm:px-6 relative z-10">
          <div
            className={`mx-auto max-md:pt-10 ${
              thin
                ? 'max-w-[45rem] pt-20 pb-[7%] max-md:pb-[12%]'
                : `max-w-[65rem] md:max-xl:px-[5%] pb-[10%] max-md:pb-[16%] ${wideShots[0] ? 'pt-28' : 'pt-20'}`
            }`}>
            <HeroStage
              slug={slug}
              image={image}
              alt={copy.title}
              mockups={mockups}
              host={host}
              back={wideShots[0]}
              phone={phoneShot}
              natural={thin}
              sizes={
                thin
                  ? // The 720px stage, then the viewport less the page gutters.
                    '(min-width: 768px) 720px, calc(100vw - 40px)'
                  : // The 1040px stage; below 1280 it is inset by 5% a side,
                    // and on a phone it spans the viewport less the gutters.
                    '(min-width: 1280px) 1040px, (min-width: 768px) 86vw, calc(100vw - 40px)'
              }
              zoom={
                thin
                  ? {
                      label: t('v3_casestudy.gallery.open', { name: copy.title }),
                      onOpen: (link) => setCoverOpen({ index: 0, thumbs: [loadedSrc(link)] }),
                    }
                  : undefined
              }
            />
          </div>
        </div>
        {thin && <LightboxPortal shots={shots} open={coverOpen} name={name} onClose={() => setCoverOpen(null)} />}
      </section>

      {/* Facts band: role, scope and audience across, then the stack and the
          product's links. One panel split by hairlines; the dividers are
          logical, so they sit right in RTL. On a phone, a two-column card
          (the links are under the summary there). */}
      <section className="container mx-auto px-5 sm:px-6 max-w-6xl">
        <Reveal as="dl" y={16} duration={0.5}
          className={`grid grid-cols-2 md:grid-cols-3 text-start glass-card rounded-2xl m-card max-md:p-0! [&>div]:px-5 [&>div]:py-4 md:[&>div]:px-7 md:[&>div]:py-6 [&>div]:border-[rgb(var(--border-subtle))]`}
        >
          {['role', 'scope', 'audience'].map((fact, i) => (
            <div
              key={fact}
              className={`${i === 1 ? 'border-s' : ''} ${i === 2 ? 'max-md:col-span-2 max-md:border-t md:border-s' : ''}`}>
              <dt className={factLabel}>{t(`case_studies.facts.${fact}`)}</dt>
              <dd className="text-sm md:text-[0.9375rem] font-medium leading-snug rtl:leading-relaxed text-[rgb(var(--foreground))] max-md:leading-normal">
                {copy.facts[fact]}
              </dd>
            </div>
          ))}
          {stack?.length > 0 && (
            <div className={`border-t col-span-2 ${links.length > 0 ? '' : 'md:col-span-3'}`}>
              <dt className={factLabel}>{t('case_studies.sections.stack')}</dt>
              <dd>
                <ul className="flex flex-wrap gap-2 pt-1">
                  {stack.map((tech) => (
                    <li
                      key={tech}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[rgb(var(--muted))]/25 border border-[rgb(var(--border))]/70 text-[0.8125rem] font-medium"
                    >
                      {getTechIcon(tech)}
                      {tech}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          )}
          {links.length > 0 && (
            <div className={`max-md:hidden border-t ${stack?.length > 0 ? 'border-s' : 'col-span-3'}`}>
              <dt className={factLabel}>{t('v3_casestudy.links')}</dt>
              <dd className="flex flex-wrap gap-2 pt-1">
                {links.map(({ href, label, Icon, type, aria }, i) => (
                  <a
                    key={type}
                    href={href}
                    onClick={() => trackLink(type)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={aria}
                    className={`inline-flex items-center gap-2.5 min-h-11 px-4 rounded-xl text-sm font-semibold border transition-colors ${
                      i === 0
                        ? 'bg-[rgb(var(--accent))]/12 border-[rgb(var(--accent))]/45 text-[rgb(var(--foreground))] hover:bg-[rgb(var(--accent))]/22'
                        : 'border-[rgb(var(--border-control))]/50 text-[rgb(var(--foreground))] hover:border-[rgb(var(--accent))]/60'
                    }`}>
                    <Icon aria-hidden="true" className="text-xs text-[rgb(var(--accent))]" />
                    {label}
                  </a>
                ))}
              </dd>
            </div>
          )}
        </Reveal>
      </section>

      {/* The story, as numbered chapters. From 1024 a rail in its own column
          follows the scroll and links to each chapter. */}
      <section
        ref={storyRef}
        className="container mx-auto px-5 sm:px-6 max-w-6xl py-20 md:py-28 max-md:pt-14 max-md:pb-14 lg:grid lg:grid-cols-[12.5rem_minmax(0,1fr)] lg:gap-x-16 xl:gap-x-20">
        <aside className="max-lg:hidden">
          <ChapterRail items={railItems} storyRef={storyRef} label={t('v3_casestudy.chapters')} />
        </aside>
        <div className="min-w-0 space-y-20 md:space-y-28 max-md:space-y-14">
          {chapters.map(({ key, variant }, index) => (
            <Chapter
              key={key}
              id={key}
              index={index}
              total={total}
              title={t(`case_studies.sections.${key}`)}
              body={copy[key].body}
              points={asArray(copy[key].points)}
              variant={variant}
            />
          ))}
        </div>
      </section>

      {/* Screens from the live product, as the last chapter: a deck from 768
          up, a snap rail on a phone, and a lightbox to see one large
          (Showcase.jsx). A band of its own, lit from the middle. A study with
          no gallery has none: its one picture is in the opening. */}
      {!thin && (
      <section
        id="screens"
        aria-labelledby="screens-title"
        className="relative border-y border-[rgb(var(--border-subtle))] bg-[rgb(var(--surface))]/40 overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none bg-[radial-gradient(45%_55%_at_50%_62%,rgb(var(--accent-vivid)/0.1),transparent_72%)]" />
        <div className="relative container mx-auto px-5 sm:px-6 max-w-6xl py-20 md:py-24 max-md:py-12 text-start">
          <Reveal y={24}>
            <ChapterHeader index={chapters.length} total={total} title={t('case_studies.screens_title')} id="screens-title" />
          </Reveal>
          <div className="mt-12 md:mt-14 max-md:mt-7">
            <Showcase shots={shots} host={host} name={name} />
          </div>
        </div>
      </section>
      )}

      {/* Reactions and comments, before the closing call to action. The
          project lists link here (#comments); scroll-mt clears the sticky
          header. */}
      <div id="comments" className="container mx-auto px-5 sm:px-6 max-w-4xl scroll-mt-20 pt-16 max-md:pt-10 [&:has(section)]:pb-16 [&:has(section)]:max-md:pb-10">
        <Engagement target={caseTarget(slug)} />
      </div>

      {/* Closing call to action: the home page's copper-edged slab (CtaBand's
          styles, reused), with this page's own copy and its two actions. It
          turns a little towards the pointer; the band of light crosses it
          once when it comes on screen. The phone's sticky bar steps away
          when this section is reached (ctaRef). */}
      <section ref={ctaRef} className="container mx-auto px-5 sm:px-6 max-w-6xl pb-20 max-md:pb-10">
        <Reveal near y={24} duration={0.6}>
          <div ref={ctaStage} className="cs-cta cta-stage stage-3d">
            <div className="cta-slab tilt-surface text-start">
              <span aria-hidden="true" className="cta-sweep" />
              <span aria-hidden="true" className="cta-blocks">
                <i />
                <i />
                <i />
              </span>
              <div className="cta-copy slide-1">
                <h2 className="font-display text-2xl lg:text-[1.75rem] font-bold text-[rgb(var(--foreground))] leading-snug rtl:leading-[1.6] max-md:text-[1.375rem]">
                  {t('case_studies.cta_title')}
                </h2>
                <p className="text-sm md:text-base text-[rgb(var(--muted-foreground))] mt-1.5 max-md:mt-2 leading-relaxed max-w-xl">
                  {t('case_studies.cta_subtitle')}
                </p>
                {/* A project that is proof on a solution page leads to it once. */}
                {solution && (
                  <p className="text-sm text-[rgb(var(--muted-foreground))] mt-2 max-w-xl">
                    {t('v4_solutions.from_case_study')}{' '}
                    <a href={`${home}${solution.path}`} className="inline-flex items-center min-h-11 font-semibold text-[rgb(var(--primary))] hover:underline underline-offset-4">
                      {t(`v4_solutions.pages.${solution.key}.name`)}
                    </a>
                  </p>
                )}
              </div>
              <div className="cta-actions slide-2">
                <a href={contactHref} className="cta-primary press">
                  {t('case_studies.cta_button')}
                </a>
                <a href={`${home}/work`} className="cta-secondary press">
                  <Back aria-hidden="true" className="text-xs shrink-0" />
                  {t('case_studies.back')}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* The next case study as the finale, the previous one under it: the
          archive is a loop, not a dead end (NextProject.jsx). */}
      {nav && <NextProject nav={nav} home={home} />}
      </main>

      {/* Phones: the page has no tab bar, so the next step stays under the
          thumb: start a conversation, or go on to the next case study. The
          wrapper is what hides it from 768 up, whatever .m-sticky-actions
          sets. Hidden (and out of the tab order) once the closing card,
          which offers the same two actions, is on screen. */}
      <div className="md:hidden print:hidden">
        <div
          className="m-sticky-actions flex items-center gap-3"
          style={
            ctaReached
              ? {
                  transform: 'translateY(110%)',
                  visibility: 'hidden',
                  transition: reduceMotion
                    ? 'none'
                    : 'transform var(--dur-ui) var(--ease-out), visibility 0s linear var(--dur-ui)',
                }
              : reduceMotion
                ? { transition: 'none' }
                : undefined
          }>
          <a
            href={contactHref}
            className="press flex-1 inline-flex items-center justify-center min-h-12 px-4 rounded-[var(--radius-btn,0.875rem)] font-semibold bg-[rgb(var(--accent))] text-[rgb(var(--accent-contrast))] shadow-[0_8px_20px_-10px_rgb(var(--accent)/0.6)]"
          >
            {t('case_studies.cta_button')}
          </a>
          {nav && (
            <a
              href={`${home}/case-study/${nav.next.slug}`}
              aria-label={`${t('case_studies.next')}: ${nav.next.name}`}
              className="press inline-flex items-center justify-center gap-1.5 min-h-12 px-4 rounded-[var(--radius-btn,0.875rem)] font-semibold text-sm border border-[rgb(var(--border-control))] text-[rgb(var(--foreground))]"
            >
              {t('mPages.next_short')}
              <Chevron aria-hidden="true" className="text-xs text-[rgb(var(--accent))]" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default CaseStudy;
