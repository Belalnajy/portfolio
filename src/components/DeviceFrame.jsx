import Image, { getImageProps } from 'next/image';
import { coverMeta } from '../lib/cover-meta';
import { COVER_RATIO, fitFor } from '../lib/device-frame';
import FrameTilt from './projects/FrameTilt';

/**
 * One frame for every project picture, so the whole archive reads as one set:
 * the home scenes, the /work cards, the details sheet, the case-study hero
 * and gallery, and the LMS suite on /cv all draw their screens through here.
 *
 * - `browser`: a light window bar (three dots and a faint address pill with
 *   the project's host) over the screen. Pure decoration: aria-hidden, no
 *   controls. The pill stays left-to-right text in Arabic, like a real one.
 * - `phone`: a dark body with a thin bezel, no notch, for the `-m` phone
 *   captures. Its corner radius and bezel follow its width (container
 *   units), so it keeps a real phone's proportions at any size.
 * - `bare`: the same rounded edge with no bar, for pictures that are already
 *   composed mockups or illustrations (the registry's `mockups`).
 *
 * Every frame is lit from one side, the top start corner: a hairline of
 * light along its top and start edges (the glass edge) and a shadow that
 * falls towards the bottom end. The styles are `.df*` under "v3:projects" in
 * globals.css.
 *
 * The screen sits in a fixed-ratio box, so nothing shifts while it loads.
 * Covers are 1920x1000, which is the default box (96/50) and fills it
 * exactly. The older covers that are close to it fill the box too, losing a
 * sliver at the bottom; the few that are far off (a 1.35:1 or a 2.45:1
 * capture) are shown whole on a quiet backdrop instead of being cropped.
 */

export { COVER_RATIO, hostOf, frameKind, fitFor } from '../lib/device-frame';

/** The smallest file of a srcset that is at least `min` pixels wide. */
const candidate = (srcSet, min) =>
  srcSet
    ?.split(', ')
    .map((entry) => entry.split(' '))
    .find(([, width]) => parseInt(width, 10) >= min)?.[0];

const BrowserBar = ({ host }) => (
  <div
    aria-hidden="true"
    className="df-bar flex items-center gap-3 h-6 sm:h-7 px-2.5 sm:px-3 border-b border-[rgb(var(--border-subtle))]">
    <span className="flex w-9 sm:w-10 shrink-0 gap-1 sm:gap-1.5">
      {[0, 1, 2].map((dot) => (
        <span key={dot} className="df-dot size-[7px] sm:size-2 rounded-full" />
      ))}
    </span>
    <span className="flex flex-1 min-w-0 justify-center">
      <span
        dir="ltr"
        className="df-pill flex items-center justify-center gap-1 w-full max-w-[15rem] h-4 sm:h-[1.125rem] px-3 rounded-full text-[9px] sm:text-[10px] leading-4 sm:leading-[1.125rem] font-medium text-[rgb(var(--muted-foreground))]">
        {host && (
          <svg viewBox="0 0 10 12" className="h-[7px] sm:h-2 w-auto shrink-0 opacity-60" fill="currentColor" fillRule="evenodd">
            <path d="M5 0a3 3 0 0 0-3 3v2H1.5A1.5 1.5 0 0 0 0 6.5v4A1.5 1.5 0 0 0 1.5 12h7a1.5 1.5 0 0 0 1.5-1.5v-4A1.5 1.5 0 0 0 8.5 5H8V3a3 3 0 0 0-3-3Zm1.6 5H3.4V3a1.6 1.6 0 0 1 3.2 0v2Z" />
          </svg>
        )}
        <span className="truncate">{host}</span>
      </span>
    </span>
    {/* Balances the dots, so the pill sits in the true centre. */}
    <span className="w-9 sm:w-10 shrink-0" />
  </div>
);

/**
 * Props
 * - `src`, `alt`, `sizes`: as for next/image. `sizes` must describe the
 *   rendered width of the screen, so the browser picks a sharp enough file.
 * - `kind`: 'browser' (default), 'phone' or 'bare'.
 * - `host`: shown in the browser bar's address pill.
 * - `ratio`: the screen box, width / height. Defaults to the cover ratio;
 *   pass 'natural' to use the picture's own (gallery captures, phones).
 * - `meta`: the picture's size and blur placeholder. Defaults to its entry in
 *   cover-meta.js; the case-study gallery passes its own (gallery-meta.js),
 *   which is kept out of every other page's bundle.
 * - `preload`: the page's LCP image only. Fetched with the document.
 * - `className`: the outer frame; `imageClassName`: the <img>.
 * - `style`: the outer frame (a view-transition name goes here).
 * - `alignBar`: in a grid of frames, a bare frame is as tall as its
 *   browser-framed neighbours (bar included), so the tops of the frames and
 *   the titles under them line up. The picture is shown whole inside it.
 * - `overlay`: drawn over the picture, inside the screen (the scenes put a
 *   FramePreview here).
 * - `hold`: keep the frame but do not fetch its picture yet (the screen is
 *   empty until the caller clears it). For a decorative picture that the
 *   browser's own lazy-loading would fetch too early. Only for a picture
 *   with no blur placeholder and no `preload`; ignored otherwise.
 *
 * Depth (all optional, all at rest without script and under reduced motion;
 * see "Depth" in globals.css and lib/use-tilt.js):
 * - `tilt`: the frame becomes its own small stage and turns towards the
 *   pointer over it, or with the phone's tilt. For a frame that stands alone.
 * - `float`: 1 to 4. Inside someone else's stage (a `.tilt-surface` whose
 *   ancestor carries the tilt values), lifts the frame that many steps off
 *   the surface, so it slides against its neighbours as the stage turns.
 *   Ignored with `tilt`.
 * - `glare`: a band of light across the screen that follows the same tilt
 *   values (the stage's, or the frame's own with `tilt`); invisible at rest.
 */
