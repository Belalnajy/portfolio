'use client';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import dynamic from 'next/dynamic';
import { useTranslation } from 'react-i18next';
import { FaChevronLeft, FaChevronRight, FaExpand } from 'react-icons/fa';
import DeviceFrame from '../DeviceFrame';
import { useTilt } from '../../lib/use-tilt';
import { useReducedMotion } from './use-reduced-motion';

// Arrives on the first open; see Lightbox.jsx.
const Lightbox = dynamic(() => import('./Lightbox'), { ssr: false });

/**
 * The link around a screen. Without JavaScript (and for a modified click) it
 * opens the full-size capture in a new tab, as the gallery always did; with
 * it, `onActivate` decides (bring the card forward, or open the lightbox).
 * The link takes focus on a click, so the lightbox can hand focus back to
 * it in browsers that do not focus a link on click.
 */
export const ShotLink = ({ shot, onActivate, className = '', children, ...rest }) => (
  <a
    href={shot.src}
    target="_blank"
    rel="noopener noreferrer"
    onClick={(event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      event.currentTarget.focus({ preventScroll: true });
      onActivate(event.currentTarget);
    }}
    className={className}
    {...rest}>
    {children}
  </a>
);

const Frame = ({ shot, host, sizes, className = '' }) => (
  <DeviceFrame
    src={shot.src}
    alt={shot.alt}
    kind={shot.kind}
    host={host}
    // The screen's own shape, never cropped: `shot` carries its size and blur.
    ratio="natural"
    meta={shot}
    sizes={sizes}
    className={className}
  />
);

/** "See it large", in the corner of the screen that would open. */
export const Zoom = () => (
  <span
    aria-hidden="true"
    className="cs-deck-zoom inline-flex items-center justify-center size-10 rounded-full bg-[rgb(var(--scrim))]/80 text-[rgb(var(--on-scrim))] border border-[rgb(var(--on-scrim))]/25">
    <FaExpand className="text-sm" />
  </span>
);

/**
 * The file the page has already loaded for a screen, if any: the picture
 * inside `element` that is complete. The lightbox paints it under the large
 * one while that loads.
 */
export const loadedSrc = (element) => {
  for (const img of element?.querySelectorAll('img') ?? []) {
    if (img.complete && img.naturalWidth > 0 && img.currentSrc) return img.currentSrc;
  }
  return undefined;
};

/**
 * The lightbox, in a portal on <body> (a transformed ancestor would trap a
 * fixed layer). `open` is null, or { index, thumbs }: the screen to start on
 * and, per screen, the file already on the page.
 */
export const LightboxPortal = ({ shots, open, name, onClose }) => {
  const { t } = useTranslation();
  if (!open) return null;
  return createPortal(
    <Lightbox
      shots={shots.map((shot, i) => ({ ...shot, phone: shot.kind === 'phone', thumb: open.thumbs?.[i] }))}
      start={open.index}
      label={t('v3_casestudy.gallery.dialog', { name })}
      onClose={onClose}
    />,
    document.body,
  );
};

/**
 * From 768px, three or more screens: a coverflow. The active screen stands
 * flat in the middle and opens large; the buttons under the deck (or a click
 * on a neighbour) bring another one forward. The order wraps, so the
 * composition is balanced on every screen. Transforms are set per slot in
 * CSS from `data-pos` (see "The deck of screens" in globals.css).
 *
 * Under reduced motion the CSS lays the same cards out as a plain grid, and
 * every click opens the lightbox.
 */
