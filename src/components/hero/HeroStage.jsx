'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { getImageProps } from 'next/image';
import { useTranslation } from 'react-i18next';
import { track } from '@vercel/analytics';
import { FaArrowRight, FaCheckCircle, FaChevronLeft, FaChevronRight, FaPause, FaPlay, FaStar } from 'react-icons/fa';
import { useTilt } from '../../lib/use-tilt';
import { FACTS } from '../../lib/facts';
import BlockNumber from '../BlockNumber';
import { useScrollLeave } from '../depth/use-scroll-leave';
import { HeroFloor } from './HeroBackdrop';
import { STAGE_PROJECTS } from './stage-data';

/**
 * The hero's work stage: the flagship projects as objects in space.
 *
 * A browser window, the same product on a phone in front of it, and two more
 * of its screens further back, on one plane that leans away from the
 * headline. Around them, at their own depths: the freelance proof as three
 * glass chips (the facts the hero's panel used to carry) and a few of the
 * brand mark's modules. Styles: the `v3:hero` block in globals.css.
 *
 * - It turns with the pointer anywhere on the page, or with the phone's tilt
 *   (useTilt, scope 'window'), and tips back and sinks as the hero scrolls
 *   away (useScrollLeave). Both only write custom properties.
 * - It walks through the four projects of stage-data.js. On a change every
 *   screen leaves in depth and the next one arrives (CSS keyframes, staggered
 *   back to front); the caption under the stage names the project and links
 *   to its case study.
 * - The walk has previous / pause / next buttons, and holds while the pointer
 *   is over the stage, while keyboard focus is inside it, while it is off
 *   screen or the tab is hidden. Under reduced motion it starts paused and a change is
 *   a plain swap. It never moves focus, and it listens to no touch or wheel
 *   event: a swipe over it scrolls the page as anywhere else.
 * - The server markup is the first project, at rest. The entrance is CSS, so
 *   it needs no script. The pictures are lazy, low priority, requested a
 *   beat after the first paint (`.hs-wait`) and smaller on screen than the
 *   headline, which stays the page's largest paint; the walk itself only
 *   starts once the page has loaded.
 *
 * Everything in the 3D plane is decoration (aria-hidden) except the proof
 * chips, which are real text inside an <aside>. Below 768px the chips are
 * not drawn: the hero's compact proof card carries the same facts there.
 */

/** How long a project stays before the walk moves on, and how long a change takes. */
const HOLD_MS = 6000;
const CHANGE_MS = 1300;
/** The next project's pictures are requested this long before its turn. */
const WARM_MS = 2500;
/** The walk waits this long after the page has loaded: the first seconds belong to the page itself. */
const SETTLE_MS = 3000;

const COUNT = STAGE_PROJECTS.length;

/** The rendered width of each slot's picture, for the browser's file choice. */
const SIZES = {
  main: '(min-width: 1280px) 480px, (min-width: 768px) 420px, 270px',
  phone: '(min-width: 768px) 130px, 80px',
  back: '(min-width: 768px) 310px, 180px',
  far: '230px',
};

const pictureProps = (screen, slot) =>
  getImageProps({ src: screen.src, alt: '', width: screen.w, height: screen.h, sizes: SIZES[slot] }).props;

/** Fetches and decodes one project's pictures ahead of its turn, so a change never shows an empty frame. */
const warmed = new Set();
const warm = (project) => {
  if (warmed.has(project.slug)) return Promise.resolve();
  const wide = window.matchMedia('(min-width: 768px)').matches;
  const slots = wide ? ['main', 'phone', 'back', 'far'] : ['main', 'phone', 'back'];
  return Promise.all(
    slots.map((slot) => {
      const props = pictureProps(project[slot], slot);
      const image = new Image();
      image.sizes = props.sizes;
      image.srcset = props.srcSet;
      image.src = props.src;
      return image.decode().catch(() => {});
    }),
  ).then(() => {
    warmed.add(project.slug);
  });
};

/** One picture in its frame: a browser window, a phone body, or a bare rounded edge for a composed mockup. */
const Face = ({ screen, slot, host, state, eager }) => {
  const { style: _style, ...picture } = pictureProps(screen, slot);
  const kind = slot === 'phone' ? 'phone' : screen.bare ? 'bare' : 'browser';
  return (
    <span className={`hs-face hs-face-${kind} ${state}`} style={{ '--hs-tone': screen.tone }}>
      {kind === 'browser' && (
        <span className="hs-bar">
          <span className="hs-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="hs-url" dir="ltr">
            {host}
          </span>
          <span className="hs-dots" />
        </span>
      )}
      <span className={eager ? 'hs-screen' : 'hs-screen hs-wait'}>
        {/* Plain <img> with next/image's srcset: the stage needs no blur
            placeholder (the frame is painted in the picture's own tone) and
            must never be preloaded ahead of the headline. */}
        <img {...picture} alt="" loading={eager ? 'eager' : 'lazy'} decoding="async" fetchPriority="low" draggable={false} />
      </span>
    </span>
  );
};

