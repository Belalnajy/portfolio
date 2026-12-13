'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

const STEP_MS = 1900;
// How long a row must hold the pointer, or the middle of a phone's screen,
// before its preview starts: passing over it loads nothing.
const DWELL_MS = 450;

/**
 * A walk through a project's screens, inside its cover's frame.
 *
 * It sits over the cover, invisible, until the row is being looked at: the
 * pointer rests on it (mouse, trackpad) or, on a touch screen, it holds the
 * middle of the viewport. Then the project's other screens fade through one
 * after another, with a row of marks for where the walk is, and the cover
 * comes back when attention moves on. Nothing is downloaded before that, and
 * only the screen about to be shown is fetched.
 *
 * Decoration over a link that already names its destination, so it is hidden
 * from assistive technology; it does nothing for reduced motion.
 *
 * - `screens`: picture paths, in order. With none, renders nothing.
 * - `sizes`: as the cover's, so the same widths are requested.
 */
const FramePreview = ({ screens, sizes }) => {
  const root = useRef(null);
  const [active, setActive] = useState(false);
  // -1: the cover itself. 0..n-1: a screen.
  const [index, setIndex] = useState(-1);
  // Screens that have been asked for at least once stay mounted, so coming
  // back to one is instant.
  const [reached, setReached] = useState(0);

  useEffect(() => {
    const element = root.current;
    const row = element?.closest('article');
    if (!row || !screens.length) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let dwell = 0;
    const start = () => {
      clearTimeout(dwell);
      dwell = setTimeout(() => setActive(true), DWELL_MS);
    };
    const stop = () => {
      clearTimeout(dwell);
      setActive(false);
    };

    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      // A tab left in the background stops walking; it starts again the
      // next time the pointer comes over the row.
      const onHidden = () => document.hidden && stop();
      row.addEventListener('pointerenter', start);
      row.addEventListener('pointerleave', stop);
      document.addEventListener('visibilitychange', onHidden);
      return () => {
        clearTimeout(dwell);
        row.removeEventListener('pointerenter', start);
        row.removeEventListener('pointerleave', stop);
        document.removeEventListener('visibilitychange', onHidden);
      };
    }
    if (typeof IntersectionObserver === 'undefined') return undefined;
    // Touch: the frame crossing the middle band of the screen, in a tab that
    // is being looked at.
    let inBand = false;
    const sync = () => (inBand && !document.hidden ? start() : stop());
    const observer = new IntersectionObserver(
      ([entry]) => {
        inBand = entry.isIntersecting;
        sync();
      },
      { rootMargin: '-42% 0px -42% 0px' },
    );
    observer.observe(element);
    document.addEventListener('visibilitychange', sync);
    return () => {
      clearTimeout(dwell);
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
    };
  }, [screens.length]);

  useEffect(() => {
    if (!active) {
      setIndex(-1);
      return undefined;
    }
    setIndex(0);
    setReached((count) => Math.max(count, 1));
    const timer = setInterval(() => {
      setIndex((current) => {
        const next = (current + 1) % screens.length;
        setReached((count) => Math.max(count, next + 1));
        return next;
      });
    }, STEP_MS);
    return () => clearInterval(timer);
  }, [active, screens.length]);

  if (!screens.length) return null;
  return (
    <div ref={root} className="frame-preview" data-active={active ? '' : undefined} aria-hidden="true">
      {screens.slice(0, reached).map((src, i) => (
        <Image
          key={src}
          src={src}
          alt=""
          fill
          sizes={sizes}
          className="frame-preview-screen"
          data-shown={i === index ? '' : undefined}
        />
      ))}
      <span className="frame-preview-marks">
        {screens.map((src, i) => (
          <span key={src} data-current={i === index ? '' : undefined} />
        ))}
      </span>
    </div>
  );
};

export default FramePreview;
