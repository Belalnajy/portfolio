"use client";
import { useEffect, useRef, useState } from 'react';
import SectionHeading from './SectionHeading';
import { useTranslation } from 'react-i18next';
import { FaPause, FaPlay } from 'react-icons/fa';
import { CASE_STUDIES } from '../lib/case-studies';
import { useTilt } from '../lib/use-tilt';

// [file, intrinsic width, intrinsic height, flag?]. 'white': a white mark,
// drawn as a dark silhouette on the light tiles (both themes); 'dim': a navy
// or purple mark, which the old dark slate tiles had to lift and the light
// tiles no longer do (see .logo-white in globals.css). The size goes on the <img> so the
// browser knows each logo's shape before the file arrives; the CSS box still
// decides how large it is drawn. The files are sized for the largest box they
// are drawn in (192x80 CSS px on desktop at 2x with the hover zoom, 112x64 on
// phones at 3x), so a 400px master is not sent to draw an 80px mark.
const logos = [
  ['toyo228-logo.webp', 329, 223],
  ['motors-logo.webp', 112, 118],
  ['injaz-logo.webp', 192, 192, 'dim'],
  ['hcholding-logo.webp', 200, 188],
  ['mutlq-logo.webp', 192, 192, 'dim'],
  ['mada-logo.webp', 182, 192],
  ['bilqalam-logo.webp', 400, 151],
  ['medicta-logo.webp', 400, 45],
  ['21-secondary-logo.webp', 192, 192],
  ['CME-logo.webp', 314, 236],
  ['DiaMonitor-logo.webp', 194, 59],
  ['KMBC-logo.webp', 243, 192],
  ['amarna-logo.webp', 400, 118],
  ['baserah-logo.webp', 400, 111, 'white'],
  ['dmagni-logo.webp', 192, 192, 'dim'],
  ['indstrz-logo.webp', 384, 154],
  ['manqla-logo.webp', 166, 46, 'white'],
  ['nextstop-logo.webp', 192, 192, 'dim'],
  ['opptmakers-logo.webp', 120, 120],
  ['profleet-logo.webp', 192, 192, 'dim'],
  ['quotemate-logo.webp', 256, 103],
  ['rabzan-logo.svg', 1920, 1080],
  ['sf-logo.webp', 288, 91],
  ['sonomedix-logo.webp', 195, 192],
  ['uduipa-logo.webp', 100, 100],
  ['upafa-edu-logo.webp', 192, 192],
  ['waferlee.webp', 261, 80, 'white'],
];

// The wall is twelve tiles (3 across on phones, 4 on tablets, 6 on desktop)
// and each tile owns the logos whose index lands on it, so all of them come
// round and no client shows on two tiles at once.
const TILES = 12;
const queues = Array.from({ length: TILES }, (_, tile) =>
  logos.map((_, index) => index).filter((index) => index % TILES === tile),
);
// How often one tile somewhere on the wall turns over.
const FLIP_EVERY_MS = 1300;

// Logo file -> case-study slug, so the alt text is the client's real name
// from the registry ("Itimad Tibbi", not "CME"). Files with no case study
// fall back to a tidied file name.
const LOGO_SLUG = {
  'toyo228-logo.webp': 'toyo228',
  'motors-logo.webp': 'motors',
  'injaz-logo.webp': 'injaz',
  'hcholding-logo.webp': 'hcholding',
  'mutlq-logo.webp': 'mutlq',
  'mada-logo.webp': 'mada',
  'bilqalam-logo.webp': 'bilqalam',
  'medicta-logo.webp': 'medicta',
  'CME-logo.webp': 'cme',
  'DiaMonitor-logo.webp': 'dpms',
  'KMBC-logo.webp': 'kmbc',
  'amarna-logo.webp': 'amarna',
  'baserah-logo.webp': 'baserah',
  'dmagni-logo.webp': 'dmagni',
  'indstrz-logo.webp': 'indstrz',
  'manqla-logo.webp': 'manqla',
  'nextstop-logo.webp': 'nextstop',
  'opptmakers-logo.webp': 'opptmakers',
  'profleet-logo.webp': 'profleet',
  'quotemate-logo.webp': 'quotemate',
  'rabzan-logo.svg': 'rabzan',
  'sf-logo.webp': 'sf_portal',
  'sonomedix-logo.webp': 'sonomedix',
  'uduipa-logo.webp': 'uduipa',
  'waferlee.webp': 'waferlee',
};

const logoName = (file) =>
  CASE_STUDIES[LOGO_SLUG[file]]?.name ??
  file
    .replace(/([-_]?logo)?\.(webp|svg|png)$/i, '')
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());

