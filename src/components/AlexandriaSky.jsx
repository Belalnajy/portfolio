'use client';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FaSun, FaMoon } from 'react-icons/fa';

const ZONE = 'Africa/Cairo';

// The part of the day by the hour in Alexandria. Rough on purpose: it sets a
// mood, it is not an almanac.
const phaseOf = (hour) => (hour >= 5 && hour < 7 ? 'dawn' : hour >= 7 && hour < 17 ? 'day' : hour >= 17 && hour < 19 ? 'dusk' : 'night');

// Where the sun or the moon is on its way across the window, 0..1: the sun
// from five in the morning to seven in the evening, the moon for the rest.
const arcOf = (hours) => (hours >= 5 && hours < 19 ? (hours - 5) / 14 : ((hours - 19 + 24) % 24) / 10);

const read = (language) => {
  const now = new Date();
  const [hour, minute] = new Intl.DateTimeFormat('en-GB', { timeZone: ZONE, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
    .format(now)
    .split(':')
    .map(Number);
  // Western digits in Arabic too, like the rest of the site (src/lib/facts.js).
  const time = new Intl.DateTimeFormat(language === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', {
    timeZone: ZONE,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(now);
  // Rounded, so the state only changes when the disc would actually move.
  return { time, phase: phaseOf(hour), arc: Math.round(arcOf(hour + minute / 60) * 1000) / 1000 };
};

/**
 * What time it is where Belal is, and the part of the day: useful to a
 * client in another time zone deciding when to write, and the section it
 * sits in takes a faint tint of that sky (`data-sky` on the nearest
 * <section>; see "Alexandria's sky" in globals.css).
 *
 * Above the line, a small window on that sky (`.sky-scene`): the colour of
 * the hour, the sun or the moon where it would be on its arc, seen from the
 * Corniche looking out to sea (so it rises on the right, in the east), and
 * at night a few stars drawn as the brand's modules. Decoration only.
 *
 * The clock is the visitor's own, read in Africa/Cairo, so it only exists in
 * the browser: nothing is rendered on the server or during hydration, and
 * the line and the sky take their place afterwards in space that is already
 * reserved.
 * Updated once a minute, only while the tab is visible.
 */
const AlexandriaSky = () => {
  const { t, i18n } = useTranslation();
  const root = useRef(null);
  const [sky, setSky] = useState(null);

  useEffect(() => {
    const section = root.current?.closest('section');
    const update = () => {
      let next;
      try {
        next = read(i18n.language);
      } catch {
        // A browser without this time zone's data: no clock, no tint.
        return;
      }
      setSky((current) => (current && current.time === next.time && current.phase === next.phase && current.arc === next.arc ? current : next));
      section?.setAttribute('data-sky', next.phase);
    };
    // The clock starts when the section is about to be seen, not when the
    // page loads: the first date a page formats makes the browser load its
    // calendar and time-zone data (about 20 ms on a laptop), and this sits
    // some seven screens down.
    let timer;
    let watcher;
    const start = () => {
      watcher?.disconnect();
      update();
      timer = setInterval(() => {
        if (document.visibilityState === 'visible') update();
      }, 30000);
      document.addEventListener('visibilitychange', update);
    };
    if (typeof IntersectionObserver === 'undefined' || !root.current) start();
    else {
      watcher = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) start();
        },
        { rootMargin: '1200px 0px' },
      );
      watcher.observe(root.current);
    }
    return () => {
      watcher?.disconnect();
      clearInterval(timer);
      document.removeEventListener('visibilitychange', update);
      section?.removeAttribute('data-sky');
    };
  }, [i18n.language]);

  const night = sky && (sky.phase === 'night' || sky.phase === 'dusk');
  const Icon = night ? FaMoon : FaSun;
  // The arc: across the window, highest in the middle.
  const disc = sky && {
    left: `${88 - sky.arc * 76}%`,
    top: `${70 - Math.sin(Math.PI * sky.arc) * 50}%`,
  };
  return (
    <div ref={root} className="sky-window">
      <div className="sky-scene" data-phase={sky?.phase} aria-hidden="true">
        <span className="sky-stars" />
        {sky && <span className="sky-disc" data-body={sky.phase === 'night' ? 'moon' : 'sun'} style={disc} />}
        <span className="sky-sea" />
      </div>
      <p className="sky-line mt-3 flex items-center gap-2 min-h-5 text-sm max-md:text-xs text-[rgb(var(--muted-foreground))]">
        {sky && (
          <>
            <Icon aria-hidden="true" className="sky-icon shrink-0 text-xs" />
            <span>
              <span dir="ltr" className="font-semibold text-[rgb(var(--foreground))]">
                {sky.time}
              </span>
              {' · '}
              {t(`about.bento.sky.${sky.phase}`)}
            </span>
          </>
        )}
      </p>
    </div>
  );
};

export default AlexandriaSky;