const HeroStage = () => {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language?.startsWith('ar');
  const tiltRef = useTilt({ scope: 'window', ease: 0.08 });
  const rootRef = useScrollLeave({ offset: 104, span: 0.8 });

  // `index` is the project on stage, `previous` the one still leaving (null
  // once it has gone), `direction` which way the change runs, and `changes`
  // counts them so the first one is told apart from the entrance.
  const [view, setView] = useState({ index: 0, previous: null, direction: 1, changes: 0 });
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const [settled, setSettled] = useState(false);
  const reducedRef = useRef(false);

  const go = useCallback((direction) => {
    setView((current) => ({
      index: (current.index + direction + COUNT) % COUNT,
      previous: reducedRef.current ? null : current.index,
      direction,
      changes: current.changes + 1,
    }));
  }, []);

  // Reduced motion: the walk starts paused (the buttons still work, and a
  // change is a plain swap: the stylesheet drops every animation).
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => {
      reducedRef.current = query.matches;
      if (query.matches) setPaused(true);
    };
    apply();
    query.addEventListener('change', apply);
    return () => query.removeEventListener('change', apply);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.35 });
    observer.observe(root);
    const onVisibility = () => setTabVisible(document.visibilityState === 'visible');
    onVisibility();
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [rootRef]);

  // The walk only starts once the page has loaded and had a moment to itself,
  // so it never competes with the page's own first seconds.
  useEffect(() => {
    let timer = 0;
    const settle = () => {
      timer = setTimeout(() => setSettled(true), SETTLE_MS);
    };
    if (document.readyState === 'complete') settle();
    else window.addEventListener('load', settle, { once: true });
    return () => {
      window.removeEventListener('load', settle);
      clearTimeout(timer);
    };
  }, []);

  const playing = settled && !paused && !hovered && !focused && onScreen && tabVisible;

  // The walk. The next project's pictures are fetched shortly before its
  // turn, and the change waits for them (a slow connection holds the current
  // project a little longer rather than showing empty frames).
  useEffect(() => {
    if (!playing) return undefined;
    let cancelled = false;
    let ready = Promise.resolve();
    const next = STAGE_PROJECTS[(view.index + 1) % COUNT];
    const warmer = setTimeout(() => {
      ready = warm(next);
    }, HOLD_MS - WARM_MS);
    const timer = setTimeout(() => {
      ready.then(() => {
        if (!cancelled) go(1);
      });
    }, HOLD_MS);
    return () => {
      cancelled = true;
      clearTimeout(warmer);
      clearTimeout(timer);
    };
  }, [playing, view.index, go]);

  // The leaving screens are removed once their exit has played.
  useEffect(() => {
    if (view.previous === null) return undefined;
    const timer = setTimeout(() => setView((current) => (current.previous === null ? current : { ...current, previous: null })), CHANGE_MS);
    return () => clearTimeout(timer);
  }, [view.previous, view.changes]);

  // A manual change: the pictures are requested at once and the change does
  // not wait for them; the frame shows the picture's tone until it lands.
  const step = (direction) => {
    warm(STAGE_PROJECTS[(view.index + direction + COUNT) % COUNT]);
    go(direction);
  };

  const project = STAGE_PROJECTS[view.index];
  const href = `${isArabic ? '/ar' : ''}${project.href}`;
  const title = t(`projects.items.${project.slug}.title`);
  const impact = t(`projects.items.${project.slug}.impact`, { defaultValue: '' });

  const faces = (slot) =>
    STAGE_PROJECTS.map((item, i) => {
      if (i !== view.index && i !== view.previous) return null;
      const state = i === view.index ? (view.changes ? 'hs-in' : '') : 'hs-out';
      return <Face key={item.slug} screen={item[slot]} slot={slot} host={item.host} state={state} eager={view.changes > 0} />;
    });

  return (
    <div
      ref={rootRef}
      className="hs-root"
      data-direction={view.direction}
      onPointerEnter={(event) => event.pointerType === 'mouse' && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      // Keyboard focus holds the walk; a click or a tap on a button does not
      // (the pointer over the stage already does, and on a phone the walk
      // should carry on from the project the visitor chose).
      onFocus={(event) => event.target.matches(':focus-visible') && setFocused(true)}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setFocused(false)}>
      <div className="hs-frame">
        <HeroFloor />
        <div ref={tiltRef} className="hs stage-3d">
          <span className="hs-ground" aria-hidden="true" />
          <div className="hs-tip preserve-3d">
            <div className="hs-pose preserve-3d">
              <div className="hs-plane tilt-surface">
                <div className="hs-layer hs-far" aria-hidden="true">
                  <span className="hs-slot preserve-3d">{faces('far')}</span>
                </div>
                <div className="hs-layer hs-back depth-1" aria-hidden="true">
                  <span className="hs-slot preserve-3d">{faces('back')}</span>
                </div>

                {/* The brand mark's modules, on its own grid pitch, each at a
                    different depth: in line at rest, apart when the stage turns. */}
                <span className="hs-block hs-block-a depth-1" aria-hidden="true" />
                <span className="hs-block hs-block-b depth-3" aria-hidden="true" />
                <span className="hs-block hs-block-c depth-4" aria-hidden="true" />

                <div className="hs-layer hs-main depth-2" aria-hidden="true">
                  {/* A pointer shortcut to the case study, like the screens of
                      the project rows: out of the tab order and the
                      accessibility tree, the caption's link is the named one. */}
                  <a
                    className="hs-slot preserve-3d"
                    href={href}
                    tabIndex={-1}
                    onClick={() => track('case_study_open', { project: project.slug, placement: 'hero_stage_screen' })}>
                    {faces('main')}
                  </a>
                </div>

                {/* The freelance proof, as text, at depth. */}
                <aside className="hs-proof depth-3" aria-label={t('hero.freelance_title')}>
                  <div className="hs-chip hs-chip-rating">
                    <p className="hs-chip-kicker">
                      <FaCheckCircle />
                      {t('hero.freelance_title')}
                    </p>
                    <p className="hs-chip-score font-display">
                      <span className="hs-stars" aria-hidden="true">
                        {[0, 1, 2, 3, 4].map((i) => (
                          <FaStar key={i} />
                        ))}
                      </span>
                      <span dir="ltr">5.0</span>
                    </p>
                    <p className="hs-chip-line">{t('hero.freelance_rating')}</p>
                    <p className="hs-chip-note">{t('hero.freelance_platforms')}</p>
                  </div>
                  {[
                    { value: FACTS.projects, label: t('stats.projects') },
                    { value: FACTS.clients, label: t('stats.clients') },
                  ].map(({ value, label }) => (
                    <div key={label} className="hs-chip hs-chip-stat">
                      {/* The figure in the brand's blocks; the same figure as
                          text for readers and search engines. */}
                      <p dir="ltr">
                        <span className="sr-only">{value}+</span>
                        <BlockNumber value={`${value}+`} height={24} assemble="mount" />
                      </p>
                      <p className="hs-chip-note">{label}</p>
                    </div>
                  ))}
                </aside>

                <div className="hs-layer hs-phone depth-4" aria-hidden="true">
                  <span className="hs-slot preserve-3d">{faces('phone')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Caption and controls: flat, under the stage, so the words stay sharp. */}
      <div className="hs-caption" role="group" aria-label={t('v3_hero.stage_label')}>
        <div className="hs-steps" aria-hidden="true">
          {STAGE_PROJECTS.map((item, i) => (
            <span key={item.slug} data-current={i === view.index ? '' : undefined}>
              {i === view.index && (
                <i key={`${view.changes}-${playing}`} data-run={playing ? '' : undefined} style={{ animationDuration: `${HOLD_MS}ms` }} />
              )}
            </span>
          ))}
        </div>
        <div className="hs-caption-row">
          {/* Announced only when the visitor is driving: while the walk runs
              on its own a screen reader is left alone. */}
          <div className="hs-caption-text" aria-live={playing ? 'off' : 'polite'} aria-atomic="true">
            <div key={project.slug} className={view.changes ? 'hs-caption-in' : undefined}>
              <p className="hs-kicker">
                <span dir="ltr" className="hs-count font-display">
                  <span className="sr-only">{t('v3_hero.position', { n: view.index + 1, count: COUNT })}</span>
                  <span aria-hidden="true">
                    0{view.index + 1}
                    <b>/</b>0{COUNT}
                  </span>
                </span>
                {impact && <span className="hs-impact">{impact}</span>}
              </p>
              <a
                className="hs-title font-display"
                href={href}
                onClick={() => track('case_study_open', { project: project.slug, placement: 'hero_stage' })}>
                <span>{title}</span>
                <FaArrowRight className="hs-title-arrow" />
              </a>
            </div>
          </div>
          <div className="hs-controls">
            <button type="button" className="press" onClick={() => step(-1)} aria-label={t('v3_hero.prev')}>
              <FaChevronLeft className="rtl:-scale-x-100" />
            </button>
            <button
              type="button"
              className="press"
              onClick={() => setPaused((value) => !value)}
              aria-label={t(paused ? 'v3_hero.play' : 'v3_hero.pause')}>
              {paused ? <FaPlay /> : <FaPause />}
            </button>
            <button type="button" className="press" onClick={() => step(1)} aria-label={t('v3_hero.next')}>
              <FaChevronRight className="rtl:-scale-x-100" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroStage;