const Deck = ({ shots, host, active, setActive, onOpen, deckRef: ref }) => {
  const { t, i18n } = useTranslation();
  const rtl = i18n.language === 'ar';
  const reduce = useReducedMotion();
  const [live, setLive] = useState(false);
  const count = shots.length;

  // The cards wait stacked behind the first until the deck is seen.
  useEffect(() => {
    const deck = ref.current;
    if (!deck || typeof IntersectionObserver === 'undefined') {
      setLive(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setLive(true);
        observer.disconnect();
      },
      { threshold: 0.3 },
    );
    observer.observe(deck);
    return () => observer.disconnect();
  }, [ref]);

  // Where a screen stands relative to the one in front: 0, ±1, ±2, and ±3
  // for anything further. `hide`: it has no place on stage (the far one of
  // four, or past the second neighbour). The CSS only hides it when script
  // is running; without script it keeps its place, so every screen shows.
  const placeOf = (i) => {
    const rel = (((i - active) % count) + count) % count;
    const offset = rel <= count / 2 ? rel : rel - count;
    const far = Math.abs(offset) > 2;
    return { pos: far ? Math.sign(offset) * 3 : offset, hide: far || (Math.abs(offset) === 2 && count < 5) };
  };
  const step = (by) => setActive((((active + by) % count) + count) % count);
  const Prev = rtl ? FaChevronRight : FaChevronLeft;
  const Next = rtl ? FaChevronLeft : FaChevronRight;
  const button =
    'inline-flex items-center justify-center size-11 rounded-full border border-[rgb(var(--border-control))]/60 text-[rgb(var(--foreground))] bg-[rgb(var(--surface))] hover:border-[rgb(var(--accent))] hover:text-[rgb(var(--accent))] transition-colors';

  return (
    <div className="max-md:hidden">
      <div ref={ref} className="cs-deck" data-live={live ? '' : undefined}>
        {shots.map((shot, i) => {
          const { pos, hide } = placeOf(i);
          const front = pos === 0;
          // Only the screen in front is offered to the keyboard and to
          // assistive technology; the two buttons under the deck bring the
          // others forward, and the caption between them announces which
          // one is in front. The neighbours stay clickable for a pointer.
          const aside = !front && !reduce;
          return (
            <div key={shot.src} className="cs-deck-slot" data-pos={pos} data-hide={hide ? '' : undefined}>
              <ShotLink
                shot={shot}
                onActivate={() => (front || reduce ? onOpen(i) : setActive(i))}
                className="cs-deck-card group"
                data-shot={i}
                data-kind={shot.kind}
                aria-label={t('v3_casestudy.gallery.open', { name: shot.alt })}
                aria-hidden={aside ? 'true' : undefined}
                tabIndex={aside ? -1 : undefined}>
                <Frame
                  shot={shot}
                  host={host}
                  // 54% of the 1104px deck (a phone: 19%).
                  sizes={shot.kind === 'phone' ? '(min-width: 1152px) 210px, 19vw' : '(min-width: 1152px) 596px, 54vw'}
                />
                <Zoom />
              </ShotLink>
            </div>
          );
        })}
      </div>
      <div className="cs-deck-controls mt-8 flex items-center justify-center gap-5">
        <button type="button" onClick={() => step(-1)} aria-label={t('v3_casestudy.gallery.prev')} className={button}>
          <Prev aria-hidden="true" className="text-sm" />
        </button>
        <p aria-live="polite" className="min-w-[16rem] flex items-baseline justify-center gap-3 text-sm">
          <span className="font-medium text-[rgb(var(--foreground))]">{shots[active].alt}</span>
          <span dir="ltr" aria-hidden="true" className="text-xs font-semibold tabular-nums text-[rgb(var(--muted-foreground))]">
            {active + 1} / {count}
          </span>
        </p>
        <button type="button" onClick={() => step(1)} aria-label={t('v3_casestudy.gallery.next')} className={button}>
          <Next aria-hidden="true" className="text-sm" />
        </button>
      </div>
    </div>
  );
};

/**
 * One or two screens, from 768px: no deck, a small stage that turns with the
 * pointer. With two, the second stands in front of the first one's corner (a
 * phone capture) or beside it.
 */
const Solo = ({ shots, host, onOpen }) => {
  const { t } = useTranslation();
  const ref = useTilt({ ease: 0.1 });
  const [main, second] = shots;
  const label = (shot) => t('v3_casestudy.gallery.open', { name: shot.alt });
  const pair = second && second.kind !== 'phone';
  return (
    <div ref={ref} className="cs-solo-stage stage-3d max-md:hidden">
      <div className={`cs-solo-surface mx-auto ${pair ? 'grid grid-cols-2 gap-8 items-start' : 'max-w-4xl'} ${second && !pair ? 'pe-[9%] pb-[6%]' : ''}`}>
        <ShotLink shot={main} onActivate={() => onOpen(0)} data-shot={0} aria-label={label(main)} className="cs-solo group relative block rounded-xl">
          <Frame shot={main} host={host} sizes={pair ? '(min-width: 1152px) 536px, 46vw' : '(min-width: 944px) 896px, 90vw'} />
          <Zoom />
        </ShotLink>
        {second && (
          <ShotLink
            shot={second}
            onActivate={() => onOpen(1)}
            data-shot={1}
            aria-label={label(second)}
            className={`cs-solo group block ${pair ? 'relative rounded-xl' : 'cs-solo-front absolute end-0 bottom-0 w-[22%] rounded-[1.75rem]'}`}>
            <Frame shot={second} host={host} sizes={pair ? '(min-width: 1152px) 536px, 46vw' : '(min-width: 944px) 200px, 20vw'} />
            <Zoom />
          </ShotLink>
        )}
      </div>
    </div>
  );
};

/**
 * Phones: the phone capture first, at a size that reads, then the desktop
 * screens as a swipeable snap rail, 85% of the screen wide so the next one
 * peeks in, with dots and a "2 / 4" counter that follow the slide mostly in
 * view. A tap opens the screen in the lightbox.
 */
