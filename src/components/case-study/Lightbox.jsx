'use client';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useTranslation } from 'react-i18next';
import { FaChevronLeft, FaChevronRight, FaTimes } from 'react-icons/fa';
import { useEscapeLayer } from '../../lib/useEscapeLayer';
import { useFocusTrap } from '../../lib/useFocusTrap';

/**
 * A project's screens, large. Loaded on the first open (Showcase imports it
 * dynamically), so the page's first JavaScript does not carry it.
 *
 * The screens sit on a native scroll-snap track, one per slide: a swipe on a
 * phone or a trackpad, the two buttons, or the arrow keys (which follow the
 * reading direction, as the buttons do). Escape closes through the site's
 * layer stack, Tab stays inside, and focus goes back to the screen that
 * opened it (useFocusTrap). A click on the dark area around a screen closes.
 *
 * Each screen's box has its final shape and size before the large picture
 * arrives, painted with the copy the page already loaded (`thumb`, else the
 * blur placeholder); the large one fades in over it, so opening is never an
 * empty scrim.
 *
 * - `shots`: [{ src, alt, w, h, blur, phone, thumb }].
 * - `start`: the index to open on. `onClose(index)`: the index it closed on.
 * - `label`: the dialog's accessible name.
 */
const Lightbox = ({ shots, start = 0, label, onClose }) => {
  const { t, i18n } = useTranslation();
  const rtl = i18n.language === 'ar';
  const ref = useRef(null);
  const trackRef = useRef(null);
  const [index, setIndex] = useState(start);
  const close = () => onClose(index);

  useFocusTrap(ref, true);
  useEscapeLayer(true, close);

  // Open on the chosen screen, before the first paint.
  useLayoutEffect(() => {
    trackRef.current?.children[start]?.scrollIntoView({ behavior: 'instant', inline: 'center', block: 'nearest' });
  }, [start]);

  // The page behind stays where it is while the lightbox is open. The
  // padding stands in for the scrollbar, so nothing behind it shifts.
  useEffect(() => {
    const root = document.documentElement;
    const gap = window.innerWidth - root.clientWidth;
    const before = { overflow: root.style.overflow, padding: root.style.paddingInlineEnd };
    root.style.overflow = 'hidden';
    if (gap > 0) root.style.paddingInlineEnd = `${gap}px`;
    return () => {
      root.style.overflow = before.overflow;
      root.style.paddingInlineEnd = before.padding;
    };
  }, []);

  // The counter follows the slide that is mostly in view.
  useEffect(() => {
    const track = trackRef.current;
    if (!track || typeof IntersectionObserver === 'undefined') return undefined;
    const slides = [...track.children];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setIndex(slides.indexOf(entry.target));
        }
      },
      { root: track, threshold: 0.6 },
    );
    slides.forEach((slide) => observer.observe(slide));
    return () => observer.disconnect();
  }, []);

  const go = (to) => {
    const next = Math.max(0, Math.min(shots.length - 1, to));
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    trackRef.current?.children[next]?.scrollIntoView({ behavior: smooth ? 'smooth' : 'instant', inline: 'center', block: 'nearest' });
  };
  const onKeyDown = (event) => {
    if (event.key === 'ArrowRight') go(index + (rtl ? -1 : 1));
    else if (event.key === 'ArrowLeft') go(index + (rtl ? 1 : -1));
    else if (event.key === 'Home') go(0);
    else if (event.key === 'End') go(shots.length - 1);
    else return;
    event.preventDefault();
  };

  const many = shots.length > 1;
  const Prev = rtl ? FaChevronRight : FaChevronLeft;
  const Next = rtl ? FaChevronLeft : FaChevronRight;
  const arrow =
    'max-md:hidden absolute top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center size-12 rounded-full bg-[rgb(var(--on-scrim))]/10 text-[rgb(var(--on-scrim))] border border-[rgb(var(--on-scrim))]/25 hover:bg-[rgb(var(--on-scrim))]/20 transition-colors aria-disabled:opacity-30 aria-disabled:cursor-default';

  return (
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      tabIndex={-1}
      onKeyDown={onKeyDown}
      className="cs-lightbox fixed inset-0 z-[70] flex flex-col bg-[rgb(var(--scrim))]/[0.97] text-[rgb(var(--on-scrim))] focus:outline-none print:hidden">
      <div className="flex items-center justify-between gap-4 h-16 px-4 sm:px-6 shrink-0">
        <p aria-live="polite" className="min-w-0 flex items-baseline gap-3 text-sm">
          {many && (
            <span dir="ltr" className="shrink-0 font-semibold tabular-nums text-[rgb(var(--on-scrim-muted))]">
              {index + 1} / {shots.length}
            </span>
          )}
          <span className="truncate font-medium">{shots[index]?.alt}</span>
        </p>
        <button
          type="button"
          onClick={close}
          aria-label={t('projects.modal.close')}
          className="press shrink-0 inline-flex items-center justify-center size-11 rounded-full bg-[rgb(var(--on-scrim))]/10 text-[rgb(var(--on-scrim))] border border-[rgb(var(--on-scrim))]/25 hover:bg-[rgb(var(--on-scrim))]/20 transition-colors">
          <FaTimes aria-hidden="true" />
        </button>
      </div>

      <div className="relative flex-1 min-h-0">
        {/* A scrolling region must be reachable by keyboard: it takes focus
            (inside the trap, after Close) and has a name. The arrow keys
            are handled on the dialog, so they step one screen at a time
            here as everywhere else in it. */}
        <div
          ref={trackRef}
          role="group"
          aria-label={t('v3_casestudy.gallery.track')}
          tabIndex={0}
          className="cs-lightbox-track h-full focus-visible:[outline-offset:-3px]">
          {shots.map((shot, i) => (
            <figure
              key={shot.src}
              onClick={(event) => event.target === event.currentTarget && close()}
              className="h-full flex items-center justify-center px-4 sm:px-20 pb-6">
              <div
                className={`cs-lightbox-frame shadow-2xl ${shot.phone ? 'rounded-[1.5rem]' : 'rounded-lg sm:rounded-xl'}`}
                style={{
                  aspectRatio: `${shot.w} / ${shot.h}`,
                  // The slide's width, the picture's own, or what the
                  // screen's height allows: whichever is smallest.
                  width: `min(100%, ${shot.w}px, calc((100dvh - 9.5rem) * ${(shot.w / shot.h).toFixed(4)}))`,
                  backgroundImage: shot.thumb || shot.blur ? `url("${shot.thumb || shot.blur}")` : undefined,
                }}>
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  width={shot.w}
                  height={shot.h}
                  // A phone capture is limited by the screen's height, a
                  // desktop one by its width.
                  sizes={shot.phone ? '(min-width: 768px) 420px, 92vw' : '(min-width: 1640px) 1440px, 92vw'}
                  loading={Math.abs(i - start) <= 1 ? 'eager' : 'lazy'}
                  onLoad={(event) => event.currentTarget.setAttribute('data-loaded', '')}
                  onError={(event) => event.currentTarget.setAttribute('data-loaded', '')}
                  className="cs-lightbox-img"
                />
              </div>
            </figure>
          ))}
        </div>
        {many && (
          <>
            <button type="button" onClick={() => go(index - 1)} aria-disabled={index === 0} aria-label={t('v3_casestudy.gallery.prev')} className={`${arrow} start-4`}>
              <Prev aria-hidden="true" />
            </button>
            <button type="button" onClick={() => go(index + 1)} aria-disabled={index === shots.length - 1} aria-label={t('v3_casestudy.gallery.next')} className={`${arrow} end-4`}>
              <Next aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {/* Phones swipe; the dots say there is more. */}
      {many && (
        <div aria-hidden="true" className="md:hidden flex items-center justify-center gap-1.5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] shrink-0">
          {shots.map((shot, i) => (
            <span
              key={shot.src}
              className={`h-1.5 rounded-full transition-all duration-200 ${i === index ? 'w-5 bg-[rgb(var(--accent-vivid))]' : 'w-1.5 bg-[rgb(var(--on-scrim))]/35'}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Lightbox;