/** One face of a tile: the light plate and the mark on it. */
const Face = ({ index, side, shown }) => {
  const [logo, width, height, flag] = logos[index];
  return (
    <div
      // The face turned away is only there for the next flip: not announced.
      aria-hidden={shown ? undefined : 'true'}
      className={`logo-tile logo-face logo-face-${side} ${flag ? `logo-${flag}` : ''} group glass-card p-4 md:p-6 rounded-2xl max-md:rounded-[1.125rem] flex justify-center items-center`}>
      <img
        src={`/logos/${logo}`}
        alt={shown ? logoName(logo) : ''}
        width={width}
        height={height}
        // w-auto/h-auto: the width/height attributes only describe the
        // file; the CSS box decides the drawn size. The tile itself is
        // the plate, in both themes (.logo-tile in globals.css).
        className="logo-mark w-auto h-auto max-w-full max-h-full object-contain group-hover:scale-110"
        loading="lazy"
      />
    </div>
  );
};

// What the server renders and the wall starts from: every tile showing its
// first logo, with its second waiting on the back.
const INITIAL_TILES = queues.map((queue) => ({ faces: [queue[0], queue[1 % queue.length]], flipped: false, at: 1 }));

const BrandLogos = () => {
  const { t } = useTranslation();

  // The wall keeps turning for as long as it is on the page. Nobody sees it
  // while the section is off screen, so it rests there instead of flipping
  // (and re-rendering) for the whole visit.
  const sectionRef = useRef(null);
  // The wall is one plane, leaning back a little, that turns towards the
  // pointer (`.logo-wall` in globals.css).
  const stage = useTilt({ ease: 0.08 });
  const [offscreen, setOffscreen] = useState(false);
  // Content that keeps changing on its own needs a way to stop it
  // (WCAG 2.2.2): this button, for everyone.
  const [paused, setPaused] = useState(false);
  const [tiles, setTiles] = useState(INITIAL_TILES);
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setOffscreen(!entry.isIntersecting),
      { rootMargin: '200px 0px' },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // One tile at a time, never the same one twice running: its hidden face
  // takes the tile's next logo, then the tile turns over to show it.
  const lastFlipped = useRef(-1);
  useEffect(() => {
    if (paused || offscreen) return undefined;
    const timer = setInterval(() => {
      // Nobody is watching a hidden tab either.
      if (document.hidden) return;
      let pick = Math.floor(Math.random() * (TILES - 1));
      if (pick >= lastFlipped.current && lastFlipped.current >= 0) pick += 1;
      lastFlipped.current = pick;
      setTiles((current) =>
        current.map((tile, index) => {
          if (index !== pick) return tile;
          const queue = queues[index];
          const hidden = tile.flipped ? 0 : 1;
          const faces = [...tile.faces];
          faces[hidden] = queue[tile.at % queue.length];
          return { faces, flipped: !tile.flipped, at: tile.at + 1 };
        }),
      );
    }, FLIP_EVERY_MS);
    return () => clearInterval(timer);
  }, [paused, offscreen]);

  return (
    <section
      ref={sectionRef}
      className="m-section sec-plane relative overflow-hidden"
      data-plane="floor"
      id="brands">
      <div className="shell relative z-10">
        {/* Content that keeps changing needs a way to stop it (WCAG 2.2.2).
            An icon button at the heading's edge, named by the same strings
            the labelled pill carried. */}
        <div className="logo-wall-head">
          <SectionHeading
            eyebrow={t('mHome.eyebrow.brands')}
            title={t('brands.title')}
            subtitle={t('brands.subtitle')}
          />
          <button
            type="button"
            onClick={() => setPaused((was) => !was)}
            aria-label={paused ? t('a11y.logos_play') : t('a11y.logos_pause')}
            title={paused ? t('a11y.logos_play') : t('a11y.logos_pause')}
            className="logo-wall-pause press">
            {paused ? <FaPlay aria-hidden="true" /> : <FaPause aria-hidden="true" />}
          </button>
        </div>

        {/* The wall. Left-to-right in both languages: it is a set of marks,
            not a sentence, and the order carries no meaning. */}
        <div ref={stage} className="logo-wall-stage stage-3d">
          <ul className="logo-wall grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5 md:gap-4" dir="ltr">
            {tiles.map((tile, index) => (
              <li key={index} className="logo-flip">
                {/* A tile is a thin slab: two faces and the copper edges that
                    show for a moment as it turns over. */}
                <div className="logo-flip-inner" data-flipped={tile.flipped ? '' : undefined}>
                  <Face index={tile.faces[0]} side="front" shown={!tile.flipped} />
                  <Face index={tile.faces[1]} side="back" shown={tile.flipped} />
                  <span aria-hidden="true" className="logo-edge logo-edge-top" />
                  <span aria-hidden="true" className="logo-edge logo-edge-bottom" />
                </div>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </section>
  );
};

export default BrandLogos;