const DeviceFrame = ({
  src,
  alt,
  sizes,
  kind = 'browser',
  host = '',
  ratio = COVER_RATIO,
  meta: metaProp,
  preload = false,
  className = '',
  imageClassName = '',
  style,
  alignBar = false,
  overlay = null,
  tilt = false,
  float = 0,
  glare = false,
  hold = false,
}) => {
  const meta = metaProp ?? coverMeta(src);
  const box = ratio === 'natural' ? meta.w / meta.h : ratio;
  const phone = kind === 'phone';
  // A composed cover among browser frames (`alignBar`): its screen is as tall
  // as a browser frame's bar and screen together, so both kinds have the same
  // outer box. The picture is shown whole in the middle of it, over its own
  // blur placeholder, which fills the two thin bands in the picture's colours.
  const tall = kind === 'bare' && alignBar && box === COVER_RATIO;
  const fit = tall ? 'contain' : fitFor(meta, box);
  const depth = tilt ? 'tilt-surface' : float ? `depth-${Math.min(4, Math.max(1, Math.round(float)))}` : '';

  // A filled screen keeps its top (the header of the site); a picture shown
  // whole sits in the middle of the box.
  const pictureStyle = { objectFit: fit, objectPosition: fit === 'cover' ? 'top' : 'center' };
  const pictureClass = `absolute inset-0 h-full w-full ${imageClassName}`;
  const framed = Boolean(meta.blur) || preload;
  const plain = framed
    ? null
    : getImageProps({ src, alt, width: meta.w, height: meta.h, sizes, loading: 'lazy', style: pictureStyle }).props;

  const screen = (
    <div
      className={`relative overflow-hidden ${
        tall
          ? // The cover box plus the bar: 24px (28px from sm) and its 1px rule.
            'h-0 pb-[calc(52.0833%+25px)] sm:pb-[calc(52.0833%+29px)]'
          : box === COVER_RATIO
            ? 'aspect-[96/50]'
            : ''
      } ${fit === 'contain' && !(tall && meta.blur) ? 'bg-[rgb(var(--muted))]/60' : ''} ${phone ? 'df-phone-screen' : ''}`}
      style={
        tall
          ? meta.blur && { backgroundImage: `url("${meta.blur}")`, backgroundSize: 'cover', backgroundPosition: 'center' }
          : box === COVER_RATIO
            ? undefined
            : { aspectRatio: `${meta.w} / ${meta.h}` }
      }>
      {framed ? (
        <Image
          src={src}
          alt={alt}
          width={meta.w}
          height={meta.h}
          sizes={sizes}
          placeholder={meta.blur ? 'blur' : 'empty'}
          blurDataURL={meta.blur}
          {...(preload && { preload: true, fetchPriority: 'high' })}
          style={pictureStyle}
          className={pictureClass}
        />
      ) : (
        // No placeholder to swap and no priority to manage: a plain lazy
        // <img> with next/image's sources, so the frame has nothing to
        // hydrate (the scenes draw two of these beside every cover).
        <>
          <img {...plain} {...(hold && { src: undefined, srcSet: undefined })} alt={alt} className={pictureClass} />
          {/* Held back by script, so without script it is simply there: one
              mid-sized file, not the whole srcset a second time. */}
          {hold && (
            <noscript>
              <img
                src={candidate(plain.srcSet, meta.w < meta.h ? 256 : 640) ?? plain.src}
                alt={alt}
                loading="lazy"
                decoding="async"
                style={plain.style}
                className={pictureClass}
              />
            </noscript>
          )}
        </>
      )}
      {overlay}
      {glare && <span aria-hidden="true" className="df-glare" />}
    </div>
  );

  let frame;
  if (phone) {
    frame = (
      // The outer box is only the size (and the container the body's
      // proportions are measured against); the body is the phone.
      <div style={style} className={`df-phone ${depth} ${className}`}>
        <div className="df-phone-body">{screen}</div>
      </div>
    );
  } else {
    frame = (
      <div
        style={style}
        className={`df overflow-hidden rounded-xl border border-[rgb(var(--border-subtle))] bg-[rgb(var(--surface))] ${depth} ${className}`}>
        {kind === 'browser' && <BrowserBar host={host} />}
        {screen}
      </div>
    );
  }

  return tilt ? <FrameTilt>{frame}</FrameTilt> : frame;
};

export default DeviceFrame;