const PhoneLayout = ({ shots, host, onOpen }) => {
  const { t } = useTranslation();
  const railRef = useRef(null);
  const [current, setCurrent] = useState(0);
  const indexed = shots.map((shot, i) => ({ shot, i }));
  const phone = indexed.find(({ shot }) => shot.kind === 'phone');
  const wide = indexed.filter(({ shot }) => shot.kind !== 'phone');
  const single = wide.length === 1;
  const label = (shot) => t('v3_casestudy.gallery.open', { name: shot.alt });

  useEffect(() => {
    const rail = railRef.current;
    if (!rail || single || typeof IntersectionObserver === 'undefined') return undefined;
    const slides = [...rail.children];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent(slides.indexOf(entry.target));
        }
      },
      { root: rail, threshold: 0.6 },
    );
    slides.forEach((slide) => observer.observe(slide));
    return () => observer.disconnect();
  }, [single]);

  return (
    <div className="md:hidden space-y-8">
      {phone && (
        <div className="relative mx-auto w-[64vw] max-w-[270px]">
          <span aria-hidden="true" className="absolute -inset-x-[28%] inset-y-[8%] pointer-events-none bg-[radial-gradient(50%_50%_at_50%_50%,rgb(var(--accent-vivid)/0.2),transparent_70%)]" />
          <ShotLink shot={phone.shot} onActivate={() => onOpen(phone.i)} data-shot={phone.i} aria-label={label(phone.shot)} className="press relative block rounded-[1.75rem]">
            <Frame shot={phone.shot} host={host} sizes="(max-width: 420px) 64vw, 270px" />
          </ShotLink>
        </div>
      )}
      {wide.length > 0 && (
        <div>
          <div ref={railRef} className="m-rail items-start pb-1">
            {wide.map(({ shot, i }) => (
              <ShotLink
                key={shot.src}
                shot={shot}
                onActivate={() => onOpen(i)}
                data-shot={i}
                aria-label={label(shot)}
                className={`press block rounded-xl ${single ? 'w-full' : 'w-[85vw]'}`}>
                {/* A slide is 85vw; a lone screen spans the column. */}
                <Frame shot={shot} host={host} sizes={single ? 'calc(100vw - 40px)' : '85vw'} />
              </ShotLink>
            ))}
          </div>
          {!single && (
            <div className="mt-4 flex items-center justify-between gap-4" aria-hidden="true">
              <span className="flex items-center gap-1.5">
                {wide.map(({ shot }, n) => (
                  <span
                    key={shot.src}
                    className={`h-1.5 rounded-full transition-all duration-200 ${
                      n === current ? 'w-5 bg-[rgb(var(--accent))]' : 'w-1.5 bg-[rgb(var(--muted-foreground))]/35'
                    }`}
                  />
                ))}
              </span>
              <span dir="ltr" className="text-xs font-semibold tabular-nums text-[rgb(var(--muted-foreground))]">
                {current + 1} / {wide.length}
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

/**
 * The project's screens as a showcase.
 *
 * `shots`: [{ src, alt, kind, w, h, blur }] in page order (desktop screens,
 * then the phone capture). `name` labels the lightbox. `host` goes in the
 * browser frames' address pill; without one the pill is not drawn.
 */
const Showcase = ({ shots, host, name }) => {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(null);
  const rootRef = useRef(null);
  const deckRef = useRef(null);
  const count = shots.length;
  // Opening notes, per screen, the file the page already shows for it (in
  // whichever layout is on screen), for the lightbox to start from.
  const thumbOf = (i) => {
    for (const element of rootRef.current?.querySelectorAll(`[data-shot="${i}"]`) ?? []) {
      const src = loadedSrc(element);
      if (src) return src;
    }
    return undefined;
  };
  const openAt = (index) => setOpen({ index, thumbs: shots.map((_, i) => thumbOf(i)) });

  return (
    <div ref={rootRef} className={host ? undefined : 'cs-nohost'}>
      <PhoneLayout shots={shots} host={host} onOpen={openAt} />
      {count >= 3 ? (
        <Deck shots={shots} host={host} active={active} setActive={setActive} onOpen={openAt} deckRef={deckRef} />
      ) : (
        <Solo shots={shots} host={host} onOpen={openAt} />
      )}
      <LightboxPortal
        shots={shots}
        open={open}
        name={name}
        onClose={(index) => {
          setOpen(null);
          // The deck comes back showing the screen the visitor stopped on,
          // and focus goes to it: the card that opened the lightbox is a
          // neighbour now, out of the keyboard's reach.
          if (count < 3 || !Number.isInteger(index) || index === active) return;
          setActive(index);
          requestAnimationFrame(() =>
            deckRef.current?.querySelector('[data-pos="0"] a')?.focus({ preventScroll: true }),
          );
        }}
      />
    </div>
  );
};

export default Showcase;
