'use client';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FaSun, FaMoon } from 'react-icons/fa';

const ZONE = 'Africa/Cairo';

// The part of the day by the hour in Alexandria. Rough on purpose: it sets a
// mood, it is not an almanac.
const phaseOf = (hour) => (hour >= 5 && hour < 7 ? 'dawn' : hour >= 7 && hour < 17 ? 'day' : hour >= 17 && hour < 19 ? 'dusk' : 'night');

const read = (language) => {
  const now = new Date();
  const hour = Number(new Intl.DateTimeFormat('en-GB', { timeZone: ZONE, hour: '2-digit', hourCycle: 'h23' }).format(now));
  // Western digits in Arabic too, like the rest of the site (src/lib/facts.js).
  const time = new Intl.DateTimeFormat(language === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', {
    timeZone: ZONE,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(now);
  return { time, phase: phaseOf(hour) };
};

/**
 * What time it is where Belal is, and the part of the day: useful to a
 * client in another time zone deciding when to write, and the section it
 * sits in takes a faint tint of that sky (`data-sky` on the nearest
 * <section>; see "Alexandria's sky" in globals.css).
 *
 * The clock is the visitor's own, read in Africa/Cairo, so it only exists in
 * the browser: nothing is rendered on the server or during hydration, and
 * the line takes its place afterwards in space that is already reserved.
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
      setSky((current) => (current && current.time === next.time && current.phase === next.phase ? current : next));
      section?.setAttribute('data-sky', next.phase);
    };
    update();
    const timer = setInterval(() => {
      if (document.visibilityState === 'visible') update();
    }, 30000);
    document.addEventListener('visibilitychange', update);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', update);
      section?.removeAttribute('data-sky');
    };
  }, [i18n.language]);

  const Icon = sky && (sky.phase === 'night' || sky.phase === 'dusk') ? FaMoon : FaSun;
  return (
    <p ref={root} className="sky-line mt-2 flex items-center gap-2 min-h-5 text-sm max-md:text-xs text-[rgb(var(--muted-foreground))]">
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
  );
};

export default AlexandriaSky;
